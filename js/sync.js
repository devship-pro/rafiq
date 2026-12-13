import { tr } from './locale.js';
// Optional sync between a person's devices through Cloud Firestore (REST API, no SDK).
// Each person gets a random 32-character sync code; the code is the only key to their data.
//
// Cloud layout per code (all values are JSON strings, written with stable key order):
//   sync/{code}            main:   kv entries + deletion markers + passages, an index of the other docs (content hashes), epoch
//   sync/{code}/x/notes    notes
//   sync/{code}/m/{yyyy-mm} reviews, sessions and day logs of that month
// Merging: each record keeps its last-change time (_u) and the newest wins; deletions leave a marker;
// day logs keep one counter set per device and add them up. A restored backup ("epoch") replaces the cloud copy.
// Every commit is conditional on the main doc not having changed since it was read, so two devices never overwrite each other.

import { state, kvU, LOCAL_KV, applyRemote, replaceAll, setKV, delKV, onChange, SCHEMA } from './db.js';
import { FIREBASE } from './sync-config.js';

export const syncAvailable = () => !!(FIREBASE.apiKey && FIREBASE.projectId);
const LOCAL_SETTINGS = ['quranSize', 'uiSize', 'motion', 'stars', 'notify']; // appearance stays per device
const ALPHA = 'abcdefghijkmnpqrstuvwxyz23456789';
export const CODE_RE = /^[a-z2-9]{32}$/;
export const newCode = () => [...crypto.getRandomValues(new Uint8Array(32))].map((x) => ALPHA[x & 31]).join('');
export const cleanCode = (s) => String(s || '').toLowerCase().replace(/[^a-z0-9]/g, '');
export const formatCode = (c) => (c.match(/.{1,4}/g) || []).join('-');
export const pairLink = (c) => location.href.split('#')[0] + '#/sync/' + c;
const MAX_DOC = 950000;

export const syncInfo = { state: 'off', at: 0, err: '', lastTry: 0 };
function status(s, err = '') {
  Object.assign(syncInfo, { state: s, err });
  if (s === 'ok') syncInfo.at = Date.now();
  window.dispatchEvent(new CustomEvent('sync-status'));
}
export const SYNC_ERRORS = {
  offline: `${tr("أنت دون اتصال؛ ستتم المزامنة تلقائياً عند عودة الاتصال")}.`,
  denied: `${tr("رفض خادم المزامنة الطلب. تحقق من قواعد الأمان في Firestore")}.`,
  quota: `${tr("بلغت خدمة المزامنة حدّها اليومي المجاني؛ ستعود تلقائياً لاحقاً. بياناتك محفوظة على جهازك")}.`,
  notfound: `${tr("لا توجد بيانات بهذا الرمز. تأكد من الرمز، أو فعّل المزامنة أولاً على الجهاز الآخر")}.`,
  'too-big': `${tr("بياناتك أكبر من حد المزامنة لملف واحد. صدّر نسخة احتياطية واحتفظ بها")}.`,
  newer: `${tr("البيانات في السحابة من إصدار أحدث من التطبيق. حدّث الصفحة ثم أعد المحاولة")}.`,
  conflict: `${tr("تعذّرت المزامنة مؤقتاً بسبب تعديل متزامن؛ سنعيد المحاولة")}.`,
  server: `${tr("تعذّرت المزامنة مؤقتاً؛ سنعيد المحاولة لاحقاً")}.`,
};
class SyncError extends Error { constructor(code) { super(code); this.code = code; } }

// ---------- Firestore REST ----------
const root = () => `projects/${FIREBASE.projectId}/databases/(default)/documents`;
const docPath = (sid, d) => (d === 'main' ? `sync/${sid}` : d === 'notes' ? `sync/${sid}/x/notes` : `sync/${sid}/m/${d.slice(2)}`);
const fullName = (sid, d) => `${root()}/${docPath(sid, d)}`;
async function api(path, body) {
  let r;
  const url = `${FIREBASE.endpoint || 'https://firestore.googleapis.com'}/v1/${root()}${path}?key=${encodeURIComponent(FIREBASE.apiKey)}`;
  try { r = await fetch(url, body ? { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) } : {}); }
  catch { throw new SyncError('offline'); }
  if (r.status === 404 && !body) return null;
  const json = await r.json().catch(() => ({}));
  if (!r.ok) {
    const st = json?.error?.status || json?.[0]?.error?.status || '';
    throw new SyncError(st === 'FAILED_PRECONDITION' || st === 'ABORTED' || st === 'ALREADY_EXISTS' || r.status === 409 ? 'conflict' : st === 'PERMISSION_DENIED' ? 'denied' : st === 'RESOURCE_EXHAUSTED' || r.status === 429 ? 'quota' : 'server');
  }
  return json;
}
function parseDoc(doc) {
  const f = doc.fields || {};
  return { data: JSON.parse(f.data?.stringValue || '{}'), idx: JSON.parse(f.idx?.stringValue || '{}'), ep: +(f.ep?.integerValue || 0), v: +(f.v?.integerValue || 1), ut: doc.updateTime };
}
async function getMain(sid) { const d = await api('/' + docPath(sid, 'main')); return d ? parseDoc(d) : null; }
async function fetchDocs(sid, docs) {
  if (!docs.length) return [];
  const byName = Object.fromEntries(docs.map((d) => [fullName(sid, d), d]));
  const res = await api(':batchGet', { documents: Object.keys(byName) });
  return res.filter((x) => x.found).map((x) => ({ doc: byName[x.found.name], data: parseDoc(x.found).data }));
}

// ---------- canonical content ----------
export function stable(x) {
  if (Array.isArray(x)) return '[' + x.map(stable).join(',') + ']';
  if (x && typeof x === 'object') return '{' + Object.keys(x).sort().filter((k) => x[k] !== undefined).map((k) => JSON.stringify(k) + ':' + stable(x[k])).join(',') + '}';
  return JSON.stringify(x) ?? 'null';
}
function hash(s) {
  let a = 0x811c9dc5, b = 0x9e3779b9 ^ s.length;
  for (let i = 0; i < s.length; i++) { const c = s.charCodeAt(i); a = Math.imul(a ^ c, 16777619); b = Math.imul(b ^ c, 2246822507); }
  return (a >>> 0).toString(36) + (b >>> 0).toString(36) + s.length.toString(36);
}
const byId = (k) => (a, b) => (a[k] < b[k] ? -1 : a[k] > b[k] ? 1 : 0);
const monthOf = (s) => (typeof s === 'string' && /^\d{4}-\d{2}/.test(s) ? s.slice(0, 7) : '0000-00');
const omit = (o, keys) => { const c = { ...o }; for (const k of keys) delete c[k]; return c; };
const pick = (o, keys) => Object.fromEntries(keys.filter((k) => o && k in o).map((k) => [k, o[k]]));

function dayFields(r) { return Object.keys(r).filter((k) => typeof r[k] === 'number' && k !== '_u'); }
function normDay(r) {
  if (r.by) return r;
  return { ...r, by: { [state.kv.device || 'local']: pick(r, dayFields(r)) } };
}
export function mergeDay(a, b) {
  a = a && normDay(a); b = b && normDay(b);
  if (!a || !b) return a || b;
  const by = {};
  for (const src of [a.by, b.by]) for (const [dev, c] of Object.entries(src)) {
    const m = { ...(by[dev] || {}) };
    for (const [k, v] of Object.entries(c)) m[k] = Math.max(m[k] || 0, v || 0);
    by[dev] = m;
  }
  const out = { d: a.d, by, _u: Math.max(a._u || 0, b._u || 0) };
  for (const c of Object.values(by)) for (const [k, v] of Object.entries(c)) out[k] = (out[k] || 0) + v;
  return out;
}

/** the same open session on two devices: the one the user touched last wins, and the counts with each prayer
 *  merge on their own, so repetitions done on the phone and on the computer are all kept */
export function mergeSession(a, b, ua = 0, ub = 0) {
  const ma = a.mod || ua, mb = b.mod || ub;
  const out = structuredClone(mb > ma ? b : a);
  if (a.id !== b.id) return out;
  out.sec = Math.max(a.sec || 0, b.sec || 0);
  const pa = a.tri?.pr || {}, pb = b.tri?.pr || {};
  if (out.tri) { out.tri.pr = {}; for (const k of new Set([...Object.keys(pa), ...Object.keys(pb)])) out.tri.pr[k] = { ...((pb[k]?.u || 0) > (pa[k]?.u || 0) ? pb[k] : pa[k] || pb[k]) }; }
  return out;
}

// when a kv value was last really changed: for the open session that is the user's last action, not the study timer's save
const kvTime = (k, v, u) => (k === 'activeSession' && v?.mod) || u || 0;

/** this device's data split into cloud docs */
function buckets() {
  const main = { kv: {}, tomb: state.kv._tomb || {}, passages: [...state.passages.values()].sort(byId('id')) };
  for (const [k, v] of Object.entries(state.kv)) if (!LOCAL_KV.has(k)) main.kv[k] = [k === 'settings' ? omit(v, LOCAL_SETTINGS) : v, kvU[k] || 0];
  const out = { main, notes: { notes: [...state.notes.values()].sort(byId('id')) } };
  const m = (key) => (out['m:' + key] ||= { reviews: [], sessions: [], days: [] });
  for (const r of state.reviews.values()) m(monthOf(r.d)).reviews.push(r);
  for (const r of state.sessions.values()) m(monthOf(r.completedAt || r.startedAt)).sessions.push(r);
  for (const r of state.days.values()) m(monthOf(r.d)).days.push(normDay(r));
  for (const [k, b] of Object.entries(out)) if (k.startsWith('m:')) { b.reviews.sort(byId('id')); b.sessions.sort(byId('id')); b.days.sort(byId('d')); }
  if (!out.notes.notes.length) delete out.notes;
  return out;
}

/** merge cloud content into this device. Returns the number of local changes. */
function mergeIn(parts, { preferRemoteKV = false } = {}) {
  const kv = {}, kvDel = [], puts = {}, dels = {};
  const tombs = { ...(state.kv._tomb || {}) };
  for (const p of parts) for (const [k, t] of Object.entries(p.tomb || {})) tombs[k] = Math.max(tombs[k] || 0, t);
  let n = 0;
  for (const p of parts) for (const [k, [v, u]] of Object.entries(p.kv || {})) {
    if (LOCAL_KV.has(k)) continue;
    if (tombs['kv:' + k] !== undefined && tombs['kv:' + k] >= kvTime(k, v, u)) continue;
    const has = k in state.kv, lu = kvU[k] || 0;
    if (k === 'activeSession' && has && v && state.kv[k] && !(preferRemoteKV && v.id !== state.kv[k].id)) {
      const m = mergeSession(state.kv[k], v, lu, u);
      if (stable(m) !== stable(state.kv[k])) { kv[k] = [m, Math.max(u, lu)]; n++; } else if (u > lu) kvU[k] = u;
      continue;
    }
    const val = k === 'settings' ? { ...v, ...pick(state.kv.settings, LOCAL_SETTINGS) } : v;
    if (has && stable(val) === stable(state.kv[k])) continue;
    if (!has || u > lu || preferRemoteKV) { kv[k] = [val, u]; n++; }
  }
  for (const k of Object.keys(state.kv)) { const t = tombs['kv:' + k]; if (!LOCAL_KV.has(k) && !(k in kv) && t !== undefined && t >= kvTime(k, state.kv[k], kvU[k])) { kvDel.push(k); n++; } }
  for (const s of ['passages', 'notes', 'reviews', 'sessions']) {
    for (const p of parts) for (const r of p[s] || []) {
      const t = tombs[s + ':' + r.id];
      if (t !== undefined && t >= (r._u || 0)) continue;
      const l = state[s].get(r.id);
      if (l && ((r._u || 0) <= (l._u || 0) || stable(l) === stable(r))) continue;
      (puts[s] ||= []).push(r); n++;
    }
    for (const [id, l] of state[s]) { const t = tombs[s + ':' + id]; if (t !== undefined && t >= (l._u || 0) && !(puts[s] || []).some((r) => r.id === id)) { (dels[s] ||= []).push(id); n++; } }
  }
  for (const p of parts) for (const r of p.days || []) {
    const l = state.days.get(r.d), m = mergeDay(l, r);
    if (!l || stable(m) !== stable(l)) { (puts.days ||= []).push(m); n++; }
  }
  if (stable(tombs) !== stable(state.kv._tomb || {})) kv._tomb = [tombs, Date.now()];
  return { n, apply: () => applyRemote({ kv, kvDel, puts, dels }) };
}

function toSnapshot(main, parts) {
  const snap = { kv: {}, passages: main.passages || [], notes: [], reviews: [], sessions: [], days: [] }, times = {};
  for (const [k, [v, u]] of Object.entries(main.kv || {})) {
    if (LOCAL_KV.has(k)) continue;
    snap.kv[k] = k === 'settings' ? { ...v, ...pick(state.kv.settings, LOCAL_SETTINGS) } : v;
    times[k] = u;
  }
  snap.kv._tomb = main.tomb || {};
  for (const p of parts) for (const s of ['notes', 'reviews', 'sessions', 'days']) if (p.data[s]) snap[s].push(...p.data[s]);
  return { snap, times };
}

// ---------- one sync round ----------
let applied = false;
async function once(sid, mode) {
  const ss = state.kv.syncState || { seen: {} };
  const remote = await getMain(sid);
  if (remote?.data?.deleted) throw new SyncError('deleted');
  if (remote && remote.v > SCHEMA) throw new SyncError('newer');
  // linking a device: adopt the cloud's epoch so neither side mistakes the other for a restored backup
  if (remote && mode === 'merge-first' && remote.ep !== (state.kv._epoch || 0)) await setKV('_epoch', remote.ep);
  const localEp = state.kv._epoch || 0;

  // the cloud holds a restored backup (or the user chose to take the cloud copy): replace this device's data
  if (remote && (mode === 'replace' || remote.ep > localEp)) {
    const parts = await fetchDocs(sid, Object.keys(remote.idx));
    const { snap, times } = toSnapshot(remote.data, parts);
    await replaceAll(snap, { kvTimes: times });
    await setKV('_epoch', remote.ep);
    await setKV('syncState', { seen: { ...remote.idx, main: hash(stable(remote.data)) }, ut: remote.ut, at: Date.now() });
    applied = true;
    return;
  }

  const fresh = !remote || localEp > remote.ep; // nothing in the cloud yet, or a backup was restored here
  let seen = {};
  if (!fresh) {
    const want = Object.keys(remote.idx).filter((d) => remote.idx[d] !== ss.seen?.[d]);
    const parts = await fetchDocs(sid, want);
    const m = mergeIn([remote.data, ...parts.map((p) => p.data)], { preferRemoteKV: mode === 'merge-first' });
    if (m.n) { await m.apply(); applied = true; }
    seen = { ...remote.idx, main: hash(stable(remote.data)) };
  }

  const b = buckets();
  const content = Object.fromEntries(Object.entries(b).map(([d, c]) => [d, stable(c)]));
  const h = Object.fromEntries(Object.entries(content).map(([d, s]) => [d, hash(s)]));
  const docs = new Set([...Object.keys(h), ...Object.keys(remote?.idx || {})]);
  docs.delete('main');
  const writes = [], idx = {};
  for (const d of docs) {
    if (h[d]) idx[d] = h[d];
    if (h[d] === seen[d] && !fresh) continue;
    if (!h[d]) { writes.push({ delete: fullName(sid, d) }); continue; }
    if (content[d].length > MAX_DOC) throw new SyncError('too-big');
    writes.push({ update: { name: fullName(sid, d), fields: { data: { stringValue: content[d] } } } });
  }
  if (!writes.length && h.main === seen.main && !fresh) { await setKV('syncState', { seen, ut: remote.ut, at: Date.now() }); return; }
  if (content.main.length > MAX_DOC) throw new SyncError('too-big');
  writes.push({
    update: { name: fullName(sid, 'main'), fields: { v: { integerValue: String(SCHEMA) }, ep: { integerValue: String(localEp) }, idx: { stringValue: stable(idx) }, data: { stringValue: content.main } } },
    currentDocument: remote ? { updateTime: remote.ut } : { exists: false },
  });
  const res = await api(':commit', { writes });
  await setKV('syncState', { seen: { ...idx, main: h.main }, ut: res.writeResults?.at(-1)?.updateTime, at: Date.now() });
}

let running = null, again = false;
async function run(mode) {
  const cfg = state.kv.sync;
  if (!syncAvailable() || !cfg?.id) return status('off');
  syncInfo.lastTry = Date.now();
  if (!navigator.onLine) return status('offline', 'offline');
  status('syncing');
  applied = false;
  try {
    for (let i = 0; ; i++) {
      try { await once(cfg.id, mode); break; }
      catch (e) { if (e.code !== 'conflict' || i >= 3) throw e; mode = undefined; }
    }
    status('ok');
    if (applied) window.dispatchEvent(new CustomEvent('sync-applied'));
  } catch (e) {
    if (e.code === 'deleted') { await disableSync(); window.dispatchEvent(new CustomEvent('sync-stopped')); return; }
    console.warn('sync', e);
    status(e.code === 'offline' ? 'offline' : 'error', e.code || 'server');
  }
}
export function syncNow(mode) {
  if (running) { again = true; return running; }
  running = run(mode).finally(() => { running = null; if (again) { again = false; syncNow(); } });
  return running;
}

// ---------- link management ----------
export async function enableSync() {
  await setKV('sync', { id: newCode(), since: Date.now() });
  await setKV('syncState', { seen: {} });
  await syncNow();
  return syncInfo.state === 'ok' ? null : syncInfo.err;
}
/** link this device to an existing code. mode: 'merge' keeps both; 'replace' takes the cloud copy */
export async function linkSync(code, mode = 'merge') {
  code = cleanCode(code);
  if (!CODE_RE.test(code)) return 'invalid';
  let remote;
  try { remote = await getMain(code); } catch (e) { return e.code || 'server'; }
  if (!remote || remote.data?.deleted) return 'notfound';
  await setKV('sync', { id: code, since: Date.now() });
  await setKV('syncState', { seen: {} });
  await syncNow(mode === 'replace' ? 'replace' : 'merge-first');
  return syncInfo.state === 'ok' ? null : syncInfo.err;
}
export async function disableSync() {
  await delKV('sync'); await delKV('syncState');
  status('off');
}
export async function deleteCloud() {
  const sid = state.kv.sync?.id;
  if (!sid) return;
  const remote = await getMain(sid);
  // keep a tiny marker so the other linked devices stop syncing instead of uploading everything again
  if (remote) await api(':commit', { writes: [...Object.keys(remote.idx).map((d) => ({ delete: fullName(sid, d) })), { update: { name: fullName(sid, 'main'), fields: { v: { integerValue: String(SCHEMA) }, ep: { integerValue: '0' }, idx: { stringValue: '{}' }, data: { stringValue: '{"deleted":true}' } } } }] });
  await disableSync();
}

// ---------- scheduling: push after changes (batched), pull on open/focus and every few minutes ----------
let debounceT, firstDirty = 0;
function schedule() {
  if (!firstDirty) firstDirty = Date.now();
  clearTimeout(debounceT);
  debounceT = setTimeout(flush, Math.max(1000, Math.min(30000, firstDirty + 300000 - Date.now())));
}
function flush() { clearTimeout(debounceT); firstDirty = 0; syncNow(); }
export function startSync() {
  if (!syncAvailable()) return;
  onChange((store, keys) => {
    if (!state.kv.sync) return;
    if ([...keys].some((k) => (k.startsWith('kv:') ? !LOCAL_KV.has(k.slice(3)) : k !== 'remote'))) schedule();
  });
  document.addEventListener('visibilitychange', () => {
    if (!state.kv.sync) return;
    if (document.visibilityState === 'hidden') { if (firstDirty) flush(); }
    else if (Date.now() - syncInfo.lastTry > 60000) syncNow();
  });
  window.addEventListener('online', () => { if (state.kv.sync) syncNow(); });
  setInterval(() => { if (state.kv.sync && document.visibilityState === 'visible' && Date.now() - syncInfo.lastTry > 180000) syncNow(); }, 30000);
  if (state.kv.sync) syncNow();
}
