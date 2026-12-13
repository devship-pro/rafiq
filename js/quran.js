import { tr, lang } from './locale.js';
// Verified Quran data access. Text never mixes narrations: every call takes the riwaya explicitly.
let meta;
const cache = new Map();

export async function loadMeta() {
  meta = await (await fetch('data/meta.json')).json();
  return meta;
}
export const getMeta = () => meta;
export const surah = (n) => meta.surahs[n - 1];
export const count = (riwaya, s) => meta.surahs[s - 1][riwaya === 'warsh' ? 'w' : 'h'].c;
export const surahLines = (riwaya, s) => meta.surahs[s - 1][riwaya === 'warsh' ? 'w' : 'h'].ln;
export const totalVerses = (riwaya) => meta.surahs.reduce((a, x) => a + x[riwaya === 'warsh' ? 'w' : 'h'].c, 0);
export const surahName = (n) => meta.surahs[n - 1][lang === 'ar' ? 'ar' : 'en'];
export const RIWAYA = { hafs: tr("حفص عن عاصم"), warsh: tr("ورش عن نافع") };

const pad = (n) => String(n).padStart(3, '0');
async function getJSON(url) {
  if (cache.has(url)) return cache.get(url);
  const p = fetch(url).catch(() => { throw new Error('net'); }).then((r) => { if (!r.ok) throw new Error('net'); return r.json(); });
  cache.set(url, p);
  try { return await p; } catch (e) { cache.delete(url); throw e; }
}
/** verses of a surah for a riwaya: [{t,p,pe,l,le,j,(h for warsh)}] 1-indexed by position+1 */
export const loadSurah = (riwaya, s) => getJSON(`data/${riwaya === 'warsh' ? 'warsh' : 'hafs'}/${pad(s)}.json`);
/** Precomputed reference pairs for each riwaya, indexed by surah and ayah (zero-based). */
/** verse timings of a continuous full-surah recording */
export const loadTimings = id => getJSON(`data/audio/${id}.json`);
export const loadPairs = riwaya => getJSON(`data/pairs-${riwaya === 'warsh' ? 'warsh' : 'hafs'}.json`);
/** التفسير الميسر, Hafs (Kufi) numbering */
export const loadTafsir = (s) => getJSON(`data/tafsir/${pad(s)}.json`);

/** Hafs verse numbers whose tafsir covers verse a of surah s in the given riwaya */
export async function hafsVersesFor(riwaya, s, a) {
  if (riwaya !== 'warsh') return [a];
  const v = (await loadSurah('warsh', s))[a - 1];
  const h = Array.isArray(v.h) ? v.h : [v.h, v.h];
  const out = []; for (let i = h[0]; i <= h[1]; i++) out.push(i);
  return out;
}

export function juzOf(riwaya, s, a) {
  const starts = meta.juz[riwaya === 'warsh' ? 'warsh' : 'hafs'];
  let j = 1;
  for (let i = 0; i < starts.length; i++) { const [js, ja] = starts[i]; if (s > js || (s === js && a >= ja)) j = i + 1; }
  return j;
}
/** verse ranges per juz: [{j, parts:[[s,a1,a2],...], total}] */
export function juzRanges(riwaya) {
  const starts = meta.juz[riwaya === 'warsh' ? 'warsh' : 'hafs'];
  const out = [];
  for (let i = 0; i < 30; i++) {
    const [s1, a1] = starts[i];
    const [s2, a2] = i < 29 ? starts[i + 1] : [115, 1];
    const parts = []; let total = 0;
    for (let s = s1; s <= Math.min(s2, 114); s++) {
      const from = s === s1 ? a1 : 1;
      const to = s === s2 ? a2 - 1 : count(riwaya, s);
      if (to >= from) { parts.push([s, from, to]); total += to - from + 1; }
    }
    out.push({ j: i + 1, parts, total });
  }
  return out;
}

// mushaf line geometry (15 lines a page)
const gl = (p, l) => (p - 1) * 15 + l;
export const linesOf = (verses, a1, a2) => gl(verses[a2 - 1].pe ?? verses[a2 - 1].p, verses[a2 - 1].le) - gl(verses[a1 - 1].p, verses[a1 - 1].l) + 1;

// Arabic helpers
export const plain = (t) => t.replace(/[ؐ-ًؚ-ٰٟۖ-ۭ࣓-ࣿـ]/g, '');
export const fold = (t) => plain(t).replace(/[\u00c0-\u024f\u1e00-\u1eff]/g, c => c.normalize('NFD')[0]).replace(/[ٱأإآ]/g, 'ا').replace(/[ىےۍ]/g, 'ي').replace(/ة/g, 'ه').replace(/ؤ/g, 'و').replace(/ئ/g, 'ي').replace(/ء/g, '').toLowerCase().trim();
const AR = '٠١٢٣٤٥٦٧٨٩';
export const arNum = (n) => String(n).replace(/\d/g, (d) => AR[d]);
/** quran-font words of a verse (keeps waqf marks attached to their word) */
export const words = (t) => t.split(/\s+/).filter(Boolean);

/** Surahs in a memorisation order */
export function surahOrder(order) {
  const a = Array.from({ length: 114 }, (_, i) => i + 1);
  return order === 'desc' ? a.reverse() : a;
}

export async function searchSurahs(q) {
  const f = fold(q);
  if (!f) return meta.surahs;
  const n = parseInt(q, 10);
  return meta.surahs.filter((s) => fold(s.ar).includes(f) || fold(s.en).includes(f) || s.n === n);
}
