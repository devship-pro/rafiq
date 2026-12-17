// Builds the English reading data (run: node tools/build-english.mjs). Raw files are expected in tools/raw/en.
//  - Translation and its notes: Rowwad Translation Center, from QuranEnc.com (text is kept exactly as published)
//  - Word meanings, transliteration, word type and root: Quranic Arabic Corpus (corpus.quran.com), kept as published
// Both follow the Hafs reading. For Warsh only the place of each word is computed (data/words/warsh); where the
// two readings write a word differently it is marked, so the app never presents a Hafs meaning as a Warsh one.
import fs from 'node:fs';
import path from 'node:path';
import { readsDifferently } from './reading-diff.mjs';
const root = path.resolve(import.meta.dirname, '..');
const raw = (f) => fs.readFileSync(path.join(root, 'tools/raw/en', f), 'utf8').replace(/\r/g, '');
const data = (f) => JSON.parse(fs.readFileSync(path.join(root, 'data', f), 'utf8'));
const out = (f, d) => { const p = path.join(root, 'data', f); fs.mkdirSync(path.dirname(p), { recursive: true }); fs.writeFileSync(p, JSON.stringify(d)); };
const pad = (n) => String(n).padStart(3, '0');
const must = (ok, msg) => { if (!ok) throw new Error(msg); };
const lines = (f) => { const a = raw(f).split('\n'); if (!a.at(-1).trim()) a.pop(); return a; };

// ---------- translation ----------
const rw = JSON.parse(raw('rwwad.json'));
const names = JSON.parse(raw('chapters.json'));
let verses = 0, noted = 0;
rw.surahs.forEach((list, i) => {
  const s = i + 1;
  must(list.length === data(`hafs/${pad(s)}.json`).length, 'translation count ' + s);
  out(`en/${pad(s)}.json`, list.map((x, k) => {
    must(+x.sura === s && +x.aya === k + 1 && x.translation.trim(), `translation order ${s}:${k + 1}`);
    const used = [...x.translation.matchAll(/\[(\d+)\]/g)].map((m) => m[1]).join(), given = [...(x.footnotes || '').matchAll(/(?:^|\n)\s*\[(\d+)\]/g)].map((m) => m[1]).join();
    must(used === given, `note numbers ${s}:${k + 1}`);
    verses++; if (x.footnotes) noted++;
    return x.footnotes ? [x.translation, x.footnotes] : [x.translation];
  }));
});
out('en/about.json', { version: rw.version, names: names.map((c) => c.translation) });

// ---------- words ----------
const gloss = lines('word-by-word.txt'), sound = lines('phonetic.txt'), morph = lines('morphology.txt');
must(gloss.length === 77429 && sound.length === 77429 && morph.length === 77429, 'word count');
const LETTERS = { "'": 'ء', '>': 'أ', '&': 'ؤ', '<': 'إ', '}': 'ئ', A: 'ا', b: 'ب', p: 'ة', t: 'ت', v: 'ث', j: 'ج', H: 'ح', x: 'خ', d: 'د', '*': 'ذ', r: 'ر', z: 'ز', s: 'س', $: 'ش', S: 'ص', D: 'ض', T: 'ط', Z: 'ظ', E: 'ع', g: 'غ', f: 'ف', q: 'ق', k: 'ك', l: 'ل', m: 'م', n: 'ن', h: 'ه', w: 'و', y: 'ي', Y: 'ى' };
const verbMeaning = new Map(lines('lemmas.txt').map((l) => l.split('\t')));
const rootIx = new Map([['', 0]]), lemIx = new Map([['', 0]]), rootN = [0], lemN = [0];
const ix = (map, counts, k) => { if (!map.has(k)) { map.set(k, map.size); counts.push(0); } const i = map.get(k); if (i) counts[i]++; return i; };
const info = morph.map((m) => {
  const stems = m.split(/(?=POS:)/).filter((x) => x.startsWith('POS:'));
  const st = stems.find((x) => /ROOT:/.test(x)) || stems[0];
  const pos = /POS:(\w+)/.exec(st)[1], rt = /ROOT:(\S+)/.exec(st)?.[1] || '', lem = /LEM:(\S+)/.exec(st)?.[1] || '';
  const type = pos === 'V' ? (/ IMPV/.test(st) ? 'vc' : / PERF/.test(st) ? 'vp' : 'vi') : pos === 'N' ? 'n' : pos === 'PN' ? 'pn' : pos === 'ADJ' ? 'a' : ['PRON', 'DEM', 'REL'].includes(pos) ? 'pr' : pos === 'INL' ? 'l' : 'p';
  return [type, ix(rootIx, rootN, rt), ix(lemIx, lemN, lem)];
});

const isWord = (w) => /[\u0621-\u064a\u0671]/.test(w);
const words = (t) => t.split(/\s+/).filter(Boolean);
// places where the printed Hafs text divides words differently from the corpus: [first word, how many here, how many there]
const SPLIT = { '2:181': [2, 2, 1], '8:6': [3, 2, 1], '13:37': [7, 2, 1], '15:7': [0, 1, 2], '27:20': [3, 1, 2], '36:22': [0, 1, 2], '37:130': [2, 2, 1] };
// consonants of a word, to prove that meaning and Arabic word belong together
const SND = { ث: 'th', ج: 'j', ح: 'ḥ', خ: 'kh', د: 'd', ذ: 'dh', ر: 'r', ز: 'z', س: 's', ش: 'sh', ص: 'ṣ', ض: 'ḍ', ط: 'ṭ', ظ: 'ẓ', ع: 'ʿ', غ: 'gh', ف: 'f', ق: 'q', ك: 'k', ب: 'b', ت: 't', م: 'm', ه: 'h' };
let k = 0, checked = 0; const doubts = [];
const hafsRef = []; // [surah][verse][display word] = [first corpus word, how many] or null for an ornament
for (let s = 1; s <= 114; s++) {
  const first = k;
  const list = data(`hafs/${pad(s)}.json`).map((v, i) => {
    const ref = `${s}:${i + 1}`, sp = SPLIT[ref]; let n = 0;
    return words(v.t).map((w) => {
      if (!isWord(w)) return null;
      const here = n++;
      if (sp && here > sp[0] && here < sp[0] + sp[1]) return [k - 1 - first, 1];
      const take = sp && here === sp[0] ? sp[2] : 1, at = k; k += take;
      const heard = sound.slice(at, at + take).join('').toLowerCase();
      const want = [...w].map((c) => SND[c]).filter(Boolean);
      if (want.length) { checked++; const miss = want.filter((x) => !heard.includes(x)).length; if (miss > want.length / 3) doubts.push(`${ref} ${w} ${heard}`); }
      return [at - first, take];
    });
  });
  hafsRef[s] = { first, list, n: k - first };
}
must(k === 77429, 'words used ' + k);
console.log(`sound check: ${checked} words compared, ${doubts.length} doubtful`, doubts.slice(0, 12));
for (let s = 1; s <= 114; s++) {
  const { first, list, n } = hafsRef[s];
  // w: every word of the surah [meaning, sound, type, root, dictionary word]; v: for each verse, the words behind each printed word
  out(`words/${pad(s)}.json`, { w: Array.from({ length: n }, (_, i) => [gloss[first + i], sound[first + i], ...info[first + i]]), v: list.map((v) => v.map((x) => (x === null ? -1 : x[1] === 1 ? x[0] : x))) });
}
const arabic = (b) => [...b].map((c) => { must(LETTERS[c], 'letter ' + b); return LETTERS[c]; }).join(' ');
out('words/dict.json', {
  roots: [...rootIx.keys()].map((r, i) => (r ? [arabic(r), rootN[i]] : 0)),
  lemmas: [...lemIx.keys()].map((l, i) => (l ? (verbMeaning.has(l) ? [lemN[i], verbMeaning.get(l)] : [lemN[i]]) : 0)),
});

// ---------- Warsh: the place of each word in the Hafs text ----------
const bare = (t) => t.replace(/[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED\u08D3-\u08FF\u0640]/g, '').replace(/[\u0671\u0623\u0625\u0622\u0627]/g, '').replace(/[\u0649\u06D2\u06CD]/g, 'ي').replace(/ک/g, 'ك').replace(/ة/g, 'ه').replace(/ؤ/g, 'و').replace(/ئ/g, 'ي').replace(/ء/g, '').replace(/[^\u0621-\u064A]/g, '');
function align(a, b) {
  const n = a.length, m = b.length, L = new Uint16Array((n + 1) * (m + 1)), at = (i, j) => i * (m + 1) + j;
  for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) L[at(i, j)] = a[i] === b[j] ? L[at(i + 1, j + 1)] + 1 : Math.max(L[at(i + 1, j)], L[at(i, j + 1)]);
  const match = new Int32Array(n).fill(-1);
  for (let i = 0, j = 0; i < n && j < m;) if (a[i] === b[j]) match[i++] = j++; else if (L[at(i + 1, j)] >= L[at(i, j + 1)]) i++; else j++;
  return match;
}
const stat = { words: 0, same: 0, read: 0, beside: 0, none: 0 }, odd = [];
for (let s = 1; s <= 114; s++) {
  const H = [], W = [];
  data(`hafs/${pad(s)}.json`).forEach((v, i) => words(v.t).forEach((w, j) => { if (isWord(w)) H.push([w, hafsRef[s].list[i][j]]); }));
  const wv = data(`warsh/${pad(s)}.json`);
  wv.forEach((v, i) => words(v.t).forEach((w, j) => { if (isWord(w)) W.push([w, i, j]); }));
  const m = align(W.map((x) => bare(x[0])), H.map((x) => bare(x[0])));
  const res = wv.map((v) => words(v.t).map(() => -1)), differs = wv.map(() => []);
  for (let i = 0; i < W.length;) {
    if (m[i] >= 0) { const [w, v, j] = W[i]; put(v, j, H[m[i]][1]); if (readsDifferently(w, H[m[i]][0])) { differs[v].push(j); stat.read++; } else stat.same++; i++; continue; }
    let e = i; while (e < W.length && m[e] < 0) e++;
    const from = i ? m[i - 1] + 1 : 0, to = e < W.length ? m[e] : H.length;
    for (let x = i; x < e; x++) {
      const [w, v, j] = W[x];
      if (to - from === e - i) { put(v, j, H[from + x - i][1]); differs[v].push(j); stat.beside++; odd.push(`${s}:${v + 1} ${w} ~ ${H[from + x - i][0]}`); }
      else if (to > from) { put(v, j, [H[from][1][0], H[to - 1][1][0] + H[to - 1][1][1] - H[from][1][0]]); differs[v].push(j); stat.none++; odd.push(`${s}:${v + 1} ${w} ~ ? (${e - i} for ${to - from}: ${H.slice(from, to).map((h) => h[0]).join(' ')})`); }
    }
    i = e;
  }
  function put(v, j, r) { res[v][j] = r[1] === 1 ? r[0] : r; }
  stat.words += W.length;
  out(`words/warsh/${pad(s)}.json`, { v: res, d: differs });
}
console.log({ verses, noted, roots: rootIx.size - 1, lemmas: lemIx.size - 1, ...stat });
if (process.argv.includes('--list')) console.log(odd.join('\n'));
