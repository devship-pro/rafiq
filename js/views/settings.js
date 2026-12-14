import { accountStatus } from './account-status.js';
import { tr, locale, label } from '../locale.js';
// Settings: plan, review intervals, session requirements, audio, appearance, reminders, data.
import { state, setKV, put, uid, snapshot, validate, migrate, replaceAll, wipe, SCHEMA } from '../db.js';
import { getMeta, surahName, count, loadSurah, juzRanges, RIWAYA } from '../quran.js';
import { STARTS, startId, startPatch, settings, saveSettings, METHODS, AMOUNTS, LEVELS, DAYS, MANDATORY, DEFAULTS, amountLabel, addPrior, passagesOf, learningPassage, coverage, rangeLabel } from '../plan.js';
import { DEFAULT_INTERVALS } from '../srs.js';
import { RECITERS } from '../audio.js';
import { icon, esc, num, toast, sheet, confirmSheet, downloadFile, minutes, countWord, timesWord } from '../ui.js';
import { go, applyPrefs } from '../main.js';
import { installSection } from '../install.js';
import { appearance } from '../preferences.js';
import { fetchJSONText } from '../net.js';
import { fitPassage, movePassage } from '../passage.js';
import { syncSection, syncClick } from './sync.js';

export async function render(root, params) {
  const st = settings();
  const meta = getMeta();
  const amountIsCustom = !AMOUNTS.some((a) => a.id === st.amount.id);
  const section = (id, title, ic, body, desc = '') => `<section class="card mt" id="sec-${id}" aria-labelledby="h-${id}"><div class="card-h"><div><h2 id="h-${id}">${icon(ic)} ${title}</h2>${desc ? `<p class="small muted">${desc}</p>` : ''}</div></div>${body}</section>`;
  const toggle = (key, on, label, sub = '') => `<label class="switch" style="justify-content:space-between;width:100%;padding:8px 0"><span><span>${label}</span>${sub ? `<br><span class="tiny muted">${sub}</span>` : ''}</span><input type="checkbox" data-toggle="${key}" ${on ? 'checked' : ''}><span class="tr"></span></label>`;
  const cachedCount = await dataCacheCount();

  root.innerHTML = `
  <div class="page-h"><div><h1>${tr("الإعدادات")}</h1><p>${tr("تُحفظ التغييرات تلقائياً، ولا يضيع تقدمك عند تعديل الخطة")}.</p></div></div>
  ${accountStatus('settings')}
  ${section('install', tr("التطبيق على جهازك"), 'phone', installSection())}
  ${section('method', tr("طريقة الحفظ"), 'layers', `
    <div class="stack" role="radiogroup" aria-label="${tr("طريقة الحفظ")}">${METHODS.map((m) => `<button class="choice" role="radio" aria-checked="${st.method === m.id}" data-method="${m.id}"><span class="dot"></span><span><b>${m.label} <span class="muted small">— ${m.short}</span></b><small>${m.desc}</small></span></button>`).join('')}</div>
    ${st.method === 'triple' ? `<div class="row wrap gap mt">${[['listen', tr("الاستماع إلى القارئ")], ['read', tr("القراءة بالنظر")], ['recite', tr("التسميع دون نظر")], ['prayer', tr("التسميع مع كل صلاة")]].map(([k, l]) => `<div class="field"><span class="small">${l}</span><div class="stepper"><button data-tri="${k}:-1" aria-label="${tr("أقل")}">${icon('minus')}</button><output>${num(st.triple[k])}</output><button data-tri="${k}:1" aria-label="${tr("أكثر")}">${icon('plus')}</button></div></div>`).join('')}</div>
      <p class="small mt-s">${st.triple.prayer ? `${tr("لا تُفتح الصفحة التالية حتى تسمّع الصفحة دون نظر")} ${timesWord(st.triple.prayer * 5)}: ${num(st.triple.prayer)} ${tr("مع كل صلاة من الصلوات الخمس")}.` : `${tr("التثبيت مع الصلوات متوقف؛ تنتقل إلى الصفحة التالية بعد التسميع مباشرة")}.`}</p>
      <p class="tiny muted mt-s">${tr("عدد المرات في كل مرحلة. المقدار المناسب لهذه الطريقة «صفحة المصحف»، ويمكنك تغييره من خطة الحفظ")}.</p>` : ''}
    <p class="tiny muted mt-s">${tr("تُطبَّق الطريقة على الجلسة القادمة؛ والجلسة التي بدأتها تكمل بطريقتها")}.</p>`)}
  ${section('plan', tr("خطة الحفظ"), 'target', `
    <div class="field"><span>${tr("الرواية")}</span><div class="seg" role="radiogroup" aria-label="${tr("الرواية")}">${['warsh', 'hafs'].map((r) => `<button role="radio" aria-pressed="${st.riwaya === r}" data-riwaya="${r}">${RIWAYA[r]}</button>`).join('')}</div></div>
    <div class="field mt"><span>${tr("موضع بداية الحفظ")}</span><div class="seg" role="radiogroup">${[...STARTS.map((x) => [x.id, x.label]), ['custom', tr("موضع مخصص")]].map(([k, l]) => `<button role="radio" aria-pressed="${startId(st) === k}" data-startmode="${k}">${l}</button>`).join('')}</div></div>
    ${st.startMode === 'custom' ? `<div class="grid three mt-s" style="grid-template-columns:2fr 1fr 1.4fr">
      <label class="field"><span class="tiny">${tr("السورة")}</span><select data-set="start.s">${meta.surahs.map((s) => `<option value="${s.n}" ${s.n === st.start.s ? 'selected' : ''}>${s.n}. ${esc(surahName(s.n))}</option>`).join('')}</select></label>
      <label class="field"><span class="tiny">${tr("الآية")}</span><input type="number" min="1" max="${count(st.riwaya, st.start.s)}" value="${st.start.a}" data-set="start.a"></label>
      <label class="field"><span class="tiny">${tr("ثم")}</span><select data-set="order"><option value="asc" ${st.order === 'asc' ? 'selected' : ''}>${tr("نحو آخر المصحف")}</option><option value="desc" ${st.order === 'desc' ? 'selected' : ''}>${tr("نحو أول المصحف")}</option></select></label></div>` : ''}
    <div class="field mt"><span>${tr("مقدار الحفظ اليومي")}</span><div class="chips">${AMOUNTS.map((a) => `<button class="chip" aria-pressed="${st.amount.id === a.id}" data-amount="${a.id}">${a.label}</button>`).join('')}<button class="chip" aria-pressed="${st.amount.id === 'ca'}" data-amount="ca">${tr("آيات مخصصة")}</button><button class="chip" aria-pressed="${st.amount.id === 'cl'}" data-amount="cl">${tr("أسطر مخصصة")}</button></div>
      ${amountIsCustom ? `<label class="field mt-s" style="max-width:240px"><span class="tiny">${st.amount.kind === 'ayat' ? tr("عدد الآيات") : tr("عدد الأسطر (الصفحة ١٥ سطراً)")}</span><input type="number" min="1" max="60" value="${st.amount.n}" data-set="amount.n"></label>` : ''}
      <span class="tiny muted">${tr("الحالي")}: ${amountLabel(st.amount)}${learningPassage(st.riwaya) ? ` · ${tr("المقطع الحالي")}: ${esc(rangeLabel(learningPassage(st.riwaya)))}` : ''}</span></div>
    <div class="grid halves mt">
      <label class="field"><span>${tr("الوقت المتاح يومياً")}</span><select data-set="minutes">${[10, 15, 20, 30, 45, 60, 90, 120].map((m) => `<option value="${m}" ${st.minutes === m ? 'selected' : ''}>${minutes(m)}</option>`).join('')}</select></label>
      <label class="field"><span>${tr("مستوى الحفظ")}</span><select data-set="level">${LEVELS.map((l) => `<option value="${l.id}" ${st.level === l.id ? 'selected' : ''}>${l.label} — ${l.desc}</option>`).join('')}</select></label>
    </div>
    <div class="field mt"><span>${tr("أيام الحفظ الجديد")}</span><div class="chips">${DAYS.map((d, i) => `<button class="chip" aria-pressed="${st.newDays.includes(i)}" data-days="newDays:${i}">${d}</button>`).join('')}</div></div>
    <div class="field mt"><span>${tr("أيام المراجعة والتثبيت")}</span><div class="chips">${DAYS.map((d, i) => `<button class="chip" aria-pressed="${st.reviewDays.includes(i)}" data-days="reviewDays:${i}">${d}</button>`).join('')}</div></div>
    <div class="mt">${toggle('paused', st.paused, tr("إيقاف الحفظ الجديد مؤقتاً"), tr("تستمر المراجعات، ويبقى كل تقدمك كما هو"))}</div>
    <div class="row wrap gap mt"><button class="btn sm ghost" data-addprior>${icon('plus')} ${tr("تسجيل محفوظ سابق")}</button></div>`)}
  ${section('review', tr("فترات المراجعة"), 'review', `
    <div class="row wrap gap-s">${st.intervals.map((d, i) => `<label class="field" style="width:86px"><span class="tiny muted">${i === 0 ? tr("الأولى") : `${tr("المراجعة")} ` + num(i + 1)}</span><input type="number" min="0" max="365" value="${d}" data-interval="${i}" aria-label="${tr("فترة المراجعة")} ${i + 1} ${tr("بالأيام")}"></label>`).join('')}</div>
    <p class="tiny muted mt-s">${tr("بالأيام. «٠» تعني مراجعة في يوم الحفظ نفسه. بعد آخر فترة تستمر المراجعة دورياً (حتى")} ${num(120)} ${tr("يوماً). تتكيّف الفترات مع تقييمك لكل مقطع")}.</p>
    <button class="btn sm ghost mt-s" data-resetint>${tr("استعادة الافتراضي")}</button>`, `${tr("استراتيجية تعلم قابلة للتعديل، وليست جدولاً علمياً ثابتاً")}.`)}
  ${section('session', tr("متطلبات الجلسة"), 'check', `
    ${st.method === 'triple' ? `<p class="small muted" style="margin-bottom:8px">${tr("في الطريقة الثلاثية تُطبَّق منها: مراجعة المحفوظ السابق، والتقييم الذاتي، وعرض التلاوة على معلم؛ ومراحلها الثلاث إلزامية دائماً")}.</p>` : ''}
    <div class="grid halves">${MANDATORY.map((m) => toggle('mandatory.' + m.k, st.mandatory[m.k], m.label)).join('')}</div>
    <div class="row wrap gap mt">
      <div class="field"><span class="small">${tr("قراءات بالنظر لكل آية")}</span><div class="stepper"><button data-rep="look:-1" aria-label="${tr("أقل")}">${icon('minus')}</button><output>${num(st.reps.look)}</output><button data-rep="look:1" aria-label="${tr("أكثر")}">${icon('plus')}</button></div></div>
      <div class="field"><span class="small">${tr("استرجاع صحيح مطلوب")}</span><div class="stepper"><button data-rep="recall:-1" aria-label="${tr("أقل")}">${icon('minus')}</button><output>${num(st.reps.recall)}</output><button data-rep="recall:1" aria-label="${tr("أكثر")}">${icon('plus')}</button></div></div>
    </div>`, `${tr("لا يُتاح زر «الانتقال إلى المحفوظ التالي» إلا بعد إتمام المتطلبات المفعّلة")}.`)}
  ${section('audio', tr("الصوت"), 'headphones', `
    <label class="field"><span>${tr("القارئ")} (${RIWAYA[st.riwaya]})</span><select data-reciter>${RECITERS[st.riwaya].map((r) => `<option value="${r.id}" ${st.reciter[st.riwaya] === r.id ? 'selected' : ''}>${esc(r.name)}</option>`).join('')}</select></label>
    <p class="tiny muted mt-s">${esc(RECITERS[st.riwaya].find((r) => r.id === st.reciter[st.riwaya])?.note || `${tr("تلاوة متصلة للسورة كاملة دون تقطيع بين الآيات")}.`)} ${tr("يحتاج الصوت إلى اتصال، إلا ما حفظته على جهازك من داخل الجلسة")}.</p>`)}
  ${section('look', tr("المظهر والحركة"), 'moon', `${appearance()}
    <label class="field mt"><span>${tr("حجم خط المصحف")}</span><input type="range" min="0.8" max="1.6" step="0.05" value="${st.quranSize}" data-range="quranSize"></label>
    <p class="q sm center mt-s" data-qpreview></p>
    <label class="field mt"><span>${tr("حجم خط الواجهة")}</span><input type="range" min="0.9" max="1.25" step="0.05" value="${st.uiSize}" data-range="uiSize"></label>
    <div class="field mt"><span>${tr("شدة الحركة")}</span><div class="seg" role="radiogroup">${[['full', tr("كاملة")], ['calm', tr("هادئة")], ['none', tr("بلا حركة")]].map(([k, l]) => `<button role="radio" aria-pressed="${st.motion === k}" data-motion="${k}">${l}</button>`).join('')}</div><span class="tiny muted">${tr("يُحترم إعداد «تقليل الحركة» في جهازك دائماً")}.</span></div>
    <div class="mt">${toggle('stars', st.stars, tr("النجوم المتلألئة في الخلفية"))}</div>`)}
  ${section('notify', tr("التذكير اليومي"), 'bell', `
    ${'Notification' in window ? `${toggle('notify.on', st.notify.on && Notification.permission === 'granted', tr("ذكّرني بوردي اليومي"), Notification.permission === 'denied' ? tr("الإشعارات محظورة في المتصفح؛ فعّلها من إعدادات الموقع") : tr("يعمل حين يكون التطبيق مفتوحاً أو مثبتاً ونشطاً في الخلفية"))}
      <label class="field mt-s" style="max-width:200px"><span class="tiny">${tr("الوقت")}</span><input type="time" value="${st.notify.time}" data-set="notify.time"></label>` : `<p class="small muted">${tr("متصفحك لا يدعم الإشعارات")}.</p>`}`)}
  ${syncSection() ? section('sync', tr("المزامنة بين الأجهزة"), 'cloud', syncSection()) : ''}
  ${section('data', tr("البيانات والنسخ الاحتياطي"), 'download', `
    <div class="row wrap gap"><button class="btn teal" data-export>${icon('download')} ${tr("تصدير نسخة احتياطية")}</button><label class="btn ghost" style="cursor:pointer">${icon('upload')} ${tr("استعادة من ملف")}<input type="file" accept="application/json,.json" data-import class="sr"></label>${state.kv.preImport ? `<button class="btn ghost" data-undoimport>${tr("التراجع عن آخر استعادة")}</button>` : ''}</div>
    <p class="tiny muted mt-s">${tr("النسخة ملف JSON يحوي خطتك ومحفوظك ومراجعاتك وملاحظاتك. احفظه في مكان آمن")}.</p>
    <hr style="border:0;border-top:1px solid var(--line);margin:16px 0">
    <div class="row between wrap gap"><div><b style="font-weight:500">${tr("المصحف والتفسير دون اتصال")}</b><p class="tiny muted">${cachedCount >= 342 ? `${tr("محفوظ كاملاً على جهازك")}.` : `${tr("محفوظ")} ${num(cachedCount)} ${tr("من")} ${num(342)} ${tr("ملفاً. تُحفظ السور تلقائياً عند فتحها")}.`}</p></div><button class="btn sm ghost" data-offline ${window.rafiqMobile ? "hidden" : ""} ${cachedCount >= 342 ? 'disabled' : ''}>${icon('download')} ${tr("نزّل الكل (نحو 7 م.ب)")}</button></div>
    <hr style="border:0;border-top:1px solid var(--line);margin:16px 0">
    <button class="btn danger sm" data-wipe>${icon('trash')} ${tr("حذف كل البيانات")}</button>`)}
  ${section('about', tr("المصادر وحدود التطبيق"), 'info', `
    <ul class="small" style="margin:0;padding-inline-start:18px;line-height:2">
      <li>${tr("نص المصحف (حفص وورش) وترقيم الآيات والصفحات والأسطر")}: <b>${tr("مجمع الملك فهد لطباعة المصحف الشريف")}</b> (${tr("بيانات وخطوط المصحف بالترميز الموحد)")}.</li>
      <li>${tr("التفسير")}: <b>${tr("التفسير الميسر")}</b> — ${tr("نخبة من العلماء، مجمع الملك فهد. وهو مرقّم بعدّ حفص؛ وفي رواية ورش يُعرض تفسير الآيات المقابلة مع بيان ترقيمها")}.</li>
      <li>${tr("الصوت: تلاوات آية بآية من everyayah.com (يحتاج إلى اتصال)")}.</li>
      <li>${tr("يعمل دون اتصال: الحفظ والمراجعة والمصحف والتفسير والدفتر والإحصاءات. يحتاج اتصالاً: الصوت غير المحفوظ، وتنزيل البيانات أول مرة")}.</li>
      <li>${tr("لا يتحقق التطبيق من التلاوة صوتياً، ولا يولّد تفسيراً أو أسئلة؛ تأملاتك تُعرض دائماً منفصلة عن التفسير المعتمد")}.</li>
    </ul>
    <p class="tiny muted mt-s">${tr("إصدار البيانات")} ${num(SCHEMA)} · ${tr("بيانات المصحف")} ${esc(meta.built)}</p>`)}`;

  // the font sample arrives by itself: Settings opens even if its text cannot be loaded
  loadSurah(st.riwaya, 1).then((v) => { const el = root.querySelector('[data-qpreview]'); if (el) el.textContent = v[st.riwaya === 'hafs' ? 1 : 0].t; }, () => {});

  if (params[0]) setTimeout(() => root.querySelector('#sec-' + params[0])?.scrollIntoView({ block: 'start' }), 50);

  const set = async (patch, rerender = true) => { await saveSettings(patch); applyPrefs(); if (rerender) { const y = scrollY; await render(root, []); scrollTo(0, y); } };

  // the open passage follows a new amount or starting point, and the page then shows the result
  const setAmount = async (amount) => { await saveSettings({ amount }); await fitPassage(); await set({}); };
  const setStart = async (patch) => { await saveSettings(patch); await movePassage(); await set({}); };

  root.onclick = async (e) => {
    const b = e.target.closest('button'); if (!b) return;
    const ds = b.dataset;
    if (await syncClick(b, async () => { const y = scrollY; await render(root, []); scrollTo(0, y); })) return;
    if (ds.riwaya && ds.riwaya !== st.riwaya) return switchRiwaya(ds.riwaya);
    if (ds.startmode === 'custom') { if (st.startMode !== 'custom') await set({ startMode: 'custom' }); root.querySelector('[data-set="start.s"]')?.focus(); return; }
    if (ds.startmode) return setStart(startPatch(ds.startmode));
    if (ds.amount) {
      if (ds.amount === 'ca') return setAmount({ id: 'ca', kind: 'ayat', n: st.amount.kind === 'ayat' ? st.amount.n : 7 });
      if (ds.amount === 'cl') return setAmount({ id: 'cl', kind: 'lines', n: st.amount.kind === 'lines' ? st.amount.n : 6 });
      const a = AMOUNTS.find((x) => x.id === ds.amount); return setAmount({ id: a.id, kind: a.kind, n: a.n });
    }
    if (ds.days) { const [k, i] = ds.days.split(':'); const n = +i; const arr = st[k].includes(n) ? st[k].filter((x) => x !== n) : [...st[k], n].sort(); if (k === 'reviewDays' && !arr.length) return toast(tr("اترك يوماً واحداً على الأقل للمراجعة")); return set({ [k]: arr }); }
    if (ds.motion) return set({ motion: ds.motion });
    if (ds.method && ds.method !== st.method) {
      if (ds.method === 'triple' && !['page', 'surah'].includes(st.amount.kind)) { await saveSettings({ method: 'triple', amount: { id: 'pg', kind: 'page', n: 15 } }); await fitPassage(false); await set({}); toast(tr("صار المقدار اليومي صفحة المصحف؛ يمكنك تغييره من خطة الحفظ")); return; }
      return set({ method: ds.method });
    }
    if (ds.tri) { const [k, d] = ds.tri.split(':'); return set({ triple: { ...st.triple, [k]: Math.max(k === 'prayer' ? 0 : 1, Math.min(10, st.triple[k] + +d)) } }); }
    if (ds.rep) { const [k, d] = ds.rep.split(':'); return set({ reps: { ...st.reps, [k]: Math.max(1, Math.min(20, st.reps[k] + +d)) } }); }
    if (ds.resetint !== undefined) return set({ intervals: [...DEFAULT_INTERVALS] });
    if (ds.addprior !== undefined) return priorSheet();
    if (ds.export !== undefined) {
      try {
        const name = 'rafiq-quran-backup-' + new Date().toISOString().slice(0, 10) + '.json';
        await downloadFile(name, JSON.stringify(snapshot(), null, 1));
      } catch {
        return toast(label('لم تُصدّر النسخة الاحتياطية', 'Backup was not exported.', 'La sauvegarde n’a pas été exportée.'), 'warn');
      }
      await setKV('lastExport', new Date().toISOString());
      toast(tr("صُدّرت النسخة الاحتياطية"));
      return;
    }
    if (ds.undoimport !== undefined) {
      if (!(await confirmSheet(tr("التراجع عن الاستعادة؟"), label('ستُستعاد النسخة السابقة على جميع الأجهزة المرتبطة.','The previous backup will replace data on all linked devices.','La sauvegarde précédente remplacera les données de tous les appareils associés.'), tr("أرجِع بياناتي السابقة")))) return;
      const prev = state.kv.preImport; await replaceAll(migrate(prev), { epoch: true }); applyPrefs(); toast(tr("استُعيدت بياناتك السابقة")); return render(root, []);
    }
    if (ds.offline !== undefined) return downloadAllData(b);
    if (ds.wipe !== undefined) {
      if (!(await confirmSheet(tr("حذف كل البيانات؟"), `${tr("سيُحذف محفوظك ومراجعاتك وملاحظاتك وإعداداتك من هذا الجهاز نهائياً. ننصح بتصدير نسخة احتياطية أولاً")}.${state.kv.sync ? ` ${tr("وتتوقف المزامنة على هذا الجهاز، وتبقى النسخة السحابية وأجهزتك الأخرى كما هي")}.` : ''}`, tr("احذف كل شيء"), true))) return;
      if (state.kv.sync?.googleUid) await (await import('../sync.js')).disableSync();
      await wipe(); toast(tr("حُذفت البيانات")); go('#/onboarding');
    }
  };
  root.onchange = async (e) => {
    const t = e.target, ds = t.dataset;
    if (ds.toggle) {
      const [k, sub] = ds.toggle.split('.');
      if (ds.toggle === 'notify.on' && t.checked) {
        const p = await Notification.requestPermission();
        if (p !== 'granted') { t.checked = false; toast(tr("لم يُسمح بالإشعارات")); return; }
      }
      return set(sub ? { [k]: { ...st[k], [sub]: t.checked } } : { [k]: t.checked });
    }
    if (ds.set) {
      const [k, sub] = ds.set.split('.');
      let v = t.type === 'number' ? parseInt(t.value, 10) : t.value;
      if (k === 'minutes') v = +v;
      if (k === 'start') {
        const next = { ...st.start, [sub]: +t.value };
        if (sub === 's') next.a = 1;
        const max = count(st.riwaya, next.s);
        if (!(next.a >= 1 && next.a <= max)) { toast(`${tr("رقم الآية بين 1 و")}${max}`); return; }
        return setStart({ start: next });
      }
      if (k === 'amount') { if (!(v >= 1 && v <= 60)) return toast(`${tr("أدخل رقماً بين 1 و")}60`); return setAmount({ ...st.amount, n: v }); }
      if (k === 'order') return setStart({ order: v });
      return set(sub ? { [k]: { ...st[k], [sub]: v } } : { [k]: v }, k !== 'notify');
    }
    if (ds.interval !== undefined) {
      const arr = [...st.intervals]; const v = Math.max(0, Math.min(365, parseInt(t.value, 10) || 0));
      arr[+ds.interval] = v;
      for (let i = 1; i < arr.length; i++) if (arr[i] <= arr[i - 1] && i > 0) arr[i] = arr[i - 1] + 1;
      return set({ intervals: arr });
    }
    if (ds.reciter !== undefined) return set({ reciter: { ...st.reciter, [st.riwaya]: t.value } });
    if (ds.range) return set({ [ds.range]: +t.value }, false);
    if (ds.import !== undefined) return importFile(t.files[0], t);
  };
  root.oninput = (e) => {
    const r = e.target.dataset.range;
    if (r) document.documentElement.style.setProperty(r === 'quranSize' ? '--qsize' : '--usize', e.target.value);
  };

  async function importFile(file, input) {
    if (!file) return;
    let snap;
    try { snap = JSON.parse(await file.text()); validate(snap); snap = migrate(snap); }
    catch (err) { input.value = ''; return toast(err?.message === 'newer' ? tr("هذه النسخة من إصدار أحدث من التطبيق") : tr("الملف ليس نسخة احتياطية صالحة لرفيق القرآن")); }
    const pc = (snap.passages || []).length, nc = (snap.notes || []).length;
    const ok = await confirmSheet(tr("استعادة النسخة الاحتياطية؟"), `${tr("تحوي")} ${countWord(pc, tr("مقطعاً واحداً"), tr("مقطعين"), tr("مقاطع"), tr("مقطعاً"))} ${tr("و")}${countWord(nc, tr("ملاحظة واحدة"), tr("ملاحظتين"), tr("ملاحظات"), tr("ملاحظة"))}${snap.exportedAt ? `، ${tr("صُدّرت")} ` + new Date(snap.exportedAt).toLocaleDateString(locale) : ''}. ${tr("ستحل محل بياناتك الحالية")}${state.kv.sync ? ` ${tr("على كل أجهزتك المتزامنة")}` : ''}${tr("، ")}${tr("ويمكنك التراجع بعدها")}.`, tr("استعادة"));
    input.value = '';
    if (!ok) return;
    const before = snapshot(); delete before.kv.preImport;
    snap.kv = { ...(snap.kv || {}), preImport: before };
    await replaceAll(snap, { epoch: true });
    applyPrefs();
    toast(tr("استُعيدت البيانات"), 'gold');
    render(root, []);
  }

  async function switchRiwaya(to) {
    const from = st.riwaya;
    const mem = passagesOf(from).filter((p) => p.state === 'memorized');
    const already = passagesOf(to).length;
    let convert = false;
    if (mem.length && !already) {
      const choice = await new Promise((res) => {
        let picked = null;
        const s = sheet(`<h2 class="sheet-title">${tr("التحويل إلى")} ${RIWAYA[to]}</h2>
          <p class="small muted">${tr("لكل رواية سجلّها المستقل، ولا يُخلط نصّاهما. لديك")} ${num(mem.length)} ${tr("مقطعاً محفوظاً برواية")} ${RIWAYA[from]}.</p>
          <div class="stack mt"><button class="choice" data-c="convert"><span class="dot"></span><span><b>${tr("انقل محفوظي إلى الرواية الجديدة")}</b><small>${tr("تُطابق الآيات بين العدّين مع الإبقاء على جدول المراجعة. يبقى سجلّ")} ${RIWAYA[from]} ${tr("محفوظاً")}.</small></span></button>
          <button class="choice" data-c="fresh"><span class="dot"></span><span><b>${tr("ابدأ سجلاً جديداً")}</b><small>${tr("يبقى سجلّ")} ${RIWAYA[from]} ${tr("كما هو ويعود إذا رجعت إليها")}.</small></span></button></div>`, {
          label: tr("تغيير الرواية"),
          onMount: (el, close) => { el.onclick = (e) => { const c = e.target.closest('[data-c]'); if (c) { picked = c.dataset.c; close(); } }; },
        });
        const obs = new MutationObserver(() => { if (!document.body.contains(s.el)) { obs.disconnect(); res(picked); } });
        obs.observe(document.body, { childList: true });
      });
      if (!choice) return;
      convert = choice === 'convert';
    } else if (learningPassage(from)) {
      if (!(await confirmSheet(tr("تغيير الرواية"), `${tr("لديك جلسة حفظ لم تكتمل في الرواية الحالية؛ ستبقى محفوظة وتعود إليها إن رجعت")}.`, tr("غيّر الرواية")))) return;
    }
    if (convert) { const n = await convertProgress(from, to); toast(`${tr("نُقل")} ${num(n)} ${tr("مقطعاً")}`); }
    await set({ riwaya: to, start: { s: Math.min(st.start.s, 114), a: Math.min(st.start.a, count(to, st.start.s)) } });
  }

  function priorSheet() {
    sheet(`<h2 class="sheet-title">${tr("تسجيل محفوظ سابق")}</h2>
      <p class="small muted">${tr("يُضاف إلى المراجعة بالتدريج دون تكرار ما سجّلته من قبل")}.</p>
      <div class="seg mt" role="group"><button aria-pressed="true" data-k="surah">${tr("سورة أو جزء منها")}</button><button aria-pressed="false" data-k="juz">${tr("جزء كامل")}</button></div>
      <div data-surahbox class="grid three mt" style="grid-template-columns:2fr 1fr 1fr">
        <label class="field"><span class="tiny">${tr("السورة")}</span><select data-ps>${meta.surahs.map((s) => `<option value="${s.n}">${s.n}. ${esc(surahName(s.n))}</option>`).join('')}</select></label>
        <label class="field"><span class="tiny">${tr("من")}</span><input type="number" min="1" value="1" data-pf></label>
        <label class="field"><span class="tiny">${tr("إلى")}</span><input type="number" min="1" value="${count(st.riwaya, 1)}" data-pt></label></div>
      <label data-juzbox class="field mt" hidden><span class="tiny">${tr("الجزء")}</span><select data-pj>${Array.from({ length: 30 }, (_, i) => `<option value="${i + 1}">${tr("الجزء")} ${i + 1}</option>`).join('')}</select></label>
      <div class="field mt"><span class="tiny">${tr("قوة الحفظ")}</span><div class="seg" role="group">${[['strong', tr("متين")], ['medium', tr("متوسط")], ['weak', tr("يحتاج مراجعة")]].map(([k, l], i) => `<button aria-pressed="${i === 1}" data-str="${k}">${l}</button>`).join('')}</div></div>
      <div class="row end mt"><button class="btn primary" data-ok>${tr("سجّل")}</button></div>`, {
      label: tr("تسجيل محفوظ سابق"),
      onMount: (el, close) => {
        let kind = 'surah', str = 'medium';
        el.querySelector('[data-ps]').onchange = (e) => { el.querySelector('[data-pt]').value = count(st.riwaya, +e.target.value); el.querySelector('[data-pf]').value = 1; };
        el.onclick = async (e) => {
          const k = e.target.closest('[data-k]'); if (k) { kind = k.dataset.k; el.querySelectorAll('[data-k]').forEach((x) => x.setAttribute('aria-pressed', x === k)); el.querySelector('[data-surahbox]').hidden = kind !== 'surah'; el.querySelector('[data-juzbox]').hidden = kind !== 'juz'; }
          const sb = e.target.closest('[data-str]'); if (sb) { str = sb.dataset.str; el.querySelectorAll('[data-str]').forEach((x) => x.setAttribute('aria-pressed', x === sb)); }
          if (e.target.closest('[data-ok]')) {
            let ranges;
            if (kind === 'juz') ranges = juzRanges(st.riwaya)[+el.querySelector('[data-pj]').value - 1].parts;
            else {
              const s = +el.querySelector('[data-ps]').value, f = +el.querySelector('[data-pf]').value, t = +el.querySelector('[data-pt]').value, max = count(st.riwaya, s);
              if (!(f >= 1 && t <= max && f <= t)) return toast(`${tr("أدخل مدى صحيحاً بين 1 و")}${max}`);
              ranges = [[s, f, t]];
            }
            const n = await addPrior(st.riwaya, ranges, str);
            close(); toast(n ? `${tr("سُجّل")} ${num(n)} ${tr("مقطعاً في محفوظك")}` : tr("هذه الآيات مسجلة من قبل"));
          }
        };
      },
    });
  }
}

/** copy memorised passages to the other narration using the verse alignment (never mixes texts) */
async function convertProgress(from, to) {
  const list = passagesOf(from).filter((p) => p.state === 'memorized');
  let n = 0;
  for (const p of list) {
    const w = await loadSurah('warsh', p.s);
    const hr = (a) => (Array.isArray(w[a - 1].h) ? w[a - 1].h : [w[a - 1].h, w[a - 1].h]);
    let a1, a2;
    if (from === 'warsh') { a1 = hr(p.a1)[0]; a2 = hr(p.a2)[1]; if (p.a1 === 1 && p.s === 1) a1 = 1; }
    else {
      const inside = []; for (let a = 1; a <= w.length; a++) { const [x, y] = hr(a); if (x >= p.a1 && y <= p.a2) inside.push(a); }
      if (!inside.length) continue; a1 = inside[0]; a2 = inside[inside.length - 1];
    }
    const cov = coverage(to).get(p.s);
    // keep only the not-yet-covered part
    while (a1 <= a2 && cov?.[a1 - 1]) a1++;
    while (a2 >= a1 && cov?.[a2 - 1]) a2--;
    if (a1 > a2) continue;
    const verses = await loadSurah(to, p.s);
    const { linesOf } = await import('../quran.js');
    await put('passages', { ...p, id: uid(), riwaya: to, a1, a2, lines: linesOf(verses, a1, a2), convertedFrom: p.id });
    n++;
  }
  return n;
}

async function dataCacheCount() {
  if (window.rafiqMobile) return 342;
  try { const c = await caches.open('rafiq-data-v1'); return (await c.keys()).filter((r) => /\/data\/(hafs|warsh|tafsir)\//.test(r.url)).length; } catch { return 0; }
}
async function downloadAllData(btn) {
  if (!navigator.onLine) return toast(tr("تحتاج إلى اتصال لتنزيل البيانات"));
  btn.disabled = true;
  const urls = [];
  for (let s = 1; s <= 114; s++) { const p = String(s).padStart(3, '0'); urls.push(`data/hafs/${p}.json`, `data/warsh/${p}.json`, `data/tafsir/${p}.json`); }
  const c = await caches.open('rafiq-data-v1');
  let done = 0, failed = 0;
  const work = async () => { while (urls.length) { const u = urls.shift(); try { const key = new URL(u, location.href).href; if (!(await c.match(key).then((r) => r?.json()).catch(() => null))) await c.put(key, new Response(await fetchJSONText(u), { headers: { 'Content-Type': 'application/json; charset=utf-8' } })); } catch { failed++; } done++; btn.textContent = `${tr("جارٍ التنزيل…")} ${Math.round((done / 342) * 100)}${tr("٪")}`; } };
  await Promise.all([work(), work(), work(), work()]);
  toast(failed ? tr("تعذّر تنزيل بعض الملفات؛ أعد المحاولة") : tr("المصحف والتفسير محفوظان للعمل دون اتصال"), failed ? '' : 'gold');
  go(location.hash);
}
