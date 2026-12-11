// Local-first storage: IndexedDB, all records mirrored in memory for instant rendering.
// Every write goes straight to IndexedDB (auto-save). Schema is versioned; see MIGRATIONS.

export const SCHEMA = 1;
const DB_NAME = 'rafiq-quran';
const STORES = ['kv', 'passages', 'reviews', 'notes', 'days', 'sessions'];
const KEYS = { kv: 'k', passages: 'id', reviews: 'id', notes: 'id', days: 'd', sessions: 'id' };

// Data migrations: MIGRATIONS[n] upgrades a full snapshot from version n-1 to n.
// Snapshot shape: { schema, kv:{}, passages:[], reviews:[], notes:[], days:[], sessions:[] }
const MIGRATIONS = {
  // 2: (snap) => { ...; return snap; },
};

export function migrate(snap) {
  let v = snap.schema || 1;
  if (v > SCHEMA) throw new Error('newer');
  while (v < SCHEMA) { v++; snap = MIGRATIONS[v](snap); snap.schema = v; }
  return snap;
}

let db;
export const state = { kv: {}, passages: new Map(), reviews: new Map(), notes: new Map(), days: new Map(), sessions: new Map() };
const listeners = new Set();
export const onChange = (fn) => { listeners.add(fn); return () => listeners.delete(fn); };
export let rev = 0;
let pending = 0, emitTimer;
function emit(store) { rev++; clearTimeout(emitTimer); emitTimer = setTimeout(() => listeners.forEach((f) => f(store)), 0); }

function open() {
  return new Promise((res, rej) => {
    const r = indexedDB.open(DB_NAME, 1);
    r.onupgradeneeded = () => { for (const s of STORES) if (!r.result.objectStoreNames.contains(s)) r.result.createObjectStore(s, { keyPath: KEYS[s] }); };
    r.onsuccess = () => res(r.result);
    r.onerror = () => rej(r.error);
    r.onblocked = () => rej(new Error('blocked'));
  });
}
const all = (store) => new Promise((res, rej) => { const q = db.transaction(store).objectStore(store).getAll(); q.onsuccess = () => res(q.result); q.onerror = () => rej(q.error); });

export async function init() {
  db = await open();
  for (const s of STORES) {
    const rows = await all(s);
    if (s === 'kv') for (const r of rows) state.kv[r.k] = r.v;
    else for (const r of rows) state[s].set(r[KEYS[s]], r);
  }
  // data migration for stored data
  const v = state.kv.schema || (Object.keys(state.kv).length ? 1 : SCHEMA);
  if (v < SCHEMA) {
    const snap = migrate(snapshot());
    await replaceAll(snap);
  } else if (!state.kv.schema) await setKV('schema', SCHEMA);
  if (navigator.storage?.persist) navigator.storage.persist().catch(() => {});
}

function tx(store, fn) {
  pending++;
  return new Promise((res, rej) => {
    const t = db.transaction(store, 'readwrite');
    fn(t.objectStore(store));
    t.oncomplete = () => { pending--; res(); };
    t.onerror = t.onabort = () => { pending--; rej(t.error); window.dispatchEvent(new CustomEvent('save-error')); };
  });
}

export function setKV(k, v) { state.kv[k] = v; emit('kv'); return tx('kv', (s) => s.put({ k, v })); }
export function delKV(k) { delete state.kv[k]; emit('kv'); return tx('kv', (s) => s.delete(k)); }
export function put(store, obj) { state[store].set(obj[KEYS[store]], obj); emit(store); return tx(store, (s) => s.put(obj)); }
export function del(store, key) { state[store].delete(key); emit(store); return tx(store, (s) => s.delete(key)); }
export const isSaving = () => pending > 0;

export const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 8);

export function snapshot() {
  const o = { app: 'rafiq-quran', schema: state.kv.schema || SCHEMA, exportedAt: new Date().toISOString(), kv: { ...state.kv } };
  for (const s of STORES) if (s !== 'kv') o[s] = [...state[s].values()];
  return o;
}

export function validate(snap) {
  if (!snap || typeof snap !== 'object' || snap.app !== 'rafiq-quran') throw new Error('format');
  for (const s of STORES) if (s !== 'kv' && !Array.isArray(snap[s] || [])) throw new Error('format');
  if (typeof snap.kv !== 'object') throw new Error('format');
  for (const p of snap.passages || []) if (!p.id || !p.s || !p.a1 || !p.a2 || !p.riwaya) throw new Error('format');
  return true;
}

export async function replaceAll(snap) {
  await new Promise((res, rej) => {
    const t = db.transaction(STORES, 'readwrite');
    for (const s of STORES) {
      const os = t.objectStore(s);
      os.clear();
      if (s === 'kv') for (const [k, v] of Object.entries(snap.kv || {})) os.put({ k, v });
      else for (const r of snap[s] || []) os.put(r);
    }
    t.oncomplete = res; t.onerror = t.onabort = () => rej(t.error);
  });
  state.kv = { ...(snap.kv || {}) };
  state.kv.schema = SCHEMA;
  await tx('kv', (s) => s.put({ k: 'schema', v: SCHEMA }));
  for (const s of STORES) if (s !== 'kv') { state[s] = new Map(); for (const r of snap[s] || []) state[s].set(r[KEYS[s]], r); }
  emit('all');
}

export async function wipe() { await replaceAll({ kv: {}, passages: [], reviews: [], notes: [], days: [], sessions: [] }); }
