// Using Rafiq without internet: what is already on this device, and one download that fetches the rest.
// Three parts: reading (the Quran text of your narration, tafsir, English translation and word meanings),
// the voice check used by "verse order", and recitations (whole surahs of one reciter, in the form the player
// and the Downloads page already use). Every step skips what is already here, so a download that stopped
// continues where it was. In the Android app the reading data and the voice check come inside the app.
import { fetchJSONText } from './net.js';
import { settings, coverage, learningPassage } from './plan.js';
import { keepSurah, keptSurahs, surahBytes } from './audio.js';
import { state } from './db.js';

const DATA_CACHE = 'rafiq-data-v1';
const VOICE_CACHE = 'rafiq-recitation-1';
const VOICE_FILES = ['ort.wasm.bundle.min.mjs', 'ort-wasm-simd-threaded.mjs', 'ort-wasm-simd-threaded.wasm', 'quran-tiny.onnx'];
export const VOICE_MB = 29;
const pad = (n) => String(n).padStart(3, '0');
export const inApp = () => !!window.rafiqMobile;
const abs = (path) => new URL(path, document.baseURI).href;

// ---------- reading ----------
/** the data files one surah needs for reading, in the narration that is set */
function readingFiles(riwaya, s, english) {
  const p = pad(s), out = [`data/${riwaya === 'warsh' ? 'warsh' : 'hafs'}/${p}.json`, `data/tafsir/${p}.json`];
  if (english) { out.push(`data/en/${p}.json`, `data/words/${p}.json`); if (riwaya === 'warsh') out.push(`data/words/warsh/${p}.json`); }
  return out;
}
const readingShared = (english) => (english ? ['data/en/about.json', 'data/words/dict.json'] : []);
/** megabytes of the reading part, measured on the data */
export const readingMB = (riwaya, english) => (riwaya === 'warsh' ? 4.0 : 4.7) + (english ? (riwaya === 'warsh' ? 4.6 : 4.2) : 0);

async function cachedSet(name) {
  try { return new Set((await (await caches.open(name)).keys()).map((r) => r.url.split('?')[0])); } catch { return new Set(); }
}
/** how many surahs can be read without internet */
export async function readingReady(riwaya, english) {
  if (inApp()) return 114;
  const have = await cachedSet(DATA_CACHE);
  if (!readingShared(english).every((f) => have.has(abs(f)))) return 0;
  let n = 0;
  for (let s = 1; s <= 114; s++) if (readingFiles(riwaya, s, english).every((f) => have.has(abs(f)))) n++;
  return n;
}
export async function voiceReady() {
  if (inApp()) return true;
  const have = await cachedSet(VOICE_CACHE);
  return VOICE_FILES.every((f) => have.has(abs(`data/recite/${f}`)));
}
/** the app's own files are kept by the service worker */
export async function appReady() {
  if (inApp()) return true;
  try { return (await caches.keys()).some((k) => k.startsWith('rafiq-app-')) && !!navigator.serviceWorker?.controller; } catch { return false; }
}

// ---------- recitation ----------
/** surahs to keep for a scope: 'mine' (what you memorise, review and read), 'juz30', 'all' */
export function surahsFor(scope, riwaya) {
  if (scope === 'all') return Array.from({ length: 114 }, (_, i) => i + 1);
  if (scope === 'juz30') return Array.from({ length: 37 }, (_, i) => 78 + i);
  const set = new Set([...coverage(riwaya).keys()]);
  const l = learningPassage(riwaya); if (l) set.add(l.s);
  const pos = state.kv.readPosition; if (pos?.riwaya === riwaya && pos.s) set.add(pos.s);
  return [...set].filter((s) => s >= 1 && s <= 114).sort((a, b) => a - b);
}
/** {kept: Set, missing: [s], bytes still to download} */
export async function recitationPlan(riwaya, reciterId, scope) {
  const want = surahsFor(scope, riwaya), kept = await keptSurahs(riwaya, reciterId);
  const missing = want.filter((s) => !kept.has(s));
  let bytes = 0;
  try { for (const s of missing) bytes += await surahBytes(riwaya, reciterId, s); } catch { bytes = NaN; }
  return { want, kept: want.filter((s) => kept.has(s)), missing, bytes };
}

// ---------- space ----------
export async function space() {
  try {
    const { usage = 0, quota = 0 } = await navigator.storage.estimate();
    const persisted = await navigator.storage.persisted?.();
    return { usage, free: Math.max(0, quota - usage), persisted: !!persisted };
  } catch { return null; }
}
export const onMobileData = () => { const c = navigator.connection; return !!c && (c.type === 'cellular' || c.saveData === true); };

// ---------- the download ----------
/** the running download, kept here so leaving the page and coming back shows it */
export const job = { running: false, stop: false, step: '', s: 0, done: 0, total: 0, part: 0, failed: 0, error: '', subs: new Set() };
const tell = () => job.subs.forEach((f) => f(job));

async function putJSON(cache, path) {
  const key = abs(path);
  const hit = await cache.match(key);
  if (hit) { try { JSON.parse(await hit.clone().text()); return; } catch { /* broken copy: fetch again */ } }
  await cache.put(key, new Response(await fetchJSONText(path), { headers: { 'Content-Type': 'application/json; charset=utf-8' } }));
}
async function putFile(cache, path) {
  const key = abs(path);
  if (await cache.match(key)) return;
  const r = await fetch(path, { cache: 'no-store' });
  if (!r.ok) throw new Error('net');
  await cache.put(key, new Response(await r.blob(), { headers: { 'Content-Type': r.headers.get('Content-Type') || '' } }));
}
async function pool(items, size, fn) {
  const todo = [...items];
  await Promise.all(Array.from({ length: size }, async () => { for (let x; (x = todo.shift()) !== undefined && !job.stop;) await fn(x); }));
}

/**
 * parts: {reading: bool, english: bool, voice: bool, recitation: {reciterId, scope} | null}
 * Steps run one after another; each skips what is already here.
 */
export async function downloadAll(parts) {
  if (job.running) return;
  Object.assign(job, { running: true, stop: false, step: '', s: 0, done: 0, total: 0, part: 0, failed: 0, error: '' });
  tell();
  const riwaya = settings().riwaya;
  let lock = null;
  // keep the screen on, and ask that the saved files are not cleared to make room. Neither is waited for:
  // Firefox answers the second only after the person replies to its question
  navigator.wakeLock?.request('screen').then((l) => { lock = l; if (!job.running) l.release(); }).catch(() => {});
  navigator.storage?.persist?.().catch(() => {});
  try {
    if (parts.reading && !inApp()) {
      Object.assign(job, { step: 'reading', done: 0, total: 114, part: 0 }); tell();
      const c = await caches.open(DATA_CACHE);
      for (const f of readingShared(parts.english)) await putJSON(c, f);
      await pool(Array.from({ length: 114 }, (_, i) => i + 1), 4, async (s) => {
        try { for (const f of readingFiles(riwaya, s, parts.english)) await putJSON(c, f); } catch { job.failed++; }
        job.done++; tell();
      });
    }
    if (parts.voice && !inApp() && !job.stop) {
      Object.assign(job, { step: 'voice', done: 0, total: VOICE_FILES.length, part: 0 }); tell();
      const c = await caches.open(VOICE_CACHE);
      for (const f of VOICE_FILES) { if (job.stop) break; try { await putFile(c, `data/recite/${f}`); } catch { job.failed++; } job.done++; tell(); }
    }
    if (parts.recitation && !job.stop) {
      const { reciterId, scope } = parts.recitation;
      const { missing } = await recitationPlan(riwaya, reciterId, scope);
      Object.assign(job, { step: 'recitation', done: 0, total: missing.length, part: 0 }); tell();
      for (const s of missing) {
        if (job.stop) break;
        if (!navigator.onLine) { job.error = 'offline'; break; }
        job.s = s; job.part = 0; tell();
        try { await keepSurah(riwaya, reciterId, s, (x) => { job.part = x; tell(); }); }
        catch (e) { job.failed++; if (e?.name === 'QuotaExceededError' || /quota/i.test(e?.message || '')) { job.error = 'full'; break; } }
        job.done++; tell();
      }
    }
  } catch (e) {
    job.error = navigator.onLine ? (e?.name === 'QuotaExceededError' ? 'full' : 'failed') : 'offline';
  } finally {
    try { await lock?.release(); } catch { /* released already */ }
    job.running = false; job.s = 0; job.lastResult = { error: job.error, failed: job.failed, stopped: job.stop }; tell();
  }
}
