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
// last-change time per kv key (ms); records carry their own _u. Used to merge between devices.
export const kvU = {};
// kv keys that belong to this device only: never exported, never synced, kept across imports
export const LOCAL_KV = new Set(['syncPending', 'schema', 'preImport', 'sync', 'syncState', 'device', 'remindedOn', 'lastExport', '_tomb', '_epoch']);
const listeners = new Set();
export const onChange = (fn) => { listeners.add(fn); return () => listeners.delete(fn); };
export let rev = 0;
let pending = 0, emitTimer;
let emitKeys = new Set();
function emit(store, key) { rev++; emitKeys.add(store === 'kv' ? 'kv:' + key : store); clearTimeout(emitTimer); emitTimer = setTimeout(() => { const ks = emitKeys; emitKeys = new Set(); listeners.forEach((f) => f(store, ks)); }, 0); }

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
    if (s === 'kv') for (const r of rows) { state.kv[r.k] = r.v; kvU[r.k] = r.u || 0; }
    else for (const r of rows) state[s].set(r[KEYS[s]], r);
  }
  // data migration for stored data
  const v = state.kv.schema || (Object.keys(state.kv).length ? 1 : SCHEMA);
  if (v < SCHEMA) {
    const snap = migrate(snapshot());
    await replaceAll(snap);
  } else if (!state.kv.schema) await setKV('schema', SCHEMA);
  if (!state.kv.device) await setKV('device', Math.random().toString(36).slice(2, 10));
  if (navigator.storage?.persist) navigator.storage.persist().catch(() => {});
}

function tx(store, fn, changed = false) {
  pending++;
  return new Promise((res, rej) => {
    const queue = changed && state.kv.sync;
    const t = db.transaction(queue && store !== 'kv' ? [store, 'kv'] : store, 'readwrite');
    if (queue) {
      const token = uid();
      state.kv.syncPending = token;
      t.objectStore('kv').put({ k: 'syncPending', v: token, u: Date.now() });
    }
    fn(t.objectStore(store));
    t.oncomplete = () => { pending--; res(); };
    t.onerror = t.onabort = () => { pending--; rej(t.error); window.dispatchEvent(new CustomEvent('save-error')); };
  });
}

export function setKV(k, v) { const u = Date.now(); state.kv[k] = v; kvU[k] = u; emit('kv', k); return tx('kv', (s) => s.put({ k, v, u }), !LOCAL_KV.has(k)); }
export function delKV(k) { delete state.kv[k]; delete kvU[k]; emit('kv', k); if (!LOCAL_KV.has(k)) tomb('kv:' + k); return tx('kv', (s) => s.delete(k), !LOCAL_KV.has(k)); }
export function put(store, obj) { obj._u = Date.now(); state[store].set(obj[KEYS[store]], obj); emit(store); return tx(store, (s) => s.put(obj), true); }
export function del(store, key) { state[store].delete(key); emit(store); tomb(store + ':' + key); return tx(store, (s) => s.delete(key), true); }
// deletion markers, so a deletion on one device is not undone by another device's copy
function tomb(key) { if (!state.kv.sync) return; setKV('_tomb', { ...(state.kv._tomb || {}), [key]: Date.now() }); }

/** apply changes that came from another device (keeps their timestamps; does not count as a local edit) */
export async function applyRemote({ kv = {}, kvDel = [], puts = {}, dels = {} }) {
  const stores = ['kv', ...Object.keys(puts), ...Object.keys(dels)].filter((s, i, a) => a.indexOf(s) === i);
  await new Promise((res, rej) => {
    const t = db.transaction(stores, 'readwrite');
    const kos = t.objectStore('kv');
    for (const [k, [v, u]] of Object.entries(kv)) { state.kv[k] = v; kvU[k] = u; kos.put({ k, v, u }); }
    for (const k of kvDel) { delete state.kv[k]; delete kvU[k]; kos.delete(k); }
    for (const [s, rows] of Object.entries(puts)) { const os = t.objectStore(s); for (const r of rows) { state[s].set(r[KEYS[s]], r); os.put(r); } }
    for (const [s, keys] of Object.entries(dels)) { const os = t.objectStore(s); for (const k of keys) { state[s].delete(k); os.delete(k); } }
    t.oncomplete = res; t.onerror = t.onabort = () => rej(t.error);
  });
  emit('remote');
}
export { KEYS, STORES };
export const isSaving = () => pending > 0;

export const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 8);

export function snapshot() {
  const kv = { ...state.kv };
  for (const k of ['syncPending', 'sync', 'syncState', 'device', '_tomb', '_epoch']) delete kv[k];
  const o = { app: 'rafiq-quran', schema: state.kv.schema || SCHEMA, exportedAt: new Date().toISOString(), kv };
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

/** replace all data. keepLocal keeps this device's own keys (sync link, device id);
 *  epoch marks the data as a fresh start that replaces the cloud copy on the next sync */
export async function replaceAll(snap, { keepLocal = true, epoch = false, kvTimes = null } = {}) {
  const now = Date.now(), times = {};
  snap = { ...snap, kv: { ...(snap.kv || {}) } };
  if (keepLocal) {
    for (const k of ['sync','syncState','syncPending','device','_epoch']) {
      delete snap.kv[k];
      if (state.kv[k] !== undefined) snap.kv[k] = state.kv[k];
    }
  }
  if (epoch) { if (snap.kv.sync) snap.kv.syncPending = uid(); snap.kv._epoch = Date.now(); delete snap.kv._tomb; }
  await new Promise((res, rej) => {
    const t = db.transaction(STORES, 'readwrite');
    for (const s of STORES) {
      const os = t.objectStore(s);
      os.clear();
      if (s === 'kv') for (const [k, v] of Object.entries(snap.kv || {})) { times[k] = kvTimes?.[k] ?? (LOCAL_KV.has(k) ? kvU[k] || now : now); os.put({ k, v, u: times[k] }); }
      else for (const r of snap[s] || []) os.put(r);
    }
    t.oncomplete = res; t.onerror = t.onabort = () => rej(t.error);
  });
  state.kv = { ...(snap.kv || {}) };
  for (const k of Object.keys(kvU)) delete kvU[k];
  Object.assign(kvU, times);
  state.kv.schema = SCHEMA;
  await tx('kv', (s) => s.put({ k: 'schema', v: SCHEMA }));
  for (const s of STORES) if (s !== 'kv') { state[s] = new Map(); for (const r of snap[s] || []) state[s].set(r[KEYS[s]], r); }
  emit('all');
}

export async function wipe() { await replaceAll({ kv: { device: state.kv.device }, passages: [], reviews: [], notes: [], days: [], sessions: [] }, { keepLocal: false }); }
