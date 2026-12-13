import { tr } from './locale.js';
// Adaptive spaced repetition for memorised passages.
// The default ladder (same day, 1, 3, 7, 14, 30, 60 days, then periodic) is a configurable learning
// strategy, not a proven universal schedule. Grades adapt the ladder per passage.

export const GRADES = [
  { k: 0, id: 'forgot', label: tr("لم أتذكر"), short: tr("لم أتذكر") },
  { k: 1, id: 'weak', label: tr("حفظ ضعيف"), short: tr("ضعيف") },
  { k: 2, id: 'hesitant', label: tr("حفظ جيد مع تردد"), short: tr("مع تردد") },
  { k: 3, id: 'solid', label: tr("حفظ متقن"), short: tr("متقن") },
];
export const DEFAULT_INTERVALS = [0, 1, 3, 7, 14, 30, 60];
export const PERIODIC_MAX = 120;

// ---- local dates ----
export const today = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
export const parse = (s) => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
export const addDays = (s, n) => { const d = parse(s); d.setDate(d.getDate() + n); return today(d); };
export const diffDays = (a, b) => Math.round((parse(a) - parse(b)) / 86400000); // a - b

export function newSrs(day = today()) {
  return { stage: 0, ease: 1, interval: 0, due: day, last: null, reps: 0, lapses: 0, streak: 0, history: [] };
}

/**
 * grade: 0..3, opts: { mistakes, hesitations, day, intervals }
 * returns a new srs object (pure)
 */
export function schedule(prev, grade, opts = {}) {
  const day = opts.day || today();
  const L = opts.intervals?.length ? opts.intervals : DEFAULT_INTERVALS;
  const s = { ...prev, history: [...(prev.history || [])] };
  const elapsed = s.last ? diffDays(day, s.last) : 0;
  const scheduled = s.interval || 0;
  const mistakes = Math.max(0, opts.mistakes || 0), hes = Math.max(0, opts.hesitations || 0);
  // fewer days when the recitation had many mistakes or hesitations
  const quality = Math.max(0.55, 1 - 0.06 * mistakes - 0.03 * hes);
  const ladder = (i) => (i < L.length ? L[i] : Math.min(PERIODIC_MAX, Math.round(L[L.length - 1] * Math.pow(1.5, i - L.length + 1))));
  let interval;

  // an early, successful review (before it was due) is logged but does not push the schedule forward
  if (opts.early && grade >= 2 && prev.due > day) {
    s.reps++; s.history.push({ d: day, g: grade, m: mistakes, h: hes, early: 1 });
    if (s.history.length > 40) s.history = s.history.slice(-40);
    return s;
  }
  if (grade === 0) {
    s.lapses++; s.streak = 0;
    s.ease = Math.max(0.7, s.ease - 0.2);
    s.stage = 1; interval = 1;
    s.reinforce = true;
  } else if (grade === 1) {
    s.streak = 0;
    s.ease = Math.max(0.7, s.ease - 0.1);
    s.stage = Math.max(1, s.stage - 1);
    interval = Math.max(1, Math.round(ladder(s.stage) * 0.5));
    s.reinforce = true;
  } else {
    s.streak++;
    s.stage++;
    if (grade === 3) s.ease = Math.min(1.3, s.ease + (s.streak >= 2 ? 0.05 : 0.02));
    else s.ease = Math.max(0.7, s.ease - 0.05);
    let base = ladder(s.stage) * (grade === 2 ? 0.7 : 1);
    // remembered after a longer gap than planned: memory is sturdier than the schedule assumed
    if (elapsed > scheduled && scheduled > 0) base = Math.max(base, Math.min(elapsed * 1.2, ladder(s.stage + 1)));
    interval = Math.max(1, Math.round(base * s.ease * quality));
    s.reinforce = false;
  }
  // passages forgotten again and again stay on a short leash
  if (s.lapses >= 3) interval = Math.min(interval, 21);
  if (s.lapses >= 5) interval = Math.min(interval, 10);
  s.interval = interval;
  s.reps++;
  s.last = day;
  s.due = addDays(day, interval);
  s.history.push({ d: day, g: grade, m: mistakes, h: hes });
  if (s.history.length > 40) s.history = s.history.slice(-40);
  return s;
}

/** status of a passage: learning | recent | weak | stable */
export function passageStatus(p, day = today()) {
  if (p.state !== 'memorized') return 'learning';
  const s = p.srs;
  const lastG = s.history.length ? s.history[s.history.length - 1].g : null;
  const overdue = diffDays(day, s.due);
  const recentLapse = s.history.slice(-4).some((h) => h.g <= 1);
  if (lastG !== null && lastG <= 1) return 'weak';
  if (overdue > Math.max(7, s.interval)) return 'weak';
  if (s.reinforce || (s.lapses >= 2 && recentLapse)) return 'weak';
  if (s.interval >= 14 && (lastG === null || lastG >= 2)) return 'stable';
  return 'recent';
}

/** review priority: higher first */
export function priority(p, day = today()) {
  const s = p.srs;
  const overdue = Math.max(0, diffDays(day, s.due));
  const st = passageStatus(p, day);
  return overdue * 2 + (st === 'weak' ? 12 : 0) + s.lapses * 3 + (s.stage === 0 ? 6 : 0) + (1.3 - s.ease) * 10;
}
