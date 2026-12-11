import { setKV } from '../db.js';
import { getMeta, surahName, count, juzRanges, RIWAYA, loadSurah, fold, arNum } from '../quran.js';
import { METHODS, AMOUNTS, LEVELS, DAYS, DEFAULTS, recommendAmount, amountLabel, saveSettings, addPrior, settings } from '../plan.js';
import { icon, esc, toast, minutes, versesWord } from '../ui.js';
import { go, applyPrefs } from '../main.js';
import { syncAvailable } from '../sync.js';

const MINS = [10, 15, 20, 30, 45, 60, 90];

export async function render(root) {
  const d = {
    step: 0,
    riwaya: 'hafs', level: 'new',
    priorJuz: new Set(), priorSurah: new Set(), strength: 'medium',
    startMode: 'amma', order: 'asc', start: { s: 1, a: 1 },
    minutes: 30, method: 'triple', amount: null, customAyat: 7, customLines: 6,
    newDays: [...DEFAULTS.newDays], reviewDays: [...DEFAULTS.reviewDays],
  };
  const previews = {};
  for (const r of ['hafs', 'warsh']) { const v = await loadSurah(r, 1); previews[r] = r === 'hafs' ? v[1].t : v[0].t; }
  const meta = getMeta();
  let surahFilter = '';
  const TOTAL = 7;

  const recommended = () => recommendAmount(d.minutes, d.level);
  const amountObj = () => {
    if (!d.amount) return d.method === 'triple' ? AMOUNTS.find((a) => a.id === 'pg') : recommended();
    if (d.amount === 'ca') return { id: 'ca', kind: 'ayat', n: d.customAyat };
    if (d.amount === 'cl') return { id: 'cl', kind: 'lines', n: d.customLines };
    return AMOUNTS.find((a) => a.id === d.amount);
  };
  const dayChips = (key) => DAYS.map((n, i) => `<button class="chip" aria-pressed="${d[key].includes(i)}" data-day="${key}:${i}">${n}</button>`).join('');

  const screens = [
    () => `<div class="welcome">
      <svg class="logo" viewBox="0 0 64 64" aria-hidden="true"><use href="#logo"/></svg>
      <h1>رفيق القرآن</h1>
      <p class="lead" style="max-width:420px;margin:10px auto 24px">رفيق هادئ يساعدك على حفظ القرآن الكريم بفهم، وتثبيته بمراجعة ذكية، والمداومة عليه كل يوم.</p>
      <div class="grid three" style="text-align:start;max-width:560px;margin:0 auto">
        <div class="card tight"><b class="gold">افهم</b><p class="small muted">التفسير الميسر بجانب كل آية</p></div>
        <div class="card tight"><b class="teal">احفظ</b><p class="small muted">خطوات متدرجة واسترجاع نشط</p></div>
        <div class="card tight"><b style="color:var(--blue)">ثبّت</b><p class="small muted">مراجعة متباعدة تتكيّف معك</p></div>
      </div>
      <p class="tiny muted mt">بياناتك تبقى على جهازك، ولا حاجة إلى أي حساب${syncAvailable() ? "؛ والمزامنة بين أجهزتك اختيارية" : ""}.</p>
      ${syncAvailable() ? `<button class="link small mt" data-pair>تستخدم التطبيق على جهاز آخر؟ اربط هذا الجهاز</button>` : ''}
    </div>`,
    () => `<h1>بأي رواية تقرأ؟</h1><p class="lead">يُعرض النص والصوت والترقيم بحسب الرواية، ولا تُخلط الروايتان أبداً. يمكنك التغيير لاحقاً.</p>
      <div class="stack" role="radiogroup" aria-label="الرواية">
      ${['warsh', 'hafs'].map((r) => `<button class="riwaya-card" role="radio" aria-checked="${d.riwaya === r}" data-riwaya="${r}">
        <div class="row between"><b>${RIWAYA[r]}</b><span class="pill">${r === 'warsh' ? 'مصحف المدينة — رواية ورش' : 'مصحف المدينة — رواية حفص'}</span></div>
        <div class="q" style="font-family:${r === 'warsh' ? '"KFGQPC Warsh"' : '"KFGQPC Hafs"'}">${esc(previews[r])}</div>
      </button>`).join('')}
      </div>
      <p class="tiny muted mt">النص من مجمع الملك فهد لطباعة المصحف الشريف.</p>`,
    () => `<h1>ما مستوى حفظك الآن؟</h1><p class="lead">يساعدنا هذا على اقتراح مقدار واقعي، وليس حكماً عليك.</p>
      <div class="stack" role="radiogroup" aria-label="مستوى الحفظ">${LEVELS.map((l) => `<button class="choice" role="radio" aria-checked="${d.level === l.id}" data-level="${l.id}"><span class="dot"></span><span><b>${l.label}</b><small>${l.desc}</small></span></button>`).join('')}</div>
      <h2 class="mt">ما الذي تحفظه مسبقاً؟ <span class="muted small">(اختياري)</span></h2>
      <p class="small muted mt-s">يُضاف إلى جدول المراجعة بالتدريج حتى لا تتكدس عليك. يمكنك إضافة المزيد لاحقاً من الإعدادات.</p>
      <div class="label mt">أجزاء كاملة</div>
      <div class="select-grid mt-s" aria-label="الأجزاء">${Array.from({ length: 30 }, (_, i) => `<button aria-pressed="${d.priorJuz.has(i + 1)}" data-juz="${i + 1}" aria-label="الجزء ${i + 1}">${i + 1}</button>`).join('')}</div>
      <div class="label mt">سور</div>
      <input type="search" class="mt-s" placeholder="ابحث عن سورة…" data-sf value="${esc(surahFilter)}" aria-label="ابحث عن سورة">
      <div class="surah-pick mt-s" data-surahs></div>
      ${(d.priorJuz.size || d.priorSurah.size) ? `<div class="label mt">كيف حال هذا المحفوظ؟</div><div class="chips mt-s" role="radiogroup" aria-label="قوة المحفوظ">${[['strong', 'متين'], ['medium', 'متوسط'], ['weak', 'يحتاج مراجعة']].map(([k, l]) => `<button class="chip" role="radio" aria-checked="${d.strength === k}" data-strength="${k}">${l}</button>`).join('')}</div>` : ''}`,
    () => `<h1>من أين تبدأ الحفظ الجديد؟</h1><p class="lead">يتخطى التطبيق تلقائياً ما سجّلته محفوظاً.</p>
      <div class="stack" role="radiogroup" aria-label="موضع البداية">
        ${[['amma', 'من جزء عمّ', 'من سورة الناس صعوداً سورةً سورة'], ['mushaf', 'من بداية المصحف', 'من الفاتحة فالبقرة على ترتيب المصحف'], ['custom', 'من موضع أختاره', 'سورة وآية محددتان']].map(([k, t, s]) => `<button class="choice" role="radio" aria-checked="${d.startMode === k}" data-start="${k}"><span class="dot"></span><span><b>${t}</b><small>${s}</small></span></button>`).join('')}
      </div>
      ${d.startMode === 'custom' ? `<div class="card mt grid halves">
        <label class="field"><span>السورة</span><select data-cs>${meta.surahs.map((s) => `<option value="${s.n}" ${s.n === d.start.s ? 'selected' : ''}>${s.n}. ${esc(surahName(s.n))}</option>`).join('')}</select></label>
        <label class="field"><span>من الآية</span><input type="number" min="1" max="${count(d.riwaya, d.start.s)}" value="${d.start.a}" data-ca></label>
        <div class="field" style="grid-column:1/-1"><span>ثم أكمل</span><div class="seg" role="group" aria-label="اتجاه الإكمال"><button aria-pressed="${d.order === 'asc'}" data-order="asc">نحو آخر المصحف</button><button aria-pressed="${d.order === 'desc'}" data-order="desc">نحو أول المصحف</button></div></div>
      </div>` : ''}`,
    () => {
      const rec = recommended(); const cur = amountObj();
      return `<h1>كم من الوقت لديك يومياً؟</h1><p class="lead">الوقت يشمل الحفظ الجديد والمراجعة والفهم.</p>
      <div class="chips" role="radiogroup" aria-label="الوقت اليومي">${MINS.map((m) => `<button class="chip" role="radio" aria-checked="${d.minutes === m}" data-min="${m}">${minutes(m)}</button>`).join('')}</div>
      <h2 class="mt">طريقة الحفظ</h2>
      <div class="stack mt-s" role="radiogroup" aria-label="طريقة الحفظ">${METHODS.map((m) => `<button class="choice" role="radio" aria-checked="${d.method === m.id}" data-method="${m.id}"><span class="dot"></span><span><b>${m.label} <span class="muted small">— ${m.short}</span></b><small>${m.desc}</small></span></button>`).join('')}</div>
      <h2 class="mt">مقدار الحفظ اليومي</h2>
      <p class="small muted mt-s">نقترح <b class="gold">${rec.label}</b> بناءً على وقتك ومستواك. الاقتراح ليس إلزامياً.</p>
      <div class="chips mt" role="radiogroup" aria-label="مقدار الحفظ">${AMOUNTS.map((a) => `<button class="chip" role="radio" aria-checked="${cur.id === a.id}" data-amount="${a.id}">${a.label}${a.id === rec.id ? '<span class="badge">مقترح</span>' : ''}</button>`).join('')}
        <button class="chip" role="radio" aria-checked="${cur.id === 'ca'}" data-amount="ca">عدد آيات مخصص</button>
        <button class="chip" role="radio" aria-checked="${cur.id === 'cl'}" data-amount="cl">أسطر مخصصة</button></div>
      ${cur.id === 'ca' ? `<label class="field mt" style="max-width:220px"><span>عدد الآيات</span><input type="number" min="1" max="60" value="${d.customAyat}" data-cust="customAyat"></label>` : ''}
      ${cur.id === 'cl' ? `<label class="field mt" style="max-width:220px"><span>عدد الأسطر (الصفحة ١٥ سطراً)</span><input type="number" min="1" max="45" value="${d.customLines}" data-cust="customLines"></label>` : ''}
      <p class="tiny muted mt">مقادير الصفحات محسوبة بأسطر مصحف المدينة، ولا يتجاوز المقطع نهاية السورة.</p>`;
    },
    () => `<h1>أيام الحفظ والمراجعة</h1><p class="lead">اترك يوماً أو أكثر للتثبيت فقط؛ فالمراجعة هي ما يُبقي الحفظ.</p>
      <div class="label">أيام الحفظ الجديد</div><div class="chips mt-s" role="group" aria-label="أيام الحفظ الجديد">${dayChips('newDays')}</div>
      <div class="label mt">أيام المراجعة والتثبيت</div><div class="chips mt-s" role="group" aria-label="أيام المراجعة">${dayChips('reviewDays')}</div>
      ${d.newDays.length === 0 ? '<div class="notice warn mt">' + icon('info') + '<span>لم تختر أي يوم للحفظ الجديد؛ ستكون خطتك مراجعة فقط.</span></div>' : ''}`,
    () => {
      const a = amountObj();
      const startTxt = d.startMode === 'amma' ? 'من سورة الناس صعوداً' : d.startMode === 'mushaf' ? 'من سورة الفاتحة' : `من ${surahName(d.start.s)} الآية ${d.start.a}`;
      return `<h1>خطتك جاهزة</h1><p class="lead">راجعها، ويمكنك تعديل أي شيء لاحقاً دون أن تفقد تقدمك.</p>
      <div class="card stack">
        ${[['الرواية', RIWAYA[d.riwaya]], ['البداية', startTxt], ['طريقة الحفظ', METHODS.find((m) => m.id === d.method).label], ['المقدار اليومي', amountLabel(a)], ['الوقت', minutes(d.minutes)], ['أيام الحفظ', d.newDays.length ? d.newDays.map((i) => DAYS[i]).join('، ') : 'لا يوجد'], ['المحفوظ السابق', d.priorJuz.size || d.priorSurah.size ? [d.priorJuz.size ? (d.priorJuz.size === 1 ? 'جزء واحد' : d.priorJuz.size === 2 ? 'جزآن' : d.priorJuz.size + (d.priorJuz.size <= 10 ? ' أجزاء' : ' جزءاً')) : '', d.priorSurah.size ? (d.priorSurah.size === 1 ? 'سورة واحدة' : d.priorSurah.size === 2 ? 'سورتان' : d.priorSurah.size + (d.priorSurah.size <= 10 ? ' سور' : ' سورة')) : ''].filter(Boolean).join(' و') : 'لا شيء بعد']].map(([k, v]) => `<div class="row between gap"><span class="muted">${k}</span><b style="font-weight:500;text-align:left">${esc(v)}</b></div>`).join('')}
      </div>
      <div class="notice gold mt">${icon('moon')}<span>كل جلسة تمر بخطوات قصيرة: مراجعة السابق، الفهم، الاستماع، الحفظ المتدرج، التسميع، ثم التدبر. لن يُطلب منك أكثر من خطوة واحدة في كل مرة.</span></div>`;
    },
  ];

  function paint() {
    root.innerHTML = `<div class="ob">
      ${d.step > 0 ? `<div class="steps" aria-hidden="true">${Array.from({ length: TOTAL - 1 }, (_, i) => `<i class="${i + 1 < d.step ? 'done' : i + 1 === d.step ? 'cur' : ''}"></i>`).join('')}</div>` : ''}
      <div class="ob-body view">${screens[d.step]()}</div>
      <div class="ob-nav" style="${d.step === 0 ? 'justify-content:center' : ''}">
        ${d.step > 0 ? `<button class="btn ghost" data-back>${icon('chevR')} السابق</button>` : ''}
        <button class="btn primary big" data-next>${d.step === 0 ? 'لنبدأ' : d.step === TOTAL - 1 ? 'ابدأ رحلتي' : 'التالي'} ${d.step === TOTAL - 1 ? icon('sparkle') : icon('chevL')}</button>
      </div></div>`;
    if (d.step === 2) paintSurahs();
  }
  function paintSurahs() {
    const box = root.querySelector('[data-surahs]');
    if (!box) return;
    const f = fold(surahFilter);
    box.innerHTML = meta.surahs.filter((s) => !f || fold(s.ar).includes(f) || String(s.n) === surahFilter.trim()).map((s) => `<label><input type="checkbox" data-ps="${s.n}" ${d.priorSurah.has(s.n) ? 'checked' : ''}><span class="grow">${s.n}. ${esc(surahName(s.n))}</span><span class="tiny muted">${versesWord(count(d.riwaya, s.n))}</span></label>`).join('') || '<p class="muted small" style="padding:10px">لا نتيجة</p>';
  }

  async function finish() {
    const btn = root.querySelector('[data-next]');
    btn.disabled = true;
    const a = amountObj();
    const start = d.startMode === 'custom' ? { s: d.start.s, a: Math.min(Math.max(1, d.start.a), count(d.riwaya, d.start.s)) } : d.startMode === 'amma' ? { s: 114, a: 1 } : { s: 1, a: 1 };
    await saveSettings({ ...settings(), riwaya: d.riwaya, level: d.level, startMode: d.startMode, order: d.startMode === 'custom' ? d.order : d.startMode === 'amma' ? 'desc' : 'asc', start, minutes: d.minutes, method: d.method, amount: { id: a.id, kind: a.kind, n: a.n }, newDays: d.newDays, reviewDays: d.reviewDays });
    const ranges = [];
    for (const s of d.priorSurah) ranges.push([s, 1, count(d.riwaya, s)]);
    const jr = juzRanges(d.riwaya);
    for (const j of d.priorJuz) ranges.push(...jr[j - 1].parts);
    if (ranges.length) await addPrior(d.riwaya, ranges, d.strength);
    await setKV('profile', { onboarded: true, createdAt: new Date().toISOString() });
    applyPrefs();
    toast('بارك الله في رحلتك', 'gold');
    go('#/home');
  }

  root.addEventListener('click', (e) => {
    const t = e.target.closest('button'); if (!t) return;
    if (t.dataset.pair !== undefined) { import('./sync.js').then((m) => m.linkSheet()); return; }
    if (t.dataset.next !== undefined) {
      if (d.step === 3 && d.startMode === 'custom') { const n = count(d.riwaya, d.start.s); if (!(d.start.a >= 1 && d.start.a <= n)) return toast(`رقم الآية بين 1 و${n}`); }
      if (d.step === 5 && !d.reviewDays.length) return toast('اختر يوماً واحداً على الأقل للمراجعة');
      if (d.step === TOTAL - 1) return finish();
      d.step++; paint(); root.querySelector('.ob-body h1')?.focus?.(); return;
    }
    if (t.dataset.back !== undefined) { d.step--; paint(); return; }
    if (t.dataset.riwaya) { d.riwaya = t.dataset.riwaya; document.documentElement.classList.toggle('warsh', d.riwaya === 'warsh'); }
    else if (t.dataset.level) d.level = t.dataset.level;
    else if (t.dataset.juz) { const j = +t.dataset.juz; d.priorJuz.has(j) ? d.priorJuz.delete(j) : d.priorJuz.add(j); }
    else if (t.dataset.strength) d.strength = t.dataset.strength;
    else if (t.dataset.start) d.startMode = t.dataset.start;
    else if (t.dataset.order) d.order = t.dataset.order;
    else if (t.dataset.min) d.minutes = +t.dataset.min;
    else if (t.dataset.amount) d.amount = t.dataset.amount;
    else if (t.dataset.method) { d.method = t.dataset.method; d.amount = null; }
    else if (t.dataset.day) { const [k, i] = t.dataset.day.split(':'); const n = +i; d[k] = d[k].includes(n) ? d[k].filter((x) => x !== n) : [...d[k], n].sort(); }
    else return;
    const y = scrollY; paint(); scrollTo(0, y);
    const again = root.querySelector(`[data-${Object.keys(t.dataset)[0]}="${Object.values(t.dataset)[0]}"]`); again?.focus({ preventScroll: true });
  });
  root.addEventListener('input', (e) => {
    const t = e.target;
    if (t.dataset.sf !== undefined) { surahFilter = t.value; paintSurahs(); }
    if (t.dataset.ca !== undefined) d.start.a = parseInt(t.value, 10) || 1;
    if (t.dataset.cust) d[t.dataset.cust] = Math.max(1, parseInt(t.value, 10) || 1);
  });
  root.addEventListener('change', (e) => {
    const t = e.target;
    if (t.dataset.ps) { const s = +t.dataset.ps; t.checked ? d.priorSurah.add(s) : d.priorSurah.delete(s); const y = scrollY; const sc = root.querySelector('[data-surahs]').scrollTop; paint(); scrollTo(0, y); root.querySelector('[data-surahs]').scrollTop = sc; root.querySelector(`[data-ps="${s}"]`)?.focus({ preventScroll: true }); }
    if (t.dataset.cs !== undefined) { d.start.s = +t.value; d.start.a = 1; paint(); }
  });
  paint();
}
