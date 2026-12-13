import { tr } from '../locale.js';
// Spaced-repetition reviews: buckets, a focused review player, and reinforcement for weak passages.
import { mapButton, openMap } from '../memory-map.js';
import { state, put, uid } from '../db.js';
import { loadSurah, surahName } from '../quran.js';
import { settings, reviewBuckets, dueReviews, reviewMinutes, rangeLabel, logDay, STATUS, isNewDay } from '../plan.js';
import { schedule, today, diffDays, passageStatus, GRADES } from '../srs.js';
import { player } from '../audio.js';
import { verseHTML } from '../verses.js';
import { icon, esc, num, minutes, daysWord, dateLabel, toast, timesWord } from '../ui.js';
import { go, setTracking } from '../main.js';

const TABS = [
  { k: 'today', label: tr("مراجعة اليوم") },
  { k: 'overdue', label: tr("المتأخرة") },
  { k: 'week', label: tr("هذا الأسبوع") },
  { k: 'weak', label: tr("المحفوظ الضعيف") },
  { k: 'stable', label: tr("المحفوظ المستقر") },
];
const ST_PILL = { learning: ['blue', tr("قيد الحفظ")], recent: ['teal', tr("محفوظ حديثاً")], weak: ['peach', tr("يحتاج تثبيتاً")], stable: ['gold', tr("مستقر")] };

let tab = 'today';

export async function render(root, params) {
  setTracking(true);
  const cleanup = () => player.stop();
  if (params[0]) { await reviewOne(root, params[0], params[1] === 'q'); return cleanup; }
  const day = today();
  const B = reviewBuckets(day);
  const due = dueReviews(day);
  const st = settings();
  const load = reviewMinutes(due);
  if (tab === 'today' && !B.today.length && B.overdue.length) tab = 'overdue';
  const list = B[tab];
  const total = [...state.passages.values()].filter((p) => p.riwaya === st.riwaya && p.state === 'memorized').length;

  root.innerHTML = `
    <div class="page-h"><div><h1>${tr("المراجعة")}</h1><p>${due.length ? `${num(due.length)} ${tr("مقطع مستحق")} · ${tr("نحو")} ${minutes(load)}` : tr("لا مراجعات مستحقة الآن")}</p></div>
      ${due.length ? `<a class="btn primary" href="#/review/${due[0].id}/q">${icon('play')} ${tr("ابدأ مراجعة اليوم")}</a>` : ''}</div>
    ${due.length && load > st.minutes * 0.7 && isNewDay() ? `<div class="notice warn mb">${icon('info')}<span class="small">${tr("حجم المراجعة اليوم كبير مقارنة بوقتك. يمكنك جعل اليوم يوم تثبيت من")} <a href="#/home">${tr("الرئيسية")}</a>، ${tr("ولن يُحذف شيء من محفوظك")}.</span></div>` : ''}
    <div class="tabs" role="tablist" aria-label="${tr("أقسام المراجعة")}">${TABS.map((t) => `<button role="tab" aria-selected="${tab === t.k}" data-tab="${t.k}">${t.label}<span class="n">${num(B[t.k].length)}</span></button>`).join('')}</div>
    <div class="list" role="tabpanel">${list.length ? list.map((p) => row(p, day)).join('') : `<div class="card empty">${icon(tab === 'weak' ? 'check' : 'moon')}<p>${!total ? `${tr("لا يوجد محفوظ بعد. سيُضاف كل مقطع تتمه إلى هنا تلقائياً")}.` : { today: `${tr("لا مراجعات لهذا اليوم")}.`, overdue: `${tr("لا مراجعات متأخرة، أحسنت")}.`, week: `${tr("لا مراجعات خلال الأسبوع القادم")}.`, weak: `${tr("لا يوجد محفوظ ضعيف الآن")}.`, stable: `${tr("سيظهر هنا ما ثبت حفظه بعد عدة مراجعات ناجحة")}.` }[tab]}</p>${!total ? `<a class="btn teal mt" href="#/home">${tr("ابدأ الحفظ")}</a>` : ''}</div>`}</div>
    <p class="tiny muted mt">${tr("فترات المراجعة الافتراضية (نفس اليوم، ١، ٣، ٧، ١٤، ٣٠، ٦٠ يوماً ثم دورية) استراتيجية تعلم قابلة للتعديل وليست جدولاً علمياً ثابتاً لحفظ القرآن. لا يُحذف أي مقطع من المراجعة أبداً")}.</p>`;

  root.onclick = (e) => {
    const b = e.target.closest('[data-tab]');
    if (b) { tab = b.dataset.tab; render(root, []); }
  };
  return cleanup;
}

function row(p, day) {
  const s = passageStatus(p, day);
  const [c, l] = ST_PILL[s];
  const d = diffDays(p.srs.due, day);
  const when = d < 0 ? `${tr("متأخرة")} ${num(-d)} ${-d === 1 ? tr("يوماً") : tr("أيام")}` : d === 0 ? (p.srs.stage === 0 ? tr("مراجعة نفس اليوم") : tr("اليوم")) : daysWord(d);
  return `<a class="item" href="#/review/${p.id}"><span class="num-badge">${num(p.a2 - p.a1 + 1)}</span><span class="grow"><b style="font-weight:500">${esc(rangeLabel(p))}</b><br><span class="meta">${when}${p.srs.lapses ? ` · ${tr("نُسي")} ${timesWord(p.srs.lapses)}` : ''}</span></span><span class="pill ${c}">${l}</span></a>`;
}

async function reviewOne(root, id, queue) {
  const st = settings();
  const p0 = state.passages.get(id);
  if (!p0) { root.innerHTML = `<div class="card empty">${icon('info')}<p>${tr("هذا المقطع غير موجود")}.</p><a class="btn mt" href="#/review">${tr("عودة")}</a></div>`; return; }
  const verses = await loadSurah(p0.riwaya, p0.s);
  const range = []; for (let a = p0.a1; a <= p0.a2; a++) range.push(a);
  const R = { shown: new Set(), all: false, mistakes: 0, hes: 0, done: null, reinf: 0, reinfPhase: 0, started: Date.now() };
  const day = today();

  function paint() {
    const p = state.passages.get(id);
    const early = p.srs.due > day;
    const status = passageStatus(p, day);
    const [c, l] = ST_PILL[status];
    root.innerHTML = `
      <div class="sess-top"><div class="sess-title"><a class="icon-btn" href="#/review" aria-label="${tr("عودة إلى المراجعة")}">${icon('chevR')}</a>
        <div class="grow"><b>${tr("مراجعة")}: ${esc(rangeLabel(p))}</b></div><span class="pill ${c}">${l}</span></div></div>
      ${R.done ? doneView(p) : `
      <section class="card">
        ${early ? `<div class="notice mb">${icon('info')}<span class="small">${tr("هذا المقطع غير مستحق بعد")} (${daysWord(diffDays(p.srs.due, day))}). ${tr("المراجعة المبكرة تُسجَّل، ولا تؤخر موعده إن كانت ناجحة")}.</span></div>` : ''}
        ${mapButton(p, verses, true)}
        <div class="row between wrap gap"><p class="small muted">${tr("سمّع المقطع من ذاكرتك، واكشف الآيات عند الحاجة فقط")}.</p>
          <button class="btn sm ghost" data-all>${icon(R.all ? 'eyeOff' : 'eye')} ${R.all ? tr("أخفِ النص") : tr("أظهر الكل")}</button></div>
        <div class="stack mt">${range.map((a) => R.all || R.shown.has(a) ? `<div class="verse-card"><p class="q sm">${verseHTML(verses[a - 1].t, a)}</p></div>` : `<button class="verse-card row between" style="width:100%;cursor:pointer;color:inherit;padding:10px 16px" data-reveal="${a}"><span class="muted small">${tr("الآية")} ${num(a)} ${tr("مخفية")}</span><span class="small teal row gap-s">${icon('eye')} ${tr("اكشفها")}</span></button>`).join('')}</div>
        <div class="row wrap gap mt" style="justify-content:space-around">
          <div class="field center"><span class="tiny muted">${tr("الأخطاء")}</span><div class="stepper"><button data-cnt="mistakes:-1" aria-label="${tr("أنقص")}">${icon('minus')}</button><output>${num(R.mistakes)}</output><button data-cnt="mistakes:1" aria-label="${tr("زد")}">${icon('plus')}</button></div></div>
          <div class="field center"><span class="tiny muted">${tr("التردد")}</span><div class="stepper"><button data-cnt="hes:-1" aria-label="${tr("أنقص")}">${icon('minus')}</button><output>${num(R.hes)}</output><button data-cnt="hes:1" aria-label="${tr("زد")}">${icon('plus')}</button></div></div>
        </div>
        <h3 class="mt">${tr("كيف كان حفظك؟")}</h3>
        <div class="grid halves mt-s">${[...GRADES].reverse().map((g) => `<button class="btn ${g.k === 3 ? 'teal' : 'ghost'}" data-grade="${g.k}">${g.label}</button>`).join('')}</div>
      </section>
      <p class="tiny muted mt">${p.srs.reps ? `${tr("روجع")} ${timesWord(p.srs.reps)}${p.srs.last ? ` · ${tr("آخرها")} ` + dateLabel(p.srs.last) : ''}` : tr("أول مراجعة لهذا المقطع")}${p.memorizedAt ? ` · ${tr("حُفظ")} ` + dateLabel(p.memorizedAt.slice(0, 10)) : p.kind === 'prior' ? ` · ${tr("من محفوظك السابق")}` : ''}</p>`}`;
  }

  function doneView(p) {
    const g = R.done.g;
    const next = diffDays(p.srs.due, day);
    const weak = g <= 1;
    const nextQ = queue ? dueReviews(day).filter((x) => x.id !== id)[0] : null;
    return `<section class="card center" style="padding:28px 18px">
      <h2 class="${weak ? '' : 'gold'}">${weak ? tr("لا بأس، التثبيت جزء من الحفظ") : g === 3 ? tr("ما شاء الله، حفظ متقن") : tr("أحسنت، والتكرار يزيده ثباتاً")}</h2>
      <p class="muted mt-s">${tr("المراجعة القادمة")} ${R.done.early ? `${tr("كما كانت")}: ` : ''}<b class="teal" style="font-weight:500">${daysWord(next)}</b>${next > 1 ? ` (${dateLabel(p.srs.due, { weekday: 'long', day: 'numeric', month: 'long' })})` : ''}.</p>
      ${weak ? reinforceView(p) : ''}
      <div class="row wrap gap mt" style="justify-content:center">${nextQ ? `<a class="btn primary" href="#/review/${nextQ.id}/q">${tr("المقطع التالي")} ${icon('chevL')}</a>` : ''}<a class="btn ${nextQ ? 'ghost' : 'primary'}" href="#/review">${queue && !nextQ ? tr("أتممت مراجعة اليوم") : tr("قائمة المراجعة")}</a></div>
    </section>`;
  }

  function reinforceView(p) {
    const target = 3;
    if (R.reinfPhase === 2) return `<p class="teal mt">${icon('check')} ${tr("أتممت تمرين التثبيت. سيعود إليك المقطع غداً")}.</p>`;
    return `<div class="card mt" style="text-align:start;background:rgba(var(--peach-c),.06);border-color:rgba(var(--peach-c),.3)">
      <b style="font-weight:500">${icon('repeat')} ${tr("تمرين تثبيت قصير")}</b>
      ${R.reinfPhase === 0 ? `<p class="small muted mt-s">${tr("اقرأ المقطع بالنظر بتركيز")} ${timesWord(target)}${tr("، ")}${tr("ثم سمّعه دون نظر")}.</p>
        <div class="stack mt-s">${range.map((a) => `<p class="q sm">${verseHTML(verses[a - 1].t, a)}</p>`).join('')}</div>
        <div class="row gap mt-s"><button class="btn teal" data-reinf>${tr("قرأته")} (${num(R.reinf)}/${num(target)})</button>${R.reinf >= target ? `<button class="btn primary" data-reinfhide>${tr("أخفِ وسمّع")}</button>` : ''}</div>`
      : `<p class="small muted mt-s">${tr("سمّع المقطع الآن من ذاكرتك")}.</p><div class="verse-hidden mt-s"></div><div class="row gap mt-s"><button class="btn teal" data-reinfok>${tr("سمّعته")}</button><button class="btn ghost" data-reinfagain>${tr("أحتاج قراءة أخرى")}</button></div>`}
    </div>`;
  }

  root.onclick = async (e) => {
    const b = e.target.closest('button'); if (!b) return;
    const ds = b.dataset;
    if ('map' in ds) return openMap(p0, verses, { blind: true });
    if (ds.all !== undefined) { R.all = !R.all; return paint(); }
    if (ds.reveal) { R.shown.add(+ds.reveal); return paint(); }
    if (ds.cnt) { const [k, d] = ds.cnt.split(':'); R[k] = Math.max(0, R[k] + +d); return paint(); }
    if (ds.grade !== undefined) {
      const g = +ds.grade;
      const p = state.passages.get(id);
      const early = p.srs.due > day;
      const srs = schedule(p.srs, g, { mistakes: R.mistakes, hesitations: R.hes, intervals: st.intervals, early, day });
      await put('passages', { ...p, srs });
      await put('reviews', { id: uid(), passageId: id, d: day, g, m: R.mistakes, h: R.hes, sec: Math.round((Date.now() - R.started) / 1000), early: early ? 1 : 0 });
      await logDay({ reviews: 1 });
      R.done = { g, early: early && g >= 2 };
      window.scrollTo({ top: 0 });
      return paint();
    }
    if (ds.reinf !== undefined) { R.reinf++; return paint(); }
    if (ds.reinfhide !== undefined) { R.reinfPhase = 1; return paint(); }
    if (ds.reinfagain !== undefined) { R.reinfPhase = 0; R.reinf = Math.max(0, R.reinf - 1); return paint(); }
    if (ds.reinfok !== undefined) {
      R.reinfPhase = 2;
      const p = state.passages.get(id);
      await put('reviews', { id: uid(), passageId: id, d: day, g: -1, kind: 'reinforce' });
      toast(tr("بارك الله فيك"));
      return paint();
    }
  };
  paint();
}
