import { openWorkshop, workshopButton } from '../workshop.js';
import { mapButton, openMap } from '../memory-map.js';
import { state, setKV } from '../db.js';
import { surahName, loadSurah, RIWAYA } from '../quran.js';
import { settings, saveSettings, todayAssignment, dueReviews, estimateSession, stats, isNewDay, isReviewDay, lastNDays, advice, stepAmount, amountLabel, spreadOverdue, rangeLabel, passagesOf, prayerProgress } from '../plan.js';
import { today } from '../srs.js';
import { icon, esc, num, pct, minutes, gregorian, hijri, ring, toast, versesWord } from '../ui.js';
import { go } from '../main.js';
import { installCard } from '../install.js';
import { openStartPicker, startButton } from '../start-picker.js';

function greeting() {
  const h = new Date().getHours();
  if (h < 5) return 'ليلة طيبة';
  if (h < 12) return 'صباح الخير';
  if (h < 17) return 'طاب يومك';
  return 'مساء الخير';
}
const VERSES = ['﴿وَرَتِّلِ الْقُرْآنَ تَرْتِيلًا﴾', '﴿وَلَقَدْ يَسَّرْنَا الْقُرْآنَ لِلذِّكْرِ﴾', '﴿كِتَابٌ أَنزَلْنَاهُ إِلَيْكَ مُبَارَكٌ لِّيَدَّبَّرُوا آيَاتِهِ﴾'];

const orbitSvg = (frac) => {
  const a = Math.PI * (1 - Math.min(1, Math.max(0.02, frac)));
  const x = 130 + 100 * Math.cos(a), y = 130 - 100 * Math.sin(a);
  return `<svg class="orbit" viewBox="0 0 260 260" aria-hidden="true">
    <path d="M30 130a100 100 0 0 1 200 0" fill="none" stroke="rgba(232,207,156,.22)" stroke-width="1" stroke-dasharray="2 5"/>
    <path d="M55 130a75 75 0 0 1 150 0" fill="none" stroke="rgba(127,214,208,.14)" stroke-width="1"/>
    <circle cx="130" cy="130" r="5" fill="rgba(232,207,156,.25)"/>
    <circle cx="${x}" cy="${y}" r="7" fill="#e8cf9c"><animate attributeName="r" values="7;8.5;7" dur="6s" repeatCount="indefinite"/></circle>
    <circle cx="${x}" cy="${y}" r="16" fill="rgba(232,207,156,.12)"/>
    <circle cx="80" cy="76" r="2.2" fill="#93b4ee"/><circle cx="196" cy="88" r="1.6" fill="#7fd6d0"/>
  </svg>`;
};

export async function render(root) {
  const st = settings();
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
    if (!assign) return `<p class="kicker">ماذا سأحفظ اليوم؟</p><h2 class="mt-s">أتممت حفظ القرآن كاملاً في خطتك</h2><p class="muted mt-s">الحمد لله. صار وردك اليومي مراجعة وتثبيتاً.</p>`;
    const range = `<div class="mt-s"><span class="today-range">سورة ${esc(surahName(assign.s))}</span> <span class="muted">— ${assign.a1 === assign.a2 ? `الآية ${assign.a1}` : `الآيات ${assign.a1}–${assign.a2}`}</span></div>
      <p class="q sm mt-s" style="opacity:.85;line-height:1.9">${esc(firstWords)}…</p>`;
    const meta = `<div class="row wrap gap-s mt-s"><span class="pill gold">${versesWord(assign.a2 - assign.a1 + 1)}</span><span class="pill">${icon('clock')} نحو ${minutes(est.newMin)}</span><span class="pill">${RIWAYA[st.riwaya]}</span></div>`;
    const pr = active?.method === 'triple' && st.triple.prayer && active.tri?.attempts.length >= st.triple.recite ? prayerProgress(active) : null;
    if (pr && !pr.ok) return `<p class="kicker">التثبيت مع الصلوات</p>${range}
      <div class="row wrap gap-s mt-s">${pr.list.map((x) => `<span class="pill ${x.n >= pr.each ? 'teal' : ''}">${x.label} ${num(x.n)}/${num(pr.each)}</span>`).join('')}</div>
      <p class="small muted mt-s">سمّعتها ${num(pr.done)} من ${num(pr.total)}. تنتقل إلى ما بعدها عند إتمامها.</p>
      <div class="mt"><a class="btn primary big" href="#/session">${icon('repeat')} سمّعها الآن</a></div>`;
    if (active || assign.resume) return `<p class="kicker">جلسة لم تكتمل</p>${range}${meta}<div class="mt"><a class="btn primary big" href="#/session">${icon('play')} أكمل الجلسة</a></div><p class="tiny muted mt-s">حُفظ تقدّمك تلقائياً.</p>`;
    if (st.paused) return `<p class="kicker">ماذا سأحفظ اليوم؟</p><h2 class="mt-s">الحفظ الجديد متوقف مؤقتاً</h2><p class="muted small mt-s">تستمر المراجعات كالمعتاد. التالي حين تستأنف: ${esc(surahName(assign.s))} ${assign.a1}–${assign.a2}.</p><div class="mt"><button class="btn teal" data-act="resume">استأنف الحفظ الجديد</button></div>`;
    if (doneToday) return `<p class="kicker">ماذا سأحفظ اليوم؟</p><h2 class="mt-s gold">أتممت حفظ اليوم، بارك الله فيك</h2><p class="muted small mt-s">التالي: ${esc(surahName(assign.s))} ${assign.a1}–${assign.a2}. الأفضل أن تبدأه غداً بعد تثبيت ما حفظت.</p><div class="row wrap gap mt"><a class="btn ghost" href="#/session">احفظ مقطعاً إضافياً</a></div>`;
    if (!isNewDay()) return `<p class="kicker">ماذا سأحفظ اليوم؟</p><h2 class="mt-s">اليوم للمراجعة والتثبيت</h2><p class="muted small mt-s">${state.kv.skipNewOn === day ? 'اخترت أن يكون اليوم يوم تثبيت.' : 'هذا ليس من أيام الحفظ الجديد في خطتك.'}</p>${range}<div class="row wrap gap mt"><a class="btn ghost" href="#/session">احفظ رغم ذلك</a></div>`;
    return `<p class="kicker">ماذا سأحفظ اليوم؟</p>${range}${meta}<div class="mt"><a class="btn primary big" href="#/session">${icon('sparkle')} ابدأ جلسة الحفظ</a></div>`;
  };

  root.innerHTML = `
  <header class="hello">
    <div><h1>${greeting()}</h1><p class="dates">${gregorian()}${hijri() ? ' · ' + hijri() : ''}</p></div>
  </header>
  ${installCard()}
  ${advices.map((a) => `<div class="notice ${a.tone === 'warn' ? 'warn' : a.tone === 'gold' ? 'gold' : ''} mb" data-adv="${esc(a.id)}">${icon(a.tone === 'gold' ? 'star' : a.tone === 'warn' ? 'info' : 'moon')}<div class="grow"><b style="font-weight:500">${esc(a.title)}</b><p class="small mt-s">${esc(a.text)}</p><div class="row wrap gap-s mt-s">${a.actions.map((x) => `<button class="btn sm teal" data-advact="${esc(x.id)}">${esc(x.label)}</button>`).join('')}<button class="btn sm ghost" data-dismiss="${esc(a.id)}">ليس الآن</button></div></div></div>`).join('')}
  <div class="grid two">
    <section class="card hero" aria-labelledby="h-today">${orbitSvg(s.pct)}<h2 id="h-today" class="sr">حفظ اليوم</h2><div style="position:relative">${heroBody()}${assign && !active && !assign.resume ? `<div class="mt-s">${startButton()}</div>` : ''}${assign ? `<div class="study-tools">${mapButton({ ...assign, riwaya: st.riwaya }, assignedVerses)}${workshopButton()}</div>` : ''}</div></section>
    <section class="card" aria-labelledby="h-rev">
      <div class="card-h"><h2 id="h-rev">${icon('review')} ماذا أراجع؟</h2>${dues.length ? `<span class="pill ${overdue ? 'peach' : 'teal'}">${num(dues.length)} مقطع</span>` : ''}</div>
      ${dues.length ? `<div class="list">${dues.slice(0, 3).map((p) => `<a class="item" href="#/review/${p.id}"><span class="dot-s ${p.srs.due < day ? 'st-3' : 'st-2'}"></span><span class="grow">${esc(rangeLabel(p))}</span><span class="meta">${p.srs.due < day ? 'متأخرة' : p.srs.stage === 0 ? 'مراجعة نفس اليوم' : 'اليوم'}</span></a>`).join('')}</div>
        ${dues.length > 3 ? `<p class="tiny muted mt-s">و${num(dues.length - 3)} غيرها</p>` : ''}
        <div class="row between mt"><span class="small muted">${icon('clock')} نحو ${minutes(est.reviewMin)}</span><a class="btn teal" href="#/review">ابدأ المراجعة</a></div>`
        : `<div class="empty" style="padding:18px 6px">${icon('check')}<p>${memorizedAny ? 'لا مراجعات مستحقة اليوم.' : 'ستظهر هنا مراجعاتك بعد أول مقطع تحفظه.'}</p>${memorizedAny && isReviewDay() ? '<a class="link small" href="#/review">تصفح جدول المراجعة</a>' : ''}</div>`}
    </section>
  </div>
  <section class="card mt" aria-labelledby="h-prog">
    <div class="card-h"><h2 id="h-prog">${icon('chart')} ما مدى تقدمي؟</h2><a class="link small" href="#/progress">التفاصيل</a></div>
    <div class="row wrap" style="gap:22px">
      <div style="position:relative;width:112px;height:112px;flex:none">${ring(s.pct, 112, 7)}<div style="position:absolute;inset:0;display:grid;place-items:center;text-align:center"><div><b style="font-size:1.2rem;font-weight:500">${pct(s.pct)}</b><div class="tiny muted">من القرآن</div></div></div></div>
      <div class="grow stats" style="grid-template-columns:repeat(auto-fit,minmax(110px,1fr))">
        <div class="stat"><b>${num(s.memorized)}</b><span>آية محفوظة</span></div>
        <div class="stat"><b>${num(s.byStatus[4])}</b><span>محفوظ مستقر</span></div>
        <div class="stat"><b class="${weakN ? '' : ''}" style="${weakN ? 'color:var(--peach)' : ''}">${num(weakN)}</b><span>آية تحتاج تثبيتاً</span></div>
      </div>
    </div>
    <div class="mt"><div class="row between small"><span class="muted">مداومتك هذا الأسبوع</span><span class="muted">أيام النشاط: ${num(week.filter((w) => w.active).length)} من ${num(Math.max(1, week.filter((w) => w.planned).length))}</span></div>
      <div class="week mt-s">${week.map((w) => `<div><i class="${w.active ? 'on' : w.planned ? '' : 'off'} ${w.d === day ? 'today' : ''}" title="${w.active ? 'يوم عمل' : ''}"></i><span>${['أحد', 'إثنين', 'ثلاثاء', 'أربعاء', 'خميس', 'جمعة', 'سبت'][w.dow]}</span></div>`).join('')}</div>
    </div>
  </section>
  <p class="center muted mt" style="font-family:Amiri,serif;font-size:1.15rem;opacity:.75">${VERSES[new Date().getDate() % VERSES.length]}</p>`;

  root.onclick = async (e) => {
    const b = e.target.closest('button'); if (!b) return;
    if ('workshop' in b.dataset) return openWorkshop({ ...assign, riwaya: st.riwaya }, assignedVerses);
    if ('pickstart' in b.dataset) return openStartPicker(() => render(root));
    if ('map' in b.dataset) return openMap({ ...assign, riwaya: st.riwaya }, assignedVerses);
    if (b.dataset.act === 'resume') { await saveSettings({ paused: false }); toast('استُؤنف الحفظ الجديد'); return render(root); }
    if (b.dataset.dismiss) { await setKV('dismissed', { ...(state.kv.dismissed || {}), [b.dataset.dismiss]: day }); return render(root); }
    const a = b.dataset.advact; if (!a) return;
    const adv = b.closest('[data-adv]').dataset.adv;
    if (a === 'reviewDay') { await setKV('skipNewOn', day); toast('اليوم يوم تثبيت؛ الحفظ الجديد يعود غداً'); }
    else if (a === 'spread') { const n = spreadOverdue(); toast(`وُزّعت ${num(n)} مراجعة على الأيام القادمة`); }
    else if (a === 'reduce' || a === 'increase') { const next = stepAmount(a === 'reduce' ? -1 : 1); await saveSettings({ amount: next }); toast(`صار المقدار اليومي: ${amountLabel(next)}`); }
    else if (a.startsWith('reinforce:')) { go('#/review/' + a.split(':')[1]); return; }
    await setKV('dismissed', { ...(state.kv.dismissed || {}), [adv]: day });
    render(root);
  };
}
