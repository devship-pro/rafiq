import { checklist, toggleTask, mountTasks, editorHTML } from '../note-tasks.js';
import { cartouche } from '../ornament.js';
import { tr, label as L, lang } from '../locale.js';
// Reading a surah: the mushaf page, Arabic with an English translation, word by word, or the translation alone.
// On a wide screen a study panel stays beside the text; on a phone the same panel opens as a sheet.
import { openWorkshop, workshopButton } from '../workshop.js';
import { openMap, pageParts } from '../memory-map.js';
import { state, setKV, put, uid } from '../db.js';
import { getMeta, surahName, loadSurah, juzOf, RIWAYA, arNum } from '../quran.js';
import { settings, saveSettings, verseStatus, STATUS, addPrior, learningPassage } from '../plan.js';
import { player } from '../audio.js';
import { openDownload } from '../download-sheet.js';
import { verseHTML, tafsirGroups, tafsirHTML, TAFSIR_SRC, mark } from '../verses.js';
import { icon, esc, num, toast, sheet, versesWord } from '../ui.js';
import { loadAbout, loadEnglish, loadDict, rows as loadRows, translationHTML, verseWords, TRANSLATION, WORDS, TYPES } from '../english.js';
import { go } from '../main.js';

export const NOTE_CATS = [['similar', tr("متشابهات")], ['meaning', tr("معنى")], ['vocab', tr("كلمة صعبة")], ['benefit', tr("فائدة")], ['reflection', tr("تأمل")], ['difficult', tr("صعبة الحفظ")], ['recitation', tr("تسميع")], ['sheikh', tr("ملاحظة الشيخ")]];
export const bookmarks = () => (state.kv.bookmarks || []).filter((b) => b.riwaya === settings().riwaya);
const isBm = (s, a) => bookmarks().some((b) => b.s === s && b.a === a);
async function toggleBm(s, a) {
  const st = settings();
  const all = state.kv.bookmarks || [];
  const has = all.some((b) => b.riwaya === st.riwaya && b.s === s && b.a === a);
  if (has && state.kv.sync) await setKV('_tomb', { ...state.kv._tomb, ['bookmark:' + [st.riwaya, s, a].join(':')]: Date.now() });
  await setKV('bookmarks', has ? all.filter((b) => !(b.riwaya === st.riwaya && b.s === s && b.a === a)) : [...all, { riwaya: st.riwaya, s, a, at: new Date().toISOString() }]);
  toast(has ? tr("أُزيلت العلامة") : tr("أُضيفت علامة"));
}

// ---------- reading preferences, kept on this device ----------
const KEY = 'rafiq-reader';
const MODES = [
  ['mushaf', L('المصحف', 'Mushaf', 'Mushaf'), L('النص وحده كما في المصحف', 'The Arabic text as in the printed mushaf', 'Le texte arabe comme dans le mushaf')],
  ['pair', L('مع الترجمة', 'Arabic + English', 'Arabe + anglais'), L('كل آية مع ترجمة معانيها بالإنجليزية', 'Each verse with an English translation of its meanings', 'Chaque verset avec une traduction anglaise de ses sens')],
  ['words', L('كلمة كلمة', 'Word by word', 'Mot à mot'), L('معنى كل كلمة تحتها', 'The meaning under every word', 'Le sens sous chaque mot')],
  ['english', L('الترجمة', 'English', 'Anglais'), L('ترجمة المعاني وحدها، للقراءة المتصلة', 'The translation alone, to read straight through', 'La traduction seule, en lecture continue')],
];
const prefs = (() => {
  const d = { mode: lang === 'ar' ? 'mushaf' : 'pair', translit: true, en: 1, focus: false };
  try { return { ...d, ...JSON.parse(localStorage.getItem(KEY) || '{}') }; } catch { return d; }
})();
if (!MODES.some(([k]) => k === prefs.mode)) prefs.mode = 'pair';
const savePrefs = () => { try { localStorage.setItem(KEY, JSON.stringify(prefs)); } catch { /* applies until the page closes */ } };
let showTafsir = false;
const wide = () => matchMedia('(min-width:1280px)').matches || (document.documentElement.classList.contains('rd-focus') && matchMedia('(min-width:1000px)').matches);
const finePointer = matchMedia('(hover:hover) and (pointer:fine)');
const SPEEDS = [1, 0.85, 0.7, 0.5];

export async function render(root, s, focusA) {
  const st = settings();
  const meta = getMeta();
  if (!(s >= 1 && s <= 114)) return go('#/mushaf');
  const riwaya = st.riwaya, warsh = riwaya === 'warsh';
  const verses = await loadSurah(riwaya, s);
  const info = meta.surahs[s - 1];
  const pages = pageParts(verses);
  const pg = warsh ? info.w.p : info.h.p;
  const basmala = s !== 9 && !(s === 1 && !warsh);
  let cur = focusA >= 1 && focusA <= verses.length ? focusA : 1;
  let activeWord = null; // {a, j}
  const drafts = new Map();

  // English data: loaded when a mode or the panel needs it. Offline the first time, the page says so instead.
  let en = null, enFailed = false, basmalaEn = null, about = null, dict = null, rowList = null;
  const wordCache = new Map();
  const englishReady = async () => {
    if (en || enFailed) return;
    try {
      [en, rowList, about] = await Promise.all([loadEnglish(s), loadRows(riwaya, s), loadAbout()]);
      if (basmala) basmalaEn = (await loadEnglish(1))[0];
    } catch { enFailed = true; rowList = verses.map((_, i) => ({ verses: [i + 1], hafs: warsh ? [] : [i + 1] })); }
  };
  const wordsOf = async (a) => {
    if (!wordCache.has(a)) wordCache.set(a, verseWords(riwaya, s, a).catch(() => null));
    return wordCache.get(a);
  };
  const allWords = async () => { try { await Promise.all(verses.map((_, i) => wordsOf(i + 1))); dict ||= await loadDict(); } catch { /* shown without */ } };
  const rowOf = (a) => rowList?.find((r) => r.verses.includes(a));
  const savedWords = () => new Set([...state.notes.values()].filter((n) => n.cat === 'vocab' && n.riwaya === riwaya && n.s === s && n.word).map((n) => `${n.a1}:${n.word}`));

  function practice(a) {
    const part = pages.find((x) => a >= x.a1 && a <= x.a2) || pages[0];
    player.pause();
    openWorkshop({ ...part, s, riwaya }, verses, { focus: a });
  }
  function showMap(a, single = false) {
    const part = pages.find((x) => a >= x.a1 && a <= x.a2) || pages[0];
    openMap({ ...part, s, riwaya }, verses, { pages, focus: a, single });
  }
  const notesFor = (a) => [...state.notes.values()].filter((x) => x.riwaya === riwaya && x.s === s && a >= x.a1 && a <= x.a2);
  let repeat = 'off'; // while listening here: 'off', 'verse' (stay on the current verse) or 'surah' (start again after the last verse)
  const playVerses = (list) => player.play({ riwaya, reciter: st.reciter[riwaya], s, verses: list, rate: rate(), hold: repeat === 'verse',
    onEnd: () => { if (repeat === 'surah' && root.isConnected) { const last = list[list.length - 1]; playFrom(last < verses.length ? last + 1 : 1); } } });
  const playFrom = (a) => playVerses(Array.from({ length: verses.length - a + 1 }, (_, i) => a + i));
  const rate = () => SPEEDS.includes(prefs.rate) ? prefs.rate : 1;
  const hafsNote = (r) => warsh && r.hafs.length && !(r.hafs.length === r.verses.length && r.hafs.every((h, i) => h === r.verses[i]))
    ? `<span class="rd-hafs">${L('ترقيم حفص', 'Hafs numbering', 'Numérotation Hafs')} ${r.hafs.length > 1 ? `${r.hafs[0]}–${r.hafs[r.hafs.length - 1]}` : r.hafs[0]}</span>` : '';

  // ---------- the text ----------
  const cls = (a) => `vs s${verseStatus(s, a, riwaya)} ${isBm(s, a) ? 'bm' : ''} ${a === cur ? 'cur' : ''}`;
  const trHTML = (r) => {
    if (!en) return `<p class="rd-off">${L('الترجمة تحتاج إلى اتصال أول مرة، ثم تبقى على جهازك.', 'The translation needs a connection the first time; after that it stays on this device.', 'La traduction demande une connexion la première fois ; ensuite elle reste sur cet appareil.')}</p>`;
    return r.hafs.map((h) => { const t = translationHTML(en[h - 1], `${h}`); return `<span class="rd-t" data-h="${h}">${r.hafs.length > 1 ? `<sup class="vn">${h}</sup>` : ''}${t.html}</span>`; }).join(' ') + hafsNote(r);
  };
  async function wordLine(a) {
    const list = await wordsOf(a);
    const v = verses[a - 1];
    if (!list) return `<span class="${cls(a)}" data-v="${a}" id="v-${a}">${esc(v.t)} ${mark(a)}</span>`;
    const saved = savedWords();
    if (prefs.mode === 'words') {
      return `<span class="${cls(a)} wv" data-v="${a}" id="v-${a}">${list.map((x, j) => {
        if (!x.w) return `<span class="wt orn"><span class="wt-ar">${esc(x.t)}</span></span>`;
        const g = x.more ? '' : x.w.map((w) => esc(w[0])).join(' ');
        const t = !warsh && prefs.translit && !x.more ? `<span class="wt-t">${x.w.map((w) => esc(w[1])).join(' ')}</span>` : '';
        return `<span class="wt ${x.differs ? 'dif' : ''} ${saved.has(`${a}:${x.t}`) ? 'saved' : ''}" data-w="${a}:${j}" role="button" tabindex="0"><span class="wt-ar">${esc(x.t)}</span><span class="wt-g" lang="en" dir="ltr">${g || '·'}</span>${t}</span>`;
      }).join('')}<span class="wt am-wrap">${mark(a)}</span></span>`;
    }
    return `<span class="${cls(a)}" data-v="${a}" id="v-${a}">${list.map((x, j) => x.w ? `<span class="qw ${x.differs ? 'dif' : ''} ${saved.has(`${a}:${x.t}`) ? 'saved' : ''}" data-w="${a}:${j}">${esc(x.t)}</span>` : esc(x.t)).join(' ')} ${mark(a)}</span>`;
  }
  const basmalaRow = () => basmala ? `<div class="rd-row rd-basmala"><p class="basmala" aria-label="بسم الله الرحمن الرحيم">﷽</p>${basmalaEn && prefs.mode !== 'mushaf' ? `<p class="rd-en" lang="en" dir="ltr">${translationHTML(basmalaEn, 'b').html}</p>` : ''}</div>` : '';

  async function textHTML() {
    const mode = prefs.mode;
    if (mode === 'mushaf') {
      if (showTafsir) {
        const groups = await tafsirGroups(riwaya, s, 1, verses.length);
        return `<p class="src mb">${TAFSIR_SRC}</p><div class="stack">${groups.map((g) => `<div class="verse-card">${g.verses.map((a) => `<span id="v-${a}" class="${cls(a)} q sm" data-v="${a}" role="button" tabindex="0">${verseHTML(verses[a - 1].t, a)}</span>`).join(' ')}<div class="mt-s">${tafsirHTML(g, riwaya)}</div></div>`).join('')}</div>`;
      }
      return `<div class="mushaf">${basmala ? '<p class="basmala" aria-label="بسم الله الرحمن الرحيم">﷽</p>' : ''}<p class="q">${verses.map((v, i) => `<span id="v-${i + 1}" class="${cls(i + 1)}" data-v="${i + 1}" role="button" tabindex="0">${esc(v.t)} ${mark(i + 1)}</span>`).join(' ')}</p></div>`;
    }
    await englishReady();
    if (mode === 'english') {
      // paragraphs begin where the mushaf marks a quarter of a hizb (۞)
      const hq = ((warsh ? await loadSurah('hafs', s).catch(() => null) : verses) || []).map((v) => v.q); // without it: one paragraph
      const out = []; let para = [];
      for (const r of rowList) {
        const h = r.hafs[0];
        if (h > 1 && hq[h - 1] !== hq[h - 2] && para.length) { out.push(para); para = []; }
        para.push(r);
      }
      if (para.length) out.push(para);
      return `<div class="rd-prose" lang="en" dir="ltr">${basmala && basmalaEn ? `<p class="rd-bas">${translationHTML(basmalaEn, 'b').html}</p>` : ''}${out.map((p) => `<p>${p.map((r) => `<span class="${cls(r.verses[0])} rd-pv" data-v="${r.verses[0]}" id="v-${r.verses[0]}" role="button" tabindex="0">${r.verses.slice(1).map((a) => `<span id="v-${a}"></span>`).join('')}<sup class="vn">${r.verses.length > 1 ? `${r.verses[0]}–${r.verses[r.verses.length - 1]}` : r.verses[0]}</sup>${en ? r.hafs.map((h) => translationHTML(en[h - 1], `${h}`).html).join(' ') : ''}</span>`).join(' ')}</p>`).join('')}${en ? '' : trHTML({ hafs: [] })}</div>`;
    }
    await allWords();
    const body = [];
    for (const r of rowList) {
      const ar = (await Promise.all(r.verses.map(wordLine))).join(' ');
      body.push(`<article class="rd-row ${r.verses.includes(cur) ? 'on' : ''}" data-row="${r.verses[0]}">
        <div class="rd-ref"><button class="rd-n" data-v="${r.verses[0]}" aria-label="${L('الآية', 'Verse', 'Verset')} ${r.verses[0]}">${s}:${r.verses.length > 1 ? `${r.verses[0]}–${r.verses[r.verses.length - 1]}` : r.verses[0]}</button>
          <span class="rd-acts"><button class="icon-btn" data-play="${r.verses[0]}" aria-label="${tr("استمع")}">${icon('play')}</button></span></div>
        <div class="rd-ar q ${mode === 'words' ? 'wbw' : ''}">${ar}</div>
        <div class="rd-en" lang="en" dir="ltr">${trHTML(r)}</div>
      </article>`);
    }
    return `${basmalaRow()}${body.join('')}`;
  }

  // ---------- the study panel ----------
  function wordHTML(a, j, x) {
    if (!x?.w) return '';
    const gloss = x.w.map((w) => esc(w[0])).join(' ');
    const first = x.w.find((w) => w[3]) || x.w[0];
    const [, , type, rootI, lemI] = first;
    const rt = dict?.roots[rootI], lem = dict?.lemmas[lemI];
    const kind = TYPES[type] ? L(...TYPES[type]) : '';
    const saved = savedWords().has(`${a}:${x.t}`);
    return `<div class="wd" data-wd="${a}:${j}">
      <div class="row between gap"><div class="q wd-ar">${esc(x.t)}</div><button class="icon-btn" data-act="word-close" aria-label="${tr("إغلاق")}">${icon('x')}</button></div>
      <p class="wd-g" lang="en" dir="ltr"><b>${gloss}</b>${!warsh ? ` <i class="wd-t">${x.w.map((w) => esc(w[1])).join(' ')}</i>` : ''}</p>
      <div class="wd-meta small">
        ${kind ? `<span class="pill">${kind}</span>` : ''}
        ${rt ? `<span class="pill gold" title="${L('الجذر', 'Root', 'Racine')}">${L('الجذر', 'Root', 'Racine')}: <bdi class="wd-root" lang="ar">${esc(rt[0])}</bdi></span>` : ''}
      </div>
      <ul class="wd-facts small">
        ${rt ? `<li>${L(`يرد هذا الجذر ${num(rt[1])} مرة في القرآن`, `This root appears ${num(rt[1])} times in the Quran`, `Cette racine apparaît ${num(rt[1])} fois dans le Coran`)}</li>` : ''}
        ${lem && lem[0] > 1 ? `<li>${L(`وترد هذه الكلمة بصيغها ${num(lem[0])} مرة`, `This word, in all its forms, appears ${num(lem[0])} times`, `Ce mot, sous toutes ses formes, apparaît ${num(lem[0])} fois`)}</li>` : ''}
        ${lem?.[1] ? `<li lang="en" dir="ltr">${L('معنى الفعل في المعجم', 'Dictionary meaning of the verb', 'Sens du verbe au dictionnaire')}: <b>${esc(lem[1])}</b></li>` : ''}
      </ul>
      ${x.differs ? `<p class="notice warn small mt-s">${icon('info')}<span>${L('تخالف ورشٌ حفصاً في حروف هذه الكلمة أو حركاتها. المعنى المعروض هو معنى كلمة حفص في الموضع نفسه.', 'Warsh reads this word with other letters or vowels than Hafs. The meaning shown is that of the Hafs word in the same place.', 'Warsh lit ce mot avec d’autres lettres ou voyelles que Hafs. Le sens indiqué est celui du mot de Hafs au même endroit.')}</span></p>` : ''}
      <div class="row wrap gap-s mt-s"><button class="btn sm ${saved ? 'teal' : 'ghost'}" data-act="word-save" ${saved ? 'disabled' : ''}>${icon(saved ? 'check' : 'plus')} ${saved ? L('في كلماتي', 'In my words', 'Dans mes mots') : L('احفظ في كلماتي', 'Save to my words', 'Garder dans mes mots')}</button></div>
    </div>`;
  }

  async function studyHTML(a) {
    await englishReady();
    const v = verses[a - 1];
    const r = rowOf(a) || { verses: [a], hafs: [] };
    const stc = verseStatus(s, a, riwaya);
    const notes = notesFor(a);
    const list = await wordsOf(a);
    try { dict ||= await loadDict(); } catch { /* the word list still shows */ }
    const t = en ? r.hafs.map((h) => ({ h, ...translationHTML(en[h - 1], `p${h}`) })) : [];
    const w = activeWord?.a === a ? list?.[activeWord.j] : null;
    return `<div class="st" data-st="${a}">
      <div class="st-h"><h2>${esc(surahName(s))} <span class="muted">${num(s)}:${num(a)}</span></h2>
        <div class="row gap-s"><button class="icon-btn" data-act="prev" ${a > 1 ? '' : 'disabled'} aria-label="${L('الآية السابقة', 'Previous verse', 'Verset précédent')}">${icon('chevR')}</button><button class="icon-btn" data-act="next" ${a < verses.length ? '' : 'disabled'} aria-label="${L('الآية التالية', 'Next verse', 'Verset suivant')}">${icon('chevL')}</button></div></div>
      ${w ? wordHTML(a, activeWord.j, w) : ''}
      <p class="q sm st-ar">${verseHTML(v.t, a)}</p>
      <div class="row wrap gap-s mt-s">
        <button class="btn sm teal" data-act="play">${icon('headphones')} ${tr("استمع")}</button>
        ${a < verses.length ? `<button class="btn sm ghost" data-act="playfrom">${icon('play')} ${tr("استمع من هنا")}</button>` : ''}
        <button class="btn sm ghost" data-act="bm" aria-pressed="${isBm(s, a)}">${icon('bookmark')} ${isBm(s, a) ? tr("أزل العلامة") : tr("علامة")}</button>
      </div>
      <section class="st-sec"><h3>${L('ترجمة المعاني', 'Translation', 'Traduction')} <span class="tiny muted">${L('بالإنجليزية', 'English', 'anglais')}</span></h3>
        ${en ? `<div class="st-en" lang="en" dir="ltr">${t.map((x) => `<p>${r.hafs.length > 1 ? `<sup class="vn">${x.h}</sup>` : ''}${x.html}</p>`).join('')}${hafsNote(r)}</div>
        ${t.some((x) => x.notes.length) ? `<ol class="st-notes small" lang="en" dir="ltr">${t.flatMap((x) => x.notes.map((n) => `<li id="fn-p${x.h}-${n.n}" value="${n.n}">${n.html}</li>`)).join('')}</ol>` : ''}
        <p class="src mt-s"><a href="${TRANSLATION.url}" target="_blank" rel="noopener">${TRANSLATION.name}</a> · ${TRANSLATION.site}${about ? ` · v${esc(about.version)}` : ''} · <a href="${TRANSLATION.url}/${s}#ayah-${r.hafs[0] || 1}" target="_blank" rel="noopener">${L('أرسل ملاحظة للمترجمين', 'Send a remark to the translators', 'Envoyer une remarque aux traducteurs')}</a></p>` : trHTML(r)}
      </section>
      ${list ? `<section class="st-sec"><h3>${L('معاني الكلمات', 'Word by word', 'Mot à mot')}</h3>
        <div class="st-words">${list.map((x, j) => x.w && !x.more ? `<button class="sw ${x.differs ? 'dif' : ''} ${activeWord?.a === a && activeWord.j === j ? 'on' : ''}" data-w="${a}:${j}"><span class="q">${esc(x.t)}</span><span lang="en" dir="ltr">${x.w.map((y) => esc(y[0])).join(' ')}</span></button>` : '').join('')}</div>
        <p class="src mt-s"><a href="${WORDS.url}" target="_blank" rel="noopener">${WORDS.name}</a>${warsh ? ` · ${L('بحسب رواية حفص', 'following the Hafs reading', 'selon la lecture Hafs')}` : ''}</p></section>` : ''}
      <details class="st-sec st-taf" ${lang === 'ar' ? 'open' : ''}><summary><h3>${L('التفسير الميسر', 'Tafsir al-Muyassar', 'Tafsir al-Muyassar')} <span class="tiny muted">${L('بالعربية', 'in Arabic', 'en arabe')}</span></h3></summary><div data-taf><p class="small muted">${tr("جارٍ تحميل التفسير…")}</p></div></details>
      <section class="st-sec"><h3>${tr("ملاحظاتك")}</h3>
        ${notes.length ? `<div class="stack mt-s">${notes.map((n) => `<div class="personal small"><span class="tiny muted">${NOTE_CATS.find((c) => c[0] === n.cat)?.[1] || ''}</span><br>${n.word ? `<b class="q" style="font-size:1.1rem">${esc(n.word)}</b>: ` : ''}<span dir="auto">${esc(n.text).replace(/\n/g, '<br>')}</span>${checklist(n)}</div>`).join('')}</div>` : ''}
        <div class="st-form mt-s">
          <div class="chips" role="radiogroup" aria-label="${tr("نوع الملاحظة")}">${NOTE_CATS.filter((c) => ['reflection', 'meaning', 'benefit', 'similar', 'difficult'].includes(c[0])).map(([k, l]) => `<button class="chip" role="radio" aria-checked="${(drafts.get(a)?.cat || 'reflection') === k}" data-cat="${k}">${l}</button>`).join('')}</div>
          <textarea class="mt-s" data-note dir="auto" rows="3" placeholder="${L('ما الذي استوقفك في هذه الآية؟', 'What stays with you from this verse?', 'Qu’est-ce qui vous marque dans ce verset ?')}" aria-label="${tr("الملاحظة")}">${esc(drafts.get(a)?.text || '')}</textarea>
          ${editorHTML()}
          <div class="row between gap mt-s"><a class="small" href="#/notebook">${L('افتح الدفتر', 'Open the notebook', 'Ouvrir le carnet')}</a><button class="btn sm primary" data-act="note-save">${tr("حفظ")}</button></div>
        </div></section>
      <details class="st-sec"><summary><h3>${tr("الحفظ")} <span class="pill"><span class="dot-s st-${stc}"></span>${STATUS[stc].label}</span></h3></summary>
        <div class="row wrap gap-s mt-s"><span class="pill">${tr("الصفحة")} ${num(v.p)}</span><span class="pill">${tr("الجزء")} ${num(v.j)}</span></div>
        <div class="row wrap gap-s mt-s"><button class="btn sm ghost" data-act="map">${icon('map')} ${tr("خريطة معنى الآية")}</button>${workshopButton(true).replace('data-workshop', 'data-act="workshop"')}<button class="btn sm ghost" data-act="dl">${icon('download')} ${tr("نزّل MP")}3</button></div>
        ${stc ? `<p class="small muted mt-s">${tr("هذه الآية ضمن محفوظك؛ تجدها في")} <a href="#/review">${tr("المراجعة")}</a>.</p>` : `<div class="row wrap gap-s mt-s"><button class="btn sm primary" data-act="memo">${icon('sparkle')} ${tr("احفظ من هنا الآن")}</button><button class="btn sm ghost" data-act="start">${tr("اجعلها بداية خطتي")}</button><button class="btn sm ghost" data-act="prior">${tr("أحفظها مسبقاً")}</button></div>`}
      </details>
    </div>`;
  }
  async function fillTafsir(el, a) {
    const box = el.querySelector('[data-taf]'); if (!box) return;
    try { const [g] = await tafsirGroups(riwaya, s, a, a); box.innerHTML = `<p class="src">${TAFSIR_SRC}</p><div class="mt-s">${tafsirHTML(g, riwaya)}</div>`; }
    catch { box.textContent = `${tr("التفسير غير متاح حالياً. أعد فتح الآية عند الاتصال")}.`; }
  }
  let getTasks = () => [];
  async function mountStudy(el, a) {
    el.innerHTML = await studyHTML(a);
    getTasks = mountTasks(el);
    fillTafsir(el, a);
  }

  let sheetOpen = null;
  async function showStudy(a, { open = true } = {}) {
    cur = a;
    root.querySelectorAll('.vs.cur').forEach((x) => x.classList.remove('cur'));
    root.querySelectorAll('.rd-row.on').forEach((x) => x.classList.remove('on'));
    root.querySelector('#v-' + a)?.classList.add('cur');
    root.querySelector('#v-' + a)?.closest('.rd-row')?.classList.add('on');
    const side = root.querySelector('[data-side]');
    if (wide()) { if (side) { side.hidden = false; await mountStudy(side, a); } return; }
    if (!open) return;
    if (sheetOpen) { await mountStudy(sheetOpen, a); return; }
    const sh = sheet('<div data-sheet-st></div>', { label: `${tr("الآية")} ${a}`, wide: true, onClose: () => { sheetOpen = null; } });
    sheetOpen = sh.el.querySelector('[data-sheet-st]');
    sh.el.addEventListener('click', (e) => act(e, sh.close));
    sh.el.addEventListener('input', onInput);
    await mountStudy(sheetOpen, a);
  }
  const studyEl = () => (wide() ? root.querySelector('[data-side]') : sheetOpen);

  // ---------- page ----------
  const listenLabel = () => (player.state === 'loading' ? `${icon('headphones')} <span>${tr("جارٍ التحميل…")}</span>` : player.state === 'playing' ? `${icon('pause')} <span>${tr("إيقاف مؤقت")}</span>` : player.state === 'paused' ? `${icon('play')} <span>${tr("متابعة")}</span>` : `${icon('headphones')} <span>${tr("استمع")}</span>`);
  async function paint() {
    const names = about?.names?.[s - 1] || (await loadAbout().then((x) => x.names[s - 1]).catch(() => ''));
    const translating = prefs.mode !== 'mushaf';
    root.innerHTML = `<div class="rd" data-mode="${prefs.mode}">
      <div class="rd-bar">
        <div class="rd-nav row gap-s">
          <a class="icon-btn rd-list" href="#/mushaf" aria-label="${tr("السور")}" title="${tr("السور")}">${icon('book')}</a>
          ${s > 1 ? `<a class="icon-btn" href="#/mushaf/${s - 1}" aria-label="${tr("السورة السابقة")}">${icon('chevR')}</a>` : ''}
          <select data-goto aria-label="${tr("السورة")}">${meta.surahs.map((x) => `<option value="${x.n}" ${x.n === s ? 'selected' : ''}>${x.n}. ${esc(surahName(x.n))}</option>`).join('')}</select>
          ${s < 114 ? `<a class="icon-btn" href="#/mushaf/${s + 1}" aria-label="${tr("السورة التالية")}">${icon('chevL')}</a>` : ''}
        </div>
        <div class="seg rd-modes" role="group" aria-label="${L('طريقة العرض', 'Reading view', 'Affichage')}">${MODES.map(([k, l, d]) => `<button aria-pressed="${prefs.mode === k}" data-mode="${k}" title="${d}">${l}</button>`).join('')}</div>
        <div class="rd-tools row gap-s">
          <button class="btn sm ghost" data-playsurah>${listenLabel()}</button>
          <button class="icon-btn" data-display aria-label="${L('حجم الخط والعرض', 'Text size and display', 'Taille du texte et affichage')}" title="${L('حجم الخط والعرض', 'Text size and display', 'Taille du texte et affichage')}"><b class="aa">Aa</b></button>
          <button class="icon-btn ${prefs.focus ? 'on' : ''}" data-focus aria-pressed="${prefs.focus}" aria-label="${L('وضع التركيز', 'Focus mode', 'Mode concentration')}" title="${L('وضع التركيز (F)', 'Focus mode (F)', 'Mode concentration (F)')}">${icon('eye')}</button>
        </div>
      </div>
      <header class="rd-head">
        ${cartouche(`<h1 lang="ar">سورة ${esc(info.ar)}</h1>`, 'wide')}
        <p class="rd-name" lang="en" dir="ltr">${esc(info.en)}${names ? ` · <span>${esc(names)}</span>` : ''}</p>
        <p class="small muted">${tr(info.type)} · ${versesWord(verses.length)} · ${tr("الصفحات")} ${num(pg[0])}${pg[1] !== pg[0] ? '–' + num(pg[1]) : ''} · ${tr("الجزء")} ${num(juzOf(riwaya, s, 1))} · ${RIWAYA[riwaya]}</p>
        <div class="row wrap gap-s rd-chips"><button class="btn sm teal" data-map>${icon('map')} ${tr("خريطة المعاني")}</button>${workshopButton(true)}${prefs.mode === 'mushaf' ? `<button class="btn sm ${showTafsir ? 'teal' : 'ghost'}" data-taf aria-pressed="${showTafsir}">${icon('book')} ${tr("التفسير")}</button>` : ''}<button class="btn sm ghost" data-dl>${icon('download')} ${tr("نزّل MP")}3</button></div>
        ${translating ? `<p class="rd-note small">${icon('info')}<span>${L('الترجمة نقلٌ لمعاني القرآن وليست قرآناً. مرّر على أي كلمة أو اضغطها لترى معناها.', 'A translation carries the meanings of the Quran; it is not the Quran itself. Point at or tap any Arabic word to see its meaning.', 'Une traduction rend les sens du Coran ; elle n’est pas le Coran. Survolez ou touchez un mot arabe pour voir son sens.')}${warsh ? ` ${L('الترجمة ومعاني الكلمات مبنية على رواية حفص؛ والكلمات التي تخالف فيها ورشٌ حفصاً في الحروف أو الحركات معلَّمة بخط منقط.', 'The translation and word meanings follow the Hafs reading; words that Warsh reads with other letters or vowels are marked with a dotted line.', 'La traduction et le sens des mots suivent la lecture Hafs ; les mots que Warsh lit avec d’autres lettres ou voyelles sont soulignés en pointillé.')}` : ''}</span></p>` : ''}
      </header>
      <div class="rd-body"><div class="rd-text" data-text><div class="loading"><i></i></div></div><aside class="rd-side" data-side aria-label="${L('دراسة الآية', 'Study this verse', 'Étudier le verset')}" hidden></aside></div>
      <footer class="rd-src small muted">${translating ? `<p>${L('ترجمة المعاني', 'Translation', 'Traduction')}: <a href="${TRANSLATION.url}" target="_blank" rel="noopener">${TRANSLATION.name}</a>, ${TRANSLATION.site}${about ? ` (v${esc(about.version)})` : ''}. ${L('معاني الكلمات', 'Word meanings', 'Sens des mots')}: <a href="${WORDS.url}" target="_blank" rel="noopener">${WORDS.name}</a>.</p>` : ''}<p>${tr("نص مجمع الملك فهد")}</p></footer>
      <div class="rd-player lapis" data-player hidden></div>
    </div>`;
    root.querySelector('[data-text]').innerHTML = await textHTML();
    applyFocus();
    if (wide()) showStudy(cur, { open: false });
    playerBar();
  }
  async function repaintText() {
    const keep = root.querySelector('#v-' + cur)?.getBoundingClientRect().top;
    root.querySelector('.rd').dataset.mode = prefs.mode;
    root.querySelectorAll('[data-mode]').forEach((b) => b.tagName === 'BUTTON' && b.setAttribute('aria-pressed', b.dataset.mode === prefs.mode));
    await paint();
    const el = root.querySelector('#v-' + cur);
    if (el && keep !== undefined) scrollTo({ top: scrollY + el.getBoundingClientRect().top - keep });
  }

  function applyFocus() {
    document.documentElement.classList.toggle('rd-focus', !!prefs.focus);
    const b = root.querySelector('[data-focus]'); if (b) { b.classList.toggle('on', !!prefs.focus); b.setAttribute('aria-pressed', !!prefs.focus); }
  }
  function displaySheet() {
    sheet(`<h2 class="sheet-title">${L('حجم الخط والعرض', 'Text size and display', 'Taille du texte et affichage')}</h2>
      <label class="field"><span>${tr("حجم خط المصحف")}</span><input type="range" min="0.8" max="1.8" step="0.05" value="${st.quranSize}" data-q></label>
      <label class="field mt"><span>${L('حجم الترجمة', 'Translation size', 'Taille de la traduction')}</span><input type="range" min="0.85" max="1.5" step="0.05" value="${prefs.en}" data-e></label>
      <label class="check mt"><input type="checkbox" data-tl ${prefs.translit ? 'checked' : ''} ${warsh ? 'disabled' : ''}><span class="box"></span><span>${L('النطق بالحروف اللاتينية تحت الكلمات', 'Show transliteration under the words', 'Afficher la translittération sous les mots')}${warsh ? ` <span class="tiny muted">(${L('غير متاح لورش لأنه مبني على نطق حفص', 'not for Warsh: it follows the Hafs pronunciation', 'pas pour Warsh : elle suit la prononciation Hafs')})</span>` : ''}</span></label>
      <h3 class="mt">${L('اختصارات لوحة المفاتيح', 'Keyboard shortcuts', 'Raccourcis clavier')}</h3>
      <dl class="keys small mt-s">${[['J / K', L('الآية التالية / السابقة', 'Next / previous verse', 'Verset suivant / précédent')], ['P', L('استمع أو أوقف', 'Play or pause', 'Lecture ou pause')], ['B', tr("علامة")], ['N', L('اكتب ملاحظة', 'Write a note', 'Écrire une note')], ['1 – 4', L('طريقة العرض', 'Reading view', 'Affichage')], ['F', L('وضع التركيز', 'Focus mode', 'Mode concentration')]].map(([k, d]) => `<dt><kbd>${k}</kbd></dt><dd>${d}</dd>`).join('')}</dl>`, {
      label: L('حجم الخط والعرض', 'Text size and display', 'Taille du texte et affichage'),
      onMount: (el) => {
        el.oninput = (e) => {
          if (e.target.matches('[data-q]')) document.documentElement.style.setProperty('--qsize', e.target.value);
          if (e.target.matches('[data-e]')) { prefs.en = +e.target.value; document.documentElement.style.setProperty('--ensize', prefs.en); savePrefs(); }
        };
        el.onchange = (e) => {
          if (e.target.matches('[data-q]')) saveSettings({ quranSize: +e.target.value });
          if (e.target.matches('[data-tl]')) { prefs.translit = e.target.checked; savePrefs(); if (prefs.mode === 'words') repaintText(); }
        };
      },
    });
  }

  // ---------- listening ----------
  function playerBar() {
    const bar = root.querySelector('[data-player]'); if (!bar) return;
    const on = player.state !== 'idle' && player.opts?.s === s;
    bar.hidden = !on;
    document.documentElement.classList.toggle('rd-playing', on);
    if (!on) return;
    const going = player.state === 'playing' || player.state === 'loading', bad = player.state === 'error' || player.state === 'offline';
    const at = document.activeElement, held = bar.contains(at) && ['data-pp', 'data-speed', 'data-rep'].find((k) => at.hasAttribute(k)); // repainting must not lose the keyboard's place
    const REP = [['off', L('بلا تكرار', 'No repeat', 'Sans répétition')], ['verse', L('هذه الآية', 'This verse', 'Ce verset')], ['surah', L('السورة', 'Surah', 'Sourate')]];
    bar.innerHTML = `<div class="rd-now"><button class="play-btn" data-pp data-state="${player.state}" aria-label="${going ? tr("إيقاف مؤقت") : tr("متابعة")}">${icon(going ? 'pause' : 'play')}</button>
      <span class="grow"><b>${esc(surahName(s))} · ${L('الآية', 'Verse', 'Verset')} ${num(player.cur?.a || cur)}</b><span class="tiny">${player.state === 'loading' ? tr("جارٍ التحميل…") : bad ? L('تعذّر التشغيل. تحقّق من الاتصال', 'Could not play. Check the connection', 'Lecture impossible. Vérifiez la connexion') : esc(player.opts.rec.name.split(' — ')[0])}</span></span>
      <button class="rd-speed" dir="ltr" data-speed aria-label="${L('سرعة التلاوة', 'Recitation speed', 'Vitesse de récitation')} ${rate()}×">${rate()}×</button>
      <button class="icon-btn" data-stop aria-label="${L('إيقاف', 'Stop', 'Arrêter')}">${icon('x')}</button></div>
      <div class="rep-seg" role="group" aria-label="${L('التكرار', 'Repeat', 'Répétition')}">${icon('repeat')}${REP.map(([k, l]) => `<button data-rep="${k}" aria-pressed="${repeat === k}">${l}</button>`).join('')}</div>`;
    if (held) bar.querySelector(held === 'data-rep' ? '[data-rep][aria-pressed=true]' : `[${held}]`)?.focus({ preventScroll: true });
  }
  let lastScroll = 0;
  const follow = (a) => {
    if (Date.now() - lastScroll < 4000) return; // the reader is looking elsewhere
    const el = root.querySelector('#v-' + a); if (!el) return;
    const r = el.getBoundingClientRect();
    if (r.top < 90 || r.bottom > innerHeight - 220) { auto = true; el.scrollIntoView({ block: 'center', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); }
  };
  let auto = false;

  // ---------- actions ----------
  async function act(e, close) {
    const b = e.target.closest('[data-act],[data-cat],[data-w],[data-fn]');
    if (!b) return false;
    if (b.dataset.cat) {
      const d = { ...(drafts.get(cur) || {}), cat: b.dataset.cat }; drafts.set(cur, d);
      b.parentElement.querySelectorAll('[data-cat]').forEach((x) => x.setAttribute('aria-checked', x === b));
      return true;
    }
    if (b.dataset.fn) {
      const box = b.closest('.rd-pv, .rd-en, .rd-bas'); if (!box && !b.dataset.fn.startsWith('p')) return true;
      const [h, n] = b.dataset.fn.split(':');
      const id = `fn-${h}-${n}`, old = document.getElementById(id);
      if (b.dataset.fn.startsWith('p')) { const li = studyEl()?.querySelector('#' + CSS.escape(id)); li?.scrollIntoView({ block: 'nearest' }); li?.classList.add('flash'); setTimeout(() => li?.classList.remove('flash'), 1600); return true; }
      if (old) { old.remove(); return true; }
      const entry = h === 'b' ? basmalaEn : en?.[+h - 1];
      const note = entry && translationHTML(entry, h).notes.find((x) => x.n === n);
      if (note) box.insertAdjacentHTML(box.matches('.rd-pv') ? 'beforeend' : 'afterend', `<span class="fn-note small" id="${id}" lang="en" dir="ltr"><b>${n}</b> ${note.html}</span>`);
      return true;
    }
    if (b.dataset.w) {
      const [a, j] = b.dataset.w.split(':').map(Number);
      activeWord = { a, j };
      await showStudy(a);
      studyEl()?.querySelector('.wd')?.scrollIntoView({ block: 'nearest' });
      return true;
    }
    const a = cur, x = b.dataset.act;
    if (x === 'word-close') { activeWord = null; return showStudy(a), true; }
    if (x === 'prev' || x === 'next') { activeWord = null; await go2(a + (x === 'next' ? 1 : -1)); return true; }
    if (x === 'play') playVerses([a]);
    if (x === 'playfrom') { close?.(); playFrom(a); }
    if (x === 'bm') { await toggleBm(s, a); root.querySelector('#v-' + a)?.classList.toggle('bm', isBm(s, a)); showStudy(a, { open: false }); if (sheetOpen) mountStudy(sheetOpen, a); }
    if (x === 'map') { close?.(); showMap(a, true); }
    if (x === 'workshop') { close?.(); practice(a); }
    if (x === 'dl') { close?.(); openDownload({ s, a1: a, a2: a }); }
    if (x === 'memo') { close?.(); go(`#/session/from/${s}/${a}`); }
    if (x === 'start') {
      await saveSettings({ startMode: 'custom', start: { s, a }, order: st.order || 'asc' });
      close?.(); toast(`${tr("صارت بداية خطتك")}: ${surahName(s)} ${a}${learningPassage() ? `، ${tr("بعد إتمام جلستك الحالية")}` : ''}`);
    }
    if (x === 'prior') { close?.(); priorSheet(a); }
    if (x === 'word-save') {
      const list = await wordsOf(a), w = list?.[activeWord?.j];
      if (!w?.w) return true;
      const now = new Date().toISOString();
      await put('notes', { id: uid(), riwaya, s, a1: a, a2: a, cat: 'vocab', word: w.t, text: w.w.map((y) => y[0]).join(' '), tasks: [], createdAt: now, updatedAt: now });
      toast(L('حُفظت في كلماتي في الدفتر', 'Saved to your words in the notebook', 'Gardé dans vos mots, dans le carnet'));
      root.querySelectorAll(`[data-w="${a}:${activeWord.j}"]`).forEach((el) => el.classList.add('saved'));
      showStudy(a, { open: false }); if (sheetOpen) mountStudy(sheetOpen, a);
    }
    if (x === 'note-save') {
      const el = studyEl(); if (!el) return true;
      const text = el.querySelector('[data-note]').value.trim(), tasks = getTasks();
      if (!text && !tasks.length) { toast(tr("اكتب الملاحظة أولاً")); el.querySelector('[data-note]').focus(); return true; }
      const now = new Date().toISOString();
      await put('notes', { id: uid(), riwaya, s, a1: a, a2: a, cat: drafts.get(a)?.cat || 'reflection', text, tasks, createdAt: now, updatedAt: now });
      drafts.delete(a);
      toast(tr("حُفظت في الدفتر"));
      await mountStudy(el, a);
    }
    return true;
  }
  function onInput(e) {
    if (e.target.matches('[data-task]')) return toggleTask(e.target);
    if (e.target.matches('[data-note]')) drafts.set(cur, { ...(drafts.get(cur) || {}), text: e.target.value });
  }
  async function go2(a) {
    if (!(a >= 1 && a <= verses.length)) return;
    await showStudy(a, { open: !!sheetOpen });
    const el = root.querySelector('#v-' + a);
    if (el) { const r = el.getBoundingClientRect(); if (r.top < 120 || r.bottom > innerHeight - 40) el.scrollIntoView({ block: 'center' }); }
  }

  function priorSheet(a) {
    const n = verses.length;
    sheet(`<h2 class="sheet-title">${tr("تسجيل محفوظ سابق")}</h2>
      <p class="small muted">${tr("مفيد إن كنت تحفظ من مصحفك الورقي. يُضاف إلى المراجعة بالتدريج، ولا تتكرر الآيات المسجلة من قبل")}.</p>
      <div class="grid halves mt"><label class="field"><span>${tr("من الآية")}</span><input type="number" min="1" max="${n}" value="${a}" data-f></label><label class="field"><span>${tr("إلى الآية")}</span><input type="number" min="1" max="${n}" value="${n}" data-t></label></div>
      <div class="field mt"><span>${tr("قوة الحفظ")}</span><div class="seg" role="group">${[['strong', tr("متين")], ['medium', tr("متوسط")], ['weak', tr("يحتاج مراجعة")]].map(([k, l], i) => `<button aria-pressed="${i === 1}" data-str="${k}">${l}</button>`).join('')}</div></div>
      <div class="row end mt"><button class="btn primary" data-ok>${tr("سجّل")}</button></div>`, {
      label: tr("تسجيل محفوظ سابق"),
      onMount: (el, close) => {
        let str = 'medium';
        el.onclick = async (e) => {
          const sb = e.target.closest('[data-str]');
          if (sb) { str = sb.dataset.str; el.querySelectorAll('[data-str]').forEach((x) => x.setAttribute('aria-pressed', x === sb)); }
          if (e.target.closest('[data-ok]')) {
            const f = +el.querySelector('[data-f]').value, t = +el.querySelector('[data-t]').value;
            if (!(f >= 1 && t <= n && f <= t)) return toast(`${tr("أدخل مدى صحيحاً بين 1 و")}${n}`);
            const k = await addPrior(riwaya, [[s, f, t]], str);
            close(); toast(k ? tr("سُجّل في محفوظك") : tr("هذه الآيات مسجلة من قبل")); paint();
          }
        };
      },
    });
  }

  // ---------- word hint on hover ----------
  const tip = document.createElement('div');
  tip.className = 'wtip'; tip.hidden = true; tip.setAttribute('role', 'tooltip'); tip.dir = 'ltr'; tip.lang = 'en';
  document.body.append(tip);
  let tipFor = null;
  async function hint(el) {
    tipFor = el;
    const [a, j] = el.dataset.w.split(':').map(Number);
    const x = (await wordsOf(a))?.[j];
    if (tipFor !== el || !x?.w) return;
    tip.innerHTML = `<b>${x.w.map((w) => esc(w[0])).join(' ')}</b>${!warsh ? `<i>${x.w.map((w) => esc(w[1])).join(' ')}</i>` : ''}${x.differs ? `<small>${L('تخالف فيها ورشٌ حفصاً', 'Warsh reads it otherwise', 'Warsh le lit autrement')}</small>` : ''}`;
    tip.hidden = false;
    const r = el.getBoundingClientRect(), t = tip.getBoundingClientRect();
    tip.style.left = `${Math.max(8, Math.min(innerWidth - t.width - 8, r.left + r.width / 2 - t.width / 2))}px`;
    tip.style.top = `${r.top - t.height - 8 < 8 ? r.bottom + 8 : r.top - t.height - 8}px`;
  }
  const unhint = () => { tipFor = null; tip.hidden = true; };
  root.addEventListener('pointerover', (e) => { if (!finePointer.matches || prefs.mode === 'words') return; const w = e.target.closest('.rd-ar [data-w]'); if (w) hint(w); else if (tipFor) unhint(); });
  root.addEventListener('pointerleave', unhint);

  // ---------- events ----------
  root.onclick = async (e) => {
    if (await act(e)) return;
    const t = e.target;
    const mode = t.closest('button[data-mode]');
    if (mode) { prefs.mode = mode.dataset.mode; savePrefs(); return repaintText(); }
    if (t.closest('[data-workshop]')) return practice(cur);
    if (t.closest('[data-map]')) return showMap(cur);
    if (t.closest('[data-dl]')) return openDownload({ s });
    if (t.closest('[data-taf]')) { showTafsir = !showTafsir; return repaintText(); }
    if (t.closest('[data-display]')) return displaySheet();
    if (t.closest('[data-focus]')) { prefs.focus = !prefs.focus; savePrefs(); applyFocus(); if (wide()) showStudy(cur, { open: false }); else root.querySelector('[data-side]').hidden = true; return; }
    if (t.closest('[data-pp]')) return player.toggle();
    if (t.closest('[data-stop]')) return player.stop();
    const rp = t.closest('[data-rep]'); if (rp) { repeat = rp.dataset.rep; player.setHold(repeat === 'verse'); return playerBar(); }
    if (t.closest('[data-speed]')) { prefs.rate = SPEEDS[(SPEEDS.indexOf(rate()) + 1) % SPEEDS.length]; savePrefs(); player.setRate(prefs.rate); return playerBar(); }
    const p = t.closest('[data-play]');
    if (p) return playVerses(rowOf(+p.dataset.play)?.verses || [+p.dataset.play]);
    if (t.closest('[data-playsurah]')) {
      if (player.state === 'playing' || player.state === 'loading') return player.pause();
      if (player.state === 'paused' && player.opts?.s === s) return player.resume();
      return playFrom(cur);
    }
    const v = t.closest('[data-v]');
    if (v && !t.closest('.qw.hid')) { activeWord = null; showStudy(+v.dataset.v); }
  };
  root.onchange = (e) => { if (e.target.matches('[data-goto]')) go(`#/mushaf/${e.target.value}`); };
  root.oninput = onInput;
  root.onkeydown = (e) => {
    const v = e.target.closest?.('[data-v],[data-w]');
    if (v && (e.key === 'Enter' || e.key === ' ') && !e.target.matches('button')) { e.preventDefault(); v.click(); }
  };
  const onKey = (e) => {
    if (e.ctrlKey || e.metaKey || e.altKey || document.querySelector('.sheet-back') || e.target.closest?.('input,textarea,select,[contenteditable]')) return;
    const k = e.key.toLowerCase();
    if (k === 'j') go2(cur + 1);
    else if (k === 'k') go2(cur - 1);
    else if (k === 'p') { if (player.state === 'idle' || player.opts?.s !== s) playFrom(cur); else player.toggle(); }
    else if (k === 'b') act({ target: Object.assign(document.createElement('button'), { dataset: { act: 'bm' } }) });
    else if (k === 'n') { showStudy(cur).then(() => studyEl()?.querySelector('[data-note]')?.focus()); }
    else if (k === 'f') root.querySelector('[data-focus]')?.click();
    else if (k === 'escape' && prefs.focus) root.querySelector('[data-focus]')?.click();
    else if (/^[1-4]$/.test(k)) { prefs.mode = MODES[+k - 1][0]; savePrefs(); repaintText(); }
    else return;
    e.preventDefault();
  };
  document.addEventListener('keydown', onKey);
  document.documentElement.style.setProperty('--ensize', prefs.en);
  document.body.classList.add('reading');

  await paint();
  if (focusA) setTimeout(() => { const el = root.querySelector('#v-' + focusA); el?.scrollIntoView({ block: 'center' }); el?.classList.add('sel'); setTimeout(() => el?.classList.remove('sel'), 2500); }, 50);

  let heard = player.state;
  const unsub = player.subscribe(() => {
    const pb = root.querySelector('[data-playsurah]'); if (pb && heard !== player.state) pb.innerHTML = listenLabel();
    if (heard !== player.state && player.state === 'error') toast(`${tr("تعذّر تشغيل الصوت. تحقق من الاتصال بالإنترنت")}.`);
    if (heard !== player.state && player.state === 'offline') toast(`${tr("أنت دون اتصال والصوت غير محفوظ على الجهاز")}.`);
    heard = player.state;
    root.querySelectorAll('.vs.sel').forEach((x) => x.classList.remove('sel'));
    if (player.cur && player.opts?.s === s) { root.querySelector('#v-' + player.cur.a)?.classList.add('sel'); follow(player.cur.a); }
    playerBar();
  });
  let timer, initial = true;
  const savePosition = () => {
    if (!root.isConnected || document.querySelector('.sheet-back')) return;
    const verse = [...root.querySelectorAll('[data-v]')].find((el) => el.getBoundingClientRect().bottom > innerHeight * 0.28);
    const a = initial && focusA >= 1 && focusA <= verses.length ? focusA : Number(verse?.dataset.v || 1);
    initial = false;
    const old = state.kv.readPosition;
    if (old?.s !== s || old.a !== a || old.riwaya !== riwaya) setKV('readPosition', { riwaya, s, a });
  };
  const moved = () => { if (auto) auto = false; else lastScroll = Date.now(); unhint(); clearTimeout(timer); timer = setTimeout(savePosition, 700); };
  moved(); lastScroll = 0;
  window.addEventListener('scroll', moved, { passive: true });
  const resized = () => { const side = root.querySelector('[data-side]'); if (!side) return; if (wide()) { if (side.hidden) showStudy(cur, { open: false }); } else side.hidden = true; };
  window.addEventListener('resize', resized);
  return () => {
    clearTimeout(timer); window.removeEventListener('scroll', moved); window.removeEventListener('resize', resized); document.removeEventListener('keydown', onKey);
    unsub(); player.stop(); tip.remove();
    document.body.classList.remove('reading'); document.documentElement.classList.remove('rd-focus', 'rd-playing');
  };
}
