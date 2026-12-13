import { tr } from './locale.js';
// Plays the downloaded parts one after another, on any page and with the screen off.
// Everything comes from the device. The next part is made ready in advance, so moving on needs no waiting
// (a locked phone does not let a page start sound again after a pause of its own).
import { listSaved, savedFile } from './audio.js';
import { surahName, RIWAYA } from './quran.js';
import { takeSound, soundState, soundPosition, dropSound } from './media.js';

const PREF = 'rafiq-player';
let pref = {}; try { pref = JSON.parse(localStorage.getItem(PREF)) || {}; } catch { /* default */ }

class Library {
  constructor() {
    this.el = new Audio(); this.el.preload = 'auto';
    this.queue = []; this.i = -1; this.urls = new Map(); this.subs = new Set(); this.state = 'idle';
    this.mode = ['next', 'all', 'one'].includes(pref.mode) ? pref.mode : 'all';
    this.rate = [0.75, 1, 1.25].includes(pref.rate) ? pref.rate : 1;
    const el = this.el;
    el.addEventListener('ended', () => this.#ended());
    el.addEventListener('playing', () => this.#set('playing'));
    el.addEventListener('pause', () => { if (!el.ended && this.state === 'playing') this.#set('paused'); });
    el.addEventListener('error', () => { if (el.getAttribute('src')) this.#set('error'); });
    for (const e of ['loadedmetadata', 'seeked', 'ratechange', 'playing']) el.addEventListener(e, () => this.#position());
  }
  subscribe(fn) { this.subs.add(fn); return () => this.subs.delete(fn); }
  get cur() { return this.queue[this.i] || null; }
  #set(st) { this.state = st; soundState(this, st === 'playing' ? 'playing' : 'paused'); this.subs.forEach((f) => f(this)); }
  #position() { soundPosition(this, this.el.duration, this.el.currentTime, this.el.playbackRate); }
  #save() { try { localStorage.setItem(PREF, JSON.stringify({ mode: this.mode, rate: this.rate })); } catch { /* not important */ } this.subs.forEach((f) => f(this)); }
  setMode(m) { this.mode = m; this.#save(); }
  setRate(r) { this.rate = r; this.el.playbackRate = r; this.#save(); }

  /** play the list from item i */
  async play(list, i = 0) { this.queue = list.slice(); await this.#go(i); }
  async #url(it) {
    if (!this.urls.has(it.key)) {
      const f = await savedFile(it.key);
      if (!f) return null;
      if (!this.urls.has(it.key)) this.urls.set(it.key, URL.createObjectURL(f));
    }
    return this.urls.get(it.key);
  }
  async #go(i) {
    const it = this.queue[i]; if (!it) return;
    const run = this.run = Symbol('run');
    this.i = i;
    let u = this.urls.get(it.key);
    if (!u) { this.#set('loading'); u = await this.#url(it).catch(() => null); if (run !== this.run) return; }
    if (!u) return this.#set('error');
    this.el.src = u;
    this.el.playbackRate = this.el.defaultPlaybackRate = this.rate;
    this.#start();
    this.subs.forEach((f) => f(this));
    // keep only this part and its neighbours ready
    const n = this.queue.length, near = [this.queue[(i + 1) % n], it, this.queue[(i - 1 + n) % n]];
    for (const [k, x] of this.urls) if (!near.some((y) => y.key === k)) { URL.revokeObjectURL(x); this.urls.delete(k); }
    for (const y of near) this.#url(y).catch(() => {});
  }
  #start() {
    const it = this.cur, run = this.run;
    takeSound(this, { title: `${tr("سورة")} ${surahName(it.s)} ${it.a1 === it.a2 ? it.a1 : `${it.a1}–${it.a2}`}`, artist: it.rec.name.split(' — ')[0], album: RIWAYA[it.riwaya] },
      { play: () => this.resume(), pause: () => this.pause(), next: () => this.next(), prev: () => this.prev(), seek: (t) => this.seek(t) });
    this.el.play().catch((e) => { if (run === this.run && e.name !== 'AbortError') this.#set(e.name === 'NotAllowedError' ? 'paused' : 'error'); });
  }
  #ended() {
    if (this.mode === 'one' || (this.mode === 'all' && this.queue.length === 1)) { this.el.currentTime = 0; return this.#start(); }
    if (this.i + 1 < this.queue.length) return this.#go(this.i + 1);
    if (this.mode === 'all') return this.#go(0);
    this.el.currentTime = 0; this.#set('paused');
  }
  next() { if (this.queue.length) this.#go((this.i + 1) % this.queue.length); }
  prev() { if (this.el.currentTime > 4 || this.queue.length < 2) this.seek(0); else this.#go((this.i - 1 + this.queue.length) % this.queue.length); }
  seek(t) { if (this.cur) this.el.currentTime = Math.max(0, Math.min(t, this.el.duration || t)); }
  pause() { this.el.pause(); if (this.state === 'playing' || this.state === 'loading') { this.run = null; this.#set('paused'); } }
  resume() { if (!this.cur) return; if (!this.el.getAttribute('src') || this.state === 'error') this.#go(this.i); else { this.run = Symbol('run'); this.#start(); } }
  toggle() { this.state === 'playing' ? this.pause() : this.resume(); }
  close() {
    this.run = null; this.el.pause(); this.el.removeAttribute('src'); this.queue = []; this.i = -1;
    for (const u of this.urls.values()) URL.revokeObjectURL(u);
    this.urls.clear(); dropSound(this); this.#set('idle');
  }
  /** after a deletion: forget the parts that are gone */
  async refresh() {
    if (!this.cur) return;
    const keys = new Set((await listSaved()).map((x) => x.key)), now = this.cur?.key;
    if (!keys.has(now)) return this.close();
    this.queue = this.queue.filter((x) => keys.has(x.key)); this.i = this.queue.findIndex((x) => x.key === now);
    this.subs.forEach((f) => f(this));
  }
}
export const library = new Library();
