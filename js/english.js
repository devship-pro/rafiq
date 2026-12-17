// English reading data: a translation of the meanings, and word-by-word meanings for learners.
// Both sources follow the Hafs reading. For Warsh, verses are grouped with the Hafs verses they cover and every
// word carries the place of its Hafs word, with a mark where Warsh reads it differently (see tools/build-english.mjs).
// Texts are shown exactly as published; only the note markers [1] become buttons.
import { fetchJSON } from './net.js';
import { esc } from './ui.js';
import { loadSurah, words } from './quran.js';

const pad = (n) => String(n).padStart(3, '0');
const cache = new Map();
const get = (url) => {
  if (!cache.has(url)) cache.set(url, fetchJSON(url).catch((e) => { cache.delete(url); throw e; }));
  return cache.get(url);
};

export const TRANSLATION = { name: 'Rowwad Translation Center', site: 'QuranEnc.com', url: 'https://quranenc.com/en/browse/english_rwwad' };
export const WORDS = { name: 'Quranic Arabic Corpus', url: 'https://corpus.quran.com' };
/** {version, names: English meaning of each surah name} */
export const loadAbout = () => get('data/en/about.json');
/** [[translation, notes?]] in Hafs numbering */
export const loadEnglish = (s) => get(`data/en/${pad(s)}.json`);
export const loadDict = () => get('data/words/dict.json');

/** rows of verses that share one translation: [{verses:[a..], hafs:[h..]}] */
export async function rows(riwaya, s) {
  const verses = await loadSurah(riwaya, s);
  if (riwaya !== 'warsh') return verses.map((_, i) => ({ verses: [i + 1], hafs: [i + 1] }));
  const out = [];
  verses.forEach((v, i) => {
    const [h1, h2] = Array.isArray(v.h) ? v.h : [v.h, v.h];
    const hs = []; for (let h = h1; h <= h2; h++) hs.push(h);
    const last = out[out.length - 1];
    if (last && hs.some((h) => last.hafs.includes(h))) { last.verses.push(i + 1); for (const h of hs) if (!last.hafs.includes(h)) last.hafs.push(h); }
    else out.push({ verses: [i + 1], hafs: hs });
  });
  return out;
}

/** translation of Hafs verse h with its notes as buttons: {html, notes:[{n, html}]} */
export function translationHTML(entry, key) {
  const [text, notes = ''] = entry;
  const list = notes.split(/\n\s*(?=\[\d+\])/).map((x) => x.trim()).filter(Boolean).map((x) => {
    const m = /^\[(\d+)\]\s*([\s\S]*)$/.exec(x);
    return m ? { n: m[1], html: esc(m[2]) } : { n: '', html: esc(x) };
  });
  const html = esc(text).replace(/\[(\d+)\]/g, (_, n) => `<button class="fn" data-fn="${key}:${n}" aria-label="Note ${n}">${n}</button>`);
  return { html, notes: list };
}

/** the printed words of a verse with their meanings: [{t, w: corpus word or null, more: shares the previous word's meaning, differs}] */
export async function verseWords(riwaya, s, a) {
  const [verses, hafs] = await Promise.all([loadSurah(riwaya, s), get(`data/words/${pad(s)}.json`)]);
  const place = riwaya === 'warsh' ? await get(`data/words/warsh/${pad(s)}.json`) : null;
  const refs = place ? place.v[a - 1] : hafs.v[a - 1];
  const differs = new Set(place ? place.d[a - 1] : []);
  let prev = null;
  return words(verses[a - 1].t).map((t, j) => {
    const r = refs[j];
    if (r === -1 || r === undefined) { prev = null; return { t, w: null }; }
    const ids = Array.isArray(r) ? Array.from({ length: r[1] }, (_, k) => r[0] + k) : [r];
    const key = ids.join();
    const item = { t, ids, w: ids.map((i) => hafs.w[i]), more: prev === key, differs: differs.has(j) };
    prev = key;
    return item;
  });
}

export const TYPES = {
  n: ['اسم', 'Noun', 'Nom'], pn: ['اسم علم', 'Proper noun', 'Nom propre'], a: ['صفة', 'Adjective', 'Adjectif'],
  vp: ['فعل ماضٍ', 'Verb (past)', 'Verbe (passé)'], vi: ['فعل مضارع', 'Verb (present or future)', 'Verbe (présent ou futur)'], vc: ['فعل أمر', 'Verb (command)', 'Verbe (impératif)'],
  pr: ['ضمير أو اسم إشارة أو موصول', 'Pronoun', 'Pronom'], p: ['حرف', 'Particle', 'Particule'], l: ['حروف مقطعة', 'Disjoined letters', 'Lettres isolées'],
};
