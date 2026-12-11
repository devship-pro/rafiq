// Guided memorisation session: one focused step at a time, auto-saved, resumable.
import { state, setKV, delKV, put, del, uid } from '../db.js';
import { surahName, loadSurah, count, words, RIWAYA, surahOrder } from '../quran.js';
import { settings, todayAssignment, createLearningPassage, rangeFrom, passagesOf, MANDATORY, logDay, rangeLabel, learningPassage } from '../plan.js';
import { schedule, newSrs, today, diffDays, GRADES } from '../srs.js';
import { RECITERS, reciterOf, player, downloadPassage, isPassageCached } from '../audio.js';
import { verseHTML, tafsirGroups, tafsirHTML, TAFSIR_SRC, mark } from '../verses.js';
import { icon, esc, toast, sheet, confirmSheet, num, minutes, daysWord, timesWord, versesWord } from '../ui.js';
import { go, setTracking } from '../main.js';

const STEPS = [
  { t: 'مراجعة المحفوظ السابق', d: 'سمّع ما حفظته سابقاً من ذاكرتك قبل أن تبدأ الجديد.' },
  { t: 'فهم المعنى العام', d: 'اقرأ التفسير، ثم اشرح المعنى بأسلوبك.' },
  { t: 'الاستماع وتصحيح التلاوة', d: 'استمع إلى قارئ متقن، واقرأ معه لتصحح نطقك.' },
  { t: 'الحفظ التدريجي', d: 'آية آية: اقرأ، كرر، أخفِ، استرجع، ثم اربط.' },
  { t: 'اختبار الفهم', d: 'تحقق من فهمك بكلماتك، وراجع بطاقات المفردات.' },
  { t: 'التسميع دون نظر', d: 'سمّع المقطع كاملاً من ذاكرتك وسجّل أخطاءك بصدق.' },
  { t: 'التدبر والعمل', d: 'دوّن ما تعلمته وكيف ستعمل به.' },
  { t: 'إتمام الحفظ', d: 'تأكد من اكتمال المتطلبات ثم انتقل إلى التالي.' },
];
const PREV_GRADES = [
  { g: 3, label: 'متقن' }, { g: 2, label: 'متردد' }, { g: 1, label: 'كثير الأخطاء' }, { g: 0, label: 'لم أتذكر' },
];
const QUESTIONS = [
  'ما الموضوع الرئيسي لهذه الآيات؟',
  'ما معنى أصعب كلمة في المقطع؟',
  'ما العلاقة بين هذه الآيات وما قبلها؟',
  'هل في الآيات أمر أو نهي؟ ما هو؟',
  'ما الهدايات المستفادة من المقطع؟',
];
const REFLECT = [
  { k: 'learned', q: 'ماذا تعلمت من هذه الآيات؟', cat: 'benefit' },
  { k: 'guidance', q: 'ما الهداية التي أستفيد منها؟', cat: 'benefit' },
  { k: 'apply', q: 'كيف يمكنني تطبيق ما تعلمته في حياتي؟', cat: 'reflection' },
  { k: 'revisit', q: 'هل هناك معنى أحتاج إلى مراجعته في التفسير؟', cat: 'meaning' },
];

function freshSession(p, prev) {
  return {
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
      const ok = await confirmSheet('لديك جلسة لم تكتمل', 'بدء مقطع جديد من المصحف يلغي الجلسة الحالية (المحفوظ السابق لا يتأثر). هل تريد المتابعة؟', 'ابدأ المقطع الجديد');
      if (!ok) { go('#/session'); return; }
      await cancelSession(true);
      S = null; ended = false;
    }
    const r = await rangeFrom(st.riwaya, s, a, st.amount);
    const p = createLearningPassage(r, st.riwaya);
    S = freshSession(p, previousPassage(st.riwaya, p));
    await setKV('activeSession', S);
    history.replaceState(null, '', '#/session');
  }
  if (S && (state.passages.get(S.passageId)?.state !== 'learning' || S.riwaya !== st.riwaya)) { await delKV('activeSession'); S = null; }
  if (!S) {
    const assign = await todayAssignment();
    if (!assign) { root.innerHTML = `<div class="card empty">${icon('star')}<h2>لا يوجد مقطع جديد</h2><p class="muted mt-s">كل الآيات في خطتك مسجّلة محفوظة. ورد المراجعة ينتظرك.</p><a class="btn teal mt" href="#/review">إلى المراجعة</a></div>`; return; }
    const p = assign.passageId ? state.passages.get(assign.passageId) : createLearningPassage(assign, st.riwaya);
    S = freshSession(p, previousPassage(st.riwaya, p));
    await setKV('activeSession', S);
  }

  const verses = await loadSurah(S.riwaya, S.s);
  const prevP = S.prev.passageId ? state.passages.get(S.prev.passageId) : null;
  const prevVerses = prevP ? await loadSurah(S.riwaya, prevP.s) : null;
  const tGroups = await tafsirGroups(S.riwaya, S.s, S.a1, S.a2);
  const range = []; for (let a = S.a1; a <= S.a2; a++) range.push(a);
  const n = range.length;
  let audioCached = await isPassageCached(S.riwaya, st.reciter[S.riwaya], S.s, S.a1, S.a2);
    const save = (now) => { clearTimeout(saveT); if (ended) return; if (now) return setKV('activeSession', S); saveT = setTimeout(() => setKV('activeSession', S), 350); };
  const vstate = (a) => (S.memo.v[a] ||= { look: 0, recall: 0, phase: 'look', shown: false, ok: false });
  const peek = new Set();

  setTracking(true);
  timer = setInterval(() => { if (document.visibilityState === 'visible') { S.sec += 15; save(); } }, 15000);
  const unsub = player.subscribe(() => paintPlayerState());

  // ----- requirement checks -----
  function reqs() {
    const m = st.mandatory;
    const vok = range.every((a) => S.memo.v[a]?.ok);
    const answered = Object.values(S.quiz.answers).filter((x) => (x || '').trim().length >= 5).length;
    const list = [
      { k: 'prevReview', ok: !prevP || S.prev.grade !== null, why: 'سمّع المحفوظ السابق وقيّمه' },
      { k: 'meaning', ok: S.meaning.understood && S.meaning.explain.trim().length >= 10, why: 'اقرأ التفسير واكتب المعنى بأسلوبك' },
      { k: 'vocab', ok: S.meaning.vocabDone, why: 'راجع معاني الكلمات الصعبة' },
      { k: 'listening', ok: S.listen.listened && S.listen.readAlong, why: 'استمع للمقطع واقرأ مع القارئ' },
      { k: 'memorizeAll', ok: vok, why: `احفظ كل الآيات (${num(range.filter((a) => S.memo.v[a]?.ok).length)} من ${num(n)})` },
      { k: 'linking', ok: n === 1 ? vok : S.memo.linked, why: 'اربط الآيات وسمّعها متصلة' },
      { k: 'quiz', ok: answered >= 2, why: 'أجب عن سؤالين من أسئلة الفهم على الأقل' },
      { k: 'reciteBlind', ok: S.test.grade !== null, why: 'سمّع المقطع كاملاً دون نظر' },
      { k: 'selfEval', ok: S.test.grade !== null && S.test.grade >= 2, why: 'يلزم تقييم «متقن» أو «متردد» في التسميع' },
      { k: 'reflection', ok: Object.keys(S.reflect.noteIds).length > 0, why: 'دوّن فائدة واحدة على الأقل' },
      { k: 'teacher', ok: S.listen.teacher, why: 'اعرض تلاوتك على معلم' },
    ];
    return list.map((r) => ({ ...r, ...MANDATORY.find((x) => x.k === r.k), req: m[r.k] }));
  }
  const stepOk = (i) => reqs().filter((r) => r.step === i).every((r) => r.ok || !r.req);
  const stepDone = (i) => i < 7 && (S.visited || []).includes(i) && stepOk(i);

  // ----- painting -----
  let paintedStep = -1;
  function paint(keepScroll) {
    const y = scrollY;
    if (paintedStep !== S.step) player.stop();
    S.visited ||= [];
    if (paintedStep >= 0 && paintedStep !== S.step && !S.visited.includes(paintedStep)) S.visited.push(paintedStep);
    paintedStep = S.step;
    root.innerHTML = `
      <div class="sess-top">
        <div class="sess-title">
          <button class="icon-btn" data-exit aria-label="حفظ والخروج">${icon('x')}</button>
          <div class="grow"><b>سورة ${esc(surahName(S.s))}</b> <span class="muted small">${S.a1 === S.a2 ? `الآية ${S.a1}` : `${S.a1}–${S.a2}`} · ${RIWAYA[S.riwaya]}</span></div>
          <span class="tiny muted" aria-live="off">${num(S.step + 1)}/${num(STEPS.length)}</span>
        </div>
        <div class="steps" role="tablist" aria-label="خطوات الجلسة">${STEPS.map((x, i) => `<i role="tab" tabindex="-1" aria-selected="${i === S.step}" aria-label="${x.t}" class="${i === S.step ? 'cur' : stepDone(i) ? 'done' : ''}" data-goto="${i}" style="cursor:pointer;height:6px"></i>`).join('')}</div>
      </div>
      <section class="card step-card" aria-labelledby="step-h">
        <div class="step-head"><span class="n">${num(S.step + 1)}</span><div><h2 id="step-h" tabindex="-1">${STEPS[S.step].t}</h2><p class="small muted">${STEPS[S.step].d}</p></div></div>
        <div data-body>${BODY[S.step]()}</div>
      </section>
      ${S.step < 7 ? `<div class="step-nav">
        ${S.step > 0 ? `<button class="btn ghost" data-step="-1">${icon('chevR')} السابق</button>` : '<span></span>'}
        <button class="btn ${stepOk(S.step) ? 'primary' : ''}" data-step="1">التالي ${icon('chevL')}</button>
      </div>` : ''}`;
    if (keepScroll) scrollTo(0, y); else { scrollTo(0, 0); root.querySelector('#step-h')?.focus({ preventScroll: true }); }
    paintPlayerState();
  }
  const repaint = () => paint(true);

  const gradeBtns = (attr, current, list) => `<div class="chips" role="radiogroup">${list.map((x) => `<button class="chip" role="radio" aria-checked="${current === x.g}" data-${attr}="${x.g}">${x.label}</button>`).join('')}</div>`;
  const check = (key, checked, title, sub = '') => `<label class="check ${checked ? 'done' : ''}"><input type="checkbox" data-check="${key}" ${checked ? 'checked' : ''}><span class="box">${icon('check')}</span><span class="t"><b>${title}</b>${sub ? `<small>${sub}</small>` : ''}</span></label>`;
  const hiddenVerse = (a, label = '') => `<div class="verse-hidden row" style="padding:6px 10px"><span class="tiny" style="color:var(--mut)">${label || 'الآية ' + num(a)}</span></div>`;

  const BODY = [
    // 1. previous passage
    () => {
      if (!prevP) return `<div class="empty">${icon('moon')}<p>هذه أول جلسة لك، فلا يوجد محفوظ سابق لمراجعته.</p><p class="small mt-s">ابدأ بالخطوة التالية مباشرة.</p></div>`;
      const pv = []; for (let a = prevP.a1; a <= prevP.a2; a++) pv.push(a);
      const weak = S.prev.grade !== null && S.prev.grade <= 1;
      return `<div class="row between wrap gap"><span class="pill blue">${esc(rangeLabel(prevP))}</span>
          <button class="btn sm ghost" data-prevall>${icon(S.prev.showAll ? 'eyeOff' : 'eye')} ${S.prev.showAll ? 'أخفِ النص' : 'أظهر النص كاملاً'}</button></div>
        <p class="small muted mt">سمّع المقطع من ذاكرتك. إن توقفت، اكشف الآية التي تحتاجها فقط.</p>
        <div class="stack mt">${pv.map((a) => S.prev.showAll || S.prev.revealed.includes(a)
          ? `<div class="verse-card"><p class="q sm">${verseHTML(prevVerses[a - 1].t, a)}</p></div>`
          : `<button class="verse-card row between" style="width:100%;cursor:pointer;color:inherit;padding:10px 16px" data-reveal="${a}"><span class="muted small">الآية ${num(a)} مخفية</span><span class="small teal row gap-s">${icon('eye')} اكشفها</span></button>`).join('')}</div>
        <h3 class="mt">كيف كان تسميعك؟</h3><div class="mt-s">${gradeBtns('prevg', S.prev.grade, PREV_GRADES)}</div>
        ${weak ? `<div class="notice warn mt">${icon('info')}<div><b style="font-weight:500">نقترح تثبيت هذا المقطع قبل الجديد</b><p class="small mt-s">البناء على حفظ ضعيف يُضعف الاثنين. اقرأه بالنظر بضع مرات ثم سمّعه من جديد.</p>
          <div class="row wrap gap-s mt-s"><button class="btn sm teal" data-reinf>${icon('repeat')} قرأته مرة (${num(S.prev.reinforce)})</button><button class="btn sm ghost" data-regrade>سمّعته من جديد</button><button class="btn sm ghost" data-reviewonly>اجعل اليوم للتثبيت فقط</button></div></div></div>` : ''}
        ${S.prev.grade !== null && !weak ? `<p class="small teal mt">${icon('check')} سُجّلت المراجعة، وموعدها القادم ${daysWord(Math.max(0, diffDays(prevP.srs.due, today())))}.</p>` : ''}`;
    },
    // 2. meaning
    () => `<p class="src">${TAFSIR_SRC}</p>
      <div class="stack mt">${tGroups.map((g) => `<div class="verse-card"><p class="q sm">${g.verses.map((a) => verseHTML(verses[a - 1].t, a, { attrs: `data-vocabverse="${a}"` })).join(' ')}</p><div class="mt-s">${tafsirHTML(g, S.riwaya)}</div></div>`).join('')}</div>
      <p class="tiny muted mt-s">${icon('info')} اضغط على أي كلمة صعبة لإضافتها إلى بطاقات المفردات بمعناها كما فهمته من التفسير.</p>
      <div data-vocablist class="chips mt-s">${vocabChips()}</div>
      <div class="personal mt">
        <p class="kicker">فهمك الشخصي — يُحفظ في دفترك، وليس تفسيراً</p>
        <label class="field mt-s"><span>الموضوع الرئيسي للمقطع</span><input type="text" data-in="meaning.topic" value="${esc(S.meaning.topic)}" placeholder="في كلمات قليلة"></label>
        <label class="field mt-s"><span>اشرح المعنى العام بأسلوبك</span><textarea data-in="meaning.explain" placeholder="جملة أو جملتان تكفيان">${esc(S.meaning.explain)}</textarea></label>
      </div>
      <div class="mt">${check('meaning.understood', S.meaning.understood, 'قرأت التفسير وفهمت المعنى العام')}${check('meaning.vocabDone', S.meaning.vocabDone, 'راجعت معاني الكلمات الصعبة')}</div>`,
    // 3. listening
    () => {
      const recs = RECITERS[S.riwaya];
      const rec = reciterOf(S.riwaya, st.reciter[S.riwaya]);
      return `<div class="player">
          <button class="play-btn" data-playall aria-label="تشغيل المقطع">${icon('play')}</button>
          <div class="grow" style="min-width:180px"><label class="field"><span class="tiny">القارئ</span><select data-reciter>${recs.map((r) => `<option value="${r.id}" ${r.id === rec.id ? 'selected' : ''}>${esc(r.name)}</option>`).join('')}</select></label></div>
        </div>
        ${rec.note ? `<p class="tiny muted mt-s">${esc(rec.note)}</p>` : ''}
        <div class="row wrap gap mt">
          <div class="field"><span class="tiny muted">تكرار كل آية</span><div class="stepper"><button data-rep="each:-1" aria-label="أقل">${icon('minus')}</button><output>${num(S.listen.repeatEach)}</output><button data-rep="each:1" aria-label="أكثر">${icon('plus')}</button></div></div>
          <div class="field"><span class="tiny muted">تكرار المقطع</span><div class="stepper"><button data-rep="all:-1" aria-label="أقل">${icon('minus')}</button><output>${num(S.listen.repeatAll)}</output><button data-rep="all:1" aria-label="أكثر">${icon('plus')}</button></div></div>
          <div class="field"><span class="tiny muted">السرعة</span><div class="seg" role="group" aria-label="سرعة التشغيل">${[0.75, 1, 1.25].map((r) => `<button aria-pressed="${S.listen.rate === r}" data-rate="${r}">${r === 1 ? 'عادية' : r < 1 ? 'أبطأ' : 'أسرع'}</button>`).join('')}</div></div>
        </div>
        <p class="tiny muted mt-s" data-pstate aria-live="polite"></p>
        <div class="stack mt">${range.map((a) => `<div class="verse-card row gap" data-pv="${a}"><button class="icon-btn" data-playone="${a}" aria-label="تشغيل الآية ${a}">${icon('play')}</button><p class="q sm grow">${verseHTML(verses[a - 1].t, a)}</p></div>`).join('')}</div>
        <div class="row wrap gap-s mt"><button class="btn sm ghost" data-dl ${audioCached ? 'disabled' : ''}>${icon('download')} ${audioCached ? 'الصوت محفوظ للاستماع دون اتصال' : 'احفظ الصوت للاستماع دون اتصال'}</button></div>
        <div class="mt">${check('listen.listened', S.listen.listened, 'استمعت للمقطع كاملاً', 'يُعلَّم تلقائياً عند انتهاء التشغيل، أو علّمه إن استمعت من مصدر آخر')}
          ${check('listen.readAlong', S.listen.readAlong, 'قرأت مع القارئ وصححت قراءتي')}
          ${check('listen.teacher', S.listen.teacher, 'عرضت تلاوتي على معلم متقن', st.mandatory.teacher ? 'مطلوب في إعداداتك' : 'اختياري، ويُسجّل في سجلّك')}</div>
        <div class="notice mt">${icon('info')}<span class="small">الاستماع يعين على ضبط التلاوة، لكنه لا يضمن صحة النطق والتجويد. يُستحسن عرض تلاوتك على معلم متقن.</span></div>`;
    },
    // 4. progressive memorisation
    () => {
      const a = S.memo.cur;
      const v = vstate(a);
      const reps = st.reps;
      const okCount = range.filter((x) => S.memo.v[x]?.ok).length;
      const okUpTo = (() => { let k = S.a1 - 1; while (k + 1 <= S.a2 && S.memo.v[k + 1]?.ok) k++; return k; })();
      const phases = ['اقرأ بالنظر', 'كرر بتركيز', 'أخفِ واسترجع', 'تحقق'];
      const ph = v.phase === 'look' ? (v.look >= Math.ceil(reps.look / 2) ? 1 : 0) : v.shown ? 3 : 2;
      const verseBody = v.phase === 'look' || v.shown
        ? `<p class="q lg" data-memoverse>${verseHTML(verses[a - 1].t, a, { hide: v.phase === 'look' ? S.memo.hide : 0, revealed: peek })}</p>`
        : `${hiddenVerse(a, 'الآية مخفية — اقرأها من ذاكرتك')}<p class="small muted mt-s">تلميح إن احتجت: <button class="link" data-hint>أظهر أول كلمة</button> <span class="q sm" data-hinttext></span></p>`;
      let actions;
      if (v.ok) actions = `<p class="teal">${icon('check')} حفظت هذه الآية</p>${a < S.a2 ? `<button class="btn primary mt-s" data-nextverse>الآية التالية ${icon('chevL')}</button>` : ''}<button class="btn sm ghost mt-s" data-redo>كررها مرة أخرى</button>`;
      else if (v.phase === 'look') actions = `<div class="row wrap gap"><div class="counter"><button class="btn teal" data-look>${icon('repeat')} قرأتها</button><span class="big">${num(v.look)}</span><span class="muted small">/ ${num(reps.look)}</span></div>
          <button class="btn ${v.look >= reps.look ? 'primary' : 'ghost'}" data-hide>${icon('eyeOff')} أخفِ وحاول الاسترجاع</button></div>
          <div class="field mt"><span class="tiny muted">إخفاء تدريجي للكلمات</span><div class="seg" role="group" aria-label="مستوى إخفاء الكلمات">${['لا شيء', 'قليل', 'النصف', 'إلا الأولى', 'الكل'].map((l, i) => `<button aria-pressed="${S.memo.hide === i}" data-hidelevel="${i}">${l}</button>`).join('')}</div></div>`;
      else if (!v.shown) actions = `<button class="btn primary" data-verify>${icon('eye')} تحقق — أظهر الآية</button>`;
      else actions = `<p class="small">هل استرجعتها صحيحة كلمةً كلمة؟</p><div class="row wrap gap mt-s"><button class="btn teal" data-recall="1">${icon('check')} نعم، صحيحة</button><button class="btn ghost" data-recall="0">أخطأت أو ترددت</button></div><p class="tiny muted mt-s">استرجاع صحيح ${num(v.recall)} من ${num(reps.recall)}</p>`;
      const linkTarget = okUpTo;
      const showLink = n > 1 && linkTarget > S.memo.linkedUpTo && linkTarget >= S.a1 + 1;
      return `<div class="row wrap gap-s" role="group" aria-label="آيات المقطع">${range.map((x) => `<button class="chip ${x === a ? 'on' : ''}" data-goverse="${x}" aria-current="${x === a}">${S.memo.v[x]?.ok ? icon('check') : ''}${num(x)}</button>`).join('')}</div>
        <div class="row between mt"><span class="small muted">المحفوظ: ${num(okCount)} من ${num(n)}</span><div class="dots" aria-hidden="true">${phases.map((_, i) => `<i class="${i <= ph ? 'on' : ''}"></i>`).join('')}</div></div>
        <div class="verse-card cur mt">
          <div class="row between"><span class="pill gold">${phases[ph]}</span><button class="icon-btn" data-playone="${a}" aria-label="استمع للآية">${icon('headphones')}</button></div>
          <div class="mt-s">${verseBody}</div>
          <div class="mt">${actions}</div>
        </div>
        ${showLink ? `<div class="verse-card mt" style="border-color:rgba(127,214,208,.4)"><b style="font-weight:500">${icon('layers')} اربط الآيات ${num(S.a1)}–${num(linkTarget)}</b><p class="small muted mt-s">أغمض عينيك وسمّعها متصلة من أولها، لتثبت مواضع الانتقال بين الآيات.</p><button class="btn teal mt-s" data-link="${linkTarget}">سمّعتها متصلة</button></div>` : ''}
        ${okCount === n && (n === 1 || S.memo.linkedUpTo >= S.a2) && !S.memo.linked && n > 1 ? `<div class="verse-card mt" style="border-color:rgba(232,207,156,.5)"><b style="font-weight:500">${icon('star')} سمّع المقطع كاملاً</b><p class="small muted mt-s">من الآية ${num(S.a1)} إلى ${num(S.a2)} دون نظر.</p><button class="btn primary mt-s" data-linkall>سمّعته كاملاً</button></div>` : ''}
        ${S.memo.linked ? `<p class="teal mt">${icon('check')} ربطت المقطع كاملاً. انتقل إلى الخطوة التالية.</p>` : ''}
        <p class="tiny muted mt">عدد التكرار وحده لا يدل على الحفظ؛ المعيار أن تسترجع الآية صحيحة دون نظر.</p>`;
    },
    // 5. understanding test
    () => {
      const cards = vocabNotes();
      return `<p class="small muted">أجب بكلماتك. لا توجد هنا إجابات نموذجية مولّدة؛ قارن فهمك بالتفسير المعتمد.</p>
        <div class="stack mt">${QUESTIONS.map((q, i) => `<label class="field"><span>${q}</span><textarea rows="2" data-in="quiz.answers.${i}" placeholder="إجابتك…">${esc(S.quiz.answers[i] || '')}</textarea></label>`).join('')}</div>
        <button class="btn sm ghost mt" data-showtafsir>${icon(S.quiz.showTafsir ? 'eyeOff' : 'eye')} ${S.quiz.showTafsir ? 'أخفِ التفسير' : 'قارن بالتفسير الميسر'}</button>
        ${S.quiz.showTafsir ? `<div class="stack mt-s">${tGroups.map((g) => `<div><span class="tiny muted">الآيات ${g.verses.join('، ')}</span>${tafsirHTML(g, S.riwaya)}</div>`).join('')}<p class="src">${TAFSIR_SRC}</p></div>` : ''}
        <h3 class="mt">بطاقات المفردات</h3>
        ${cards.length ? `<p class="tiny muted mt-s">اضغط على البطاقة لقلبها.</p><div class="grid halves mt-s">${cards.map((c) => `<button class="flash" data-flip style="border:0;background:none;padding:0;color:inherit;text-align:center"><div class="in"><div class="f q sm">${esc(c.word)}</div><div class="b small">${esc(c.text)}<br><span class="tiny muted">من فهمك</span></div></div></button>`).join('')}</div>`
        : `<p class="small muted mt-s">لم تضف كلمات بعد. يمكنك إضافتها من خطوة «فهم المعنى» بالضغط على الكلمة.</p>`}
        <p class="tiny muted mt">لا تُعرض أسئلة اختيار من متعدد لعدم توفر أسئلة موثّقة؛ الشرح الذاتي أنفع للفهم.</p>`;
    },
    // 6. recitation test
    () => {
      const t = S.test;
      const tabs = [['full', 'تسميع كامل'], ['random', 'من موضع عشوائي'], ['cloze', 'أكمل الكلمات']];
      let body = '';
      if (t.mode === 'full') {
        body = `<div class="row between wrap gap"><p class="small muted">سمّع المقطع كله من ذاكرتك، واكشف الآيات واحدة بعد أخرى للتحقق.</p>${t.shown < n ? `<button class="btn sm teal" data-shownext>${icon('eye')} أظهر الآية التالية</button>` : ''}</div><div class="stack mt">${range.map((a, i) => i < t.shown
          ? `<div class="verse-card ${t.forgotten.includes(a) ? '' : 'ok'}"><p class="q sm">${verseHTML(verses[a - 1].t, a)}</p><label class="check" style="padding:6px 0 0"><input type="checkbox" data-forgot="${a}" ${t.forgotten.includes(a) ? 'checked' : ''}><span class="box">${icon('check')}</span><span class="t small">نسيت هذه الآية</span></label></div>`
          : hiddenVerse(a)).join('')}</div>
          ${t.shown < n ? `<button class="btn teal mt" data-shownext data-second>${icon('eye')} أظهر الآية التالية</button>` : '<p class="small teal mt">كشفت المقطع كله.</p>'}`;
      } else if (t.mode === 'random') {
        const a = t.rnd;
        body = `<p class="small muted">ابدأ التسميع من آية يختارها التطبيق عشوائياً؛ هذا يقوّي حفظ المواضع لا التسلسل فقط.</p>
          <button class="btn sm ghost mt" data-rnd>${icon('shuffle')} ${a ? 'موضع آخر' : 'اختر موضعاً'}</button>
          ${a ? `<div class="verse-card mt">${a > S.a1 ? `<p class="tiny muted">الآية السابقة:</p><p class="q sm" style="opacity:.6">${verseHTML(verses[a - 2].t, a - 1)}</p>` : '<p class="tiny muted">ابدأ من أول المقطع.</p>'}
            <p class="kicker mt-s">سمّع الآية ${num(a)} وما بعدها حتى آخر المقطع</p>
            ${t.rndShown ? range.filter((x) => x >= a).map((x) => `<p class="q sm">${verseHTML(verses[x - 1].t, x)}</p>`).join('') : hiddenVerse(a)}
            ${t.rndShown ? '' : `<button class="btn teal mt-s" data-rndshow>${icon('eye')} تحقق</button>`}</div>` : ''}`;
      } else {
        const cloze = clozeSet();
        const rev = new Set(t.clozeRevealed);
        body = `<p class="small muted">اقرأ المقطع وأكمل الكلمات المخفية من ذاكرتك، ثم اضغط على الكلمة لتتحقق منها.</p>
          <p class="q mt" data-cloze>${range.map((a) => verseHTML(verses[a - 1].t, a, { cloze: cloze.get(a), revealed: new Set([...rev].filter((k) => k.startsWith(a + ':')).map((k) => +k.split(':')[1])) })).join(' ')}</p>
          <div class="row gap-s mt-s"><button class="btn sm ghost" data-newcloze>${icon('shuffle')} كلمات أخرى</button><span class="tiny muted">كشفت ${num(rev.size)} كلمة</span></div>`;
      }
      return `<div class="tabs" role="tablist">${tabs.map(([k, l]) => `<button role="tab" aria-selected="${t.mode === k}" data-tmode="${k}">${l}</button>`).join('')}</div>${body}
        <div class="card tight mt" style="background:rgba(10,12,32,.4)">
          <div class="row wrap gap" style="justify-content:space-around">
            <div class="field center"><span class="tiny muted">الأخطاء</span><div class="stepper"><button data-cnt="mistakes:-1" aria-label="أنقص الأخطاء">${icon('minus')}</button><output>${num(t.mistakes)}</output><button data-cnt="mistakes:1" aria-label="زد الأخطاء">${icon('plus')}</button></div></div>
            <div class="field center"><span class="tiny muted">التردد</span><div class="stepper"><button data-cnt="hesitations:-1" aria-label="أنقص التردد">${icon('minus')}</button><output>${num(t.hesitations)}</output><button data-cnt="hesitations:1" aria-label="زد التردد">${icon('plus')}</button></div></div>
            <div class="field center"><span class="tiny muted">آيات منسية</span><output style="font-size:1.3rem">${num(t.forgotten.length)}</output></div>
          </div>
        </div>
        <h3 class="mt">تقييمك النهائي للتسميع</h3><div class="mt-s">${gradeBtns('tgrade', t.grade, [{ g: 3, label: 'متقن' }, { g: 2, label: 'متردد' }, { g: 1, label: 'كثير الأخطاء' }, { g: 0, label: 'لم أتذكر' }])}</div>
        ${t.grade !== null && t.grade <= 1 ? `<div class="notice warn mt">${icon('info')}<div class="small">لا بأس، هذا جزء طبيعي من الحفظ. ارجع إلى الحفظ التدريجي للآيات التي تعثرت فيها ثم سمّع من جديد.<div class="mt-s"><button class="btn sm teal" data-goto="3">ارجع إلى الحفظ التدريجي</button></div></div></div>` : ''}
        <p class="tiny muted mt">لا يتحقق التطبيق من تلاوتك صوتياً لأن التعرف الآلي على التلاوة غير موثوق بما يكفي؛ التقييم ذاتي، والأفضل التسميع على شخص آخر.</p>`;
    },
    // 7. reflection
    () => `<p class="small muted">تأملاتك تُحفظ في دفترك على جهازك فقط، وتبقى منفصلة عن التفسير المعتمد.</p>
      <div class="stack mt personal">${REFLECT.map((r) => `<label class="field"><span>${r.q}</span><textarea rows="2" data-in="reflect.answers.${r.k}" placeholder="اكتب ما يحضرك…">${esc(S.reflect.answers[r.k] || '')}</textarea></label>`).join('')}</div>
      <div class="row gap mt"><button class="btn teal" data-savereflect>${icon('note')} احفظ في دفتر التدبر</button>${Object.keys(S.reflect.noteIds).length ? `<span class="small teal">${icon('check')} محفوظ</span>` : ''}</div>`,
    // 8. completion
    () => {
      const rs = reqs();
      const missing = rs.filter((r) => r.req && !r.ok);
      const ready = !missing.length;
      return `<div class="list">${rs.filter((r) => r.req || r.ok).map((r) => `<div class="req ${r.ok ? 'ok' : r.req ? 'no' : 'opt'}">${icon(r.ok ? 'check' : r.req ? 'info' : 'minus')}<span class="grow">${r.label}${r.req ? '' : ' <span class="tiny muted">(اختياري)</span>'}${!r.ok && r.req ? `<br><span class="tiny muted">${r.why}</span>` : ''}</span>${!r.ok && r.req ? `<button class="btn sm ghost" data-goto="${r.step}">اذهب</button>` : ''}</div>`).join('')}</div>
        <p class="tiny muted mt-s">يمكنك تخصيص المتطلبات الإلزامية من <a href="#/settings/session">الإعدادات</a>.</p>
        <div class="mt">
          <button class="btn primary big block" data-complete ${ready ? '' : 'disabled aria-disabled="true"'} aria-describedby="why-disabled">${icon('sparkle')} الانتقال إلى المحفوظ التالي</button>
          <p id="why-disabled" class="small ${ready ? 'teal' : 'muted'} mt-s center">${ready ? 'اكتملت المتطلبات. سيُضاف المقطع إلى جدول المراجعة ابتداءً من اليوم.' : `الزر غير متاح بعد: بقي ${missing.map((m) => '«' + m.label + '»').join('، ')}.`}</p>
        </div>
        <div class="row between mt"><span class="tiny muted">${icon('clock')} مدة الجلسة: ${minutes(S.sec / 60)}</span><button class="link small" data-cancel>إلغاء هذه الجلسة</button></div>`;
    },
  ];

  // ----- vocab -----
  function vocabNotes() {
    return [...state.notes.values()].filter((x) => x.cat === 'vocab' && x.riwaya === S.riwaya && x.s === S.s && x.a1 >= S.a1 && x.a1 <= S.a2).sort((a, b) => a.a1 - b.a1);
  }
  function vocabChips() { return vocabNotes().map((c) => `<button class="chip" data-editvocab="${c.id}"><span class="q" style="font-size:1.1rem;line-height:1.4">${esc(c.word)}</span></button>`).join(''); }
  function openVocab(a, word, existing) {
    sheet(`<h2 class="sheet-title">كلمة صعبة</h2><p class="q" style="text-align:center">${esc(word)}</p>
      <label class="field mt"><span>معناها كما فهمته (من التفسير أو المعاجم)</span><textarea data-vm autofocus placeholder="اكتب المعنى…">${esc(existing?.text || '')}</textarea></label>
      <p class="tiny muted mt-s">تُحفظ في «الكلمات الصعبة» بدفترك وتظهر بطاقةً في اختبار الفهم.</p>
      <div class="row gap end mt">${existing ? `<button class="btn danger" data-vdel>${icon('trash')} حذف</button>` : ''}<button class="btn primary" data-vsave>حفظ</button></div>`, {
      label: 'كلمة صعبة',
      onMount: (el, close) => {
        el.querySelector('[data-vsave]').onclick = async () => {
          const text = el.querySelector('[data-vm]').value.trim();
          if (!text) { toast('اكتب المعنى أولاً'); return; }
          const now = new Date().toISOString();
          await put('notes', existing ? { ...existing, text, updatedAt: now } : { id: uid(), riwaya: S.riwaya, s: S.s, a1: a, a2: a, cat: 'vocab', word, text, createdAt: now, updatedAt: now });
          close(); toast('أُضيفت إلى بطاقات المفردات'); repaint();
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
    player.play({
      riwaya: S.riwaya, reciter: st.reciter[S.riwaya], s: S.s, verses: vs,
      repeatEach: S.step === 2 ? S.listen.repeatEach : 3, repeatAll: S.step === 2 && full ? S.listen.repeatAll : 1, rate: S.listen.rate,
      onEnd: () => { if (full && !S.listen.listened) { S.listen.listened = true; S.listen.fullPlays++; save(true); toast('استمعت للمقطع كاملاً'); repaint(); } },
    });
  }
  function paintPlayerState() {
    root.querySelectorAll('.playing-verse').forEach((x) => x.classList.remove('playing-verse'));
    const cur = player.cur?.a;
    if (cur) root.querySelector(`[data-pv="${cur}"]`)?.classList.add('playing-verse');
    const pb = root.querySelector('[data-playall]');
    if (pb) { const on = player.state === 'playing' || player.state === 'loading'; pb.innerHTML = icon(on ? 'pause' : 'play'); pb.setAttribute('aria-label', on ? 'إيقاف مؤقت' : 'تشغيل المقطع'); }
    const ps = root.querySelector('[data-pstate]');
    if (ps) ps.textContent = player.state === 'loading' ? 'جارٍ التحميل…' : player.state === 'error' ? 'تعذّر تشغيل الصوت. تحقق من الاتصال بالإنترنت.' : player.state === 'offline' ? 'أنت دون اتصال والصوت غير محفوظ على الجهاز.' : player.state === 'paused' ? 'متوقف مؤقتاً' : cur ? `الآية ${num(cur)}${player.cur.each > 1 ? ' · التكرار ' + num(player.cur.each) : ''}` : '';
  }

  // ----- actions -----
  async function complete() {
    if (reqs().some((r) => r.req && !r.ok)) return;
    const p = state.passages.get(S.passageId);
    const now = new Date().toISOString();
    await put('passages', { ...p, state: 'memorized', memorizedAt: now, srs: newSrs(today()) });
    const noteAt = { riwaya: S.riwaya, s: S.s, a1: S.a1, a2: S.a2, createdAt: now, updatedAt: now };
    if (S.meaning.explain.trim() || S.meaning.topic.trim()) await put('notes', { id: uid(), ...noteAt, cat: 'meaning', text: `${S.meaning.topic.trim() ? 'الموضوع: ' + S.meaning.topic.trim() + '\n' : ''}${S.meaning.explain.trim()}` });
    const qa = QUESTIONS.map((q, i) => (S.quiz.answers[i] || '').trim() ? `${q}\n${S.quiz.answers[i].trim()}` : '').filter(Boolean);
    if (qa.length) await put('notes', { id: uid(), ...noteAt, cat: 'meaning', text: qa.join('\n\n') });
    if (S.test.forgotten.length || S.test.mistakes) await put('notes', { id: uid(), ...noteAt, cat: 'recitation', text: `تسميع يوم الحفظ: ${S.test.mistakes} أخطاء، ${S.test.hesitations} تردد${S.test.forgotten.length ? '، آيات منسية: ' + S.test.forgotten.join('، ') : ''}.` });
    await put('sessions', { id: S.id, passageId: S.passageId, riwaya: S.riwaya, s: S.s, a1: S.a1, a2: S.a2, startedAt: S.startedAt, completedAt: now, sec: S.sec, grade: S.test.grade, mistakes: S.test.mistakes, hesitations: S.test.hesitations, teacher: S.listen.teacher, prevGrade: S.prev.grade });
    await logDay({ newAyat: n, sessions: 1 });
    ended = true; clearTimeout(saveT); clearInterval(timer);
    await delKV('activeSession');
    player.stop();
    root.innerHTML = `<section class="card center" style="padding:36px 20px;margin-top:6vh">
      <div class="done-burst"><svg viewBox="0 0 64 64" width="72" height="72" aria-hidden="true"><use href="#logo"/></svg></div>
      <h1 class="gold mt">تقبّل الله منك</h1>
      <p class="muted mt-s">حفظت ${versesWord(n)} من سورة ${esc(surahName(S.s))} (${S.a1 === S.a2 ? S.a1 : S.a1 + '–' + S.a2}) في ${minutes(S.sec / 60)}.</p>
      <div class="notice gold mt" style="text-align:start">${icon('review')}<span class="small">أول مراجعة لهذا المقطع اليوم نفسه بعد بضع ساعات، ثم غداً، ثم تتباعد المراجعات بحسب ثباتك.</span></div>
      <div class="row wrap gap mt" style="justify-content:center"><a class="btn primary" href="#/home">إلى الرئيسية</a><a class="btn ghost" href="#/review">مراجعاتي</a></div></section>`;
  }

  async function cancelSession(silent) {
    const p = state.passages.get(S?.passageId);
    if (p && p.state === 'learning') await del('passages', p.id);
    ended = true; clearTimeout(saveT);
    await delKV('activeSession');
    if (!silent) { toast('أُلغيت الجلسة'); go('#/home'); }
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
    if (ds.exit !== undefined) { save(true); go('#/home'); return; }
    if (ds.goto !== undefined) { S.step = +ds.goto; save(); paint(); return; }
    if (ds.step) { S.step = Math.max(0, Math.min(7, S.step + +ds.step)); save(); paint(); return; }
    // step 1
    if (ds.prevall !== undefined) { S.prev.showAll = !S.prev.showAll; save(); return repaint(); }
    if (ds.reveal) { S.prev.revealed.push(+ds.reveal); save(); return repaint(); }
    if (ds.prevg !== undefined) { S.prev.grade = +ds.prevg; recordPrev(+ds.prevg); save(true); return repaint(); }
    if (ds.reinf !== undefined) { S.prev.reinforce++; S.prev.showAll = true; save(); return repaint(); }
    if (ds.regrade !== undefined) { S.prev.showAll = false; S.prev.revealed = []; save(); toast('سمّعه الآن من ذاكرتك ثم قيّمه'); return repaint(); }
    if (ds.reviewonly !== undefined) {
      const ok = await confirmSheet('يوم تثبيت', 'ستُلغى جلسة الحفظ الجديد لهذا اليوم وتنتقل إلى المراجعة. المقطع الجديد سيبقى التالي في خطتك.', 'انتقل إلى المراجعة');
      if (ok) { await setKV('skipNewOn', today()); await cancelSession(true); go('#/review'); }
      return;
    }
    // step 2 vocab
    if (b.classList.contains('qw') && S.step === 1) { const [a, i] = b.dataset.w.split(':').map(Number); openVocab(a, words(verses[a - 1].t)[i]); return; }
    if (ds.editvocab) { const c = state.notes.get(ds.editvocab); openVocab(c.a1, c.word, c); return; }
    // step 3 audio
    if (ds.playall !== undefined) { if (player.state === 'playing' || player.state === 'loading') player.pause(); else if (player.state === 'paused') player.resume(); else playVerses(range, true); return; }
    if (ds.playone) { playVerses([+ds.playone], false); return; }
    if (ds.rep) { const [k, d] = ds.rep.split(':'); const key = k === 'each' ? 'repeatEach' : 'repeatAll'; S.listen[key] = Math.max(1, Math.min(20, S.listen[key] + +d)); save(); return repaint(); }
    if (ds.rate) { S.listen.rate = +ds.rate; player.setRate(+ds.rate); save(); root.querySelectorAll('[data-rate]').forEach((x) => x.setAttribute('aria-pressed', x.dataset.rate === ds.rate)); return; }
    if (ds.dl !== undefined) {
      b.disabled = true;
      try { await downloadPassage(S.riwaya, st.reciter[S.riwaya], S.s, S.a1, S.a2, (f) => { b.textContent = `جارٍ الحفظ… ${Math.round(f * 100)}٪`; }); audioCached = true; toast('حُفظ الصوت على جهازك'); }
      catch { toast('تعذّر تنزيل الصوت؛ تحقق من الاتصال'); }
      return repaint();
    }
    // step 4 memorisation
    if (b.classList.contains('qw') && b.classList.contains('hid')) { const [a, i] = b.dataset.w.split(':').map(Number); if (S.step === 3) { peek.add(i); b.classList.remove('hid'); } else if (S.step === 5) { S.test.clozeRevealed.push(`${a}:${i}`); save(); repaint(); } return; }
    if (ds.goverse) { S.memo.cur = +ds.goverse; peek.clear(); save(); return repaint(); }
    if (ds.look !== undefined) { const v = vstate(S.memo.cur); v.look++; save(); return repaint(); }
    if (ds.hidelevel) { S.memo.hide = +ds.hidelevel; peek.clear(); save(); return repaint(); }
    if (ds.hide !== undefined) { const v = vstate(S.memo.cur); v.phase = 'recall'; v.shown = false; save(); return repaint(); }
    if (ds.hint !== undefined) { root.querySelector('[data-hinttext]').textContent = words(verses[S.memo.cur - 1].t)[0] + '…'; return; }
    if (ds.verify !== undefined) { vstate(S.memo.cur).shown = true; save(); return repaint(); }
    if (ds.recall !== undefined) {
      const v = vstate(S.memo.cur);
      if (ds.recall === '1') { v.recall++; if (v.recall >= st.reps.recall) { v.ok = true; toast('أحسنت، حُفظت الآية', 'gold'); } else { v.shown = false; } }
      else { v.recall = 0; v.phase = 'look'; v.shown = false; v.look = Math.max(0, st.reps.look - 2); toast('اقرأها بالنظر مرتين ثم أعد المحاولة'); }
      save(); return repaint();
    }
    if (ds.nextverse !== undefined) { S.memo.cur = Math.min(S.a2, S.memo.cur + 1); peek.clear(); save(); return repaint(); }
    if (ds.redo !== undefined) { const v = vstate(S.memo.cur); Object.assign(v, { phase: 'look', shown: false, recall: 0, ok: false, look: 0 }); S.memo.linked = false; S.memo.linkedUpTo = Math.min(S.memo.linkedUpTo, S.memo.cur - 1); save(); return repaint(); }
    if (ds.link) { S.memo.linkedUpTo = +ds.link; if (S.memo.linkedUpTo >= S.a2) S.memo.linked = true; save(); toast('أحسنت الربط'); return repaint(); }
    if (ds.linkall !== undefined) { S.memo.linked = true; save(); toast('ربطت المقطع كاملاً', 'gold'); return repaint(); }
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
      toast(saved ? 'حُفظت تأملاتك في الدفتر' : 'اكتب شيئاً أولاً');
      return repaint();
    }
    // step 8
    if (ds.complete !== undefined) return complete();
    if (ds.cancel !== undefined) { if (await confirmSheet('إلغاء الجلسة؟', 'سيُحذف تقدم هذه الجلسة، ويبقى المقطع التالي في خطتك. محفوظك السابق لا يتأثر.', 'إلغاء الجلسة', true)) cancelSession(); return; }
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
  return () => { clearInterval(timer); unsub(); player.stop(); if (!ended && state.kv.activeSession?.id === S.id) setKV('activeSession', S); };
}
