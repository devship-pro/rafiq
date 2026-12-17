import { lattice, cartouche } from '../ornament.js';
import { accountStatus } from './account-status.js';
import { tr, label } from '../locale.js';
import { openWorkshop, workshopButton } from '../workshop.js';
import { mapButton, openMap } from '../memory-map.js';
import { state, setKV } from '../db.js';
import { surahName, loadSurah, RIWAYA } from '../quran.js';
import { settings, saveSettings, todayAssignment, dueReviews, estimateSession, stats, isNewDay, isReviewDay, lastNDays, advice, stepAmount, amountLabel, spreadOverdue, rangeLabel, passagesOf, prayerProgress } from '../plan.js';
import { today } from '../srs.js';
import { icon, esc, num, pct, minutes, gregorian, hijri, ring, toast, versesWord } from '../ui.js';
import { go } from '../main.js';
import { installCard } from '../install.js';
import { fitPassage } from '../passage.js';
import { openStartPicker, startButton } from '../start-picker.js';

function greeting() {
  const h = new Date().getHours();
  if (h < 5) return tr("ليلة طيبة");
  if (h < 12) return tr("صباح الخير");
  if (h < 17) return tr("طاب يومك");
  return tr("مساء الخير");
}
const VERSES = ['﴿وَرَتِّلِ الْقُرْآنَ تَرْتِيلًا﴾', '﴿وَلَقَدْ يَسَّرْنَا الْقُرْآنَ لِلذِّكْرِ﴾', '﴿كِتَابٌ أَنزَلْنَاهُ إِلَيْكَ مُبَارَكٌ لِّيَدَّبَّرُوا آيَاتِهِ﴾'];



export async function render(root) {
  const st = settings();
  const pos = state.kv.readPosition;
  const day = today();
  const [assign, dues] = [await todayAssignment(), dueReviews(day)];
  const s = stats();
  const est = estimateSession(assign, dues);
  const doneToday = [...state.sessions.values()].filter((x) => x.completedAt?.startsWith(day)
    // a page finished with the prayers of two days does not use up today's new page
    && !(x.method === 'triple' && !x.startedAt?.startsWith(day))).length;
  const active = state.passages.get(state.kv.activeSession?.passageId)?.state === 'learning' ? state.kv.activeSession : null;
  const week = lastNDays(7);
  const advices = advice();
  let firstWords = '', assignedVerses;
  if (assign) { assignedVerses = await loadSurah(st.riwaya, assign.s); firstWords = assignedVerses[assign.a1 - 1].t.split(' ').slice(0, 6).join(' '); }
  const overdue = dues.filter((p) => p.srs.due < day).length;
  const weakN = s.byStatus[3];
  const memorizedAny = passagesOf().some((p) => p.state === 'memorized');

  const heroBody = () => {
    if (!assign) return `<p class="kicker">${tr("ماذا سأحفظ اليوم؟")}</p><h2 class="mt-s">${tr("أتممت حفظ القرآن كاملاً في خطتك")}</h2><p class="muted mt-s">${tr("الحمد لله. صار وردك اليومي مراجعة وتثبيتاً")}.</p>`;
    const range = `${cartouche(`<b>${tr("سورة")} ${esc(surahName(assign.s))}</b>`)}<p class="ayat-range">${assign.a1 === assign.a2 ? `${tr("الآية")} ${assign.a1}` : `${tr("الآيات")} ${assign.a1}–${assign.a2}`}</p>
      <p class="q opening">${esc(firstWords)}…</p>`;
    const meta = `<div class="row wrap gap-s mt-s"><span class="pill gold">${versesWord(assign.a2 - assign.a1 + 1)}</span><span class="pill">${icon('clock')} ${tr("نحو")} ${minutes(est.newMin)}</span><span class="pill">${RIWAYA[st.riwaya]}</span></div>`;
    const pr = active?.method === 'triple' && st.triple.prayer && active.tri?.attempts.length >= st.triple.recite ? prayerProgress(active) : null;
    if (pr && !pr.ok) return `<p class="kicker">${tr("التثبيت مع الصلوات")}</p>${range}
      <div class="row wrap gap-s mt-s">${pr.list.map((x) => `<span class="pill ${x.n >= pr.each ? 'teal' : ''}">${x.label} ${num(x.n)}/${num(pr.each)}</span>`).join('')}</div>
      <p class="small muted mt-s">${tr("سمّعتها")} ${num(pr.done)} ${tr("من")} ${num(pr.total)}. ${tr("تنتقل إلى ما بعدها عند إتمامها")}.</p>
      <div class="mt"><a class="btn primary big" href="#/session">${icon('repeat')} ${tr("سمّعها الآن")}</a></div>`;
    const progress = active?.method === 'triple' && active.tri
      ? [tr('استمع') + ' ' + num(active.tri.listen), tr('اقرأ') + ' ' + num(active.tri.read), tr('سمّع') + ' ' + num(active.tri.attempts.length)].join(' · ')
      : active ? label('الخطوة','Step','Étape') + ' ' + num(active.step + 1) + ' / 8' : '';
    if (active || assign.resume) return `<p class="kicker">${tr("جلسة لم تكتمل")}</p>${range}${meta}${progress ? `<p class="small mt-s">${progress}</p>` : ''}<div class="mt"><a class="btn primary big" href="#/session">${icon('play')} ${tr("أكمل الجلسة")}</a></div><p class="tiny muted mt-s">${tr("حُفظ تقدّمك تلقائياً")}.</p>`;
    if (st.paused && state.kv.profile?.reader) {
      const at = pos?.riwaya === st.riwaya && pos.s >= 1 && pos.s <= 114 ? pos : { s: 1, a: 1 };
      return `<p class="kicker">${label('قراءتك', 'Your reading', 'Votre lecture')}</p>${cartouche(`<b>${tr("سورة")} ${esc(surahName(at.s))}</b>`)}<p class="ayat-range">${tr("الآية")} ${num(at.a)}</p>
        <div class="mt"><a class="btn primary big" href="#/mushaf/${at.s}/${at.a}">${icon('book')} ${label('تابع القراءة', 'Continue reading', 'Continuer la lecture')}</a></div>
        <p class="small muted mt">${label('تريد أن تحفظ أيضاً؟', 'Want to memorise as well?', 'Vous voulez aussi mémoriser ?')} <a href="#/onboarding">${label('أنشئ خطة حفظ', 'Set up a memorisation plan', 'Créer un plan de mémorisation')}</a></p>`;
    }
    if (st.paused) return `<p class="kicker">${tr("ماذا سأحفظ اليوم؟")}</p><h2 class="mt-s">${tr("الحفظ الجديد متوقف مؤقتاً")}</h2><p class="muted small mt-s">${tr("تستمر المراجعات كالمعتاد. التالي حين تستأنف")}: ${esc(surahName(assign.s))} ${assign.a1}–${assign.a2}.</p><div class="mt"><button class="btn teal" data-act="resume">${tr("استأنف الحفظ الجديد")}</button></div>`;
    if (doneToday) return `<p class="kicker">${tr("ماذا سأحفظ اليوم؟")}</p><h2 class="mt-s gold">${tr("أتممت حفظ اليوم، بارك الله فيك")}</h2><p class="muted small mt-s">${tr("التالي")}: ${esc(surahName(assign.s))} ${assign.a1}–${assign.a2}. ${tr("الأفضل أن تبدأه غداً بعد تثبيت ما حفظت")}.</p><div class="row wrap gap mt"><a class="btn ghost" href="#/session">${tr("احفظ مقطعاً إضافياً")}</a></div>`;
    if (!isNewDay()) return `<p class="kicker">${tr("ماذا سأحفظ اليوم؟")}</p><h2 class="mt-s">${tr("اليوم للمراجعة والتثبيت")}</h2><p class="muted small mt-s">${state.kv.skipNewOn === day ? `${tr("اخترت أن يكون اليوم يوم تثبيت")}.` : `${tr("هذا ليس من أيام الحفظ الجديد في خطتك")}.`}</p>${range}<div class="row wrap gap mt"><a class="btn ghost" href="#/session">${tr("احفظ رغم ذلك")}</a></div>`;
    return `<p class="kicker">${tr("ماذا سأحفظ اليوم؟")}</p>${range}${meta}<div class="mt"><a class="btn primary big" href="#/session">${icon('sparkle')} ${tr("ابدأ جلسة الحفظ")}</a></div>`;
  };

  root.innerHTML = `
  <header class="hello">
    <div><h1>${greeting()}</h1><p class="dates">${gregorian()}${hijri() ? ' · ' + hijri() : ''}</p></div>
  </header>
  ${accountStatus("home")}
  <div class="row between wrap gap">
    <a class="chip mb" href="#/downloads">${icon('headphones')} ${tr('تنزيلاتي')}</a>
    <button class="chip mb" data-recite>${icon('play')} ${label('تسميع ترتيب الآيات','Verse order','Ordre des versets')}</button>
    ${pos?.riwaya === st.riwaya && Number.isInteger(pos.s) && pos.s > 0 && pos.s <= 114 && Number.isInteger(pos.a) ? `<a class="chip mb" href="#/mushaf/${pos.s}/${pos.a}">${icon('book')} ${label('تابع التلاوة','Resume reading','Reprendre la lecture')} · ${esc(surahName(pos.s))} ${num(pos.a)}</a>` : ''}
  </div>

  ${advices.map((a) => `<div class="notice ${a.tone === 'warn' ? 'warn' : a.tone === 'gold' ? 'gold' : ''} mb" data-adv="${esc(a.id)}">${icon(a.tone === 'gold' ? 'star' : a.tone === 'warn' ? 'info' : 'moon')}<div class="grow"><b style="font-weight:500">${esc(a.title)}</b><p class="small mt-s">${esc(a.text)}</p><div class="row wrap gap-s mt-s">${a.actions.map((x) => `<button class="btn sm teal" data-advact="${esc(x.id)}">${esc(x.label)}</button>`).join('')}<button class="btn sm ghost" data-dismiss="${esc(a.id)}">${tr("ليس الآن")}</button></div></div></div>`).join('')}
  <div class="grid two">
    <section class="card hero lapis" aria-labelledby="h-today">${lattice()}<h2 id="h-today" class="sr">${tr("حفظ اليوم")}</h2><div class="hero-body">${heroBody()}${assign ? `<div class="mt-s">${startButton()}</div>` : ''}</div></section>
    <div class="today-side">
    <div class="card rhythm"><div class="row between small"><span class="muted">${tr("مداومتك هذا الأسبوع")}</span><span class="muted">${tr("أيام النشاط")}: ${num(week.filter((w) => w.active).length)} ${tr("من")} ${num(week.length)}</span></div>
      <div class="week mt-s">${week.map((w) => `<div><i class="${w.active ? 'on' : w.planned ? '' : 'off'} ${w.d === day ? 'today' : ''}" title="${w.active ? tr("يوم عمل") : ''}">${w.active ? icon("check") : num(Number(w.d.slice(-2)))}</i><span>${[tr("أحد"), tr("إثنين"), tr("ثلاثاء"), tr("أربعاء"), tr("خميس"), tr("جمعة"), tr("سبت")][w.dow]}</span></div>`).join('')}</div>
    </div>
    <section class="card" aria-labelledby="h-rev">
      <div class="card-h"><h2 id="h-rev">${icon('review')} ${tr("ماذا أراجع؟")}</h2>${dues.length ? `<span class="pill ${overdue ? 'peach' : 'teal'}">${num(dues.length)} ${tr("مقطع")}</span>` : ''}</div>
      ${dues.length ? `<div class="list">${dues.slice(0, 3).map((p) => `<a class="item" href="#/review/${p.id}"><span class="dot-s ${p.srs.due < day ? 'st-3' : 'st-2'}"></span><span class="grow">${esc(rangeLabel(p))}</span><span class="meta">${p.srs.due < day ? tr("متأخرة") : p.srs.stage === 0 ? tr("مراجعة نفس اليوم") : tr("اليوم")}</span></a>`).join('')}</div>
        ${dues.length > 3 ? `<p class="tiny muted mt-s">${tr("و")}${num(dues.length - 3)} ${tr("غيرها")}</p>` : ''}
        <div class="row between mt"><span class="small muted">${icon('clock')} ${tr("نحو")} ${minutes(est.reviewMin)}</span><a class="btn teal" href="#/review">${tr("ابدأ المراجعة")}</a></div>`
        : `<div class="empty" style="padding:18px 6px">${icon('check')}<p>${memorizedAny ? `${tr("لا مراجعات مستحقة اليوم")}.` : `${tr("ستظهر هنا مراجعاتك بعد أول مقطع تحفظه")}.`}</p>${memorizedAny && isReviewDay() ? `<a class="link small" href="#/review">${tr("تصفح جدول المراجعة")}</a>` : ''}</div>`}
    </section>
    ${assign ? `<div class="study-tools">${mapButton({ ...assign, riwaya: st.riwaya }, assignedVerses)}${workshopButton()}</div>` : ''}</div>
  </div>
  <section class="card mt" aria-labelledby="h-prog">
    <div class="card-h"><h2 id="h-prog">${icon('chart')} ${tr("ما مدى تقدمي؟")}</h2><a class="link small" href="#/progress">${tr("التفاصيل")}</a></div>
    <div class="row wrap" style="gap:22px">
      <div style="position:relative;width:112px;height:112px;flex:none">${ring(s.pct, 112, 7)}<div style="position:absolute;inset:0;display:grid;place-items:center;text-align:center"><div><b style="font-size:1.2rem;font-weight:500">${pct(s.pct)}</b><div class="tiny muted">${tr("من القرآن")}</div></div></div></div>
      <div class="grow stats" style="grid-template-columns:repeat(auto-fit,minmax(110px,1fr))">
        <div class="stat"><b>${num(s.memorized)}</b><span>${tr("آية محفوظة")}</span></div>
        <div class="stat"><b>${num(s.byStatus[4])}</b><span>${tr("محفوظ مستقر")}</span></div>
        <div class="stat"><b class="${weakN ? '' : ''}" style="${weakN ? 'color:var(--peach)' : ''}">${num(weakN)}</b><span>${tr("آية تحتاج تثبيتاً")}</span></div>
      </div>
    </div>
  </section>
  ${installCard()}
  <p dir="rtl" class="center muted mt" style="font-family:Amiri,serif;font-size:1.15rem;opacity:.75">${VERSES[new Date().getDate() % VERSES.length]}</p>`;

  root.onclick = async (e) => {
    const b = e.target.closest('button'); if (!b) return;
    if ('recite' in b.dataset) return (await import('../recite.js')).openRecite({...assign,riwaya:st.riwaya});
    if ('workshop' in b.dataset) return openWorkshop({ ...assign, riwaya: st.riwaya }, assignedVerses);
    if ('googleLogin' in b.dataset) return (await import('../account.js')).login();
    if ('pickstart' in b.dataset) return openStartPicker(() => render(root));
    if ('map' in b.dataset) return openMap({ ...assign, riwaya: st.riwaya }, assignedVerses);
    if (b.dataset.act === 'resume') { await saveSettings({ paused: false }); toast(tr("استُؤنف الحفظ الجديد")); return render(root); }
    if (b.dataset.dismiss) { await setKV('dismissed', { ...(state.kv.dismissed || {}), [b.dataset.dismiss]: day }); return render(root); }
    const a = b.dataset.advact; if (!a) return;
    const adv = b.closest('[data-adv]').dataset.adv;
    if (a === 'reviewDay') { await setKV('skipNewOn', day); toast(tr("اليوم يوم تثبيت؛ الحفظ الجديد يعود غداً")); }
    else if (a === 'spread') { const n = spreadOverdue(); toast(`${tr("وُزّعت")} ${num(n)} ${tr("مراجعة على الأيام القادمة")}`); }
    else if (a === 'reduce' || a === 'increase') { const next = stepAmount(a === 'reduce' ? -1 : 1); await saveSettings({ amount: next }); toast(`${tr("صار المقدار اليومي")}: ${amountLabel(next)}`); await fitPassage(); }
    else if (a.startsWith('reinforce:')) { go('#/review/' + a.split(':')[1]); return; }
    await setKV('dismissed', { ...(state.kv.dismissed || {}), [adv]: day });
    render(root);
  };
}
