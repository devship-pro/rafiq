import { tr } from './locale.js';
import { themes } from './themes.js';
import { miniature } from './miniatures.js';
import { fold, surahName, RIWAYA, words } from './quran.js';
import { sheet, num, esc, icon } from './ui.js';
import { mark, tafsirGroups, tafsirHTML, TAFSIR_SRC } from './verses.js';

// A literal word in the selected reading can serve as a smaller cue inside a long theme.
// Keep the displayed word in its original script. Normalization is only for lookup.
const symbols = {
  question: 'عم يتساءلون يسألونك ويسألونك يستفتونك أدراك ادريك يستنبئونك سئلت سيلت',
  pair: 'أزواجا أزوجا أزواج زوجين زوجان الأزواج الأزوج الشفع',
  sleep: 'نومكم سباتا نوم منامكم المضاجع رقود مرقدنا',
  horn: 'الصور الناقور',
  cup: 'كأس كأسا بكأس شرابا شراب الشراب رحيق يسقون تسقى يسقى يشربون أكواب كاس كاسا بكاس اكوب',
  couch: 'الأرائك الأرايك سرر سررا فرش نمارق متكئين متكين',
  camel: 'الإبل ناقة الناقة العشار بعير الهيم',
  horse: 'العاديات العديت الخيل المغيرات المغيرت الصافنات الصفنت',
  elephant: 'الفيل',
  cattle: 'الأنعام الأنعم أنعامكم أنعمكم أنعامهم أنعمهم أنعاما أنعما بقرة البقرة البقر بقرات بقرت العجل عجلا الضأن الضان نعجة نعاجه الغنم غنمي',
  grave: 'القبور المقابر أقبره قبره الأجداث الاجدث',
  quake: 'زلزلت زلزالها زلزلة ترجف الراجفة الرجفة انشقت انفطرت رجت رجا القارعة دكت دكا دكة',
  chain: 'سلاسل سلسلا سلسل سلسلة الأغلال الأغلل أغلالا أغللا الأصفاد وثاقه يوثق أنكالا',
  garment: 'لباسا لباس لباسهم لباسهما ثياب ثيابهم ثيابكم ثيابك حرير حريرا سندس سرابيل سرابيلهم قميصه بقميصي المزمل المدثر',
  pillars: 'العماد',
  gift: 'اليتيم يتيما اليتامى اليتمى المسكين مسكينا مسكين المساكين السائل السايل للسائلين الماعون الزكاة الزكوة زكاة زكوة صدقة',
  moth: 'الفراش كالفراش',
  shield: 'أعوذ أعيذها استعذ عذت معاذ لبوس',
  stones: 'حجارة بحجارة الحجارة الصخر صخرة الصخرة',
  fish: 'الحوت حوت حوتهما حيتانهم',
  staff: 'عصاي عصاك عصاه',
  drop: 'نطفة علق علقة الدم دم دما الدماء',
  eye: 'ينظرون أبصارها أبصارهم أبصرهم أبصاركم أبصركم الأبصار الأبصر عينين تنظرون فلينظر لترونها لترون يره ناظرة',
  speech: 'النبأ نبأ قل قالوا يقولون يقولوا قولوا لسانا لسانك بلسانك حديث الحديث',
  quill: 'القلم بالقلم أقلامهم أقلام يكتب اكتبوه فاكتبوه',
  lock: 'موصدة ختم أقفالها أقفال',
  meal: 'طعام الطعام طعاما يطعمون إطعام المائدة مائدة',
  birds: 'الطير طير طيرا الهدهد',
  knot: 'العقد حبل الحبل',
  web: 'العنكبوت',
  caravan: 'العير عير ركب الركب رحلة سيارة السيارة',
  ship: 'فلك الفلك سفينة السفينة سفينتهم الجوار',
  waves: 'البحار البحر بحر البحرين بحرين اليم الموج موج أمواج الأنهار أنهار',
  storm: 'البرق الرعد برق رعد صواعق الصواعق الريح ريح الصيحة صاعقة الصاعقة الرياح',
  well: 'الجب بئر عيون عينا عيونها',
  palm: 'نخل النخل النخلة نخيل النخيل رطب رطبا عنبا أعنابا أعنبا فاكهة فكهة الفواكه الأعناب أعناب تين التين الزيتون',
  seed: 'نباتا نبات حبا أنبتنا المرعى مرعاها مرعيها شجرة الشجرة الحرث حرث زرع الزرع سنابل حبة الثمر الثمرات ثمرات',
  garden: 'حدائق حدايق جنت الجنت جنتي الجنة جنات جنتين جنتان الجنتين الفردوس جنة روضة روضات',
  rain: 'المطر الغيث ماء الماء ماءها المعصرات المعصرت سحاب السحاب رحمته رحمة الرحمة رحمتنا',
  peaks: 'الجبال الجبل جبل جبال رواسي الطور طور الصفا المروة العقبة',
  earth: 'الأرض أرض أرضا بلد البلد مهادا مهدا بساطا',
  moon: 'اليل اليل ليلها ليالي ليال قمرا الليل ليلة ليلا ليل القمر الأهلة',
  dawn: 'شمسا ضحاها ضحيها سراجا الفلق الشفق صبحا مطلع شمس الشمس النهار نهارا الفجر الصبح الضحى مشرق المشرق المغرب ضياء',
  stars: 'الطارق الثاقب الخنس الكنس شدادا كواكب بروجا بروج سماوات سموت النجوم النجم نجوم كوكبا الكواكب البروج السماوات السموات السموت السماء',
  flame: 'لظى تلظى الحطمة حامية لهب حميما حميم جحيم النار نار نارا الجحيم السعير جهنم سعيرا سقر الحريق',
  gate: 'أبواب الأبواب الباب أبوابها باب بابا الفتح فتحا',
  village: 'القرية قرية القرى المدينة ديارهم الديار بيوت بيوتهم بيتا قرى الأهل أهله',
  kaaba: 'الكعبة القبلة الحج العمرة بكة مكة',
  fort: 'حصونهم الحصون جدارا بنيانا بنيان البنيان حصون أمانا',
  mosque: 'الصلاة الصلوة صلاتهم صلوتهم المساجد المسجد سجدا ساجدين يسجدون اعبدوا نعبد يعبدون',
  heart: 'الأفئدة الأفدة أفئدة أفدة صدور قلوبنا القلوب قلوبهم قلوبكم قلب قلبي قلبك قلبه قلبا الصدور صدورهم صدرك يحب تحبون الحب',
  coins: 'المال مال الأموال أموال أموالهم أموالكم ماله مالا ذهبا الذهب الفضة الكنز كنز ينفقون أنفقوا الصدقات الرزق',
  hourglass: 'الساعة الأجل أجل أجلهم الموت موت يموتون الموتى سنين العمر الدنيا',
  scale: 'الفصل حسابا حسابهم موزينه الموزين مثقال الميزان الموازين موازينه الحساب العدل القسط الدين الجزاء جزاء يحكم الحكم يحاسب القيامة',
  scroll: 'الصحف صحفا عهد عهدا العهد الميثاق ميثاق ميثاقكم ميثاقهم عهدهم كتبنا كتب',
  lamp: 'النور نور نورا نوره مصباح منيرا الحكمة آية آيات آياتنا آياته آياتك البينات',
  book: 'الكتاب كتاب كتابا الكتب القرآن الفرقان الإنجيل التوراة الذكر كتبه',
  path: 'الطريق طريقا سبيل السبيل سبيله سبيلا الصراط صراط صراطا هدى الهدى يهدي المهتدين هداهم',
  fork: 'الضلال الضلالة الضللة الغي ضلال ضلالا ضلوا الشيطان الباطل',
};
// Frequent words give a picture only when the ayah holds nothing more concrete.
const weak = new Set(['speech','eye']);
const index = new Map();
for (const [kind, terms] of Object.entries(symbols)) {
  for (const term of terms.split(' ')) index.set(fold(term), kind);
}

function wordCue(t, theme) {
  const ws = words(t);
  let alternative, faint;
  for (const word of ws) {
    const key = fold(word).replace(/[^ء-ي]/g, '');
    const base = key.replace(/^[وفب]/, '');
    const kind = index.get(key) || index.get(base);
    // Jinn and gardens share a spelling after removing vowel marks.
    if (kind === 'garden' && /جِ/.test(word)) continue;
    if (!kind) continue;
    if (kind === theme.kind) return { kind, word };
    if (weak.has(kind)) faint ||= { kind, word };
    else alternative ||= { kind, word };
  }
  return alternative || faint || { kind: theme.kind, word: ws.slice(0, 2).join(' ') + (ws.length > 2 ? '…' : '') };
}

// A Warsh ayah may span multiple Hafs ayat or share one with its neighbour.
// Resolve each displayed ayah once, before grouping, so ranges never overlap.
export function mapStops({ s, riwaya, a1, a2 }, verses, individual = false) {
  const rows = themes[s];
  const stops = [];
  for (let a = a1; a <= a2; a++) {
    const v = verses[a - 1];
    const h = riwaya === 'warsh' ? v.h : a;
    const [lo, hi] = Array.isArray(h) ? h : [h, h];
    const start = rows.findIndex(([end]) => end >= lo);
    const end = rows.findIndex(([last]) => last >= hi);
    const last = stops.at(-1);
    if (!individual && last && last.start === start && last.end === end) {
      last.a2 = a;
      continue;
    }
    const theme = { a1: a, a2: a, start, end, kind: rows[start][1],
      title: rows.slice(start, end + 1).map(row => row[2]).join(' · ') };
    stops.push(individual ? { ...theme, ...wordCue(v.t, theme) } : theme);
  }
  return stops;
}

const range = (a,b) => a === b ? num(a) : `<bdi dir="ltr">${num(a)}–${num(b)}</bdi>`;
const ayat = (a,b) => (a === b ? `${tr("الآية")} ` : `${tr("الآيات")} `) + range(a,b);

export function mapButton(p, verses, blind = false) {
  const stops = mapStops(p, verses);
  const pictures = (stops.length === 1 && p.a2 > p.a1 ? mapStops(p, verses, true) : stops).slice(0,3);
  return `<button type="button" class="map-open mb" data-map aria-haspopup="dialog">
    <span class="map-sample">${pictures.map(x => miniature(x.kind)).join('')}</span>
    <span class="grow"><b>${tr("خريطة المعاني")}</b><small>${blind ? tr("تذكّر بالرسوم فقط") : tr("اربط الرسوم بتسلسل الآيات")}</small></span>${icon('chevL')}</button>`;
}

// Page boundaries follow the plan's rule: use the opening page of each complete ayah.
export function pageParts(verses) {
  const pages = [];
  verses.forEach((v, i) => {
    if (pages.at(-1)?.page !== v.p) pages.push({ page: v.p, a1: i + 1 });
    pages.at(-1).a2 = i + 1;
  });
  return pages;
}

export function openMap(passage, verses, { blind = false, focus = passage.a1, pages, onReveal, single = false } = {}) {
  const { s, riwaya } = passage;
  const label = tr("خريطة المعاني");
  let p, topics, stops, cur, individual, shown, answer, revision = 0;
  const batch = 8;
  function selectRange(part, a) {
    p = { s, riwaya, a1: part.a1, a2: part.a2 };
    topics = mapStops(p, verses);
    selectMode(individual || (topics.length === 1 && p.a1 !== p.a2), a);
  }
  function selectMode(mode, a) {
    individual = mode;
    stops = mode ? mapStops(p, verses, true) : topics;
    cur = Math.max(0, stops.findIndex(x => a >= x.a1 && a <= x.a2));
    shown = new Set();
    answer = false;
  }
  selectRange(passage, focus);
  if (single && !individual) selectMode(true, focus);
  sheet(`<h2 class="sheet-title gold">${label}</h2><div class="memory-map"></div>`, {
    label, wide: true,
    onMount(el) {
      const root = el.querySelector('.memory-map');
      el.classList.add('map-sheet');
      function paint(focusSelector) {
        const stamp = ++revision;
        const stop = stops[cur];
        const start = Math.floor(cur / batch) * batch;
        const items = stops.slice(start, start + batch);
        const cols = items.length <= 3 ? items.length : Math.ceil(items.length / 2);
        const visible = !blind || shown.has(cur);
        const page = verses[p.a1-1].p;
        const last = verses[p.a2-1];
        const pager = pages?.length > 1
          ? `<select data-page aria-label="${tr("صفحة السورة")}">${pages.map(x => `<option value="${x.page}" ${x.page === page ? 'selected' : ''}>${tr("صفحة")} ${num(x.page)}</option>`).join('')}</select>`
          : `${tr("صفحة")} ${range(page,last.pe ?? last.p)}`;
        root.innerHTML = `
          <div class="row gap-s wrap small muted"><b>${tr("سورة")} ${esc(surahName(s))}</b> · ${ayat(p.a1,p.a2)} · ${RIWAYA[riwaya]} · ${pager}</div>
          <div class="map-tools row wrap between gap-s">
            ${p.a1 !== p.a2 ? `<div class="map-switch">
              <button data-mode="topics" aria-pressed="${!individual}">${tr("حسب الموضوع")}</button>
              <button data-mode="verses" aria-pressed="${individual}">${tr("معنى كل آية")}</button></div>` : ''}
            ${onReveal ? `<span class="tiny gold">${tr("التسميع دون نظر")}</span>` : `<button class="btn sm ${blind ? 'teal' : 'ghost'}" data-blind aria-pressed="${blind}">${icon(blind ? 'eye' : 'eyeOff')}${blind ? tr("أظهر الكل") : tr("اختبر نفسك")}</button>`}
          </div>
          <p class="tiny muted">${blind ? `${tr("سمّع من الرسم، ثم اضغط عليه لكشف التلميح")}.` : individual ? `${tr("اتبع المسار من اليمين واضغط على رسم الآية لقراءة معناها")}.` : `${tr("اتبع المسار من اليمين واضغط على رسم لقراءة آياته")}.`}</p>
          <div class="map-land" style="--cols:${cols}">
            ${items.map((x,i) => {
              const j = start+i, show = !blind || shown.has(j);
              const col = i < cols ? i + 1 : 2*cols - i;
              return `<button class="map-node${i >= cols ? ' return-leg' : ''}${i === cols-1 && items.length > cols ? ' turn' : ''}" data-stop="${j}" style="grid-column:${col};grid-row:${i < cols ? 1 : 2}" aria-pressed="${cur === j}">
                <span class="map-orb">${miniature(x.kind)}<span class="map-number">${range(x.a1,x.a2)}</span></span>
                ${show ? (x.word && !onReveal ? `<span class="map-word">${esc(x.word)}</span>` : `<span>${esc(x.title)}</span>`) : `<span class="sr">${tr("كشف التلميح")}</span>`}
              </button>`;
            }).join('')}
          </div>
          ${stops.length > batch ? `<div class="map-pages row wrap gap-s">${Array.from({ length: Math.ceil(stops.length / batch) }, (_,i) => {
            const at = i * batch;
            return `<button class="chip" data-batch="${at}" aria-pressed="${at === start}">${ayat(stops[at].a1, stops[Math.min(at + batch, stops.length)-1].a2)}</button>`;
          }).join('')}</div>` : ''}
          <div class="map-nav row between gap-s">
            <button class="icon-btn" data-move="-1" aria-label="${tr("المحطة السابقة")}" ${cur === 0 ? 'disabled' : ''}>${icon('chevR')}</button>
            <div class="center" aria-live="polite"><p class="tiny muted">${tr("المحطة")} ${num(cur+1)} ${tr("من")} ${num(stops.length)} · ${ayat(stop.a1,stop.a2)}</p>
            ${visible ? `${individual ? `<span class="tiny muted">${tr("ضمن موضوع")}: </span>` : ''}<b class="gold">${esc(stop.title)}</b>` : `<button class="btn sm ghost" data-hint>${tr("اكشف التلميح")}</button>`}</div>
            <button class="icon-btn" data-move="1" aria-label="${tr("المحطة التالية")}" ${cur === stops.length-1 ? 'disabled' : ''}>${icon('chevL')}</button>
          </div>
          ${blind && !answer ? `<button class="btn teal block mt-s" data-answer>${onReveal ? tr("اكشف النص وسجّل الكشف في المحاولة") : tr("تحقّق من التلاوة")}</button>` : `
            <div class="map-reading"><p class="q sm">${verses.slice(stop.a1-1,stop.a2).map((v,i) => esc(v.t)+' '+mark(stop.a1+i)).join(' ')}</p>
              <details class="mt-s" ${individual && !blind ? 'open' : ''}><summary class="teal small">${individual ? `${tr("معنى الآية")} — ` : ''}${TAFSIR_SRC}</summary><div data-explain></div></details></div>`}
          <p class="tiny muted mt-s">${tr("الرسوم والعناوين مفاتيح لتذكّر السياق العام، وقد يمتد الموضوع إلى آيات مجاورة. راجع التفسير لفهم الآيات")}.</p>`;
        const details = root.querySelector('details');
        if (details) details.ontoggle = explain;
        if (details?.open) explain();
        async function explain() {
          const box = details.querySelector('[data-explain]');
          if (!details.open || box.hasChildNodes()) return;
          box.textContent = tr("جارٍ التحميل…");
          try {
            const groups = await tafsirGroups(riwaya,s,stop.a1,stop.a2);
            if (stamp !== revision) return;
            box.innerHTML = groups.map(g => `<p class="tiny muted mt-s">${ayat(g.verses[0],g.verses.at(-1))}</p>${tafsirHTML(g,riwaya)}`).join('');
          } catch {
            box.textContent = `${tr("التفسير غير متاح حالياً. أعد فتحه عند الاتصال")}.`;
          }
        }
        if (focusSelector) {
          const button = root.querySelector(focusSelector);
          const target = button && !button.disabled ? button : root.querySelector('[aria-pressed=true].map-node');
          target.focus({ preventScroll: true });
          target.scrollIntoView({ block: 'nearest' });
          if (visible && !blind && focusSelector.startsWith('[data-stop')) {
            root.querySelector('.map-nav').scrollIntoView({ block: 'nearest' });
          }
        }
      }
      root.onchange = e => {
        if (!e.target.matches('[data-page]')) return;
        const page = pages.find(x => x.page === +e.target.value);
        selectRange(page, page.a1);
        paint('[data-page]');
      };
      root.onclick = e => {
        const button = e.target.closest('button');
        if (!button) return;
        const d = button.dataset;
        let selector;
        if (d.mode) {
          selectMode(d.mode === 'verses',stops[cur].a1);
          selector = `[data-mode="${d.mode}"]`;
        } else if ('blind' in d) {
          blind = !blind;
          shown.clear();
          cur = 0;
          selector = '[data-blind]';
        } else if (d.batch) {
          cur = +d.batch;
          selector = `[data-stop="${cur}"]`;
        } else if (d.move) {
          cur += +d.move;
          selector = `[data-move="${d.move}"]`;
        } else {
          if ('stop' in d) cur = +d.stop;
          shown.add(cur);
          selector = `[data-stop="${cur}"]`;
        }
        answer = 'answer' in d;
        if (answer) onReveal?.(stops[cur]);
        paint(selector);
        if (answer) root.querySelector('.map-reading').scrollIntoView({ block: 'nearest' });
      };
      paint();
    },
  });
}
