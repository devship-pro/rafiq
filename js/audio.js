import { tr } from './locale.js';
// Recitation audio. Passages and whole surahs play from one continuous full-surah recording, located by verse
// timings (data/audio), so nothing is cut between verses. The older verse-by-verse files from everyayah.com are the fallback.
import { loadSurah, loadTimings, surahName, RIWAYA, count } from './quran.js';
import { trimFrames, id3 } from './mp3.js';
import { takeSound, soundState, dropSound } from './media.js';

// id: verse files on everyayah.com (`only`: no verse files) · full: timings file of the continuous recording
export const RECITERS = {
  hafs: [
    { id: 'Husary_Muallim_128kbps', full: 'hafs-husary-muallim', name: tr("محمود خليل الحصري — المعلّم"), note: tr("تلاوة تعليمية بطيئة، مناسبة للحفظ") },
    { id: 'Husary_128kbps', full: 'hafs-husary', name: tr("محمود خليل الحصري — مرتّل") },
    { id: 'Minshawy_Murattal_128kbps', full: 'hafs-minshawi', name: tr("محمد صديق المنشاوي — مرتّل") },
    { id: 'Abdul_Basit_Murattal_192kbps', full: 'hafs-abdulbasit', name: tr("عبد الباسط عبد الصمد — مرتّل") },
    { id: 'Alafasy_128kbps', full: 'hafs-alafasy', name: tr("مشاري راشد العفاسي") },
  ],
  warsh: [
    { id: 'warsh/warsh_Abdul_Basit_128kbps', full: 'warsh-abdulbasit', name: tr("عبد الباسط عبد الصمد — رواية ورش") },
    { id: 'full/warsh-kazabri', full: 'warsh-kazabri', only: true, name: tr("عمر القزابري — رواية ورش") },
    { id: 'full/warsh-kouchi', full: 'warsh-kouchi', only: true, name: tr("العيون الكوشي — رواية ورش") },
    { id: 'full/warsh-husary', full: 'warsh-husary', only: true, name: tr("محمود خليل الحصري — رواية ورش"), note: tr("تسجيل قديم، جودة صوته أقل من غيره") },
    { id: 'warsh/warsh_yassin_al_jazaery_64kbps', full: 'warsh-yassin', name: tr("ياسين الجزائري — رواية ورش"), mapped: true },
    { id: 'warsh/warsh_ibrahim_aldosary_128kbps', full: 'warsh-dosari', name: tr("إبراهيم الدوسري — رواية ورش"), note: tr("جودة صوت هذا التسجيل أقل من غيره"), mapped: true },
  ],
};
export const reciterOf = (riwaya, id) => RECITERS[riwaya].find((r) => r.id === id) || RECITERS[riwaya][0];
const url = (rid, s, n) => `https://everyayah.com/data/${rid}/${String(s).padStart(3, '0')}${String(n).padStart(3, '0')}.mp3`;
const audioCache = async () => window.rafiqAudio || caches.open(AUDIO_CACHE);
const AUDIO_CACHE = 'rafiq-audio-v1';

async function filesFor(riwaya, rec, s, verses) {
  if (!(riwaya === 'warsh' && rec.mapped)) return verses.map((a) => ({ a, files: [a] }));
  const data = await loadSurah('warsh', s);
  let last = null;
  return verses.map((a) => {
    const h = Array.isArray(data[a - 1].h) ? data[a - 1].h : [data[a - 1].h, data[a - 1].h];
    const files = [];
    for (let i = h[0]; i <= h[1]; i++) if (i !== last) files.push(i);
    last = h[1];
    return { a, files };
  });
}

async function srcFor(u) {
  try {
    const c = await audioCache();
    const hit = await c.match(u);
    if (hit) return URL.createObjectURL(await hit.blob());
  } catch { /* no cache api */ }
  return u;
}

// ---------- continuous recordings ----------
const PAD = 0.1; // seconds before a verse: lets the decoder settle and keeps the first letter whole
/** {url, first, bps, v: [[start,end] in seconds]} of a surah in a continuous recording */
async function fullOf(rec, s) {
  const d = await loadTimings(rec.full);
  const [first, bps, deltas, own] = d.surahs[s - 1];
  const v = []; let t = 0;
  for (let i = 0; i < deltas.length; i += 2) { const a = t + deltas[i], b = a + deltas[i + 1]; v.push([a / 100, b / 100]); t = b; }
  return { url: own || `${d.base}${String(s).padStart(d.pad, '0')}.mp3`, first, bps, v };
}
/** where a range begins and ends; from verse 1 it includes the opening (isti'adha and basmala) */
const rangeStart = (f, a) => (a === 1 ? 0 : Math.max(0, f.v[a - 1][0] - PAD));
const rangeEnd = (f, a) => (a === f.v.length ? f.v[a - 1][1] + 1 : Math.min(f.v[a - 1][1] + PAD, f.v[a][0]));

const KEY_HEAD = 'https://audio.rafiq.invalid/';
const sliceKey = (rec, s, a1, a2) => `${KEY_HEAD}${rec.full}/${s}/${a1}-${a2}`;
const readKey = (key) => {
  const m = key.startsWith(KEY_HEAD) && key.slice(KEY_HEAD.length).match(/^([^/]+)\/(\d+)\/(\d+)-(\d+)$/);
  if (!m) return null;
  for (const riwaya of ['hafs', 'warsh']) { const rec = RECITERS[riwaya].find((r) => r.full === m[1]); if (rec) return { key, riwaya, rec, s: +m[2], a1: +m[3], a2: +m[4] }; }
  return null;
};
/** a saved part of the recording that contains the range */
async function savedSlice(rec, s, a1, a2) {
  try {
    const c = await audioCache();
    const fits = (await c.keys()).map((k) => readKey(k.url)).filter((x) => x && x.rec === rec && x.s === s && x.a1 <= a1 && x.a2 >= a2);
    const best = fits.sort((x, y) => x.a2 - x.a1 - (y.a2 - y.a1))[0];
    if (best) return { a1: best.a1, a2: best.a2, blob: await (await c.match(best.key)).blob() };
  } catch { /* no cache api */ }
  return null;
}
const bytesOf = (f, a1, a2) => [Math.floor(f.first + rangeStart(f, a1) * f.bps), Math.ceil(f.first + rangeEnd(f, a2) * f.bps)];
/** only the bytes of the range (the recordings have a constant bitrate), in pieces so a weak connection repeats little */
async function fetchSlice(f, a1, a2, onProgress) {
  const [from, to] = bytesOf(f, a1, a2), PIECE = 4 << 20, parts = [];
  let got = 0;
  for (let at = from; at <= to;) {
    const end = Math.min(to, at + PIECE - 1);
    let blob;
    for (let tries = 0; ; tries++) {
      try { blob = await fetchPiece(f.url, at, end, (n) => onProgress?.(Math.min(1, (got + n) / (to - from + 1)))); break; }
      catch (e) { if (!onProgress || tries >= 3 || e.message === 'range') throw e; await new Promise((r) => setTimeout(r, 1000 * 2 ** tries)); }
    }
    parts.push(blob); got += blob.size; at += blob.size;
    if (blob.size < PIECE) break; // the last piece, or the end of the recording
  }
  return new Blob(parts, { type: 'audio/mpeg' });
}
async function fetchPiece(u, from, to, onBytes) {
  const r = await fetch(u, { headers: { Range: `bytes=${from}-${to}` } });
  if (r.status !== 206) { r.body?.cancel(); throw new Error(r.status === 200 ? 'range' : 'net'); }
  if (!r.body) return r.blob();
  const parts = [], rd = r.body.getReader(); let got = 0;
  for (;;) { const { done, value } = await rd.read(); if (done) break; parts.push(value); got += value.length; onBytes(got); }
  const size = +r.headers.get('content-length');
  if (size && got !== size) throw new Error('net');
  return new Blob(parts, { type: 'audio/mpeg' });
}

// ---------- downloads ----------
/** length and size of a range before downloading it */
export async function rangeInfo(riwaya, reciterId, s, a1, a2) {
  const f = await fullOf(reciterOf(riwaya, reciterId), s), [x, y] = bytesOf(f, a1, a2);
  return { sec: rangeEnd(f, a2) - rangeStart(f, a1), bytes: y - x };
}
const running = new Map();
/** saves the range on the device (from a larger saved part when there is one); returns its MP3 file.
 *  stored is false when the browser had no room to keep it inside the app */
export function downloadPassage(riwaya, reciterId, s, a1, a2, onProgress) {
  const rec = reciterOf(riwaya, reciterId), key = sliceKey(rec, s, a1, a2);
  let job = running.get(key);
  if (!job) {
    job = { subs: new Set() };
    job.done = (async () => {
      const f = await fullOf(rec, s), [from, to] = bytesOf(f, a1, a2);
      const saved = await savedSlice(rec, s, a1, a2);
      const it = { key, riwaya, rec, s, a1, a2 };
      if (saved && saved.a1 === a1 && saved.a2 === a2) return { file: await toFile(it, saved.blob), stored: true };
      let blob;
      if (saved) { const base = bytesOf(f, saved.a1, saved.a2)[0]; blob = saved.blob.slice(from - base, to - base + 1, 'audio/mpeg'); }
      else blob = await fetchSlice(f, a1, a2, (x) => job.subs.forEach((g) => g(x)));
      const file = await toFile(it, blob);
      let stored = true;
      try {
        const c = await audioCache();
        await c.put(key, new Response(blob, { headers: { 'content-type': 'audio/mpeg', 'x-size': String(blob.size), 'x-sec': String(blob.size / f.bps), 'x-at': String(Date.now()) } }));
      } catch { stored = false; }
      return { file, stored };
    })().finally(() => running.delete(key));
    running.set(key, job);
  }
  if (onProgress) job.subs.add(onProgress);
  return job.done;
}
/** a whole surah of a reciter is kept on this device (as one saved part, or inside a larger one) */
export async function surahKept(riwaya, reciterId, s) {
  const rec = reciterOf(riwaya, reciterId);
  try {
    const n = count(riwaya, s);
    const c = await audioCache();
    return (await c.keys()).some((k) => { const x = readKey(k.url); return x && x.rec === rec && x.s === s && x.a1 <= 1 && x.a2 >= n; });
  } catch { return false; }
}
/** surahs of a reciter kept whole on this device */
export async function keptSurahs(riwaya, reciterId) {
  const rec = reciterOf(riwaya, reciterId), out = new Set();
  try { for (const k of await (await audioCache()).keys()) { const x = readKey(k.url); if (x && x.rec === rec && x.a1 <= 1 && x.a2 >= count(riwaya, x.s)) out.add(x.s); } } catch { /* no cache api */ }
  return out;
}
/** bytes of a whole surah in a reciter's continuous recording */
export async function surahBytes(riwaya, reciterId, s) {
  const n = count(riwaya, s);
  return (await rangeInfo(riwaya, reciterId, s, 1, n)).bytes;
}
/** keeps a whole surah on the device for listening without internet; the same saved part the Downloads page lists.
 *  Unlike downloadPassage it makes no MP3 file, so nothing heavy is built for every surah. */
export async function keepSurah(riwaya, reciterId, s, onProgress) {
  const rec = reciterOf(riwaya, reciterId);
  if (await surahKept(riwaya, reciterId, s)) return 0;
  const n = count(riwaya, s), f = await fullOf(rec, s);
  const blob = await fetchSlice(f, 1, n, onProgress);
  const c = await audioCache();
  await c.put(sliceKey(rec, s, 1, n), new Response(blob, { headers: { 'content-type': 'audio/mpeg', 'x-size': String(blob.size), 'x-sec': String(blob.size / f.bps), 'x-at': String(Date.now()) } }));
  return blob.size;
}
export const fileName = ({ s, a1, a2 }) => `${tr("سورة")} ${surahName(s)} - ${a1 === a2 ? `${tr("الآية")} ${a1}` : `${tr("من")} ${a1} ${tr("إلى")} ${a2}`}.mp3`;
/** a proper MP3 file: whole frames, with the surah, ayat and reciter as its title */
async function toFile(it, blob) {
  const sound = await trimFrames(blob), name = fileName(it);
  return new File([...id3({ TIT2: name.slice(0, -4), TPE1: it.rec.name.split(' — ')[0], TALB: `${tr("القرآن الكريم")} — ${RIWAYA[it.riwaya]}`, TRCK: it.s }), sound], name, { type: 'audio/mpeg' });
}
/** every part saved on this device, in mushaf order */
export async function listSaved() {
  try {
    const c = await audioCache(), out = [];
    for (const k of await c.keys()) {
      const it = readKey(k.url); if (!it) continue;
      const h = (await c.match(k)).headers;
      it.bytes = +h.get('x-size') || 0; it.sec = +h.get('x-sec') || 0;
      if (!it.bytes) try { const x = await rangeInfo(it.riwaya, it.rec.id, it.s, it.a1, it.a2); it.bytes = x.bytes; it.sec = x.sec; } catch { /* saved by an older version, timings not here */ }
      out.push(it);
    }
    return out.sort((x, y) => x.s - y.s || x.a1 - y.a1 || x.a2 - y.a2 || x.key.localeCompare(y.key));
  } catch { return []; }
}
export async function savedFile(key) {
  const c = await audioCache(), r = await c.match(key);
  return r ? toFile(readKey(key), await r.blob()) : null;
}
export async function deleteSaved(key) { await (await audioCache()).delete(key); }
const verseList = (a1, a2) => Array.from({ length: a2 - a1 + 1 }, (_, i) => a1 + i);
async function versesCached(riwaya, rec, s, verses) {
  if (rec.only) return false;
  try {
    const c = await audioCache();
    for (const n of (await filesFor(riwaya, rec, s, verses)).flatMap((i) => i.files)) if (!(await c.match(url(rec.id, s, n)))) return false;
    return true;
  } catch { return false; }
}
export async function isPassageCached(riwaya, reciterId, s, a1, a2) {
  const rec = reciterOf(riwaya, reciterId);
  return !!(await savedSlice(rec, s, a1, a2)) || versesCached(riwaya, rec, s, verseList(a1, a2));
}
const SHORT = 45; // seconds: short ranges are fetched whole, longer ones are streamed

class Player {
  constructor() {
    this.el = new Audio();
    this.el.preload = 'auto';
    this.state = 'idle';
    this.subs = new Set();
    this.cur = null; // {a, i}
    this.el.addEventListener('ended', () => (this.full ? this.#segEnd() : this.#next()));
    this.el.addEventListener('error', () => { if (this.state === 'idle') return; if (this.full && this.#toVerses()) return; this.#set(navigator.onLine ? 'error' : 'offline'); });
    this.el.addEventListener('timeupdate', () => this.#tick());
    this.el.addEventListener('seeked', () => this.#tick());
    // paused from outside: a call, or the headphones taken out
    this.el.addEventListener('pause', () => { if (this.full && this.state === 'playing' && this.el.paused && !this.el.ended) this.#set('paused'); });
    this.el.addEventListener('playing', () => { if (this.full || this.items) this.#set('playing'); });
    this.el.addEventListener('waiting', () => { if ((this.full || this.items) && this.state !== 'paused') this.#set('loading'); });
  }
  subscribe(fn) { this.subs.add(fn); return () => this.subs.delete(fn); }
  #set(st) { this.state = st; if (st === 'idle') dropSound(this); else soundState(this, st === 'playing' || st === 'loading' ? 'playing' : 'paused'); this.subs.forEach((f) => f(this)); }
  async play({ riwaya, reciter, s, verses, repeatEach = 1, repeatAll = 1, rate = 1, hold = false, onEnd, onLoop }) {
    this.stop(true);
    const rec = reciterOf(riwaya, reciter);
    this.opts = { s, rec, repeatEach: Math.max(1, repeatEach), repeatAll: Math.max(1, repeatAll), rate, hold, onEnd, onLoop };
    this.opts.riwaya = riwaya; this.opts.verses = verses;
    const token = this.token = Symbol('run');
    this.#take();
    this.pos = { item: 0, file: 0, each: 1, all: 1 };
    this.#set('loading');
    if (await this.#openFull(token) || token !== this.token) return;
    const items = await filesFor(riwaya, rec, s, verses);
    if (token !== this.token) return;
    if (rec.only) return this.#set(navigator.onLine ? 'error' : 'offline');
    this.items = items;
    this.#load();
  }
  #take() {
    const { s, rec, riwaya, verses: v } = this.opts;
    takeSound(this, { title: `${tr("سورة")} ${surahName(s)} ${v.length > 1 ? `${v[0]}–${v[v.length - 1]}` : v[0]}`, artist: rec.name.split(' — ')[0], album: RIWAYA[riwaya] }, { play: () => this.resume(), pause: () => this.pause() });
  }
  // ----- one continuous recording: the passage is a list of segments inside a single file -----
  async #openFull(token) {
    const { s, rec, verses, riwaya, repeatEach } = this.opts;
    const a1 = verses[0], a2 = verses[verses.length - 1];
    let f; try { f = await fullOf(rec, s); } catch { return false; }
    const saved = await savedSlice(rec, s, a1, a2);
    if (token !== this.token) return false;
    // offline with only the older verse files saved
    if (!saved && !navigator.onLine && await versesCached(riwaya, rec, s, verses)) return false;
    let src = f.url, base = 0;
    if (saved) { src = URL.createObjectURL(saved.blob); base = rangeStart(f, saved.a1); }
    else if (rangeEnd(f, a2) - rangeStart(f, a1) <= SHORT) {
      try { const b = await fetchSlice(f, a1, a2); src = URL.createObjectURL(b); base = rangeStart(f, a1); } catch { /* stream it instead */ }
    }
    if (token !== this.token) { if (src.startsWith('blob:')) URL.revokeObjectURL(src); return false; }
    const one = (x, y) => ({ a1: x, a2: y, t0: (x === y ? Math.max(0, f.v[x - 1][0] - PAD) : rangeStart(f, x)) - base, t1: rangeEnd(f, y) - base });
    this.full = { f, base, segs: repeatEach > 1 || verses.length === 1 ? verses.map((a) => one(a, a)) : [one(a1, a2)], end: false };
    this.cur = { a: a1, item: 0, each: 1, all: 1 };
    const el = this.el, at = this.full.segs[0].t0;
    el.src = src;
    el.playbackRate = this.opts.rate;
    if (at > 0.05) { if (el.readyState >= 1) el.currentTime = at; else el.addEventListener('loadedmetadata', () => { if (token === this.token && this.full) el.currentTime = at; }, { once: true }); }
    this.#start(token);
    this.subs.forEach((g) => g(this));
    return true;
  }
  // unreachable files are handled by the 'error' event; here only a browser that refuses to start sound by itself
  #start(token) { this.el.play().catch((e) => { if (token === this.token && e.name === 'NotAllowedError') this.#set('paused'); }); }
  /** the continuous recording cannot be reached: carry on from this verse with the verse files */
  #toVerses() {
    const { rec, riwaya, s, verses } = this.opts;
    const from = Math.max(0, verses.indexOf(this.cur?.a));
    clearTimeout(this.timer); this.full = null;
    if (rec.only || !navigator.onLine) return false;
    const token = this.token;
    filesFor(riwaya, rec, s, verses).then((items) => { if (token !== this.token) return; this.items = items; this.pos.item = from; this.pos.file = 0; this.#load(); }).catch(() => this.#set('error'));
    return true;
  }
  #tick() {
    const F = this.full; if (!F || this.el.seeking || !this.el.currentSrc) return;
    const t = this.el.currentTime, seg = F.segs[this.pos.item], hold = this.opts.hold && this.cur.a;
    if (t < seg.t0 - 1) return; // still moving to the start of the passage
    clearTimeout(this.timer);
    const left = ((hold ? rangeEnd(F.f, hold) - F.base : seg.t1) - t) / (this.el.playbackRate || 1);
    if (left <= 0.02) return this.#segEnd();
    let a = hold || seg.a1; if (!hold) while (a < seg.a2 && F.f.v[a][0] - F.base <= t + 0.05) a++;
    if (a !== this.cur.a) { this.cur = { a, item: this.pos.item, each: this.pos.each, all: this.pos.all }; this.subs.forEach((f) => f(this)); }
    // between the sparse timeupdate events, stop exactly at the end of the segment
    if (left < 0.4 && !this.el.paused) this.timer = setTimeout(() => this.#tick(), left * 1000);
  }
  #segEnd() {
    const F = this.full, p = this.pos, o = this.opts; if (!F) return;
    clearTimeout(this.timer);
    if (o.hold) {
      this.el.currentTime = Math.max(0, F.f.v[this.cur.a - 1][0] - PAD - F.base);
      if (this.el.paused) this.#start(this.token);
      return;
    }
    if (p.each < o.repeatEach) p.each++;
    else {
      p.each = 1;
      if (p.item + 1 < F.segs.length) p.item++;
      else if (p.all < o.repeatAll) { o.onLoop?.(p.all); if (this.full !== F) return; p.all++; p.item = 0; }
      else return this.#finish();
    }
    const seg = F.segs[p.item];
    this.cur = { a: seg.a1, item: p.item, each: p.each, all: p.all };
    const gap = seg.t0 - this.el.currentTime;
    if (this.el.ended || gap < -0.25 || gap > 1.5) this.el.currentTime = seg.t0; // otherwise the recording simply flows on
    if (this.el.paused) this.#start(this.token);
    this.subs.forEach((f) => f(this));
  }
  async #load() {
    const token = this.token;
    const it = this.items[this.pos.item];
    if (!it) return this.#finish();
    if (!it.files.length) { this.pos.item++; return this.#load(); }
    this.cur = { a: it.a, item: this.pos.item, each: this.pos.each, all: this.pos.all };
    const src = await srcFor(url(this.opts.rec.id, this.opts.s, it.files[this.pos.file]));
    if (token !== this.token) return;
    if (this.el.src.startsWith('blob:')) URL.revokeObjectURL(this.el.src);
    this.el.src = src;
    this.el.playbackRate = this.opts.rate;
    this.el.play().catch(() => { if (token === this.token) this.#set(navigator.onLine ? 'error' : 'offline'); });
    this.subs.forEach((f) => f(this));
  }
  #next() {
    if (!this.items) return;
    const it = this.items[this.pos.item];
    if (this.pos.file + 1 < it.files.length) { this.pos.file++; return this.#load(); }
    this.pos.file = 0;
    if (this.opts.hold) return this.#load();
    if (this.pos.each < this.opts.repeatEach) { this.pos.each++; return this.#load(); }
    this.pos.each = 1;
    if (this.pos.item + 1 < this.items.length) { this.pos.item++; return this.#load(); }
    if (this.pos.all < this.opts.repeatAll) { this.opts.onLoop?.(this.pos.all); this.pos.all++; this.pos.item = 0; return this.#load(); }
    this.#finish();
  }
  #finish() { const cb = this.opts?.onEnd; this.stop(); cb?.(); }
  pause() { if (this.state === 'playing' || this.state === 'loading') { this.el.pause(); this.#set('paused'); } }
  resume() { if (this.state !== 'paused') return; this.#take(); this.el.play().then(() => this.#set('playing')).catch(() => this.#set('error')); }
  toggle() { this.state === 'paused' ? this.resume() : this.pause(); }
  /** stay on the current verse and repeat it until this is turned off */
  setHold(on) { if (this.opts) { this.opts.hold = !!on; this.#tick(); } }
  setRate(r) { if (this.opts) this.opts.rate = r; this.el.playbackRate = r; }
  stop(silent) {
    this.token = null; this.full = null; clearTimeout(this.timer);
    this.el.pause();
    if (this.el.src.startsWith('blob:')) URL.revokeObjectURL(this.el.src);
    this.el.removeAttribute('src');
    this.items = null; this.cur = null;
    if (!silent) this.#set('idle'); else this.state = 'idle';
  }
}
export const player = new Player();
