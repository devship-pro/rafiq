import { tr } from '../locale.js';
// Guided memorisation session: one focused step at a time, auto-saved, resumable.
import { openWorkshop, workshopButton } from '../workshop.js';
import { mapButton, openMap } from '../memory-map.js';
import { state, setKV, delKV, put, del, uid, onChange } from '../db.js';
import { surahName, loadSurah, count, words, RIWAYA, surahOrder } from '../quran.js';
import { settings, todayAssignment, createLearningPassage, rangeFrom, estimateSession, AMOUNTS, passagesOf, MANDATORY, logDay, rangeLabel, learningPassage, PRAYERS, prayerProgress } from '../plan.js';
import { schedule, newSrs, today, diffDays, GRADES } from '../srs.js';
import { RECITERS, reciterOf, player, isPassageCached } from '../audio.js';
import { downloadNow, downloadError } from '../download-sheet.js';
import { verseHTML, tafsirGroups, tafsirHTML, TAFSIR_SRC, mark } from '../verses.js';
import { icon, esc, toast, sheet, confirmSheet, num, minutes, daysWord, timesWord, versesWord } from '../ui.js';
import { go, setTracking } from '../main.js';

const STEPS = [
  { t: tr("مراجعة المحفوظ السابق"), d: `${tr("سمّع ما حفظته سابقاً من ذاكرتك قبل أن تبدأ الجديد")}.` },
  { t: tr("فهم المعنى العام"), d: `${tr("اقرأ التفسير، ثم اشرح المعنى بأسلوبك")}.` },
  { t: tr("الاستماع وتصحيح التلاوة"), d: `${tr("استمع إلى قارئ متقن، واقرأ معه لتصحح نطقك")}.` },
  { t: tr("الحفظ التدريجي"), d: `${tr("آية آية: اقرأ، كرر، أخفِ، استرجع، ثم اربط")}.` },
  { t: tr("اختبار الفهم"), d: `${tr("تحقق من فهمك بكلماتك، وراجع بطاقات المفردات")}.` },
  { t: tr("التسميع دون نظر"), d: `${tr("سمّع المقطع كاملاً من ذاكرتك وسجّل أخطاءك بصدق")}.` },
  { t: tr("التدبر والعمل"), d: `${tr("دوّن ما تعلمته وكيف ستعمل به")}.` },
  { t: tr("إتمام الحفظ"), d: `${tr("تأكد من اكتمال المتطلبات ثم انتقل إلى التالي")}.` },
];
/** the triple method: one mushaf page — listen, read, then recite from memory, each a set number of times */
// U names what is being memorised: الصفحة، السورة or الآيات (all feminine, so the sentences agree)
const triSteps = (N, U) => [
  STEPS[0],
  { t: `${tr("استمع")} ${timesWord(N.listen)}`, d: `${tr("استمع إلى قارئ متقن يتلو")} ${U} ${tr("كاملة، وعينك على المصحف")}.` },
  { t: `${tr("اقرأ")} ${timesWord(N.read)}`, d: `${tr("اقرأ")} ${U} ${tr("بالنظر بصوت مسموع وبتأنٍّ، كما سمعتها من القارئ")}.` },
  { t: `${tr("سمّع")} ${timesWord(N.recite)}`, d: `${tr("سمّع")} ${U} ${tr("من ذاكرتك دون نظر، ثم تحقق منها وسجّل أخطاءك بصدق")}.` },
  ...(N.prayer ? [{ t: `${tr("ثبّتها مع الصلوات")}: ${timesWord(N.prayer * PRAYERS.length)}`, d: `${tr("سمّع")} ${U} ${tr("دون نظر")} ${timesWord(N.prayer)} ${tr("مع كل صلاة من الصلوات الخمس، ثم تنتقل إلى ما بعدها")}.` }] : []),
  STEPS[7],
];
// pr: { prayer: { n, u } } — u is the time of its last change, so counts from two devices merge per prayer
const freshTri = () => ({ listen: 0, read: 0, attempts: [], peek: [], checking: false, m: 0, h: 0, pr: {}, prCur: null });
const PREV_GRADES = [
  { g: 3, label: tr("متقن") }, { g: 2, label: tr("متردد") }, { g: 1, label: tr("كثير الأخطاء") }, { g: 0, label: tr("لم أتذكر") },
];
const QUESTIONS = [
  tr("ما الموضوع الرئيسي لهذه الآيات؟"),
  tr("ما معنى أصعب كلمة في المقطع؟"),
  tr("ما العلاقة بين هذه الآيات وما قبلها؟"),
  tr("هل في الآيات أمر أو نهي؟ ما هو؟"),
  tr("ما الهدايات المستفادة من المقطع؟"),
];
const REFLECT = [
  { k: 'learned', q: tr("ماذا تعلمت من هذه الآيات؟"), cat: 'benefit' },
  { k: 'guidance', q: tr("ما الهداية التي أستفيد منها؟"), cat: 'benefit' },
  { k: 'apply', q: tr("كيف يمكنني تطبيق ما تعلمته في حياتي؟"), cat: 'reflection' },
  { k: 'revisit', q: tr("هل هناك معنى أحتاج إلى مراجعته في التفسير؟"), cat: 'meaning' },
];

function freshSession(p, prev, method = 'guided') {
  return {
    method, tri: freshTri(), mod: Date.now(),
    id: uid(), passageId: p.id, riwaya: p.riwaya, s: p.s, a1: p.a1, a2: p.a2, startedAt: new Date().toISOString(), sec: 0, step: 0,
    prev: { passageId: prev?.id || null, grade: null, srsBefore: prev ? prev.srs : null, reinforce: 0, revealed: [], showAll: false },
    meaning: { understood: false, vocabDone: false, topic: '', explain: '' },
    listen: { listened: false, readAlong: false, teacher: false, fullPlays: 0, repeatEach: 1, repeatAll: 1, rate: 1 },
    memo: { cur: p.a1, v: {}, linkedUpTo: p.a1, linked: false, hide: 0 },
    quiz: { answers: {}, showTafsir: false },
    test: { mode: 'full', shown: 0, forgotten: [], mistakes: 0, hesitations: 0, grade: null, rnd: null, rndShown: false, clozeSeed: 1, clozeRevealed: [] },
    reflect: { answers: {}, noteIds: {} },
  };
}

/** the passage memorised just before the new one: the latest session, else the nearest earlier passage in plan order */
function previousPassage(riwaya, cur) {
  const mem = passagesOf(riwaya).filter((p) => p.state === 'memorized' && p.id !== cur.id);
  const sessions = mem.filter((p) => p.memorizedAt).sort((a, b) => b.memorizedAt.localeCompare(a.memorizedAt));
  if (sessions.length) return sessions[0];
  const st = settings();
  const order = surahOrder(st.startMode === 'mushaf' ? 'asc' : st.startMode === 'amma' ? 'desc' : st.order);
  const pos = (s, a) => order.indexOf(s) * 1000 + a;
  const here = pos(cur.s, cur.a1);
  const before = mem.filter((p) => pos(p.s, p.a2) < here).sort((a, b) => pos(b.s, b.a2) - pos(a.s, a.a2));
  return before[0] || mem.sort((a, b) => a.srs.due.localeCompare(b.srs.due))[0] || null;
}

export async function render(root, params) {
  const st = settings();
  let S = state.kv.activeSession;
  let saveT, ended = false, timer;
  // a session from the mushaf: #/session/from/<s>/<a>
  if (params[0] === 'from') {
    const s = +params[1], a = +params[2];
    if (S || learningPassage(st.riwaya)) {
      const ok = await confirmSheet(tr("لديك جلسة لم تكتمل"), tr("بدء مقطع جديد من المصحف يلغي الجلسة الحالية (المحفوظ السابق لا يتأثر). هل تريد المتابعة؟"), tr("ابدأ المقطع الجديد"));
      if (!ok) { go('#/session'); return; }
      await cancelSession(true);
      S = null; ended = false;
    }
    const r = await rangeFrom(st.riwaya, s, a, st.amount);
    const p = createLearningPassage(r, st.riwaya);
    S = freshSession(p, previousPassage(st.riwaya, p), st.method);
    await setKV('activeSession', S);
    history.replaceState(null, '', '#/session');
  }
  if (S && (state.passages.get(S.passageId)?.state !== 'learning' || S.riwaya !== st.riwaya)) { await delKV('activeSession'); S = null; }
  if (!S) {
    const assign = await todayAssignment();
    if (!assign) { root.innerHTML = `<div class="card empty">${icon('star')}<h2>${tr("لا يوجد مقطع جديد")}</h2><p class="muted mt-s">${tr("كل الآيات في خطتك مسجّلة محفوظة. ورد المراجعة ينتظرك")}.</p><a class="btn teal mt" href="#/review">${tr("إلى المراجعة")}</a></div>`; return; }
    const p = assign.passageId ? state.passages.get(assign.passageId) : createLearningPassage(assign, st.riwaya);
    S = freshSession(p, previousPassage(st.riwaya, p), st.method);
    await setKV('activeSession', S);
  }

  // a session keeps its method; one not yet started follows the current setting
  S.method ||= 'guided';
  S.tri ||= freshTri();
  S.tri.pr ||= {};
  if (S.method !== st.method && S.step === 0 && !(S.visited || []).length && S.prev.grade === null) { S.method = st.method; await setKV('activeSession', S); }
  const verses = await loadSurah(S.riwaya, S.s);
  const prevP = S.prev.passageId ? state.passages.get(S.prev.passageId) : null;
  const prevVerses = prevP ? await loadSurah(S.riwaya, prevP.s) : null;
  const tGroups = await tafsirGroups(S.riwaya, S.s, S.a1, S.a2);
  const range = []; for (let a = S.a1; a <= S.a2; a++) range.push(a);
  const n = range.length;
  const TRI = S.method === 'triple';
  const N = st.triple;
  const whole = S.a1 === 1 && S.a2 === verses.length;
  const pageRun = !whole && (S.a1 === 1 || verses[S.a1 - 2].p !== verses[S.a1 - 1].p) && (S.a2 === verses.length || verses[S.a2].p !== verses[S.a2 - 1].p) && verses[S.a1 - 1].p === verses[S.a2 - 1].p;
  const U = whole ? tr("السورة") : pageRun ? tr("الصفحة") : tr("الآيات");
  const STEPS_ = TRI ? triSteps(N, U) : STEPS;
  const LAST = STEPS_.length - 1;
  S.step = Math.min(S.step, LAST);
  const LISTEN_STEP = TRI ? 1 : 2;
  const pages = [verses[S.a1 - 1].p, verses[S.a2 - 1].pe ?? verses[S.a2 - 1].p];
  let dlAt = null; // progress of the running download, 0..1
  const dlLabel = () => (dlAt === null ? `${icon('download')} ${tr("نزّل المقطع MP")}3` : `${icon('download')} ${num(dlAt * 100)}${tr("٪")}`);
  let audioCached = await isPassageCached(S.riwaya, st.reciter[S.riwaya], S.s, S.a1, S.a2);
  // mod marks the user's last action; the study timer saves without it, so an idle open page never outranks another device
  const save = (now, idle) => { clearTimeout(saveT); if (ended) return; if (!idle) S.mod = Date.now(); if (now) return setKV('activeSession', S); saveT = setTimeout(() => setKV('activeSession', S), 350); };
  const vstate = (a) => (S.memo.v[a] ||= { look: 0, recall: 0, phase: 'look', shown: false, ok: false });
  const peek = new Set();

  setTracking(true);
  timer = setInterval(() => { if (document.visibilityState === 'visible') { S.sec += 15; save(false, true); } }, 15000);
  // the session changed on another device: continue from the merged copy, or leave if it was finished there
  const unsubData = onChange(() => {
    if (ended) return;
    const cur = state.kv.activeSession;
    if (cur && cur.id !== S.id && cur.passageId === S.passageId && state.passages.get(S.passageId)?.state === 'learning') {
      ended = true; clearTimeout(saveT); clearInterval(timer); // its amount was changed on another device
      go('#/session'); return;
    }
    if (cur?.id !== S.id || state.passages.get(S.passageId)?.state !== 'learning') {
      ended = true; clearTimeout(saveT); clearInterval(timer);
      if (cur?.id === S.id) delKV('activeSession');
      toast(tr("أُنهيت هذه الجلسة على جهازك الآخر")); go('#/home'); return;
    }
    if (cur === S) return;
    const step = S.step;
    S = cur; S.tri ||= freshTri(); S.tri.pr ||= {}; S.step = Math.min(step, LAST);
    if (!/^(TEXTAREA|INPUT|SELECT)$/.test(document.activeElement?.tagName || '')) repaint();
  });
  const unsub = player.subscribe(() => paintPlayerState());

  // ----- requirement checks -----
  function reqs() {
    const m = st.mandatory;
    if (TRI) {
      const at = S.tri.attempts, last = at[at.length - 1], pr = prayerProgress(S, N.prayer);
      return [
        { k: 'prevReview', label: tr("مراجعة المحفوظ السابق"), step: 0, req: m.prevReview, ok: !prevP || S.prev.grade !== null, why: tr("سمّع المحفوظ السابق وقيّمه") },
        { k: 'triListen', label: `${tr("الاستماع إلى القارئ")} ${timesWord(N.listen)}`, step: 1, req: true, ok: S.tri.listen >= N.listen, why: `${tr("استمعت")} ${num(S.tri.listen)} ${tr("من")} ${num(N.listen)}` },
        { k: 'teacher', label: tr("عرض التلاوة على معلم"), step: 1, req: m.teacher, ok: S.listen.teacher, why: tr("اعرض تلاوتك على معلم") },
        { k: 'triRead', label: `${tr("القراءة بالنظر")} ${timesWord(N.read)}`, step: 2, req: true, ok: S.tri.read >= N.read, why: `${tr("قرأت")} ${num(S.tri.read)} ${tr("من")} ${num(N.read)}` },
        { k: 'triRecite', label: `${tr("التسميع دون نظر")} ${timesWord(N.recite)}`, step: 3, req: true, ok: at.length >= N.recite, why: `${tr("سمّعت")} ${num(at.length)} ${tr("من")} ${num(N.recite)}` },
        { k: 'selfEval', label: tr("اجتياز التقييم الذاتي للحفظ"), step: 3, req: m.selfEval, ok: !!last && last.g >= 2, why: tr("يلزم أن يكون آخر تسميع «متقن» أو «متردد»") },
        ...(N.prayer ? [{ k: 'triPrayer', label: `${tr("التسميع مع الصلوات الخمس")} ${timesWord(pr.total)}`, step: 4, req: true, ok: pr.ok, why: `${tr("سمّعتها")} ${num(pr.done)} ${tr("من")} ${num(pr.total)}. ${tr("بقي")}: ${pr.left.map((x) => x.label).join(tr("، "))}` }] : []),
      ];
    }
    const vok = range.every((a) => S.memo.v[a]?.ok);
    const answered = Object.values(S.quiz.answers).filter((x) => (x || '').trim().length >= 5).length;
    const list = [
      { k: 'prevReview', ok: !prevP || S.prev.grade !== null, why: tr("سمّع المحفوظ السابق وقيّمه") },
      { k: 'meaning', ok: S.meaning.understood && S.meaning.explain.trim().length >= 10, why: tr("اقرأ التفسير واكتب المعنى بأسلوبك") },
      { k: 'vocab', ok: S.meaning.vocabDone, why: tr("راجع معاني الكلمات الصعبة") },
      { k: 'listening', ok: S.listen.listened && S.listen.readAlong, why: tr("استمع للمقطع واقرأ مع القارئ") },
      { k: 'memorizeAll', ok: vok, why: `${tr("احفظ كل الآيات")} (${num(range.filter((a) => S.memo.v[a]?.ok).length)} ${tr("من")} ${num(n)})` },
      { k: 'linking', ok: n === 1 ? vok : S.memo.linked, why: tr("اربط الآيات وسمّعها متصلة") },
      { k: 'quiz', ok: answered >= 2, why: tr("أجب عن سؤالين من أسئلة الفهم على الأقل") },
      { k: 'reciteBlind', ok: S.test.grade !== null, why: tr("سمّع المقطع كاملاً دون نظر") },
      { k: 'selfEval', ok: S.test.grade !== null && S.test.grade >= 2, why: tr("يلزم تقييم «متقن» أو «متردد» في التسميع") },
      { k: 'reflection', ok: Object.keys(S.reflect.noteIds).length > 0, why: tr("دوّن فائدة واحدة على الأقل") },
      { k: 'teacher', ok: S.listen.teacher, why: tr("اعرض تلاوتك على معلم") },
    ];
    return list.map((r) => ({ ...r, ...MANDATORY.find((x) => x.k === r.k), req: m[r.k] }));
  }
  const stepOk = (i) => reqs().filter((r) => r.step === i).every((r) => r.ok || !r.req);
  const stepDone = (i) => i < LAST && (S.visited || []).includes(i) && stepOk(i);

  // ----- painting -----
  let paintedStep = -1;
  const previous = () => S.step === 0 && prevP;
  const mapBlind = () => !!previous() || (TRI ? S.step >= 3 && S.step < LAST : [4,5].includes(S.step) || (S.step === 3 && S.memo.v[S.memo.cur]?.phase === 'recall'));
  function paint(keepScroll) {
    const y = scrollY;
    if (paintedStep !== S.step) player.stop();
    S.visited ||= [];
    if (paintedStep >= 0 && paintedStep !== S.step && !S.visited.includes(paintedStep)) S.visited.push(paintedStep);
    paintedStep = S.step;
    root.innerHTML = `
      <div class="sess-top">
        <div class="sess-title">
          <button class="icon-btn" data-exit aria-label="${tr("حفظ والخروج")}">${icon('x')}</button>
          <div class="grow"><b>${tr("سورة")} ${esc(surahName(S.s))}</b> <span class="muted small">${S.a1 === S.a2 ? `${tr("الآية")} ${S.a1}` : `${S.a1}–${S.a2}`}${TRI ? ` · ${tr("صفحة")} ${num(pages[0])}${pages[1] !== pages[0] ? '–' + num(pages[1]) : ''}` : ''} · ${RIWAYA[S.riwaya]}</span></div>
          <span class="tiny muted" aria-live="off">${num(S.step + 1)}/${num(STEPS_.length)}</span>
        </div>
        <button class="chip amount-chip" data-amount aria-haspopup="dialog">${icon('target')} ${tr("المقدار")}: ${whole ? tr("السورة كاملة") : `${pageRun ? tr("صفحة") : versesWord(n)}`} <span class="teal">${tr("غيّره")}</span></button>
        <button class="chip amount-chip" data-dl>${dlLabel()}</button>
        <div class="steps" role="tablist" aria-label="${tr("خطوات الجلسة")}">${STEPS_.map((x, i) => `<i role="tab" tabindex="-1" aria-selected="${i === S.step}" aria-label="${x.t}" class="${i === S.step ? 'cur' : stepDone(i) ? 'done' : ''}" data-goto="${i}" style="cursor:pointer;height:6px"></i>`).join('')}</div>
      </div>
      <section class="card step-card" aria-labelledby="step-h">
        <div class="step-head"><span class="n">${num(S.step + 1)}</span><div><h2 id="step-h" tabindex="-1">${STEPS_[S.step].t}</h2><p class="small muted">${STEPS_[S.step].d}</p></div></div>
        ${S.step === LAST ? '' : `<div class="study-tools mb">${mapButton(previous() || S, previous() ? prevVerses : verses, mapBlind())}${mapBlind()?'':workshopButton()}</div>`}
        <div data-body>${(TRI ? TBODY : BODY)[S.step]()}</div>
      </section>
      ${S.step < LAST ? `<div class="step-nav">
        ${S.step > 0 ? `<button class="btn ghost" data-step="-1">${icon('chevR')} ${tr("السابق")}</button>` : '<span></span>'}
        <button class="btn ${stepOk(S.step) ? 'primary' : ''}" data-step="1">${tr("التالي")} ${icon('chevL')}</button>
      </div>` : ''}`;
    if (keepScroll) scrollTo(0, y); else { scrollTo(0, 0); root.querySelector('#step-h')?.focus({ preventScroll: true }); }
    paintPlayerState();
  }
  const repaint = () => paint(true);

  const gradeBtns = (attr, current, list) => `<div class="chips" role="radiogroup">${list.map((x) => `<button class="chip" role="radio" aria-checked="${current === x.g}" data-${attr}="${x.g}">${x.label}</button>`).join('')}</div>`;
  const check = (key, checked, title, sub = '') => `<label class="check ${checked ? 'done' : ''}"><input type="checkbox" data-check="${key}" ${checked ? 'checked' : ''}><span class="box">${icon('check')}</span><span class="t"><b>${title}</b>${sub ? `<small>${sub}</small>` : ''}</span></label>`;
  const hiddenVerse = (a, label = '') => `<div class="verse-hidden row" style="padding:6px 10px"><span class="tiny" style="color:var(--mut)">${label || `${tr("الآية")} ` + num(a)}</span></div>`;

  const BODY = [
    // 1. previous passage
    () => {
      if (!prevP) return `<div class="empty">${icon('moon')}<p>${tr("هذه أول جلسة لك، فلا يوجد محفوظ سابق لمراجعته")}.</p><p class="small mt-s">${tr("ابدأ بالخطوة التالية مباشرة")}.</p></div>`;
      const pv = []; for (let a = prevP.a1; a <= prevP.a2; a++) pv.push(a);
      const weak = S.prev.grade !== null && S.prev.grade <= 1;
      return `<div class="row between wrap gap"><span class="pill blue">${esc(rangeLabel(prevP))}</span>
          <button class="btn sm ghost" data-prevall>${icon(S.prev.showAll ? 'eyeOff' : 'eye')} ${S.prev.showAll ? tr("أخفِ النص") : tr("أظهر النص كاملاً")}</button></div>
        <p class="small muted mt">${tr("سمّع المقطع من ذاكرتك. إن توقفت، اكشف الآية التي تحتاجها فقط")}.</p>
        <div class="stack mt">${pv.map((a) => S.prev.showAll || S.prev.revealed.includes(a)
          ? `<div class="verse-card"><p class="q sm">${verseHTML(prevVerses[a - 1].t, a)}</p></div>`
          : `<button class="verse-card row between" style="width:100%;cursor:pointer;color:inherit;padding:10px 16px" data-reveal="${a}"><span class="muted small">${tr("الآية")} ${num(a)} ${tr("مخفية")}</span><span class="small teal row gap-s">${icon('eye')} ${tr("اكشفها")}</span></button>`).join('')}</div>
        <h3 class="mt">${tr("كيف كان تسميعك؟")}</h3><div class="mt-s">${gradeBtns('prevg', S.prev.grade, PREV_GRADES)}</div>
        ${weak ? `<div class="notice warn mt">${icon('info')}<div><b style="font-weight:500">${tr("نقترح تثبيت هذا المقطع قبل الجديد")}</b><p class="small mt-s">${tr("البناء على حفظ ضعيف يُضعف الاثنين. اقرأه بالنظر بضع مرات ثم سمّعه من جديد")}.</p>
          <div class="row wrap gap-s mt-s"><button class="btn sm teal" data-reinf>${icon('repeat')} ${tr("قرأته مرة")} (${num(S.prev.reinforce)})</button><button class="btn sm ghost" data-regrade>${tr("سمّعته من جديد")}</button><button class="btn sm ghost" data-reviewonly>${tr("اجعل اليوم للتثبيت فقط")}</button></div></div></div>` : ''}
        ${S.prev.grade !== null && !weak ? `<p class="small teal mt">${icon('check')} ${tr("سُجّلت المراجعة، وموعدها القادم")} ${daysWord(Math.max(0, diffDays(prevP.srs.due, today())))}.</p>` : ''}`;
    },
    // 2. meaning
    () => `<p class="src">${TAFSIR_SRC}</p>
      <div class="stack mt">${tGroups.map((g) => `<div class="verse-card"><p class="q sm">${g.verses.map((a) => verseHTML(verses[a - 1].t, a, { attrs: `data-vocabverse="${a}"` })).join(' ')}</p><div class="mt-s">${tafsirHTML(g, S.riwaya)}</div></div>`).join('')}</div>
      <p class="tiny muted mt-s">${icon('info')} ${tr("اضغط على أي كلمة صعبة لإضافتها إلى بطاقات المفردات بمعناها كما فهمته من التفسير")}.</p>
      <div data-vocablist class="chips mt-s">${vocabChips()}</div>
      <div class="personal mt">
        <p class="kicker">${tr("فهمك الشخصي — يُحفظ في دفترك، وليس تفسيراً")}</p>
        <label class="field mt-s"><span>${tr("الموضوع الرئيسي للمقطع")}</span><input type="text" data-in="meaning.topic" value="${esc(S.meaning.topic)}" placeholder="${tr("في كلمات قليلة")}"></label>
        <label class="field mt-s"><span>${tr("اشرح المعنى العام بأسلوبك")}</span><textarea data-in="meaning.explain" placeholder="${tr("جملة أو جملتان تكفيان")}">${esc(S.meaning.explain)}</textarea></label>
      </div>
      <div class="mt">${check('meaning.understood', S.meaning.understood, tr("قرأت التفسير وفهمت المعنى العام"))}${check('meaning.vocabDone', S.meaning.vocabDone, tr("راجعت معاني الكلمات الصعبة"))}</div>`,
    // 3. listening
    () => {
      const recs = RECITERS[S.riwaya];
      const rec = reciterOf(S.riwaya, st.reciter[S.riwaya]);
      return `<div class="player">
          <button class="play-btn" data-playall aria-label="${tr("تشغيل المقطع")}">${icon('play')}</button>
          <div class="grow" style="min-width:180px"><label class="field"><span class="tiny">${tr("القارئ")}</span><select data-reciter>${recs.map((r) => `<option value="${r.id}" ${r.id === rec.id ? 'selected' : ''}>${esc(r.name)}</option>`).join('')}</select></label></div>
        </div>
        ${rec.note ? `<p class="tiny muted mt-s">${esc(rec.note)}</p>` : ''}
        <div class="row wrap gap mt">
          <div class="field"><span class="tiny muted">${tr("تكرار كل آية")}</span><div class="stepper"><button data-rep="each:-1" aria-label="${tr("أقل")}">${icon('minus')}</button><output>${num(S.listen.repeatEach)}</output><button data-rep="each:1" aria-label="${tr("أكثر")}">${icon('plus')}</button></div></div>
          <div class="field"><span class="tiny muted">${tr("تكرار المقطع")}</span><div class="stepper"><button data-rep="all:-1" aria-label="${tr("أقل")}">${icon('minus')}</button><output>${num(S.listen.repeatAll)}</output><button data-rep="all:1" aria-label="${tr("أكثر")}">${icon('plus')}</button></div></div>
          <div class="field"><span class="tiny muted">${tr("السرعة")}</span><div class="seg" role="group" aria-label="${tr("سرعة التشغيل")}">${[0.75, 1, 1.25].map((r) => `<button aria-pressed="${S.listen.rate === r}" data-rate="${r}">${r === 1 ? tr("عادية") : r < 1 ? tr("أبطأ") : tr("أسرع")}</button>`).join('')}</div></div>
        </div>
        <p class="tiny muted mt-s" data-pstate aria-live="polite"></p>
        <div class="stack mt">${range.map((a) => `<div class="verse-card row gap" data-pv="${a}"><button class="icon-btn" data-playone="${a}" aria-label="${tr("تشغيل الآية")} ${a}">${icon('play')}</button><p class="q sm grow">${verseHTML(verses[a - 1].t, a)}</p></div>`).join('')}</div>
        <div class="row wrap gap-s mt"><button class="btn sm ghost" data-dl>${dlLabel()}</button>${audioCached ? `<span class="tiny muted row gap-s">${icon('check')} ${tr("يعمل دون اتصال")}</span>` : ''}</div>
        <div class="mt">${check('listen.listened', S.listen.listened, tr("استمعت للمقطع كاملاً"), tr("يُعلَّم تلقائياً عند انتهاء التشغيل، أو علّمه إن استمعت من مصدر آخر"))}
          ${check('listen.readAlong', S.listen.readAlong, tr("قرأت مع القارئ وصححت قراءتي"))}
          ${check('listen.teacher', S.listen.teacher, tr("عرضت تلاوتي على معلم متقن"), st.mandatory.teacher ? tr("مطلوب في إعداداتك") : tr("اختياري، ويُسجّل في سجلّك"))}</div>
        <div class="notice mt">${icon('info')}<span class="small">${tr("الاستماع يعين على ضبط التلاوة، لكنه لا يضمن صحة النطق والتجويد. يُستحسن عرض تلاوتك على معلم متقن")}.</span></div>`;
    },
    // 4. progressive memorisation
    () => {
      const a = S.memo.cur;
      const v = vstate(a);
      const reps = st.reps;
      const okCount = range.filter((x) => S.memo.v[x]?.ok).length;
      const okUpTo = (() => { let k = S.a1 - 1; while (k + 1 <= S.a2 && S.memo.v[k + 1]?.ok) k++; return k; })();
      const phases = [tr("اقرأ بالنظر"), tr("كرر بتركيز"), tr("أخفِ واسترجع"), tr("تحقق")];
      const ph = v.phase === 'look' ? (v.look >= Math.ceil(reps.look / 2) ? 1 : 0) : v.shown ? 3 : 2;
      const verseBody = v.phase === 'look' || v.shown
        ? `<p class="q lg" data-memoverse>${verseHTML(verses[a - 1].t, a, { hide: v.phase === 'look' ? S.memo.hide : 0, revealed: peek })}</p>`
        : `${hiddenVerse(a, tr("الآية مخفية — اقرأها من ذاكرتك"))}<p class="small muted mt-s">${tr("تلميح إن احتجت")}: <button class="link" data-hint>${tr("أظهر أول كلمة")}</button> <span class="q sm" data-hinttext></span></p>`;
      let actions;
      if (v.ok) actions = `<p class="teal">${icon('check')} ${tr("حفظت هذه الآية")}</p>${a < S.a2 ? `<button class="btn primary mt-s" data-nextverse>${tr("الآية التالية")} ${icon('chevL')}</button>` : ''}<button class="btn sm ghost mt-s" data-redo>${tr("كررها مرة أخرى")}</button>`;
      else if (v.phase === 'look') actions = `<div class="row wrap gap"><div class="counter"><button class="btn teal" data-look>${icon('repeat')} ${tr("قرأتها")}</button><span class="big">${num(v.look)}</span><span class="muted small">/ ${num(reps.look)}</span></div>
          <button class="btn ${v.look >= reps.look ? 'primary' : 'ghost'}" data-hide>${icon('eyeOff')} ${tr("أخفِ وحاول الاسترجاع")}</button></div>
          <div class="field mt"><span class="tiny muted">${tr("إخفاء تدريجي للكلمات")}</span><div class="seg" role="group" aria-label="${tr("مستوى إخفاء الكلمات")}">${[tr("لا شيء"), tr("قليل"), tr("النصف"), tr("إلا الأولى"), tr("الكل")].map((l, i) => `<button aria-pressed="${S.memo.hide === i}" data-hidelevel="${i}">${l}</button>`).join('')}</div></div>`;
      else if (!v.shown) actions = `<button class="btn primary" data-verify>${icon('eye')} ${tr("تحقق — أظهر الآية")}</button>`;
      else actions = `<p class="small">${tr("هل استرجعتها صحيحة كلمةً كلمة؟")}</p><div class="row wrap gap mt-s"><button class="btn teal" data-recall="1">${icon('check')} ${tr("نعم، صحيحة")}</button><button class="btn ghost" data-recall="0">${tr("أخطأت أو ترددت")}</button></div><p class="tiny muted mt-s">${tr("استرجاع صحيح")} ${num(v.recall)} ${tr("من")} ${num(reps.recall)}</p>`;
      const linkTarget = okUpTo;
      const showLink = n > 1 && linkTarget > S.memo.linkedUpTo && linkTarget >= S.a1 + 1;
      return `<div class="row wrap gap-s" role="group" aria-label="${tr("آيات المقطع")}">${range.map((x) => `<button class="chip ${x === a ? 'on' : ''}" data-goverse="${x}" aria-current="${x === a}">${S.memo.v[x]?.ok ? icon('check') : ''}${num(x)}</button>`).join('')}</div>
        <div class="row between mt"><span class="small muted">${tr("المحفوظ")}: ${num(okCount)} ${tr("من")} ${num(n)}</span><div class="dots" aria-hidden="true">${phases.map((_, i) => `<i class="${i <= ph ? 'on' : ''}"></i>`).join('')}</div></div>
        <div class="verse-card cur mt">
          <div class="row between"><span class="pill gold">${phases[ph]}</span><button class="icon-btn" data-playone="${a}" aria-label="${tr("استمع للآية")}">${icon('headphones')}</button></div>
          <div class="mt-s">${verseBody}</div>
          <div class="mt">${actions}</div>
        </div>
        ${showLink ? `<div class="verse-card mt" style="border-color:rgba(127,214,208,.4)"><b style="font-weight:500">${icon('layers')} ${tr("اربط الآيات")} ${num(S.a1)}–${num(linkTarget)}</b><p class="small muted mt-s">${tr("أغمض عينيك وسمّعها متصلة من أولها، لتثبت مواضع الانتقال بين الآيات")}.</p><button class="btn teal mt-s" data-link="${linkTarget}">${tr("سمّعتها متصلة")}</button></div>` : ''}
        ${okCount === n && (n === 1 || S.memo.linkedUpTo >= S.a2) && !S.memo.linked && n > 1 ? `<div class="verse-card mt" style="border-color:rgba(232,207,156,.5)"><b style="font-weight:500">${icon('star')} ${tr("سمّع المقطع كاملاً")}</b><p class="small muted mt-s">${tr("من الآية")} ${num(S.a1)} ${tr("إلى")} ${num(S.a2)} ${tr("دون نظر")}.</p><button class="btn primary mt-s" data-linkall>${tr("سمّعته كاملاً")}</button></div>` : ''}
        ${S.memo.linked ? `<p class="teal mt">${icon('check')} ${tr("ربطت المقطع كاملاً. انتقل إلى الخطوة التالية")}.</p>` : ''}
        <p class="tiny muted mt">${tr("عدد التكرار وحده لا يدل على الحفظ؛ المعيار أن تسترجع الآية صحيحة دون نظر")}.</p>`;
    },
    // 5. understanding test
    () => {
      const cards = vocabNotes();
      return `<p class="small muted">${tr("أجب بكلماتك. لا توجد هنا إجابات نموذجية مولّدة؛ قارن فهمك بالتفسير المعتمد")}.</p>
        <div class="stack mt">${QUESTIONS.map((q, i) => `<label class="field"><span>${q}</span><textarea rows="2" data-in="quiz.answers.${i}" placeholder="${tr("إجابتك…")}">${esc(S.quiz.answers[i] || '')}</textarea></label>`).join('')}</div>
        <button class="btn sm ghost mt" data-showtafsir>${icon(S.quiz.showTafsir ? 'eyeOff' : 'eye')} ${S.quiz.showTafsir ? tr("أخفِ التفسير") : tr("قارن بالتفسير الميسر")}</button>
        ${S.quiz.showTafsir ? `<div class="stack mt-s">${tGroups.map((g) => `<div><span class="tiny muted">${tr("الآيات")} ${g.verses.join(tr("، "))}</span>${tafsirHTML(g, S.riwaya)}</div>`).join('')}<p class="src">${TAFSIR_SRC}</p></div>` : ''}
        <h3 class="mt">${tr("بطاقات المفردات")}</h3>
        ${cards.length ? `<p class="tiny muted mt-s">${tr("اضغط على البطاقة لقلبها")}.</p><div class="grid halves mt-s">${cards.map((c) => `<button class="flash" data-flip style="border:0;background:none;padding:0;color:inherit;text-align:center"><div class="in"><div class="f q sm">${esc(c.word)}</div><div class="b small">${esc(c.text)}<br><span class="tiny muted">${tr("من فهمك")}</span></div></div></button>`).join('')}</div>`
        : `<p class="small muted mt-s">${tr("لم تضف كلمات بعد. يمكنك إضافتها من خطوة «فهم المعنى» بالضغط على الكلمة")}.</p>`}
        <p class="tiny muted mt">${tr("لا تُعرض أسئلة اختيار من متعدد لعدم توفر أسئلة موثّقة؛ الشرح الذاتي أنفع للفهم")}.</p>`;
    },
    // 6. recitation test
    () => {
      const t = S.test;
      const tabs = [['full', tr("تسميع كامل")], ['random', tr("من موضع عشوائي")], ['cloze', tr("أكمل الكلمات")]];
      let body = '';
      if (t.mode === 'full') {
        body = `<div class="row between wrap gap"><p class="small muted">${tr("سمّع المقطع كله من ذاكرتك، واكشف الآيات واحدة بعد أخرى للتحقق")}.</p>${t.shown < n ? `<button class="btn sm teal" data-shownext>${icon('eye')} ${tr("أظهر الآية التالية")}</button>` : ''}</div><div class="stack mt">${range.map((a, i) => i < t.shown
          ? `<div class="verse-card ${t.forgotten.includes(a) ? '' : 'ok'}"><p class="q sm">${verseHTML(verses[a - 1].t, a)}</p><label class="check" style="padding:6px 0 0"><input type="checkbox" data-forgot="${a}" ${t.forgotten.includes(a) ? 'checked' : ''}><span class="box">${icon('check')}</span><span class="t small">${tr("نسيت هذه الآية")}</span></label></div>`
          : hiddenVerse(a)).join('')}</div>
          ${t.shown < n ? `<button class="btn teal mt" data-shownext data-second>${icon('eye')} ${tr("أظهر الآية التالية")}</button>` : `<p class="small teal mt">${tr("كشفت المقطع كله")}.</p>`}`;
      } else if (t.mode === 'random') {
        const a = t.rnd;
        body = `<p class="small muted">${tr("ابدأ التسميع من آية يختارها التطبيق عشوائياً؛ هذا يقوّي حفظ المواضع لا التسلسل فقط")}.</p>
          <button class="btn sm ghost mt" data-rnd>${icon('shuffle')} ${a ? tr("موضع آخر") : tr("اختر موضعاً")}</button>
          ${a ? `<div class="verse-card mt">${a > S.a1 ? `<p class="tiny muted">${tr("الآية السابقة")}:</p><p class="q sm" style="opacity:.6">${verseHTML(verses[a - 2].t, a - 1)}</p>` : `<p class="tiny muted">${tr("ابدأ من أول المقطع")}.</p>`}
            <p class="kicker mt-s">${tr("سمّع الآية")} ${num(a)} ${tr("وما بعدها حتى آخر المقطع")}</p>
            ${t.rndShown ? range.filter((x) => x >= a).map((x) => `<p class="q sm">${verseHTML(verses[x - 1].t, x)}</p>`).join('') : hiddenVerse(a)}
            ${t.rndShown ? '' : `<button class="btn teal mt-s" data-rndshow>${icon('eye')} ${tr("تحقق")}</button>`}</div>` : ''}`;
      } else {
        const cloze = clozeSet();
        const rev = new Set(t.clozeRevealed);
        body = `<p class="small muted">${tr("اقرأ المقطع وأكمل الكلمات المخفية من ذاكرتك، ثم اضغط على الكلمة لتتحقق منها")}.</p>
          <p class="q mt" data-cloze>${range.map((a) => verseHTML(verses[a - 1].t, a, { cloze: cloze.get(a), revealed: new Set([...rev].filter((k) => k.startsWith(a + ':')).map((k) => +k.split(':')[1])) })).join(' ')}</p>
          <div class="row gap-s mt-s"><button class="btn sm ghost" data-newcloze>${icon('shuffle')} ${tr("كلمات أخرى")}</button><span class="tiny muted">${tr("كشفت")} ${num(rev.size)} ${tr("كلمة")}</span></div>`;
      }
      return `<div class="tabs" role="tablist">${tabs.map(([k, l]) => `<button role="tab" aria-selected="${t.mode === k}" data-tmode="${k}">${l}</button>`).join('')}</div>${body}
        <div class="card tight mt" style="background:rgba(10,12,32,.4)">
          <div class="row wrap gap" style="justify-content:space-around">
            <div class="field center"><span class="tiny muted">${tr("الأخطاء")}</span><div class="stepper"><button data-cnt="mistakes:-1" aria-label="${tr("أنقص الأخطاء")}">${icon('minus')}</button><output>${num(t.mistakes)}</output><button data-cnt="mistakes:1" aria-label="${tr("زد الأخطاء")}">${icon('plus')}</button></div></div>
            <div class="field center"><span class="tiny muted">${tr("التردد")}</span><div class="stepper"><button data-cnt="hesitations:-1" aria-label="${tr("أنقص التردد")}">${icon('minus')}</button><output>${num(t.hesitations)}</output><button data-cnt="hesitations:1" aria-label="${tr("زد التردد")}">${icon('plus')}</button></div></div>
            <div class="field center"><span class="tiny muted">${tr("آيات منسية")}</span><output style="font-size:1.3rem">${num(t.forgotten.length)}</output></div>
          </div>
        </div>
        <h3 class="mt">${tr("تقييمك النهائي للتسميع")}</h3><div class="mt-s">${gradeBtns('tgrade', t.grade, [{ g: 3, label: tr("متقن") }, { g: 2, label: tr("متردد") }, { g: 1, label: tr("كثير الأخطاء") }, { g: 0, label: tr("لم أتذكر") }])}</div>
        ${t.grade !== null && t.grade <= 1 ? `<div class="notice warn mt">${icon('info')}<div class="small">${tr("لا بأس، هذا جزء طبيعي من الحفظ. ارجع إلى الحفظ التدريجي للآيات التي تعثرت فيها ثم سمّع من جديد")}.<div class="mt-s"><button class="btn sm teal" data-goto="3">${tr("ارجع إلى الحفظ التدريجي")}</button></div></div></div>` : ''}
        <p class="tiny muted mt">${tr("لا يتحقق التطبيق من تلاوتك صوتياً لأن التعرف الآلي على التلاوة غير موثوق بما يكفي؛ التقييم ذاتي، والأفضل التسميع على شخص آخر")}.</p>`;
    },
    // 7. reflection
    () => `<p class="small muted">${tr("تأملاتك تُحفظ في دفترك على جهازك فقط، وتبقى منفصلة عن التفسير المعتمد")}.</p>
      <div class="stack mt personal">${REFLECT.map((r) => `<label class="field"><span>${r.q}</span><textarea rows="2" data-in="reflect.answers.${r.k}" placeholder="${tr("اكتب ما يحضرك…")}">${esc(S.reflect.answers[r.k] || '')}</textarea></label>`).join('')}</div>
      <div class="row gap mt"><button class="btn teal" data-savereflect>${icon('note')} ${tr("احفظ في دفتر التدبر")}</button>${Object.keys(S.reflect.noteIds).length ? `<span class="small teal">${icon('check')} ${tr("محفوظ")}</span>` : ''}</div>`,
    // 8. completion
    () => {
      const rs = reqs();
      const missing = rs.filter((r) => r.req && !r.ok);
      const ready = !missing.length;
      return `<div class="list">${rs.filter((r) => r.req || r.ok).map((r) => `<div class="req ${r.ok ? 'ok' : r.req ? 'no' : 'opt'}">${icon(r.ok ? 'check' : r.req ? 'info' : 'minus')}<span class="grow">${r.label}${r.req ? '' : ` <span class="tiny muted">(${tr("اختياري)")}</span>`}${!r.ok && r.req ? `<br><span class="tiny muted">${r.why}</span>` : ''}</span>${!r.ok && r.req ? `<button class="btn sm ghost" data-goto="${r.step}">${tr("اذهب")}</button>` : ''}</div>`).join('')}</div>
        <p class="tiny muted mt-s">${tr("يمكنك تخصيص المتطلبات الإلزامية من")} <a href="#/settings/session">${tr("الإعدادات")}</a>.</p>
        <div class="mt">
          <button class="btn primary big block" data-complete ${ready ? '' : 'disabled aria-disabled="true"'} aria-describedby="why-disabled">${icon('sparkle')} ${tr("الانتقال إلى المحفوظ التالي")}</button>
          <p id="why-disabled" class="small ${ready ? 'teal' : 'muted'} mt-s center">${ready ? `${tr("اكتملت المتطلبات. سيُضاف المقطع إلى جدول المراجعة ابتداءً من اليوم")}.` : `${tr("الزر غير متاح بعد: بقي")} ${missing.map((m) => '«' + m.label + '»').join(tr("، "))}.`}</p>
        </div>
        <div class="row between mt"><span class="tiny muted">${icon('clock')} ${tr("مدة الجلسة")}: ${minutes(S.sec / 60)}</span><button class="link small" data-cancel>${tr("إلغاء هذه الجلسة")}</button></div>`;
    },
  ];

  // ----- triple method -----
  const pageText = () => `<div class="mushaf mt"><p class="q">${range.map((a) => verseHTML(verses[a - 1].t, a, { attrs: `data-pv="${a}"` })).join(' ')}</p></div>`;
  const counter = (done, total) => `<div class="tri-count" aria-label="${num(Math.min(done, total))} ${tr("من")} ${num(total)}"><div class="dots big" aria-hidden="true">${Array.from({ length: Math.max(total, done) }, (_, i) => `<i class="${i < done ? 'on' : ''}${i >= total ? ' extra' : ''}"></i>`).join('')}</div><b>${num(done)} <span class="muted small">/ ${num(total)}</span></b></div>`;
  const peekList = () => range.map((a) => S.tri.peek.includes(a)
    ? `<div class="verse-card"><p class="q sm">${verseHTML(verses[a - 1].t, a)}</p></div>`
    : `<button class="verse-card row between" style="width:100%;cursor:pointer;color:inherit;padding:10px 16px" data-tripeek="${a}"><span class="muted small">${tr("الآية")} ${num(a)} ${tr("مخفية")}</span><span class="small teal row gap-s">${icon('eye')} ${tr("اكشفها")}</span></button>`).join('');
  const TGRADES = [{ g: 3, label: tr("متقن") }, { g: 2, label: tr("متردد") }, { g: 1, label: tr("كثير الأخطاء") }, { g: 0, label: tr("لم أتذكر") }];
  const TBODY = [
    BODY[0],
    // listen
    () => {
      const recs = RECITERS[S.riwaya];
      const rec = reciterOf(S.riwaya, st.reciter[S.riwaya]);
      const done = S.tri.listen >= N.listen;
      const left = Math.max(1, N.listen - S.tri.listen);
      return `${counter(S.tri.listen, N.listen)}
        <div class="player mt">
          <button class="play-btn" data-playall aria-label="${tr("تشغيل")} ${U}">${icon('play')}</button>
          <div class="grow" style="min-width:180px"><label class="field"><span class="tiny">${tr("القارئ")}</span><select data-reciter>${recs.map((r) => `<option value="${r.id}" ${r.id === rec.id ? 'selected' : ''}>${esc(r.name)}</option>`).join('')}</select></label></div>
        </div>
        ${rec.note ? `<p class="tiny muted mt-s">${esc(rec.note)}</p>` : ''}
        <div class="row wrap gap mt"><div class="field"><span class="tiny muted">${tr("السرعة")}</span><div class="seg" role="group" aria-label="${tr("سرعة التشغيل")}">${[0.75, 1, 1.25].map((r) => `<button aria-pressed="${S.listen.rate === r}" data-rate="${r}">${r === 1 ? tr("عادية") : r < 1 ? tr("أبطأ") : tr("أسرع")}</button>`).join('')}</div></div></div>
        <p class="tiny muted mt-s">${done ? `${tr("أتممت الاستماع المطلوب، ولك أن تستزيد")}.` : `${tr("زر التشغيل يتلو")} ${U} ${left === 1 ? tr("مرة واحدة") : timesWord(left) + ` ${tr("متتالية")}`}${tr("، ")}${tr("وتُحسب كل مرة تكتمل")}.`}</p>
        <p class="tiny muted" data-pstate aria-live="polite"></p>
        ${pageText()}
        <div class="row wrap gap-s mt">
          <button class="btn sm ghost" data-triplus="listen">${icon('plus')} ${tr("استمعت مرة من مصدر آخر")}</button>
          ${S.tri.listen ? `<button class="btn sm ghost" data-triminus="listen">${icon('minus')} ${tr("أنقص واحدة")}</button>` : ''}
          <button class="btn sm ghost" data-dl>${dlLabel()}</button>${audioCached ? `<span class="tiny muted row gap-s">${icon('check')} ${tr("يعمل دون اتصال")}</span>` : ''}
        </div>
        <div class="mt">${check('listen.teacher', S.listen.teacher, tr("عرضت تلاوتي على معلم متقن"), st.mandatory.teacher ? tr("مطلوب في إعداداتك") : tr("اختياري، ويُسجّل في سجلّك"))}</div>
        <div class="notice mt">${icon('info')}<span class="small">${tr("الاستماع يعين على ضبط التلاوة، لكنه لا يضمن صحة النطق والتجويد. يُستحسن عرض تلاوتك على معلم متقن")}.</span></div>`;
    },
    // read
    () => {
      const done = S.tri.read >= N.read;
      return `${counter(S.tri.read, N.read)}
        <p class="small muted mt">${tr("اقرأ")} ${U} ${tr("من أولها إلى آخرها بالنظر، بصوت مسموع، وتمهّل في المواضع التي سمعتها من القارئ. بعد كل قراءة كاملة اضغط الزر")}.</p>
        ${pageText()}
        <div class="row wrap gap mt">
          <button class="btn ${done ? 'ghost' : 'primary'}" data-triplus="read">${icon('repeat')} ${tr("أتممت قراءة")} ${U}</button>
          ${S.tri.read ? `<button class="btn sm ghost" data-triminus="read">${icon('minus')} ${tr("أنقص واحدة")}</button>` : ''}
        </div>
        ${done ? `<p class="teal mt">${icon('check')} ${tr("قرأتها")} ${timesWord(S.tri.read)}. ${tr("انتقل إلى التسميع")}.</p>` : ''}`;
    },
    // recite
    () => {
      const t = S.tri, at = t.attempts, k = at.length + 1;
      const enough = at.length >= N.recite;
      const last = at[at.length - 1];
      let body;
      if (!t.checking) {
        body = `${counter(at.length, N.recite)}
          <p class="kicker mt">${enough ? tr("تسميع إضافي") : `${tr("المحاولة")} ${num(k)} ${tr("من")} ${num(N.recite)}`}</p>
          <p class="small muted mt-s">${tr("سمّع")} ${U} ${tr("من أولها دون نظر. إن توقفت فاكشف الآية التي تحتاجها فقط، وتُسجَّل على هذه المحاولة")}.</p>
          <div class="stack mt">${peekList()}</div>
          <button class="btn primary mt" data-tricheck>${icon('eye')} ${tr("انتهيت — تحقق من تسميعي")}</button>`;
      } else {
        body = `<p class="kicker">${tr("تحقق من المحاولة")} ${num(k)}</p>
          <p class="small muted mt-s">${tr("قارن ما سمّعته بالنص، وعُدّ أخطاءك وترددك بصدق")}.</p>
          ${pageText()}
          <div class="card tight mt" style="background:rgba(10,12,32,.4)"><div class="row wrap gap" style="justify-content:space-around">
            <div class="field center"><span class="tiny muted">${tr("الأخطاء")}</span><div class="stepper"><button data-tricnt="m:-1" aria-label="${tr("أنقص الأخطاء")}">${icon('minus')}</button><output>${num(t.m)}</output><button data-tricnt="m:1" aria-label="${tr("زد الأخطاء")}">${icon('plus')}</button></div></div>
            <div class="field center"><span class="tiny muted">${tr("التردد")}</span><div class="stepper"><button data-tricnt="h:-1" aria-label="${tr("أنقص التردد")}">${icon('minus')}</button><output>${num(t.h)}</output><button data-tricnt="h:1" aria-label="${tr("زد التردد")}">${icon('plus')}</button></div></div>
            <div class="field center"><span class="tiny muted">${tr("آيات كشفتها")}</span><output style="font-size:1.3rem">${num(t.peek.length)}</output></div>
          </div></div>
          <h3 class="mt">${tr("كيف كان تسميعك؟")}</h3><div class="mt-s">${gradeBtns('trig', null, TGRADES)}</div>
          <button class="link small mt" data-triback>${tr("ارجع إلى التسميع دون تسجيل")}</button>`;
      }
      const hist = at.length ? `<h3 class="mt">${tr("محاولاتك")}</h3><div class="list mt-s">${at.map((x, i) => `<div class="req ${x.g >= 2 ? 'ok' : 'no'}">${icon(x.g >= 2 ? 'check' : 'info')}<span class="grow">${tr("المحاولة")} ${num(i + 1)}: ${TGRADES.find((g) => g.g === x.g).label}<span class="tiny muted"> · ${num(x.m)} ${tr("أخطاء")} · ${num(x.h)} ${tr("تردد")}${x.peek ? ` · ${tr("كشفت")} ` + versesWord(x.peek) : ''}</span></span></div>`).join('')}</div>` : '';
      const weak = !t.checking && last && last.g <= 1;
      return body
        + (weak ? `<div class="notice warn mt">${icon('info')}<div class="small">${tr("تعثّرت في آخر تسميع، وهذا طبيعي. اقرأ")} ${U} ${tr("بالنظر مرة أو مرتين ثم أعد التسميع")}.<div class="mt-s"><button class="btn sm teal" data-goto="2">${tr("ارجع إلى القراءة")}</button></div></div></div>` : '')
        + (enough && !weak && !t.checking ? `<p class="teal mt">${icon('check')} ${tr("سمّعتها")} ${timesWord(at.length)}. ${tr("انتقل إلى الخطوة الأخيرة")}.</p>` : '')
        + hist
        + `<p class="tiny muted mt">${tr("لا يتحقق التطبيق من تلاوتك صوتياً لأن التعرف الآلي على التلاوة غير موثوق بما يكفي؛ التقييم ذاتي، والأفضل التسميع على شخص آخر")}.</p>`;
    },
    // with the five prayers
    ...(N.prayer ? [() => {
      const pr = prayerProgress(S, N.prayer);
      const cur = curPrayer(pr), next = nextPrayer(pr, cur.k), full = cur.n >= pr.each;
      return `<div class="tri-count"><div class="grow"><div class="bar" aria-hidden="true"><i style="animation:none;width:${(pr.done / pr.total) * 100}%"></i></div></div><b>${num(pr.done)} <span class="muted small">/ ${num(pr.total)}</span></b></div>
        <div class="prayers mt" role="group" aria-label="${tr("الصلوات")}">${pr.list.map((x) => `<button class="prayer ${x.n >= pr.each ? 'full' : ''}" aria-pressed="${x.k === cur.k}" data-prayer="${x.k}" aria-label="${x.label}: ${num(x.n)} ${tr("من")} ${num(pr.each)}"><span>${x.label}</span><b>${x.n >= pr.each ? icon('check') : `${num(x.n)}<small>/${num(pr.each)}</small>`}</b></button>`).join('')}</div>
        ${pr.ok ? `<p class="teal mt">${icon('check')} ${tr("أتممت")} ${timesWord(pr.total)} ${tr("مع الصلوات الخمس. انتقل إلى الخطوة الأخيرة لتنتقل إلى ما بعدها")}.</p>` : `
        <div class="verse-card cur mt center">
          <p class="kicker">${tr("مع صلاة")} ${cur.label}</p>
          <div class="dots big mt-s" aria-hidden="true">${Array.from({ length: pr.each }, (_, i) => `<i class="${i < cur.n ? 'on' : ''}"></i>`).join('')}</div>
          ${full ? `<p class="teal mt-s">${icon('check')} ${tr("أتممت نصيب")} ${cur.label}.</p><button class="btn teal mt-s" data-prayer="${next.k}">${tr("انتقل إلى")} ${next.label}</button>`
            : `<div class="mt-s"><button class="btn primary big" data-prplus>${icon('repeat')} ${tr("سمّعتها مرة دون نظر")}</button></div>`}
        </div>`}
        ${cur.n ? `<button class="btn sm ghost mt-s" data-prminus>${icon('minus')} ${tr("أنقص واحدة من")} ${cur.label}</button>` : ''}
        ${pr.ok ? '' : `<p class="small muted mt">${tr("ابدأ بأي صلاة قادمة، ثم عد إلى هنا مع كل صلاة؛ عدّك محفوظ ولو أغلقت التطبيق. إن توقفت فاكشف الآية التي تحتاجها، ثم أعد الصفحة من أولها")}.</p>
        <div class="stack mt">${peekList()}</div>`}`;
    }] : []),
    BODY[7],
  ];
  function curPrayer(pr) { return pr.list.find((x) => x.k === S.tri.prCur) || pr.left[0] || pr.list[0]; }
  function nextPrayer(pr, k) { const i = pr.list.findIndex((x) => x.k === k); return [...pr.list.slice(i + 1), ...pr.list.slice(0, i)].find((x) => x.n < pr.each) || pr.list[i]; }

  // ----- vocab -----
  function vocabNotes() {
    return [...state.notes.values()].filter((x) => x.cat === 'vocab' && x.riwaya === S.riwaya && x.s === S.s && x.a1 >= S.a1 && x.a1 <= S.a2).sort((a, b) => a.a1 - b.a1);
  }
  function vocabChips() { return vocabNotes().map((c) => `<button class="chip" data-editvocab="${c.id}"><span class="q" style="font-size:1.1rem;line-height:1.4">${esc(c.word)}</span></button>`).join(''); }
  function openVocab(a, word, existing) {
    sheet(`<h2 class="sheet-title">${tr("كلمة صعبة")}</h2><p class="q" style="text-align:center">${esc(word)}</p>
      <label class="field mt"><span>${tr("معناها كما فهمته (من التفسير أو المعاجم)")}</span><textarea data-vm autofocus placeholder="${tr("اكتب المعنى…")}">${esc(existing?.text || '')}</textarea></label>
      <p class="tiny muted mt-s">${tr("تُحفظ في «الكلمات الصعبة» بدفترك وتظهر بطاقةً في اختبار الفهم")}.</p>
      <div class="row gap end mt">${existing ? `<button class="btn danger" data-vdel>${icon('trash')} ${tr("حذف")}</button>` : ''}<button class="btn primary" data-vsave>${tr("حفظ")}</button></div>`, {
      label: tr("كلمة صعبة"),
      onMount: (el, close) => {
        el.querySelector('[data-vsave]').onclick = async () => {
          const text = el.querySelector('[data-vm]').value.trim();
          if (!text) { toast(tr("اكتب المعنى أولاً")); return; }
          const now = new Date().toISOString();
          await put('notes', existing ? { ...existing, text, updatedAt: now } : { id: uid(), riwaya: S.riwaya, s: S.s, a1: a, a2: a, cat: 'vocab', word, text, createdAt: now, updatedAt: now });
          close(); toast(tr("أُضيفت إلى بطاقات المفردات")); repaint();
        };
        el.querySelector('[data-vdel]')?.addEventListener('click', async () => { await del('notes', existing.id); close(); repaint(); });
      },
    });
  }

  // ----- cloze -----
  function clozeSet() {
    let seed = S.test.clozeSeed * 9301 + 49297;
    const rnd = () => ((seed = (seed * 9301 + 49297) % 233280) / 233280);
    const m = new Map();
    for (const a of range) { const ws = words(verses[a - 1].t); const set = new Set(); ws.forEach((_, i) => { if (ws.length > 1 && rnd() < 0.35) set.add(i); }); if (!set.size && ws.length > 1) set.add(Math.floor(rnd() * ws.length)); m.set(a, set); }
    return m;
  }

  // ----- audio -----
  function playVerses(vs, full) {
    if (TRI && full) {
      // each completed pass over the page counts as one listening
      const passed = () => { S.tri.listen++; S.listen.listened = true; save(true); toast(`${tr("اكتمل الاستماع")} ${num(S.tri.listen)} ${tr("من")} ${num(N.listen)}`); repaint(); };
      return player.play({ riwaya: S.riwaya, reciter: st.reciter[S.riwaya], s: S.s, verses: vs, repeatEach: 1, repeatAll: Math.max(1, N.listen - S.tri.listen), rate: S.listen.rate, onLoop: passed, onEnd: passed });
    }
    const ls = !TRI && S.step === LISTEN_STEP;
    player.play({
      riwaya: S.riwaya, reciter: st.reciter[S.riwaya], s: S.s, verses: vs,
      repeatEach: ls ? S.listen.repeatEach : 3, repeatAll: ls && full ? S.listen.repeatAll : 1, rate: S.listen.rate,
      onEnd: () => { if (full && !S.listen.listened) { S.listen.listened = true; S.listen.fullPlays++; save(true); toast(tr("استمعت للمقطع كاملاً")); repaint(); } },
    });
  }
  function paintPlayerState() {
    root.querySelectorAll('.playing-verse').forEach((x) => x.classList.remove('playing-verse'));
    const cur = player.cur?.a;
    if (cur) root.querySelector(`[data-pv="${cur}"]`)?.classList.add('playing-verse');
    const pb = root.querySelector('[data-playall]');
    if (pb) { const on = player.state === 'playing' || player.state === 'loading'; pb.innerHTML = icon(on ? 'pause' : 'play'); pb.setAttribute('aria-label', on ? tr("إيقاف مؤقت") : tr("تشغيل المقطع")); }
    const ps = root.querySelector('[data-pstate]');
    if (ps) ps.textContent = player.state === 'loading' ? tr("جارٍ التحميل…") : player.state === 'error' ? `${tr("تعذّر تشغيل الصوت. تحقق من الاتصال بالإنترنت")}.` : player.state === 'offline' ? `${tr("أنت دون اتصال والصوت غير محفوظ على الجهاز")}.` : player.state === 'paused' ? tr("متوقف مؤقتاً") : cur ? `${tr("الآية")} ${num(cur)}${player.cur.each > 1 ? ` · ${tr("التكرار")} ` + num(player.cur.each) : ''}` : '';
  }

  // ----- actions -----
  async function complete() {
    if (ended || reqs().some((r) => r.req && !r.ok)) return;
    ended = true; clearTimeout(saveT); clearInterval(timer);
    const p = state.passages.get(S.passageId);
    const now = new Date().toISOString();
    await put('passages', { ...p, state: 'memorized', memorizedAt: now, srs: newSrs(today()) });
    const noteAt = { riwaya: S.riwaya, s: S.s, a1: S.a1, a2: S.a2, createdAt: now, updatedAt: now };
    if (S.meaning.explain.trim() || S.meaning.topic.trim()) await put('notes', { id: uid(), ...noteAt, cat: 'meaning', text: `${S.meaning.topic.trim() ? `${tr("الموضوع")}: ` + S.meaning.topic.trim() + '\n' : ''}${S.meaning.explain.trim()}` });
    const qa = QUESTIONS.map((q, i) => (S.quiz.answers[i] || '').trim() ? `${q}\n${S.quiz.answers[i].trim()}` : '').filter(Boolean);
    if (qa.length) await put('notes', { id: uid(), ...noteAt, cat: 'meaning', text: qa.join('\n\n') });
    if (S.test.forgotten.length || S.test.mistakes) await put('notes', { id: uid(), ...noteAt, cat: 'recitation', text: `${tr("تسميع يوم الحفظ")}: ${S.test.mistakes} ${tr("أخطاء")}${tr("، ")}${S.test.hesitations} ${tr("تردد")}${S.test.forgotten.length ? `، ${tr("آيات منسية")}: ` + S.test.forgotten.join(tr("، ")) : ''}.` });
    await put('sessions', { id: S.id, method: S.method, passageId: S.passageId, riwaya: S.riwaya, s: S.s, a1: S.a1, a2: S.a2, startedAt: S.startedAt, completedAt: now, sec: S.sec, grade: S.test.grade, mistakes: S.test.mistakes, hesitations: S.test.hesitations, teacher: S.listen.teacher, prevGrade: S.prev.grade });
    await logDay({ newAyat: n, sessions: 1 });
    await delKV('activeSession');
    player.stop();
    root.innerHTML = `<section class="card center" style="padding:36px 20px;margin-top:6vh">
      <div class="done-burst"><svg viewBox="0 0 64 64" width="72" height="72" aria-hidden="true"><use href="#logo"/></svg></div>
      <h1 class="gold mt">${tr("تقبّل الله منك")}</h1>
      <p class="muted mt-s">${tr("حفظت")} ${versesWord(n)} ${tr("من سورة")} ${esc(surahName(S.s))} (${S.a1 === S.a2 ? S.a1 : S.a1 + '–' + S.a2}) ${tr("في")} ${minutes(S.sec / 60)}.</p>
      <div class="notice gold mt" style="text-align:start">${icon('review')}<span class="small">${tr("أول مراجعة لهذا المقطع اليوم نفسه بعد بضع ساعات، ثم غداً، ثم تتباعد المراجعات بحسب ثباتك")}.</span></div>
      <div class="row wrap gap mt" style="justify-content:center"><a class="btn primary" href="#/home">${tr("إلى الرئيسية")}</a><a class="btn ghost" href="#/review">${tr("مراجعاتي")}</a></div></section>`;
  }

  // ----- amount of this passage only; the plan's daily amount stays as it is -----
  async function amountSheet() {
    const own = { a1: S.a1, a2: S.a2 }, len = verses.length;
    const opts = [];
    for (const id of ['a3', 'a5', 'q', 'h', 'pg']) {
      const am = AMOUNTS.find((x) => x.id === id);
      opts.push({ label: am.label, ...await rangeFrom(S.riwaya, S.s, S.a1, am, own) });
    }
    const all = await rangeFrom(S.riwaya, S.s, S.a1, { kind: 'surah' }, own);
    const full = all.a1 === 1 && all.a2 === len;
    opts.push({ label: full ? tr("السورة كاملة") : all.a2 === len ? tr("بقية السورة") : tr("كل الآيات حتى محفوظك التالي"), ...all });
    // a short surah fits in several amounts: keep one line for each distinct range, named by the largest
    const list = opts.filter((o, i) => !opts.some((x, j) => j > i && x.a1 === o.a1 && x.a2 === o.a2)).sort((x, y) => x.lines - y.lines);
    const last = (await rangeFrom(S.riwaya, S.s, S.a1, { kind: 'to', n: len }, own)).a2;
    const info = (o) => { const p1 = verses[o.a1 - 1].p, p2 = verses[o.a2 - 1].pe ?? verses[o.a2 - 1].p; return `${o.a1 === o.a2 ? `${tr("الآية")} ${num(o.a1)}` : `${tr("الآيات")} <bdi dir="ltr">${num(o.a1)}–${num(o.a2)}</bdi>`} · ${versesWord(o.a2 - o.a1 + 1)}${p2 > p1 ? ` · ${p2 - p1 === 1 ? tr("على صفحتين") : `${tr("على")} ${num(p2 - p1 + 1)} ${p2 - p1 + 1 <= 10 ? tr("صفحات") : tr("صفحة")}`}` : ''} · ${tr("نحو")} ${minutes(estimateSession(o, []).newMin)}`; };
    player.pause();
    sheet(`<h2 class="sheet-title">${tr("كم تحفظ من سورة")} ${esc(surahName(S.s))}؟</h2>
      <p class="small muted">${tr("لهذا المقطع فقط، ويبقى مقدارك اليومي كما هو في الإعدادات")}.</p>
      <div class="stack mt" role="group" aria-label="${tr("المقدار")}">${list.map((o, i) => { const on = o.a1 === S.a1 && o.a2 === S.a2; return `<button class="choice" data-opt="${i}" aria-pressed="${on}" ${on ? 'autofocus' : ''}><span class="dot"></span><span><b>${o.label}</b><small>${info(o)}</small></span></button>`; }).join('')}</div>
      ${last > S.a1 ? `<div class="row gap-s mt" style="align-items:flex-end"><label class="field grow"><span class="small">${tr("أو من الآية")} ${num(S.a1)} ${tr("إلى الآية")}</span><input type="number" inputmode="numeric" min="${S.a1}" max="${last}" value="${S.a2}" data-to></label><button class="btn teal" data-setto>${tr("اعتمد")}</button></div>` : ''}`, {
      label: tr("مقدار الحفظ"),
      onMount: (el, close) => el.addEventListener('click', async (e) => {
        const b = e.target.closest('button'); if (!b) return;
        let r;
        if (b.dataset.opt) r = list[+b.dataset.opt];
        else if (b.dataset.setto !== undefined) {
          const v = parseInt(el.querySelector('[data-to]').value, 10);
          if (!(v >= S.a1 && v <= last)) return toast(`${tr("اختر آية بين")} ${S.a1} ${tr("و")}${last}`);
          r = await rangeFrom(S.riwaya, S.s, S.a1, { kind: 'to', n: v }, own);
        } else return;
        close();
        if (r.a1 !== S.a1 || r.a2 !== S.a2) resize(r);
      }),
    });
  }
  async function resize(r) {
    const within = r.a1 >= S.a1 && r.a2 <= S.a2; // what was heard and recited also covered a smaller part
    const t = S.tri, counted = TRI ? t.listen || t.read || t.attempts.length || Object.values(t.pr).some((x) => x.n) : S.listen.listened || S.test.grade !== null || S.memo.linked;
    if (!within && counted && !(await confirmSheet(tr("تغيير المقدار؟"), `${tr("أضفت آيات لم تشملها المرات السابقة، فيبدأ عدّ الاستماع والقراءة والتسميع من جديد لهذا المقطع")}.`, tr("غيّر المقدار")))) return;
    const p = state.passages.get(S.passageId);
    if (ended || p?.state !== 'learning') return;
    ended = true; clearTimeout(saveT); clearInterval(timer); player.stop();
    const np = { ...p, a1: r.a1, a2: r.a2, lines: r.lines };
    const X = freshSession(np, null, S.method);
    Object.assign(X, { startedAt: S.startedAt, sec: S.sec, prev: S.prev, meaning: { ...S.meaning, understood: within && S.meaning.understood, vocabDone: within && S.meaning.vocabDone }, quiz: S.quiz, reflect: S.reflect });
    X.listen = within ? S.listen : { ...X.listen, rate: S.listen.rate, repeatEach: S.listen.repeatEach, repeatAll: S.listen.repeatAll, teacher: false };
    X.memo.v = Object.fromEntries(Object.entries(S.memo.v).filter(([a]) => a >= r.a1 && a <= r.a2));
    if (within) { X.tri = { ...S.tri, peek: [], checking: false }; X.step = S.step; X.visited = S.visited; } else X.step = Math.min(S.step, 1);
    if (!TRI && X.step > 3) X.step = 3; // the blind recitation is repeated for the new range
    await put('passages', np);
    await setKV('activeSession', X);
    toast(`${tr("صار المقطع")}: ${rangeLabel(np)}`);
    go('#/session');
  }

  async function cancelSession(silent) {
    const p = state.passages.get(S?.passageId);
    ended = true; clearTimeout(saveT);
    if (p && p.state === 'learning') await del('passages', p.id);
    await delKV('activeSession');
    if (!silent) { toast(tr("أُلغيت الجلسة")); go('#/home'); }
  }

  function recordPrev(g) {
    if (!prevP) return;
    const before = S.prev.srsBefore || prevP.srs;
    S.prev.srsBefore = before;
    const srs = schedule(before, g, { intervals: st.intervals, early: before.due > today() });
    const p = { ...state.passages.get(prevP.id), srs };
    put('passages', p);
    Object.assign(prevP, p);
    const rid = S.prev.reviewId || uid();
    S.prev.reviewId = rid;
    put('reviews', { id: rid, passageId: prevP.id, d: today(), g, m: 0, h: 0, ctx: 'session' });
    if (!S.prev.logged) { logDay({ reviews: 1 }); S.prev.logged = true; }
  }

  root.onclick = async (e) => {
    const b = e.target.closest('button, [data-goto], .qw');
    if (!b) return;
    const ds = b.dataset;
    if ('amount' in ds) return amountSheet();
    if ('workshop' in ds) {
      const focus = !TRI && S.step === 3 ? S.memo.cur : S.step === LISTEN_STEP ? player.cur?.a : S.a1;
      player.pause();
      return openWorkshop(S, verses, { focus });
    }
    if ('map' in ds) {
      const p = previous() || S;
      const focus = !TRI && S.step === 3 ? S.memo.cur : S.step === LISTEN_STEP ? player.cur?.a : p.a1;
      const onReveal = TRI && S.step === 3 && !S.tri.checking ? ({ a1, a2 }) => {
        if (ended || S.step !== 3 || !root.isConnected) return;
        for (let a = a1; a <= a2; a++) {
          if (!S.tri.peek.includes(a)) S.tri.peek.push(a);
        }
        save(true);
        repaint();
      } : null;
      return openMap(p, previous() ? prevVerses : verses, { blind: mapBlind(), focus, onReveal });
    }
    if (ds.exit !== undefined) { save(true, true); go('#/home'); return; }
    if (ds.goto !== undefined) { S.step = +ds.goto; save(); paint(); return; }
    if (ds.step) { S.step = Math.max(0, Math.min(LAST, S.step + +ds.step)); save(); paint(); return; }
    // triple method
    if (ds.triplus) { const k = ds.triplus; S.tri[k]++; if (k === 'listen') S.listen.listened = true; save(true); const total = N[k]; if (S.tri[k] === total) toast(k === 'read' ? `${tr("أتممت القراءة")} ${timesWord(total)}` : `${tr("أتممت الاستماع")} ${timesWord(total)}`, 'gold'); return repaint(); }
    if (ds.triminus) { S.tri[ds.triminus] = Math.max(0, S.tri[ds.triminus] - 1); save(); return repaint(); }
    if (ds.prayer) { S.tri.prCur = ds.prayer; S.tri.peek = []; save(); return repaint(); }
    if (ds.prplus !== undefined || ds.prminus !== undefined) {
      const cur = curPrayer(prayerProgress(S, N.prayer)), up = ds.prplus !== undefined;
      S.tri.prCur = cur.k;
      S.tri.pr[cur.k] = { n: Math.max(0, Math.min(N.prayer, cur.n + (up ? 1 : -1))), u: Date.now() };
      S.tri.peek = [];
      save(true);
      const pr = prayerProgress(S, N.prayer);
      if (up && pr.ok) toast(`${tr("أتممت")} ${timesWord(pr.total)}${tr("، ")}${tr("ثبّتك الله")}`, 'gold');
      else if (up && S.tri.pr[cur.k].n >= N.prayer) toast(`${tr("أتممت نصيب")} ${cur.label}. ${tr("نلقاك مع")} ${nextPrayer(pr, cur.k).label}`, 'gold');
      return repaint();
    }
    if (ds.tripeek) { S.tri.peek.push(+ds.tripeek); save(); return repaint(); }
    if (ds.tricheck !== undefined) { S.tri.checking = true; save(); return paint(); }
    if (ds.triback !== undefined) { S.tri.checking = false; save(); return paint(); }
    if (ds.tricnt) { const [k, d] = ds.tricnt.split(':'); S.tri[k] = Math.max(0, S.tri[k] + +d); save(); return repaint(); }
    if (ds.trig !== undefined) {
      const t = S.tri, g = +ds.trig;
      t.attempts.push({ g, m: t.m, h: t.h, peek: t.peek.length, at: new Date().toISOString() });
      S.test.grade = g; S.test.mistakes += t.m; S.test.hesitations += t.h;
      S.test.forgotten = [...new Set([...S.test.forgotten, ...t.peek])].sort((x, y) => x - y);
      Object.assign(t, { peek: [], checking: false, m: 0, h: 0 });
      save(true);
      toast(g >= 2 ? (t.attempts.length >= N.recite ? tr("أحسنت، أتممت التسميع") : tr("أحسنت، سُجّلت المحاولة")) : tr("سُجّلت المحاولة"), g >= 2 ? 'gold' : undefined);
      return paint();
    }
    // step 1
    if (ds.prevall !== undefined) { S.prev.showAll = !S.prev.showAll; save(); return repaint(); }
    if (ds.reveal) { S.prev.revealed.push(+ds.reveal); save(); return repaint(); }
    if (ds.prevg !== undefined) { S.prev.grade = +ds.prevg; recordPrev(+ds.prevg); save(true); return repaint(); }
    if (ds.reinf !== undefined) { S.prev.reinforce++; S.prev.showAll = true; save(); return repaint(); }
    if (ds.regrade !== undefined) { S.prev.showAll = false; S.prev.revealed = []; save(); toast(tr("سمّعه الآن من ذاكرتك ثم قيّمه")); return repaint(); }
    if (ds.reviewonly !== undefined) {
      const ok = await confirmSheet(tr("يوم تثبيت"), `${tr("ستُلغى جلسة الحفظ الجديد لهذا اليوم وتنتقل إلى المراجعة. المقطع الجديد سيبقى التالي في خطتك")}.`, tr("انتقل إلى المراجعة"));
      if (ok) { await setKV('skipNewOn', today()); await cancelSession(true); go('#/review'); }
      return;
    }
    // step 2 vocab
    if (!TRI && b.classList.contains('qw') && S.step === 1) { const [a, i] = b.dataset.w.split(':').map(Number); openVocab(a, words(verses[a - 1].t)[i]); return; }
    if (ds.editvocab) { const c = state.notes.get(ds.editvocab); openVocab(c.a1, c.word, c); return; }
    // step 3 audio
    if (ds.playall !== undefined) { if (player.state === 'playing' || player.state === 'loading') player.pause(); else if (player.state === 'paused') player.resume(); else playVerses(range, true); return; }
    if (ds.playone) { playVerses([+ds.playone], false); return; }
    if (ds.rep) { const [k, d] = ds.rep.split(':'); const key = k === 'each' ? 'repeatEach' : 'repeatAll'; S.listen[key] = Math.max(1, Math.min(20, S.listen[key] + +d)); save(); return repaint(); }
    if (ds.rate) { S.listen.rate = +ds.rate; player.setRate(+ds.rate); save(); root.querySelectorAll('[data-rate]').forEach((x) => x.setAttribute('aria-pressed', x.dataset.rate === ds.rate)); return; }
    if (ds.dl !== undefined) {
      if (dlAt !== null) return;
      const show = (f) => { dlAt = f; if (!ended) root.querySelectorAll('[data-dl]').forEach((x) => { x.innerHTML = dlLabel(); }); };
      show(0);
      try { await downloadNow(S.riwaya, st.reciter[S.riwaya], S.s, S.a1, S.a2, show); audioCached = await isPassageCached(S.riwaya, st.reciter[S.riwaya], S.s, S.a1, S.a2); }
      catch (err) { downloadError(err); }
      show(null);
      return;
    }
    // step 4 memorisation
    if (!TRI && b.classList.contains('qw') && b.classList.contains('hid')) { const [a, i] = b.dataset.w.split(':').map(Number); if (S.step === 3) { peek.add(i); b.classList.remove('hid'); } else if (S.step === 5) { S.test.clozeRevealed.push(`${a}:${i}`); save(); repaint(); } return; }
    if (ds.goverse) { S.memo.cur = +ds.goverse; peek.clear(); save(); return repaint(); }
    if (ds.look !== undefined) { const v = vstate(S.memo.cur); v.look++; save(); return repaint(); }
    if (ds.hidelevel) { S.memo.hide = +ds.hidelevel; peek.clear(); save(); return repaint(); }
    if (ds.hide !== undefined) { const v = vstate(S.memo.cur); v.phase = 'recall'; v.shown = false; save(); return repaint(); }
    if (ds.hint !== undefined) { root.querySelector('[data-hinttext]').textContent = words(verses[S.memo.cur - 1].t)[0] + '…'; return; }
    if (ds.verify !== undefined) { vstate(S.memo.cur).shown = true; save(); return repaint(); }
    if (ds.recall !== undefined) {
      const v = vstate(S.memo.cur);
      if (ds.recall === '1') { v.recall++; if (v.recall >= st.reps.recall) { v.ok = true; toast(tr("أحسنت، حُفظت الآية"), 'gold'); } else { v.shown = false; } }
      else { v.recall = 0; v.phase = 'look'; v.shown = false; v.look = Math.max(0, st.reps.look - 2); toast(tr("اقرأها بالنظر مرتين ثم أعد المحاولة")); }
      save(); return repaint();
    }
    if (ds.nextverse !== undefined) { S.memo.cur = Math.min(S.a2, S.memo.cur + 1); peek.clear(); save(); return repaint(); }
    if (ds.redo !== undefined) { const v = vstate(S.memo.cur); Object.assign(v, { phase: 'look', shown: false, recall: 0, ok: false, look: 0 }); S.memo.linked = false; S.memo.linkedUpTo = Math.min(S.memo.linkedUpTo, S.memo.cur - 1); save(); return repaint(); }
    if (ds.link) { S.memo.linkedUpTo = +ds.link; if (S.memo.linkedUpTo >= S.a2) S.memo.linked = true; save(); toast(tr("أحسنت الربط")); return repaint(); }
    if (ds.linkall !== undefined) { S.memo.linked = true; save(); toast(tr("ربطت المقطع كاملاً"), 'gold'); return repaint(); }
    // step 5
    if (ds.showtafsir !== undefined) { S.quiz.showTafsir = !S.quiz.showTafsir; save(); return repaint(); }
    if (ds.flip !== undefined) { b.classList.toggle('flip'); return; }
    // step 6
    if (ds.tmode) { S.test.mode = ds.tmode; save(); return repaint(); }
    if (ds.shownext !== undefined) { S.test.shown++; save(); return repaint(); }
    if (ds.rnd !== undefined) { let r; do { r = S.a1 + Math.floor(Math.random() * n); } while (n > 1 && r === S.test.rnd); S.test.rnd = r; S.test.rndShown = false; save(); return repaint(); }
    if (ds.rndshow !== undefined) { S.test.rndShown = true; save(); return repaint(); }
    if (ds.newcloze !== undefined) { S.test.clozeSeed++; S.test.clozeRevealed = []; save(); return repaint(); }
    if (ds.cnt) { const [k, d] = ds.cnt.split(':'); S.test[k] = Math.max(0, S.test[k] + +d); save(); return repaint(); }
    if (ds.tgrade !== undefined) { S.test.grade = +ds.tgrade; save(true); return repaint(); }
    // step 7
    if (ds.savereflect !== undefined) {
      const now = new Date().toISOString();
      let saved = 0;
      for (const r of REFLECT) {
        const text = (S.reflect.answers[r.k] || '').trim();
        const id = S.reflect.noteIds[r.k];
        if (!text) { if (id) { await del('notes', id); delete S.reflect.noteIds[r.k]; } continue; }
        const old = id && state.notes.get(id);
        const nid = id || uid();
        await put('notes', { ...(old || { id: nid, createdAt: now }), riwaya: S.riwaya, s: S.s, a1: S.a1, a2: S.a2, cat: r.cat, text: `${r.q}\n${text}`, updatedAt: now });
        S.reflect.noteIds[r.k] = nid; saved++;
      }
      save(true);
      toast(saved ? tr("حُفظت تأملاتك في الدفتر") : tr("اكتب شيئاً أولاً"));
      return repaint();
    }
    // step 8
    if (ds.complete !== undefined) return complete();
    if (ds.cancel !== undefined) { if (await confirmSheet(tr("إلغاء الجلسة؟"), `${tr("سيُحذف تقدم هذه الجلسة، ويبقى المقطع التالي في خطتك. محفوظك السابق لا يتأثر")}.`, tr("إلغاء الجلسة"), true)) cancelSession(); return; }
    if (ds.reciter !== undefined) return;
  };
  root.onkeydown = (e) => { if ((e.key === 'Enter' || e.key === ' ') && e.target.classList.contains('qw') && e.target.classList.contains('hid')) { e.preventDefault(); e.target.click(); } };
  root.oninput = (e) => {
    const t = e.target, path = t.dataset.in;
    if (!path) return;
    const parts = path.split('.');
    let o = S; for (const k of parts.slice(0, -1)) o = o[k];
    o[parts[parts.length - 1]] = t.value;
    save();
  };
  root.onchange = async (e) => {
    const t = e.target;
    if (t.dataset.check) { const [a, b] = t.dataset.check.split('.'); S[a][b] = t.checked; save(true); return repaint(); }
    if (t.dataset.forgot) { const a = +t.dataset.forgot; S.test.forgotten = t.checked ? [...new Set([...S.test.forgotten, a])] : S.test.forgotten.filter((x) => x !== a); save(); return repaint(); }
    if (t.dataset.reciter !== undefined) {
      const { saveSettings } = await import('../plan.js');
      await saveSettings({ reciter: { ...st.reciter, [S.riwaya]: t.value } });
      st.reciter[S.riwaya] = t.value; player.stop();
      audioCached = await isPassageCached(S.riwaya, t.value, S.s, S.a1, S.a2);
      repaint();
    }
  };

  paint();
  return () => { clearInterval(timer); unsub(); unsubData(); player.stop(); if (!ended && state.kv.activeSession?.id === S.id) setKV('activeSession', S); };
}
