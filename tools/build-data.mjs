// Builds the app's offline Quran data from verified sources (run: node tools/build-data.mjs)
//  - Hafs text + Madinah mushaf pages/lines: King Fahd Complex (KFGQPC) Unicode data v18
//  - Warsh text + Warsh mushaf pages/lines: KFGQPC Warsh Unicode data v10 (Madani verse count, 6214)
//  - Tafsir: التفسير الميسر (KFGQPC) via api.alquran.cloud edition ar.muyassar (Hafs/Kufi numbering)
// Raw files are expected in tools/raw (see README). Output goes to data/.
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/(\w:)/, '$1')), '..');
const raw = (f) => JSON.parse(fs.readFileSync(path.join(root, 'tools/raw', f), 'utf8').replace(/^﻿/, ''));
const out = (f, d) => { const p = path.join(root, 'data', f); fs.mkdirSync(path.dirname(p), { recursive: true }); fs.writeFileSync(p, JSON.stringify(d)); };

const hafs = raw('hafsK.json');
const warsh = raw('warshK.json');
const muy = raw('muyassar.json').data.surahs;
const cloud = raw('hafs.json').data.surahs; // only for revelation type, hizb quarters and sajda flags

if (hafs.length !== 6236) throw new Error('Hafs count ' + hafs.length);
if (warsh.length !== 6214) throw new Error('Warsh count ' + warsh.length);

const DIGITS = /[٠-٩۰-۹]+\s*$/;
const stripNum = (t) => t.replace(/ /g, ' ').replace(DIGITS, '').trim();
// normalisation used ONLY for alignment/search, never for display (alef dropped: rasm differs most there)
const norm = (t) => t
  .replace(/[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED\u08D3-\u08FF\u0640]/g, "")
  .replace(/[\u0671\u0623\u0625\u0622\u0627]/g, "").replace(/[\u0649\u06D2\u06CD]/g, "\u064A").replace(/\u06A9/g, "\u0643").replace(/\u0629/g, "\u0647").replace(/\u0624/g, "\u0648").replace(/\u0626/g, "\u064A").replace(/\u0621/g, "")
  .replace(/[^\u0621-\u064A ]/g, " ").replace(/\s+/g, " ").trim();

const pageOf = (p) => String(p).split(/[–-]/).map((x) => parseInt(x, 10));

// group by surah
const bySurah = (arr, key) => { const m = Array.from({ length: 115 }, () => []); for (const a of arr) m[a[key]].push(a); return m; };
const H = bySurah(hafs, 'sora');
const W = bySurah(warsh, 'sura_no');

// --- word alignment Warsh -> Hafs (LCS over normalised words), per surah ---
function align(wWords, hWords) {
  const n = wWords.length, m = hWords.length;
  const L = new Uint16Array((n + 1) * (m + 1));
  for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) {
    const k = i * (m + 1) + j;
    L[k] = wWords[i] === hWords[j] ? L[(i + 1) * (m + 1) + j + 1] + 1 : Math.max(L[(i + 1) * (m + 1) + j], L[i * (m + 1) + j + 1]);
  }
  const match = new Int32Array(n).fill(-1);
  let i = 0, j = 0, same = 0;
  while (i < n && j < m) {
    if (wWords[i] === hWords[j]) { match[i] = j; i++; j++; same++; }
    else if (L[(i + 1) * (m + 1) + j] >= L[i * (m + 1) + j + 1]) i++; else j++;
  }
  return { match, ratio: same / Math.max(n, 1) };
}

// standard Arabic surah names for the interface (diacritised mushaf names are kept in `name`)
const AR_NAMES = ["الفاتحة","البقرة","آل عمران","النساء","المائدة","الأنعام","الأعراف","الأنفال","التوبة","يونس","هود","يوسف","الرعد","إبراهيم","الحجر","النحل","الإسراء","الكهف","مريم","طه","الأنبياء","الحج","المؤمنون","النور","الفرقان","الشعراء","النمل","القصص","العنكبوت","الروم","لقمان","السجدة","الأحزاب","سبأ","فاطر","يس","الصافات","ص","الزمر","غافر","فصلت","الشورى","الزخرف","الدخان","الجاثية","الأحقاف","محمد","الفتح","الحجرات","ق","الذاريات","الطور","النجم","القمر","الرحمن","الواقعة","الحديد","المجادلة","الحشر","الممتحنة","الصف","الجمعة","المنافقون","التغابن","الطلاق","التحريم","الملك","القلم","الحاقة","المعارج","نوح","الجن","المزمل","المدثر","القيامة","الإنسان","المرسلات","النبأ","النازعات","عبس","التكوير","الانفطار","المطففين","الانشقاق","البروج","الطارق","الأعلى","الغاشية","الفجر","البلد","الشمس","الليل","الضحى","الشرح","التين","العلق","القدر","البينة","الزلزلة","العاديات","القارعة","التكاثر","العصر","الهمزة","الفيل","قريش","الماعون","الكوثر","الكافرون","النصر","المسد","الإخلاص","الفلق","الناس"];
const surahs = [];
const report = [];
const hafsJuz = [], warshJuz = [];
let totalW = 0, totalH = 0;
for (let s = 1; s <= 114; s++) {
  const hs = H[s], ws = W[s];
  // Hafs
  const hv = hs.map((a) => {
    const t = stripNum(a.aya_text);
    const pg = pageOf(a.page);
    return { t, e: a.aya_text_emlaey, p: pg[0], pe: pg[pg.length - 1], l: a.line_start, le: a.line_end, j: a.jozz };
  });
  const cs = cloud[s - 1];
  cs.ayahs.forEach((a, i) => { if (a.sajda) hv[i].sj = 1; hv[i].q = a.hizbQuarter; });
  for (const [i, a] of hs.entries()) if (!hafsJuz[a.jozz]) hafsJuz[a.jozz] = [s, i + 1];
  // Warsh
  const wv = ws.map((a) => {
    const pg = pageOf(a.page);
    return { t: stripNum(a.aya_text), p: pg[0], pe: pg[pg.length - 1], l: a.line_start, le: a.line_end, j: a.jozz };
  });
  for (const [i, a] of ws.entries()) if (!warshJuz[a.jozz]) warshJuz[a.jozz] = [s, i + 1];

  // alignment
  const wWords = [], wVerse = [], hWords = [], hVerse = [];
  wv.forEach((v, i) => norm(v.t).split(' ').filter(Boolean).forEach((w) => { wWords.push(w); wVerse.push(i); }));
  hv.forEach((v, i) => norm(v.t).split(' ').filter(Boolean).forEach((w) => { hWords.push(w); hVerse.push(i); }));
  const { match, ratio } = align(wWords, hWords);
  // fill unmatched words from nearest matched neighbour
  const mapped = Array.from(match);
  for (let i = 0; i < mapped.length; i++) if (mapped[i] < 0) { let k = i - 1; while (k >= 0 && match[k] < 0) k--; mapped[i] = k >= 0 ? match[k] : -1; }
  for (let i = mapped.length - 1; i >= 0; i--) if (mapped[i] < 0) { let k = i + 1; while (k < mapped.length && match[k] < 0) k++; mapped[i] = k < mapped.length ? match[k] : 0; }
  const ranges = wv.map(() => [Infinity, -Infinity]);
  const put = (wi, hj) => { const v = wVerse[wi], hvI = hVerse[hj]; ranges[v][0] = Math.min(ranges[v][0], hvI); ranges[v][1] = Math.max(ranges[v][1], hvI); };
  match.forEach((hj, wi) => { if (hj >= 0) put(wi, hj); });
  // verses with no exact word match fall back to their nearest neighbours
  mapped.forEach((hj, wi) => { if (ranges[wVerse[wi]][0] === Infinity) put(wi, hj); });
  let diff = 0;
  wv.forEach((v, i) => {
    const [a, b] = ranges[i];
    v.h = a === b ? a + 1 : [a + 1, b + 1];
    if (!(a === i && b === i)) diff++;
  });
  report.push({ s, w: wv.length, h: hv.length, ratio: +ratio.toFixed(3), diff });
  totalW += wv.length; totalH += hv.length;

  const tafsir = muy[s - 1].ayahs.map((a) => a.text.trim());
  if (tafsir.length !== hv.length) throw new Error('tafsir count mismatch ' + s);

  const name = hs[0].sora_name_ar;
  // mushaf lines covered by the surah's verses (15 lines a page); used for page-fraction amounts and estimates
  const gl = (p, l) => (p - 1) * 15 + l;
  const lines = (v) => gl(v[v.length - 1].pe, v[v.length - 1].le) - gl(v[0].p, v[0].l) + 1;
  surahs.push({
    n: s, name, ar: AR_NAMES[s - 1], en: hs[0].sora_name_en,
    type: cs.revelationType === 'Meccan' ? 'مكية' : 'مدنية',
    h: { c: hv.length, p: [hv[0].p, hv[hv.length - 1].pe], ln: lines(hv) },
    w: { c: wv.length, p: [wv[0].p, wv[wv.length - 1].pe], ln: lines(wv) },
  });
  out(`hafs/${String(s).padStart(3, '0')}.json`, hv);
  out(`warsh/${String(s).padStart(3, '0')}.json`, wv);
  out(`tafsir/${String(s).padStart(3, '0')}.json`, tafsir);
}

out('meta.json', {
  version: 1,
  built: new Date().toISOString().slice(0, 10),
  surahs,
  juz: { hafs: hafsJuz.slice(1), warsh: warshJuz.slice(1) },
  pages: { hafs: 604, warsh: Math.max(...warsh.map((a) => pageOf(a.page).pop())) },
  sources: {
    hafs: 'مجمع الملك فهد لطباعة المصحف الشريف — النص العثماني لرواية حفص (الإصدار 18)',
    warsh: 'مجمع الملك فهد لطباعة المصحف الشريف — النص العثماني لرواية ورش (الإصدار 10)',
    tafsir: 'التفسير الميسر — إعداد نخبة من العلماء، مجمع الملك فهد',
  },
});

const low = report.filter((r) => r.ratio < 0.9);
console.log('verses', totalH, totalW, 'surahs with numbering differences', report.filter((r) => r.diff).length);
console.log('low-ratio surahs', low);
fs.writeFileSync(path.join(root, 'tools/align-report.json'), JSON.stringify(report, null, 1));
