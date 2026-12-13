import { tr } from '../locale.js';
// Progress: a calm picture of the journey, without double counting overlapping passages.
import { state } from '../db.js';
import { surahName, RIWAYA } from '../quran.js';
import { settings, stats, STATUS, reviewSuccess, mostForgotten, estimateCompletion, lastNDays, rangeLabel } from '../plan.js';
import { addDays, today } from '../srs.js';
import { icon, esc, num, pct, ring, minutes, dateLabel, timesWord } from '../ui.js';

let surahView = 'started';

export async function render(root) {
  const st = settings();
  const s = stats();
  const succ = reviewSuccess(30);
  const forgot = mostForgotten(5);
  const est = estimateCompletion(st);
  const days84 = lastNDays(84);
  const week = lastNDays(7);
  const weekSec = week.reduce((a, d) => a + (d.rec?.sec || 0), 0);
  const todaySec = state.days.get(today())?.sec || 0;
  const active28 = lastNDays(28).filter((d) => d.active).length;
  const planned28 = lastNDays(28).filter((d) => d.planned).length || 1;
  const maxWeek = Math.max(60, ...week.map((d) => d.rec?.sec || 0));
  const surahRows = s.surahs.filter((x) => surahView === 'all' || x.mem || x.c[1]);
  const statusColors = ['rgba(var(--w),.14)', 'var(--blue)', 'var(--teal)', 'var(--peach)', 'var(--gold)'];

  root.innerHTML = `
  <div class="page-h"><div><h1>${tr("تقدمي")}</h1><p>${RIWAYA[st.riwaya]} · ${tr("رحلتك خطوة بخطوة")}</p></div></div>
  <div class="grid two">
    <section class="card hero" aria-labelledby="h-all">
      <h2 id="h-all" class="sr">${tr("التقدم العام")}</h2>
      <div class="row wrap" style="gap:24px">
        <div style="position:relative;width:150px;height:150px;flex:none">${ring(s.pct, 150, 9)}<div style="position:absolute;inset:0;display:grid;place-items:center;text-align:center"><div><b style="font-size:1.6rem;font-weight:500">${pct(s.pct)}</b><div class="tiny muted">${tr("من القرآن الكريم")}</div></div></div></div>
        <div class="grow stack">
          <div class="stat"><b>${num(s.memorized)} <span class="small muted">/ ${num(s.total)}</span></b><span>${tr("آية محفوظة")}</span></div>
          <div class="stat"><b>${num(s.remaining)}</b><span>${tr("آية متبقية")}</span></div>
          <div class="stat"><b class="teal" style="font-size:1.05rem">${est.days === 0 ? tr("أتممت الحفظ") : est.days ? dateLabel(addDays(today(), est.days), { month: 'long', year: 'numeric' }) : tr("غير محدد")}</b><span>${est.days ? `${tr("موعد الإتمام التقديري")} ${est.observed ? tr("بوتيرتك الفعلية") : tr("بحسب خطتك")}` : st.paused ? tr("الخطة متوقفة مؤقتاً") : tr("ابدأ لنقدّر موعد الإتمام")}</span></div>
        </div>
      </div>
      <div class="bar multi mt" style="height:10px" role="img" aria-label="${tr("توزيع الآيات بحسب الحالة")}">${[4, 2, 3, 1].map((k) => s.byStatus[k] ? `<i style="width:${(s.byStatus[k] / s.total) * 100}%;background:${statusColors[k]}"></i>` : '').join('')}</div>
      <div class="row wrap gap mt-s small">${STATUS.map((x) => `<span class="row gap-s"><span class="dot-s st-${x.k}"></span>${x.label}: <b style="font-weight:500">${num(s.byStatus[x.k])}</b></span>`).join('')}</div>
    </section>
    <section class="card" aria-labelledby="h-habit">
      <div class="card-h"><h2 id="h-habit">${icon('clock')} ${tr("وقتك ومداومتك")}</h2></div>
      <div class="stats" style="grid-template-columns:1fr 1fr">
        <div class="stat"><b>${minutes(todaySec / 60)}</b><span>${tr("اليوم")}</span></div>
        <div class="stat"><b>${minutes(weekSec / 60)}</b><span>${tr("آخر ٧ أيام")}</span></div>
        <div class="stat"><b>${pct(Math.min(1, active28 / planned28))}</b><span>${tr("المداومة (4 أسابيع)")}</span></div>
        <div class="stat"><b>${succ ? pct(succ.rate) : '—'}</b><span>${tr("نجاح المراجعة")}${succ ? ` (${num(succ.n)})` : ''}</span></div>
      </div>
      <div class="bars mt" role="img" aria-label="${tr("وقت الدراسة في آخر سبعة أيام")}">${week.map((d) => `<div><i style="height:${Math.max(3, ((d.rec?.sec || 0) / maxWeek) * 100)}%"></i><span>${[tr("أحد"), tr("إثن"), tr("ثلا"), tr("أرب"), tr("خمي"), tr("جمع"), tr("سبت")][d.dow]}</span></div>`).join('')}</div>
    </section>
  </div>

  <section class="card mt" aria-labelledby="h-cal">
    <div class="card-h"><h2 id="h-cal">${icon('target')} ${tr("تقويم الحفظ")}</h2><span class="tiny muted">${tr("آخر 12 أسبوعاً")}</span></div>
    <div class="cal" role="img" aria-label="${tr("أيام النشاط في آخر 12 أسبوعاً")}">${(() => { const pad = days84[0].dow; return '<i style="visibility:hidden"></i>'.repeat(pad) + days84.map((d) => { const r = d.rec; const lvl = !r ? 0 : r.sessions ? 3 : r.reviews >= 3 || r.sec > 900 ? 2 : d.active ? 1 : 0; return `<i class="${lvl ? 'l' + lvl : ''} ${d.d === today() ? 't' : ''}" title="${dateLabel(d.d)}"></i>`; }).join(''); })()}</div>
    <div class="row gap wrap tiny muted mt-s"><span class="row gap-s"><i class="dot-s" style="background:rgba(var(--teal-c),.3);border-radius:3px"></i>${tr("نشاط")}</span><span class="row gap-s"><i class="dot-s" style="background:rgba(var(--teal-c),.55);border-radius:3px"></i>${tr("مراجعة وافرة")}</span><span class="row gap-s"><i class="dot-s" style="background:rgba(var(--gold-c),.75);border-radius:3px"></i>${tr("حفظ جديد")}</span></div>
  </section>

  <section class="card mt" aria-labelledby="h-juz">
    <div class="card-h"><h2 id="h-juz">${icon('layers')} ${tr("الأجزاء")}</h2></div>
    <div class="juz-grid">${s.juz.map((j) => `<a class="juz-cell" href="#/mushaf/${''}" data-j="${j.j}" title="${tr("الجزء")} ${j.j}: ${num(j.mem)} ${tr("من")} ${num(j.total)} ${tr("آية")}" aria-label="${tr("الجزء")} ${j.j}: ${pct(j.mem / j.total)}"><div class="fill" style="height:${(j.mem / j.total) * 100}%"></div><span>${num(j.j)}</span></a>`).join('')}</div>
  </section>

  <div class="grid halves mt">
    <section class="card" aria-labelledby="h-surah">
      <div class="card-h"><h2 id="h-surah">${icon('book')} ${tr("السور")}</h2><div class="seg" role="group"><button aria-pressed="${surahView === 'started'}" data-sv="started">${tr("المبدوءة")}</button><button aria-pressed="${surahView === 'all'}" data-sv="all">${tr("الكل")}</button></div></div>
      ${surahRows.length ? `<div class="list" style="max-height:420px;overflow:auto">${surahRows.map((x) => `<a class="item" href="#/mushaf/${x.n}" style="padding:10px 12px"><span class="grow"><span class="row between"><span>${esc(surahName(x.n))}</span><span class="tiny muted">${num(x.mem)}/${num(x.total)}</span></span>
        <div class="bar multi mt-s" style="height:5px">${[4, 2, 3, 1].map((k) => x.c[k] ? `<i style="width:${(x.c[k] / x.total) * 100}%;background:${statusColors[k]}"></i>` : '').join('')}</div></span></a>`).join('')}</div>` : `<div class="empty">${icon('book')}<p>${tr("لم تبدأ أي سورة بعد")}.</p></div>`}
    </section>
    <section class="card" aria-labelledby="h-forgot">
      <div class="card-h"><h2 id="h-forgot">${icon('flag')} ${tr("الأكثر نسياناً")}</h2></div>
      ${forgot.length ? `<div class="list">${forgot.map((p) => `<a class="item" href="#/review/${p.id}"><span class="dot-s st-3"></span><span class="grow">${esc(rangeLabel(p))}</span><span class="meta">${p.srs.lapses ? `${tr("نُسي")} ` + timesWord(p.srs.lapses) : tr("ضعيف")}</span></a>`).join('')}</div><p class="tiny muted mt-s">${tr("هذه المقاطع تُعرض عليك أكثر تلقائياً حتى تثبت")}.</p>` : `<div class="empty">${icon('check')}<p>${tr("لا مقاطع متعثرة. استمر على هذا")}.</p></div>`}
    </section>
  </div>`;

  // juz cells link to the juz start in the mushaf
  const { juzRanges } = await import('../quran.js');
  const jr = juzRanges(st.riwaya);
  root.querySelectorAll('[data-j]').forEach((a) => { const p = jr[+a.dataset.j - 1].parts[0]; a.href = `#/mushaf/${p[0]}/${p[1]}`; });
  root.onclick = (e) => { const b = e.target.closest('[data-sv]'); if (b) { surahView = b.dataset.sv; render(root); } };
}
