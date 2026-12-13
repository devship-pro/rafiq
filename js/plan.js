import { tr } from './locale.js';
// Memorisation plan: settings, coverage (no double counting), daily assignment, stats and advice.
import { state, setKV, put, uid, rev } from './db.js';
import { count, loadSurah, linesOf, surahOrder, surahLines, getMeta, juzRanges, surahName, totalVerses } from './quran.js';
import { today, addDays, diffDays, passageStatus, priority, newSrs, DEFAULT_INTERVALS } from './srs.js';

export const AMOUNTS = [
  { id: 'a1', kind: 'ayat', n: 1, label: tr("آية واحدة") },
  { id: 'a3', kind: 'ayat', n: 3, label: tr("ثلاث آيات") },
  { id: 'q', kind: 'lines', n: 4, label: tr("ربع صفحة") },
  { id: 'a5', kind: 'ayat', n: 5, label: tr("خمس آيات") },
  { id: 'h', kind: 'lines', n: 8, label: tr("نصف صفحة") },
  { id: 'tq', kind: 'lines', n: 11, label: tr("ثلاثة أرباع صفحة") },
  { id: 'p', kind: 'lines', n: 15, label: tr("قدر صفحة (١٥ سطراً)") },
  { id: 'pg', kind: 'page', n: 15, label: tr("صفحة المصحف") },
  { id: 'su', kind: 'surah', n: 0, label: tr("السورة كاملة") }, // the whole surah, or what is left of it
];
/** how a new passage is memorised */
export const METHODS = [
  { id: 'triple', label: tr("الطريقة الثلاثية"), short: tr("استمع، اقرأ، سمّع، ثبّت"), desc: `${tr("صفحة من المصحف: استمع إليها من قارئ متقن، ثم اقرأها بالنظر، ثم سمّعها من ذاكرتك، ثم كررها مع الصلوات الخمس قبل الانتقال إلى ما بعدها. كل مرحلة بعدد مرات تحدده")}.` },
  { id: 'guided', label: tr("الجلسة الموجّهة"), short: tr("ثماني خطوات"), desc: `${tr("آية آية مع التفسير والمفردات، وإخفاء تدريجي، واختبار فهم، وتدبر")}.` },
];
export const LEVELS = [
  { id: 'new', label: tr("مبتدئ"), desc: tr("أبدأ الحفظ لأول مرة أو منذ مدة طويلة"), mpl: 5 },
  { id: 'some', label: tr("متوسط"), desc: tr("أحفظ بعض السور القصيرة"), mpl: 4 },
  { id: 'good', label: tr("متقدم"), desc: tr("أحفظ أجزاء عدة وأعرف طريقة الحفظ"), mpl: 3 },
  { id: 'hafiz', label: tr("مراجع"), desc: tr("أحفظ كثيراً وأريد التثبيت والإكمال"), mpl: 2.5 },
];
/** ready-made orders. 'naba' is stored as a custom start, so older app versions on other devices follow it too */
export const STARTS = [
  { id: 'naba', label: tr("جزء عمّ من سورة النبأ"), desc: tr("النبأ ثم النازعات حتى الناس، وبعدها من الفاتحة"), startMode: 'custom', order: 'asc', start: { s: 78, a: 1 } },
  { id: 'amma', label: tr("جزء عمّ من سورة الناس"), desc: tr("الناس ثم الفلق صعوداً، من القصار إلى الطوال"), startMode: 'amma', order: 'desc', start: { s: 114, a: 1 } },
  { id: 'mushaf', label: tr("من بداية المصحف"), desc: tr("الفاتحة ثم البقرة على ترتيب المصحف"), startMode: 'mushaf', order: 'asc', start: { s: 1, a: 1 } },
];
export const startId = (st) => (st.startMode !== 'custom' ? st.startMode : st.start.s === 78 && st.start.a === 1 && st.order === 'asc' ? 'naba' : 'custom');
export const startPatch = (id) => { const { startMode, order, start } = STARTS.find((x) => x.id === id); return { startMode, order, start: { ...start } }; };
export const DAYS = [tr("الأحد"), tr("الإثنين"), tr("الثلاثاء"), tr("الأربعاء"), tr("الخميس"), tr("الجمعة"), tr("السبت")];
export const MANDATORY = [
  { k: 'prevReview', label: tr("مراجعة المحفوظ السابق"), step: 0 },
  { k: 'meaning', label: tr("فهم المعنى العام"), step: 1 },
  { k: 'vocab', label: tr("فهم المفردات الأساسية"), step: 1 },
  { k: 'listening', label: tr("الاستماع وتصحيح القراءة"), step: 2 },
  { k: 'memorizeAll', label: tr("حفظ جميع الآيات"), step: 3 },
  { k: 'linking', label: tr("ربط الآيات ببعضها"), step: 3 },
  { k: 'quiz', label: tr("اختبار الفهم"), step: 4 },
  { k: 'reciteBlind', label: tr("التسميع دون النظر"), step: 5 },
  { k: 'selfEval', label: tr("اجتياز التقييم الذاتي للحفظ"), step: 5 },
  { k: 'reflection', label: tr("التدبر وكتابة فائدة"), step: 6 },
  { k: 'teacher', label: tr("عرض التلاوة على معلم"), step: 2 },
];

/** consolidation stage of the triple method: the page is recited from memory a set number of times with each prayer */
export const PRAYERS = [['fajr', tr("الفجر")], ['dhuhr', tr("الظهر")], ['asr', tr("العصر")], ['maghrib', tr("المغرب")], ['isha', tr("العشاء")]];
export function prayerProgress(S, each = settings().triple.prayer) {
  const list = PRAYERS.map(([k, label]) => ({ k, label, n: Math.min(each, S?.tri?.pr?.[k]?.n || 0) }));
  const done = list.reduce((a, x) => a + x.n, 0), total = each * PRAYERS.length;
  return { each, list, done, total, ok: done >= total, left: list.filter((x) => x.n < each) };
}

export const DEFAULTS = {
  riwaya: 'hafs',
  startMode: 'amma', // mushaf | amma | custom
  order: 'desc',
  start: { s: 114, a: 1 },
  amount: { id: 'a3', kind: 'ayat', n: 3 },
  minutes: 30,
  newDays: [0, 1, 2, 3, 4, 6],
  reviewDays: [0, 1, 2, 3, 4, 5, 6],
  level: 'new',
  intervals: DEFAULT_INTERVALS,
  mandatory: { prevReview: true, meaning: true, vocab: true, listening: true, memorizeAll: true, linking: true, quiz: false, reciteBlind: true, selfEval: true, reflection: false, teacher: false },
  reps: { look: 3, recall: 2 },
  method: 'guided',
  triple: { listen: 3, read: 3, recite: 3, prayer: 6 }, // prayer: recitations with each of the five prayers, 0 = off
  reciter: { hafs: 'Husary_Muallim_128kbps', warsh: 'warsh/warsh_Abdul_Basit_128kbps' },
  quranSize: 1,
  uiSize: 1,
  motion: 'calm', // full | calm | none
  stars: true,
  notify: { on: false, time: '20:00' },
  paused: false,
};

export function settings() {
  const s = state.kv.settings || {};
  return { ...DEFAULTS, ...s, mandatory: { ...DEFAULTS.mandatory, ...(s.mandatory || {}) }, reps: { ...DEFAULTS.reps, ...(s.reps || {}) }, triple: { ...DEFAULTS.triple, ...(s.triple || {}) }, reciter: { ...DEFAULTS.reciter, ...(s.reciter || {}) }, notify: { ...DEFAULTS.notify, ...(s.notify || {}) } };
}
export const saveSettings = (patch) => setKV('settings', { ...settings(), ...patch });

export function amountLabel(a) {
  const known = AMOUNTS.find((x) => x.id === a.id);
  if (known) return known.label;
  if (a.kind === 'page') return tr("صفحة المصحف");
  if (a.kind === 'surah') return tr("السورة كاملة");
  if (a.kind === 'ayat') return a.n === 1 ? tr("آية واحدة") : a.n === 2 ? tr("آيتان") : `${a.n} ${a.n <= 10 ? tr("آيات") : tr("آية")}`;
  return a.n === 1 ? tr("سطر واحد") : `${a.n} ${a.n <= 10 ? tr("أسطر") : tr("سطراً")}`;
}
export const levelOf = (id) => LEVELS.find((l) => l.id === id) || LEVELS[0];

/** recommended daily amount from available minutes and level */
export function recommendAmount(minutes, level) {
  const L = (minutes * 0.5) / levelOf(level).mpl;
  const id = L < 2 ? 'a1' : L < 3.5 ? 'a3' : L < 4.5 ? 'q' : L < 6 ? 'a5' : L < 9.5 ? 'h' : L < 13 ? 'tq' : 'p';
  return AMOUNTS.find((a) => a.id === id);
}

// ---------- passages & coverage ----------
export const passagesOf = (riwaya = settings().riwaya) => [...state.passages.values()].filter((p) => p.riwaya === riwaya);
export const STATUS = [
  { k: 0, id: 'none', label: tr("لم يبدأ الحفظ") },
  { k: 1, id: 'learning', label: tr("قيد الحفظ") },
  { k: 2, id: 'recent', label: tr("محفوظ حديثاً") },
  { k: 3, id: 'weak', label: tr("يحتاج إلى تثبيت") },
  { k: 4, id: 'stable', label: tr("محفوظ مستقر") },
];
const SK = { learning: 1, recent: 2, weak: 3, stable: 4 };

let covCache = { key: '', map: null };
/** per surah Uint8Array of verse status codes (index = verse-1). Overlaps never double count. */
export function coverage(riwaya = settings().riwaya) {
  const key = riwaya + ':' + rev + ':' + today();
  if (covCache.key === key) return covCache.map;
  const map = new Map();
  const list = passagesOf(riwaya).sort((a, b) => (a.srs?.last || a.createdAt || '').localeCompare(b.srs?.last || b.createdAt || ''));
  for (const p of list) {
    let arr = map.get(p.s);
    if (!arr) { arr = new Uint8Array(count(riwaya, p.s)); map.set(p.s, arr); }
    const code = SK[passageStatus(p)];
    // learning a whole surah again does not turn its memorised verses into "not memorised"
    for (let a = p.a1; a <= p.a2 && a <= arr.length; a++) if (code > 1 || !arr[a - 1]) arr[a - 1] = code;
  }
  covCache = { key, map };
  return map;
}
export const verseStatus = (s, a, riwaya) => coverage(riwaya).get(s)?.[a - 1] || 0;
export const isCovered = (s, a, riwaya) => verseStatus(s, a, riwaya) > 0;

export const learningPassage = (riwaya = settings().riwaya) => passagesOf(riwaya).find((p) => p.state === 'learning');

function sequenceFrom(st) {
  const order = st.startMode === 'mushaf' ? 'asc' : st.startMode === 'amma' ? 'desc' : st.order;
  const start = st.startMode === 'mushaf' ? { s: 1, a: 1 } : st.startMode === 'amma' ? { s: 114, a: 1 } : st.start;
  const list = surahOrder(order);
  const i = Math.max(0, list.indexOf(start.s));
  return { list: [...list.slice(i), ...list.slice(0, i)], start };
}

/** is verse (s,a) outside every passage? own: a passage to leave out (the one being resized or moved) */
function freeTest(riwaya, own) {
  const spans = new Map();
  for (const p of passagesOf(riwaya)) if (p.id !== own?.id) { const l = spans.get(p.s); if (l) l.push(p); else spans.set(p.s, [p]); }
  return (s, a) => !spans.get(s)?.some((p) => a >= p.a1 && a <= p.a2);
}

/** first not-yet-covered verse following the plan's order */
export function nextPosition(st = settings(), own) {
  const { list, start } = sequenceFrom(st);
  const free = freeTest(st.riwaya, own);
  for (const s of list) {
    const n = count(st.riwaya, s);
    const from = s === start.s ? Math.min(start.a, n) : 1;
    for (let a = from; a <= n; a++) if (free(s, a)) return { s, a };
  }
  // verses skipped before the custom start point
  const n = count(st.riwaya, start.s);
  for (let a = 1; a <= n; a++) if (free(start.s, a)) return { s: start.s, a };
  return null;
}

/** contiguous uncovered range starting at (s,a) sized by the amount. own: the passage being resized; its verses count as free.
 *  kind 'surah' stops at verses already memorised; 'whole' is verse 1 to the last, and 'to' goes up to a chosen verse, whatever was memorised before */
export async function rangeFrom(riwaya, s, a, amount, own) {
  const verses = await loadSurah(riwaya, s);
  const n = verses.length;
  if (amount.kind === 'whole') return { s, a1: 1, a2: n, lines: linesOf(verses, 1, n) };
  if (amount.kind === 'to') { const end = Math.max(a, Math.min(n, amount.n)); return { s, a1: a, a2: end, lines: linesOf(verses, a, end) }; }
  const isFree = freeTest(riwaya, own), free = (x) => x <= n && isFree(s, x);
  // a whole surah being cut down starts again from its first verse that is not memorised
  if (own && !free(a)) { let x = a; while (x < n && !free(x)) x++; if (free(x)) a = x; }
  let a2 = a;
  if (amount.kind === 'surah') {
    // with the verses before this one, if none of them is memorised yet
    while (a > 1 && free(a - 1)) a--;
    while (free(a2 + 1)) a2++;
    return { s, a1: a, a2, lines: linesOf(verses, a, a2) };
  }
  if (amount.kind === 'ayat') {
    while (a2 - a + 1 < amount.n && free(a2 + 1)) a2++;
  } else if (amount.kind === 'page') {
    // the rest of this mushaf page (within the surah), so the page is learnt as one visual unit
    while (free(a2 + 1) && verses[a2].p === verses[a - 1].p) a2++;
  } else {
    while (free(a2 + 1) && linesOf(verses, a, a2 + 1) <= amount.n + 0.5) a2++;
  }
  // don't leave a tiny tail at the end of a surah
  let tail = a2; while (free(tail + 1)) tail++;
  if (tail > a2 && tail === n && (tail - a2 <= 2 && linesOf(verses, a2 + 1, tail) <= 2)) a2 = tail;
  return { s, a1: a, a2, lines: linesOf(verses, a, a2) };
}

export async function todayAssignment() {
  const st = settings();
  const lp = learningPassage(st.riwaya);
  if (lp) return { s: lp.s, a1: lp.a1, a2: lp.a2, lines: lp.lines, passageId: lp.id, resume: true };
  const pos = nextPosition(st);
  if (!pos) return null;
  return rangeFrom(st.riwaya, pos.s, pos.a, st.amount);
}

export function createLearningPassage(r, riwaya = settings().riwaya) {
  const p = { id: uid(), riwaya, s: r.s, a1: r.a1, a2: r.a2, lines: r.lines, kind: 'session', state: 'learning', createdAt: new Date().toISOString(), srs: newSrs() };
  put('passages', p);
  return p;
}

/** import verses memorised before using the app; never duplicates covered verses */
export async function addPrior(riwaya, ranges, strength) {
  const day = today();
  const stage = strength === 'strong' ? 4 : strength === 'medium' ? 2 : 1;
  const spread = strength === 'strong' ? 14 : strength === 'medium' ? 7 : 4;
  const interval = DEFAULT_INTERVALS[stage];
  const chunks = [];
  // merge overlapping selections first (e.g. a surah picked and its juz picked)
  const want = new Map();
  for (const [s, from, to] of ranges) { const set = want.get(s) || new Set(); for (let a = from; a <= to; a++) set.add(a); want.set(s, set); }
  const merged = [];
  for (const [s, set] of [...want.entries()].sort((x, y) => x[0] - y[0])) {
    const vs = [...set].sort((x, y) => x - y);
    let a = vs[0], prev = vs[0];
    for (const v of vs.slice(1)) { if (v !== prev + 1) { merged.push([s, a, prev]); a = v; } prev = v; }
    merged.push([s, a, prev]);
  }
  for (const [s, from, to] of merged) {
    const verses = await loadSurah(riwaya, s);
    const cov = coverage(riwaya).get(s);
    let a = from;
    while (a <= to) {
      if (cov?.[a - 1]) { a++; continue; }
      let b = a;
      // chunk at about one mushaf page; short surahs stay whole
      while (b + 1 <= to && !cov?.[b] && linesOf(verses, a, b + 1) <= 15) b++;
      chunks.push({ s, a1: a, a2: b, lines: linesOf(verses, a, b) });
      a = b + 1;
    }
  }
  chunks.forEach((c, i) => {
    const due = addDays(day, 1 + Math.floor((i * spread) / Math.max(1, chunks.length)));
    put('passages', {
      id: uid(), riwaya, ...c, kind: 'prior', state: 'memorized', createdAt: new Date().toISOString(), memorizedAt: null,
      srs: { stage, ease: 1, interval, due, last: null, reps: 0, lapses: 0, streak: 0, history: [], reinforce: false },
    });
  });
  return chunks.length;
}

// ---------- reviews ----------
export function dueReviews(day = today(), riwaya) {
  return passagesOf(riwaya).filter((p) => p.state === 'memorized' && p.srs.due <= day).sort((a, b) => priority(b, day) - priority(a, day));
}
export function reviewBuckets(day = today()) {
  const mem = passagesOf().filter((p) => p.state === 'memorized');
  const week = addDays(day, 7);
  return {
    today: mem.filter((p) => p.srs.due === day).sort((a, b) => priority(b, day) - priority(a, day)),
    overdue: mem.filter((p) => p.srs.due < day).sort((a, b) => priority(b, day) - priority(a, day)),
    week: mem.filter((p) => p.srs.due > day && p.srs.due <= week).sort((a, b) => a.srs.due.localeCompare(b.srs.due)),
    weak: mem.filter((p) => passageStatus(p, day) === 'weak').sort((a, b) => priority(b, day) - priority(a, day)),
    stable: mem.filter((p) => passageStatus(p, day) === 'stable').sort((a, b) => a.srs.due.localeCompare(b.srs.due)),
  };
}
export const reviewMinutes = (list) => Math.round(list.reduce((a, p) => a + 0.8 + (p.lines || 4) * 0.3, 0));

export function estimateSession(assign, dues) {
  const st = settings();
  const mpl = levelOf(st.level).mpl;
  const newMin = assign ? Math.round(4 + (assign.lines || 3) * mpl) : 0;
  return { newMin, reviewMin: reviewMinutes(dues), total: newMin + reviewMinutes(dues) };
}

export const isNewDay = (day = today()) => {
  const st = settings();
  return !st.paused && st.newDays.includes(new Date().getDay()) && state.kv.skipNewOn !== day;
};
export const isReviewDay = () => settings().reviewDays.includes(new Date().getDay());

// ---------- day log ----------
export function logDay(patch) {
  const d = today();
  const cur = state.days.get(d) || { d, sec: 0, newAyat: 0, reviews: 0, sessions: 0 };
  const next = { ...cur };
  // per-device counters, so two devices studying on the same day add up instead of overwriting each other
  const dev = state.kv.device || 'local';
  const by = { ...(cur.by || {}) };
  if (!cur.by) by[dev] = { sec: cur.sec || 0, newAyat: cur.newAyat || 0, reviews: cur.reviews || 0, sessions: cur.sessions || 0 };
  const mine = { ...(by[dev] || {}) };
  for (const [k, v] of Object.entries(patch)) { next[k] = (next[k] || 0) + v; mine[k] = (mine[k] || 0) + v; }
  by[dev] = mine;
  next.by = by;
  return put('days', next);
}
export function lastNDays(n, end = today()) {
  const out = [];
  const c0 = state.kv.profile?.createdAt, start = c0 ? today(new Date(c0)) : '';
  for (let i = n - 1; i >= 0; i--) {
    const d = addDays(end, -i);
    const rec = state.days.get(d);
    const dow = new Date(...d.split('-').map((x, j) => (j === 1 ? +x - 1 : +x))).getDay();
    const st = settings();
    out.push({ d, dow, rec, active: !!rec && (rec.sec >= 60 || rec.reviews > 0 || rec.sessions > 0), planned: d >= start && (st.newDays.includes(dow) || st.reviewDays.includes(dow)) });
  }
  return out;
}

// ---------- stats ----------
export function stats(riwaya = settings().riwaya) {
  const meta = getMeta();
  const cov = coverage(riwaya);
  const byStatus = [0, 0, 0, 0, 0];
  const total = totalVerses(riwaya);
  const surahs = meta.surahs.map((s) => {
    const n = riwaya === 'warsh' ? s.w.c : s.h.c;
    const arr = cov.get(s.n);
    const c = [0, 0, 0, 0, 0];
    if (arr) for (const x of arr) c[x]++; else c[0] = n;
    for (let i = 0; i < 5; i++) byStatus[i] += c[i];
    return { n: s.n, total: n, c, mem: c[2] + c[3] + c[4] };
  });
  const memorized = byStatus[2] + byStatus[3] + byStatus[4];
  const juz = juzRanges(riwaya).map((j) => {
    let mem = 0;
    for (const [s, a1, a2] of j.parts) { const arr = cov.get(s); if (arr) for (let a = a1; a <= a2; a++) if (arr[a - 1] >= 2) mem++; }
    return { j: j.j, total: j.total, mem };
  });
  // remaining mushaf lines (estimate from verse share of each surah)
  let remLines = 0;
  for (const s of surahs) remLines += surahLines(riwaya, s.n) * ((s.total - s.mem - s.c[1]) / s.total);
  return { total, memorized, byStatus, pct: memorized / total, surahs, juz, remLines, remaining: total - memorized };
}

export function reviewSuccess(days = 30) {
  const from = addDays(today(), -days);
  const rs = [...state.reviews.values()].filter((r) => r.d >= from && r.g >= 0);
  if (!rs.length) return null;
  return { rate: rs.filter((r) => r.g >= 2).length / rs.length, n: rs.length };
}

export function mostForgotten(limit = 5) {
  return passagesOf().filter((p) => p.srs.lapses > 0 || p.srs.history.some((h) => h.g <= 1))
    .map((p) => ({ p, score: p.srs.lapses * 2 + p.srs.history.filter((h) => h.g <= 1).length }))
    .sort((a, b) => b.score - a.score).slice(0, limit).map((x) => x.p);
}

/** completion estimate in days, from observed pace (if any) or the plan */
export function estimateCompletion(st = settings()) {
  const s = stats(st.riwaya);
  if (!s.remaining) return { days: 0 };
  const perWeekDays = st.newDays.length || 1;
  const from = addDays(today(), -28);
  const recent = [...state.days.values()].filter((d) => d.d >= from).reduce((a, d) => a + (d.newAyat || 0), 0);
  const firstDay = [...state.days.keys()].sort()[0];
  const observed = firstDay && diffDays(today(), firstDay) >= 14 && recent > 0 ? recent / 28 : null;
  let perDay;
  if (observed) perDay = observed;
  else if (st.amount.kind === 'ayat') perDay = (st.amount.n * perWeekDays) / 7;
  // "a whole surah" has no fixed size: go by the time available each day
  else perDay = (((st.amount.kind === 'surah' ? (st.minutes * 0.5) / levelOf(st.level).mpl : st.amount.n) * perWeekDays) / 7) * (s.remaining / Math.max(1, s.remLines));
  if (st.paused || perDay <= 0) return { days: null, observed: !!observed };
  return { days: Math.ceil(s.remaining / perDay), observed: !!observed, perDay };
}

export const rangeLabel = (p) => `${surahName(p.s)} ${p.a1 === p.a2 ? p.a1 : `${p.a1}–${p.a2}`}`;

// ---------- adaptive advice (never applied without the user's approval) ----------
export function advice() {
  const st = settings();
  const day = today();
  const out = [];
  const dismissed = state.kv.dismissed || {};
  const mem = passagesOf().filter((p) => p.state === 'memorized');
  const overdue = mem.filter((p) => p.srs.due < day);
  const due = mem.filter((p) => p.srs.due <= day);
  const actDays = [...state.days.values()].filter((d) => d.sec >= 60 || d.reviews || d.sessions).map((d) => d.d).sort();
  const lastActive = actDays.filter((d) => d < day).pop();
  const away = lastActive ? diffDays(day, lastActive) : 0;

  if (away >= 3 && mem.length) {
    out.push({ id: 'away-' + lastActive, tone: 'calm', title: tr("مرحباً بعودتك"), text: `${tr("مضت")} ${away} ${away <= 10 ? tr("أيام") : tr("يوماً")} ${tr("منذ آخر جلسة، وهذا يحدث. محفوظك كله ما زال هنا")}.${overdue.length > 3 ? ` ${tr("يمكن توزيع المراجعات المتأخرة على الأيام القادمة بدل تكدّسها اليوم")}.` : ''}`, actions: overdue.length > 3 ? [{ id: 'spread', label: tr("وزّع المتأخر على الأيام القادمة") }, { id: 'reviewDay', label: tr("اجعل اليوم للمراجعة فقط") }] : [{ id: 'reviewDay', label: tr("اجعل اليوم للمراجعة فقط") }] });
  }
  const load = reviewMinutes(due);
  if (due.length && (load > st.minutes * 0.7 || overdue.length >= 8) && state.kv.skipNewOn !== day && !st.paused) {
    out.push({ id: 'load-' + day, tone: 'warn', title: tr("المراجعات كثيرة اليوم"), text: `${tr("تحتاج المراجعات المستحقة نحو")} ${load} ${tr("دقيقة من وقتك")} (${st.minutes} ${tr("دقيقة). نقترح يوم تثبيت بلا حفظ جديد، أو تخفيف المقدار مؤقتاً")}.`, actions: [{ id: 'reviewDay', label: tr("يوم تثبيت اليوم") }, ...(st.amount.id !== 'a1' ? [{ id: 'reduce', label: tr("خفّض المقدار") }] : [])] });
  }
  // performance of recent new passages: in-session final self-evaluation + first reviews
  const recentSessions = [...state.sessions.values()].filter((s) => s.completedAt).sort((a, b) => a.completedAt.localeCompare(b.completedAt)).slice(-5);
  const firstGrades = recentSessions.map((s) => { const p = state.passages.get(s.passageId); return p?.srs.history.find((h) => h.d > s.completedAt.slice(0, 10))?.g; }).filter((g) => g !== undefined);
  const weakCount = recentSessions.filter((s) => s.grade <= 1).length + firstGrades.filter((g) => g <= 1).length;
  if (recentSessions.length >= 3 && weakCount >= 3 && st.amount.id !== 'a1') {
    out.push({ id: 'struggle-' + recentSessions[recentSessions.length - 1].id, tone: 'calm', title: tr("خفّف لتثبت"), text: `${tr("الجلسات الأخيرة كانت صعبة على الحفظ. مقدار أصغر مع إتقان أفضل من مقدار أكبر يتفلّت")}.`, actions: [{ id: 'reduce', label: tr("خفّض المقدار") }] });
  }
  if (recentSessions.length >= 5 && recentSessions.every((s) => s.grade === 3 && s.sec <= st.minutes * 60 * 0.75) && firstGrades.length >= 3 && firstGrades.every((g) => g === 3) && !['p', 'pg', 'su'].includes(st.amount.id) && overdue.length === 0) {
    out.push({ id: 'increase-' + recentSessions[recentSessions.length - 1].id, tone: 'gold', title: tr("حفظك ثابت ومريح"), text: `${tr("أتممت الجلسات الأخيرة بإتقان وفي وقت أقل من المتاح. يمكنك زيادة المقدار قليلاً إن شئت")}.`, actions: [{ id: 'increase', label: tr("زد المقدار درجة") }] });
  }
  const forgot = mem.filter((p) => p.srs.lapses >= 3);
  if (forgot.length) {
    const p = forgot.sort((a, b) => b.srs.lapses - a.srs.lapses)[0];
    out.push({ id: 'forgot-' + p.id + '-' + p.srs.lapses, tone: 'calm', title: tr("مقطع يتكرر نسيانه"), text: `«${rangeLabel(p)}» ${tr("تكرر نسيانه")} ${p.srs.lapses} ${tr("مرات. صار يُعرض عليك أكثر؛ وجلسة تثبيت قصيرة له الآن تفيد كثيراً")}.`, actions: [{ id: 'reinforce:' + p.id, label: tr("ثبّته الآن") }] });
  }
  return out.filter((a) => !dismissed[a.id]);
}

export function stepAmount(dir) {
  const st = settings();
  const sizes = AMOUNTS.filter((a) => a.kind !== 'surah'); // a whole surah is chosen by hand, never as "one step more"
  if (st.amount.kind === 'surah') { const a = dir < 0 ? sizes[sizes.length - 1] : st.amount; return { id: a.id, kind: a.kind, n: a.n }; }
  const i = sizes.findIndex((a) => a.id === st.amount.id);
  let idx = i;
  if (i < 0) { // custom: nearest preset by size
    const size = st.amount.kind === 'ayat' ? st.amount.n * 1.3 : st.amount.n;
    idx = sizes.findIndex((a) => (a.kind === 'ayat' ? a.n * 1.3 : a.n) >= size); if (idx < 0) idx = sizes.length - 1;
  }
  const next = sizes[Math.max(0, Math.min(sizes.length - 1, idx + dir))];
  return { id: next.id, kind: next.kind, n: next.n };
}

/** spread overdue reviews over the next days without losing any */
export function spreadOverdue() {
  const day = today();
  const overdue = passagesOf().filter((p) => p.state === 'memorized' && p.srs.due < day).sort((a, b) => priority(b, day) - priority(a, day));
  const perDay = Math.max(3, Math.ceil(overdue.length / 5));
  overdue.forEach((p, i) => put('passages', { ...p, srs: { ...p.srs, due: addDays(day, Math.floor(i / perDay)) } }));
  return overdue.length;
}
