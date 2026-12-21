// Search across the Quran: surah names (forgiving spelling), references (2:255, «البقرة 255», page 50, juz 30),
// the Arabic text with or without vowel marks, and the English translation.
// The Arabic is searched in the reader's own narration. Hafs also has a plain spelling of each word (field e);
// Warsh is matched on its own text, with a looser comparison that ignores long-vowel letters for spelling such as الصلوة / الصلاة.
import { getMeta, loadSurah, count, juzRanges } from './quran.js';
import { loadAbout, loadEnglish } from './english.js';

// ---------- Arabic ----------
/** letters only: no vowel marks, one form of alef, hamza dropped, ة → ه */
export const arNorm = (t) => t.normalize('NFC')
  .replace(/\u0670/g, 'ا').replace(/\u06E5/g, 'و').replace(/[\u06E6\u06E7]/g, 'ي')
  .replace(/[\u0610-\u061A\u064B-\u065F\u06D6-\u06ED\u08D3-\u08FF\u0640]/g, '')
  .replace(/[ٱأإآ]/g, 'ا').replace(/[ىےۍ]/g, 'ي').replace(/ة/g, 'ه').replace(/ؤ/g, 'و').replace(/ئ/g, 'ي').replace(/ء/g, '')
  .replace(/[^\u0621-\u064A]/g, '');
/** consonants only, for spellings that differ in long vowels */
const skel = (w) => w.replace(/لل/g, 'ل').replace(/ت$/, 'ه').replace(/[اوي]/g, '');
const AR_LETTER = /[\u0621-\u064A]/;
export const isArabic = (q) => AR_LETTER.test(q);
const digits = (q) => q.replace(/[٠-٩]/g, (d) => '٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/[۰-۹]/g, (d) => '۰۱۲۳۴۵۶۷۸۹'.indexOf(d));
const PREFIX = /^(?:[وف]?[بلك]?(?:ال)?|[وف]?لل)$/;

/** how a word answers a query word: 3 the word itself (with و ف ب ل ك ال in front), 2 part of the word, 1 same consonants, 0 no */
function arLevel(word, tok, tokSkel) {
  if (!word) return 0;
  const i = word.indexOf(tok);
  if (i >= 0) return word.endsWith(tok) && PREFIX.test(word.slice(0, i)) ? 3 : 2;
  if (tokSkel.length >= 3 && skel(word).includes(tokSkel)) return 1;
  return 0;
}

// ---------- English ----------
/** lower case without accents, one character for one character, so places found in it are places in the original */
const enFold = (t) => { let o = ''; for (const c of t) { const f = c.normalize('NFD')[0].toLowerCase(); o += f.length === c.length ? f : c; } return o.replace(/[’‘]/g, "'"); };
const enTokens = (q) => enFold(q).split(/[^a-z0-9']+/).map((x) => x.replace(/^'+|'+$/g, '')).filter((x) => x.length >= 2);
const STOP = new Set(['the', 'a', 'an', 'of', 'and', 'to', 'in', 'is', 'on', 'for', 'with', 'by', 'at', 'it', 'be', 'or', 'as']);
/** the meaningful words of a query, and their stems: patience → patien, forgive → forgi */
const enQuery = (q) => { const all = enTokens(q); const kept = all.filter((w) => !STOP.has(w)); return (kept.length ? kept : all); };
const stem = (w) => (w.length >= 5 ? w.slice(0, Math.max(4, w.length - 2)) : w);
const reEsc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

// ---------- surah names ----------
const latinKey = (t) => {
  let k = enFold(t).replace(/['`ʿʾ‘’]/g, '').trim();
  k = k.replace(/^(?:surah|surat|sura|soorah|suret)\s+/, '');
  k = k.replace(/^(?:aal|al|an|ar|as|ash|at|ad|adh|az|ath)[\s-]+/, '');
  k = k.replace(/[^a-z]/g, '').replace(/(.)\1+/g, '$1');
  return k.replace(/ou/g, 'u').replace(/oo/g, 'u').replace(/ee/g, 'i').replace(/au/g, 'aw').replace(/ph/g, 'f').replace(/h$/, '');
};
const arNameKey = (t) => arNorm(t.replace(/^\s*سور[ةه]\s+/, '')).replace(/^ال/, '');
function lev(a, b) {
  if (Math.abs(a.length - b.length) > 2) return 9;
  let prev = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const cur = [i];
    for (let j = 1; j <= b.length; j++) cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    prev = cur;
  }
  return prev[b.length];
}

/** surahs whose name answers q, best first: [{n, score}] */
export async function findSurahs(q) {
  const meta = getMeta();
  const about = await loadAbout().catch(() => null);
  const t = digits(q).trim();
  if (!t) return [];
  if (/^\d+$/.test(t)) { const n = +t; return n >= 1 && n <= 114 ? [{ n, score: 100 }] : []; }
  const out = [];
  if (isArabic(t)) {
    const k = arNameKey(t);
    if (!k) return [];
    for (const s of meta.surahs) {
      const name = arNameKey(s.ar);
      const score = name === k ? 90 : name.startsWith(k) ? 70 : name.includes(k) ? 50 : (k.length >= 3 && lev(k, name) <= 1) ? 30 : 0;
      if (score) out.push({ n: s.n, score });
    }
  } else {
    const k = latinKey(t);
    const words = enTokens(t).filter((w) => !['the', 'surah', 'sura', 'surat'].includes(w));
    if (k.length < 2 || !/[aeiouy]/.test(k)) return [];
    for (const s of meta.surahs) {
      const name = latinKey(s.en);
      let score = name === k ? 90 : name.startsWith(k) ? 70 : (k.length >= 3 && name.includes(k)) ? 50 : 0;
      if (!score && k.length >= 4) { const d = lev(k, name); if (d <= (k.length >= 6 ? 2 : 1)) score = 40 - d * 5; }
      if (!score && about?.names[s.n - 1] && words.length) {
        const meaning = enFold(about.names[s.n - 1]);
        if (words.every((w) => new RegExp(`\\b${reEsc(w)}`).test(meaning))) score = 45;
      }
      if (score) out.push({ n: s.n, score });
    }
  }
  return out.sort((a, b) => b.score - a.score || a.n - b.n);
}

// ---------- references ----------
/** places a query points to: [{kind:'verse'|'surah'|'page'|'juz', s, a, n}] */
export async function findPlaces(q, riwaya) {
  const t = digits(q).trim().replace(/\s+/g, ' ');
  const out = [];
  const verse = (s, a) => { if (s >= 1 && s <= 114 && a >= 1 && a <= count(riwaya, s)) out.push({ kind: 'verse', s, a }); };
  let m;
  if ((m = /^(\d{1,3})\s*[:：.,/\-\s]\s*(\d{1,3})$/.exec(t))) verse(+m[1], +m[2]);
  else if ((m = /^(?:juz'?|jozz?|joz|part|para|parah|hizb?|جزء|الجزء|ج)\.?\s*(\d{1,2})$/i.exec(t))) { if (+m[1] >= 1 && +m[1] <= 30) out.push({ kind: 'juz', n: +m[1] }); }
  else if ((m = /^(?:page|pg|p|صفحة|صفحه|الصفحة|الصفحه|ص)\.?\s*(\d{1,3})$/i.exec(t))) { const p = await pagePlace(riwaya, +m[1]); if (p) out.push(p); }
  else if ((m = /^(\d{1,3})$/.exec(t))) {
    const n = +m[1];
    if (n >= 1 && n <= 30) out.push({ kind: 'juz', n });
    const p = await pagePlace(riwaya, n); if (p) out.push(p);
  } else if ((m = /^(.+?)\s*[: ]\s*(\d{1,3})$/.exec(t))) {
    const best = (await findSurahs(m[1]))[0];
    if (best && best.score >= 40) verse(best.n, +m[2]);
  }
  return out;
}

/** the first verse on page n of the narration's mushaf */
async function pagePlace(riwaya, n) {
  const meta = getMeta();
  const total = meta.pages?.[riwaya === 'warsh' ? 'warsh' : 'hafs'] || 604;
  if (n < 1 || n > total) return null;
  const key = riwaya === 'warsh' ? 'w' : 'h';
  for (const s of meta.surahs) {
    const [p1, p2] = s[key].p;
    if (n < p1 || n > p2) continue;
    const verses = await loadSurah(riwaya, s.n);
    const i = verses.findIndex((v) => v.p >= n || (v.pe ?? v.p) >= n);
    if (i >= 0) return { kind: 'page', n, s: s.n, a: i + 1 };
  }
  return null;
}
export const juzPlace = (riwaya, n) => { const j = juzRanges(riwaya)[n - 1]; return j?.parts[0] ? { s: j.parts[0][0], a: j.parts[0][1] } : null; };

// ---------- the text ----------
const index = new Map();   // riwaya → Promise<[{s, a, t, w:[norm words], e:[plain words]|null, h:[Hafs verses]}]>
const english = new Map(); // surah → [[text, notes]]

async function inBatches(n, fn, onProgress) {
  let done = 0, next = 1;
  const worker = async () => { while (next <= n) { const s = next++; await fn(s); onProgress?.(++done / n); } };
  await Promise.all(Array.from({ length: 8 }, worker));
}

function loadIndex(riwaya, onProgress) {
  if (index.has(riwaya)) return index.get(riwaya);
  const p = (async () => {
    const all = [];
    await inBatches(114, async (s) => {
      const verses = await loadSurah(riwaya, s);
      all[s] = verses.map((v, i) => {
        const shown = v.t.split(/\s+/).filter(Boolean);
        const w = shown.map(arNorm);
        // Hafs only: the plain spelling, lined up with the printed words that have letters
        let e = null;
        if (v.e) {
          const plainWords = v.e.split(/\s+/).map(arNorm), letters = w.filter(Boolean);
          if (plainWords.length === letters.length) { let k = 0; e = w.map((x) => (x ? plainWords[k++] : '')); }
        }
        const h = v.h == null ? [i + 1] : Array.isArray(v.h) ? range(v.h[0], v.h[1]) : [v.h];
        return { s, a: i + 1, t: v.t, w, e, h };
      });
    }, onProgress);
    return all.slice(1).flat();
  })();
  index.set(riwaya, p);
  p.catch(() => index.delete(riwaya));
  return p;
}
const range = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);

async function loadAllEnglish(onProgress) {
  await inBatches(114, async (s) => { if (!english.has(s)) english.set(s, await loadEnglish(s)); }, onProgress);
}
/** the translation of a verse of the narration, with the note markers taken out */
export const englishOf = (v) => v.h.map((h) => (english.get(v.s)?.[h - 1]?.[0] || '').replace(/\s*\[\d+\]/g, '')).join(' ');

/**
 * verses that answer q: {lang, results:[{v, level, marks}], total}
 * level 3: the words themselves, 2: other forms of them, 1: a looser spelling match.
 * marks: for Arabic, indexes of the printed words that matched; for English, [start, end] places in englishOf(v).
 */
export async function findVerses(q, riwaya, onProgress, { withEnglish = false } = {}) {
  const ar = isArabic(q);
  if (ar) {
    const toks = q.split(/\s+/).map(arNorm).filter(Boolean);
    if (!toks.length || toks.join('').length < 2) return null;
    const verses = await loadIndex(riwaya, withEnglish ? (x) => onProgress?.(x / 2) : onProgress);
    if (withEnglish) await loadAllEnglish((x) => onProgress?.(0.5 + x / 2)).catch(() => {});
    const sk = toks.map(skel);
    const phrase = toks.join(' ');
    const results = [];
    for (const v of verses) {
      let level = 3; const marks = new Set();
      for (let k = 0; k < toks.length && level; k++) {
        let best = 0;
        v.w.forEach((w, j) => {
          const l = Math.max(arLevel(w, toks[k], sk[k]), v.e ? arLevel(v.e[j], toks[k], sk[k]) : 0);
          if (l) { marks.add(j); best = Math.max(best, l); }
        });
        level = Math.min(level, best);
      }
      if (!level) continue;
      // a phrase of several words: the words side by side count as the words themselves
      if (toks.length > 1 && level < 3) {
        const joined = v.w.filter(Boolean).join(' '), plainJoined = v.e ? v.e.filter(Boolean).join(' ') : '';
        if (joined.includes(phrase) || plainJoined.includes(phrase)) level = 3;
      }
      results.push({ v, level, marks: [...marks] });
    }
    return { lang: 'ar', results };
  }
  const toks = enQuery(q);
  if (!toks.length || toks.join('').length < 3) return null;
  const verses = await loadIndex(riwaya, (x) => onProgress?.(x / 2));
  await loadAllEnglish((x) => onProgress?.(0.5 + x / 2));
  const whole = toks.map((t) => new RegExp(`\\b${reEsc(t)}\\b`, 'g'));
  const start = toks.map((t) => new RegExp(`\\b${reEsc(stem(t))}[a-z']*`, 'g'));
  const results = [];
  let lastKey = '';
  for (const v of verses) {
    const text = englishOf(v);
    if (!text) continue;
    // Warsh verses that share one Hafs verse share its translation: list it once, at the first of them
    const key = `${v.s}:${v.h.join()}`; if (key === lastKey) continue; lastKey = key;
    const f = enFold(text);
    let level = 3; const marks = [];
    for (let k = 0; k < toks.length && level; k++) {
      let best = 0;
      for (const m of f.matchAll(whole[k])) { marks.push([m.index, m.index + m[0].length]); best = 3; }
      if (!best) for (const m of f.matchAll(start[k])) { marks.push([m.index, m.index + m[0].length]); best = 2; }
      level = Math.min(level, best);
    }
    if (level) results.push({ v, level, marks: marks.sort((a, b) => a[0] - b[0]), text });
  }
  return { lang: 'en', results };
}
