// Verse-by-verse recitation audio from everyayah.com (needs internet unless downloaded for offline).
import { loadSurah } from './quran.js';

export const RECITERS = {
  hafs: [
    { id: 'Husary_Muallim_128kbps', name: 'محمود خليل الحصري — المعلّم', note: 'تلاوة تعليمية بطيئة، مناسبة للحفظ' },
    { id: 'Husary_128kbps', name: 'محمود خليل الحصري — مرتّل' },
    { id: 'Minshawy_Murattal_128kbps', name: 'محمد صديق المنشاوي — مرتّل' },
    { id: 'Abdul_Basit_Murattal_192kbps', name: 'عبد الباسط عبد الصمد — مرتّل' },
    { id: 'Alafasy_128kbps', name: 'مشاري راشد العفاسي' },
  ],
  warsh: [
    { id: 'warsh/warsh_Abdul_Basit_128kbps', name: 'عبد الباسط عبد الصمد — رواية ورش', note: 'مقسّمة على العدّ المدني الموافق لنص ورش' },
    { id: 'warsh/warsh_ibrahim_aldosary_128kbps', name: 'إبراهيم الدوسري — رواية ورش', note: 'ملفاته مقسّمة على العدّ الكوفي؛ قد يُسمع معها جزء من آية مجاورة', mapped: true },
    { id: 'warsh/warsh_yassin_al_jazaery_64kbps', name: 'ياسين الجزائري — رواية ورش', note: 'ملفاته مقسّمة على العدّ الكوفي؛ قد يُسمع معها جزء من آية مجاورة', mapped: true },
  ],
};
export const reciterOf = (riwaya, id) => RECITERS[riwaya].find((r) => r.id === id) || RECITERS[riwaya][0];
const url = (rid, s, n) => `https://everyayah.com/data/${rid}/${String(s).padStart(3, '0')}${String(n).padStart(3, '0')}.mp3`;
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
    const c = await caches.open(AUDIO_CACHE);
    const hit = await c.match(u);
    if (hit) return URL.createObjectURL(await hit.blob());
  } catch { /* no cache api */ }
  return u;
}

export async function downloadPassage(riwaya, reciterId, s, a1, a2, onProgress) {
  const rec = reciterOf(riwaya, reciterId);
  const verses = []; for (let a = a1; a <= a2; a++) verses.push(a);
  const items = await filesFor(riwaya, rec, s, verses);
  const urls = [...new Set(items.flatMap((i) => i.files).map((n) => url(rec.id, s, n)))];
  const c = await caches.open(AUDIO_CACHE);
  let done = 0;
  for (const u of urls) {
    if (!(await c.match(u))) { const r = await fetch(u, { mode: 'cors' }); if (!r.ok) throw new Error('net'); await c.put(u, r); }
    onProgress?.(++done / urls.length);
  }
  return urls.length;
}
export async function isPassageCached(riwaya, reciterId, s, a1, a2) {
  try {
    const rec = reciterOf(riwaya, reciterId);
    const verses = []; for (let a = a1; a <= a2; a++) verses.push(a);
    const items = await filesFor(riwaya, rec, s, verses);
    const c = await caches.open(AUDIO_CACHE);
    for (const n of items.flatMap((i) => i.files)) if (!(await c.match(url(rec.id, s, n)))) return false;
    return true;
  } catch { return false; }
}

class Player {
  constructor() {
    this.el = new Audio();
    this.el.preload = 'auto';
    this.state = 'idle';
    this.subs = new Set();
    this.cur = null; // {a, i}
    this.el.addEventListener('ended', () => this.#next());
    this.el.addEventListener('error', () => { if (this.state !== 'idle') this.#set('error'); });
    this.el.addEventListener('playing', () => this.#set('playing'));
    this.el.addEventListener('waiting', () => this.#set('loading'));
  }
  subscribe(fn) { this.subs.add(fn); return () => this.subs.delete(fn); }
  #set(st) { this.state = st; this.subs.forEach((f) => f(this)); }
  async play({ riwaya, reciter, s, verses, repeatEach = 1, repeatAll = 1, rate = 1, onEnd, onLoop }) {
    this.stop(true);
    const rec = reciterOf(riwaya, reciter);
    this.opts = { s, rec, repeatEach: Math.max(1, repeatEach), repeatAll: Math.max(1, repeatAll), rate, onEnd, onLoop };
    this.items = await filesFor(riwaya, rec, s, verses);
    this.pos = { item: 0, file: 0, each: 1, all: 1 };
    this.token = Symbol('run');
    this.#set('loading');
    this.#load();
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
    if (this.pos.each < this.opts.repeatEach) { this.pos.each++; return this.#load(); }
    this.pos.each = 1;
    if (this.pos.item + 1 < this.items.length) { this.pos.item++; return this.#load(); }
    if (this.pos.all < this.opts.repeatAll) { this.opts.onLoop?.(this.pos.all); this.pos.all++; this.pos.item = 0; return this.#load(); }
    this.#finish();
  }
  #finish() { const cb = this.opts?.onEnd; this.stop(); cb?.(); }
  pause() { if (this.state === 'playing' || this.state === 'loading') { this.el.pause(); this.#set('paused'); } }
  resume() { if (this.state === 'paused') this.el.play().then(() => this.#set('playing')).catch(() => this.#set('error')); }
  toggle() { this.state === 'paused' ? this.resume() : this.pause(); }
  setRate(r) { if (this.opts) this.opts.rate = r; this.el.playbackRate = r; }
  stop(silent) {
    this.token = null;
    this.el.pause();
    if (this.el.src.startsWith('blob:')) URL.revokeObjectURL(this.el.src);
    this.el.removeAttribute('src');
    this.items = null; this.cur = null;
    if (!silent) this.#set('idle'); else this.state = 'idle';
  }
}
export const player = new Player();
