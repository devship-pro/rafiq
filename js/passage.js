// The passage being memorised and its open session: create, resize, or move to a new starting point.
// Shared by the session page, Settings and the home page, so a change made in any of them shows everywhere.
import { tr } from './locale.js';
import { state, setKV, delKV, put, del, uid } from './db.js';
import { settings, learningPassage, nextPosition, rangeFrom, rangeLabel } from './plan.js';
import { toast, confirmSheet } from './ui.js';

// pr: { prayer: { n, u } } — u is the time of its last change, so counts from two devices merge per prayer
export const freshTri = () => ({ listen: 0, read: 0, attempts: [], peek: [], checking: false, m: 0, h: 0, pr: {}, prCur: null });

export function freshSession(p, prev, method = 'guided') {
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

const sessionOf = (p) => (state.kv.activeSession?.passageId === p.id ? state.kv.activeSession : null);
const prayed = (S) => Object.values(S.tri?.pr || {}).some((x) => x.n);
/** has anything been counted for this passage that adding verses would make untrue? */
const counted = (S) => (S.method === 'triple' ? !!(S.tri?.listen || S.tri?.read || S.tri?.attempts?.length || prayed(S)) : !!(S.listen.listened || S.test.grade !== null || S.memo.linked));
/** has the user done anything at all in it? */
const touched = (S) => counted(S) || S.prev.grade !== null || Object.values(S.memo.v).some((v) => v.ok || v.look || v.recall) || !!S.meaning.explain.trim() || !!S.meaning.topic.trim() || Object.values(S.quiz.answers).some(Boolean);
const inside = (S, r) => r.a1 >= S.a1 && r.a2 <= S.a2; // what was heard and recited also covered a smaller part
export const restarts = (S, r) => !inside(S, r) && counted(S);
export const confirmRestart = () => confirmSheet(tr("تغيير المقدار؟"), `${tr("أضفت آيات لم تشملها المرات السابقة، فيبدأ عدّ الاستماع والقراءة والتسميع من جديد لهذا المقطع")}.`, tr("غيّر المقدار"));

/** give the passage a new range and carry over what is still true of its session */
export async function resizeSession(S, p, r) {
  const np = { ...p, a1: r.a1, a2: r.a2, lines: r.lines };
  let X = null;
  if (S) {
    const within = inside(S, r);
    X = freshSession(np, null, S.method);
    Object.assign(X, { startedAt: S.startedAt, sec: S.sec, prev: S.prev, meaning: { ...S.meaning, understood: within && S.meaning.understood, vocabDone: within && S.meaning.vocabDone }, quiz: S.quiz, reflect: S.reflect });
    X.listen = within ? S.listen : { ...X.listen, rate: S.listen.rate, repeatEach: S.listen.repeatEach, repeatAll: S.listen.repeatAll, teacher: false };
    X.memo.v = Object.fromEntries(Object.entries(S.memo.v).filter(([a]) => a >= r.a1 && a <= r.a2));
    if (within) { X.tri = { ...S.tri, peek: [], checking: false }; X.step = S.step; X.visited = S.visited; } else X.step = Math.min(S.step, 1);
    if (X.method !== 'triple' && X.step > 3) X.step = 3; // the blind recitation is repeated for the new range
  }
  await put('passages', np);
  if (X) await setKV('activeSession', X);
  return np;
}

/** the daily amount was changed: fit the open passage to it, so the change shows at once.
 *  ask=false leaves a passage already in progress alone */
export async function fitPassage(ask = true) {
  const st = settings(), p = learningPassage(st.riwaya);
  if (!p) return;
  const S = sessionOf(p);
  if (!ask && S && touched(S)) return;
  const r = await rangeFrom(p.riwaya, p.s, p.a1, st.amount, p);
  if (r.a1 === p.a1 && r.a2 === p.a2) { if (ask) toast(`${tr("المقطع الحالي يوافق هذا المقدار")}: ${rangeLabel(p)}`); return; }
  if (S && restarts(S, r) && !(await confirmRestart())) { toast(tr("يبقى مقطعك الحالي كما هو، ويبدأ المقدار الجديد من المقطع التالي")); return; }
  const now = state.passages.get(p.id);
  if (now?.state !== 'learning') return; // finished or removed on another device meanwhile
  const np = await resizeSession(sessionOf(p), now, r);
  toast(`${tr("صار المقطع")}: ${rangeLabel(np)}`, 'gold');
}

/** the starting point was changed: leave the open passage for the new place, asking first if work was done in it */
export async function movePassage() {
  const st = settings(), p = learningPassage(st.riwaya);
  if (!p) return;
  const pos = nextPosition(st, p), S = sessionOf(p);
  if (!pos || (pos.s === p.s && pos.a >= p.a1 && pos.a <= p.a2)) return;
  if (S && touched(S) && !(await confirmSheet(tr("الانتقال إلى الموضع الجديد؟"), `${tr("لديك جلسة لم تكتمل")}: ${rangeLabel(p)}. ${tr("إن انتقلت الآن يُحذف تقدم هذه الجلسة، ومحفوظك السابق لا يتأثر. وإن تراجعت تكملها أولاً ثم تبدأ من الموضع الجديد")}.`, tr("انتقل الآن")))) return;
  if (state.passages.get(p.id)?.state === 'learning') await del('passages', p.id);
  if (S) await delKV('activeSession');
}
