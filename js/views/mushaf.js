import { tr, label as L, lang } from '../locale.js';
// Quran explorer: one search box for surahs, places and words in the Quran, then surahs, juz and bookmarks.
// A surah opens in the reader (reader.js).
import { getMeta, surahName, juzRanges } from '../quran.js';
import { settings, coverage } from '../plan.js';
import { openDownload } from '../download-sheet.js';
import { icon, esc, num, versesWord, countWord } from '../ui.js';
import { loadAbout } from '../english.js';
import { bookmarks } from './reader.js';
import { RIWAYA } from '../quran.js';
import { go } from '../main.js';
import { findSurahs, findPlaces, findVerses, juzPlace, isArabic, englishOf } from '../search.js';

let listTab = 'surahs', query = '', sFilter = 0, shown = 30, back = null;
const PAGE = 30;

export async function render(root, params) {
  if (params[0]) return (await import('./reader.js')).render(root, +params[0], +(params[1] || 0));
  const st = settings();
  const meta = getMeta();
  const cov = coverage(st.riwaya);
  const about = await loadAbout().catch(() => null);
  const memFrac = (n, total) => { const arr = cov.get(n); if (!arr) return 0; let m = 0; for (const x of arr) if (x >= 2) m++; return m / total; };
  const enName = (n) => {
    const parts = [lang === 'ar' && meta.surahs[n - 1].en, about?.names[n - 1]].filter(Boolean);
    return parts.length ? ` <span class="en-name" lang="en" dir="ltr">${parts.map(esc).join(' · ')}</span>` : '';
  };

  const surahRow = (s) => {
    const total = st.riwaya === 'warsh' ? s.w.c : s.h.c;
    const fr = memFrac(s.n, total);
    return `<div class="item-row"><a class="item" href="#/mushaf/${s.n}"><span class="num-badge">${num(s.n)}</span><span class="grow"><b class="sname">${esc(surahName(s.n))}</b>${enName(s.n)}<br><span class="meta">${tr(s.type)} · ${versesWord(total)}</span>${fr ? `<div class="bar mt-s" style="height:4px"><i style="width:${fr * 100}%"></i></div>` : ''}</span>${fr >= 1 ? `<span class="pill gold">${tr("محفوظة")}</span>` : fr ? `<span class="tiny muted">${num(fr * 100)}${tr("٪")}</span>` : ''}</a><button class="icon-btn" data-dl="${s.n}" aria-label="${tr("نزّل سورة")} ${esc(surahName(s.n))} ${tr("ملف MP")}3">${icon('download')}</button></div>`;
  };

  function list() {
    if (listTab === 'juz') {
      const jr = juzRanges(st.riwaya);
      return `<div class="juz-grid">${jr.map((j) => {
        let mem = 0; for (const [s, a1, a2] of j.parts) { const arr = cov.get(s); if (arr) for (let a = a1; a <= a2; a++) if (arr[a - 1] >= 2) mem++; }
        const [s, a] = j.parts[0] ? [j.parts[0][0], j.parts[0][1]] : [1, 1];
        return `<a class="juz-cell" href="#/mushaf/${s}/${a}" aria-label="${tr("الجزء")} ${j.j}${tr("، ")}${tr("يبدأ من")} ${surahName(s)} ${a}"><div class="fill" style="height:${(mem / j.total) * 100}%"></div><span>${num(j.j)}</span></a>`;
      }).join('')}</div><p class="tiny muted mt-s">${tr("يمتلئ كل جزء بقدر ما حفظت منه")}.</p>`;
    }
    if (listTab === 'bm') {
      const bm = bookmarks();
      return bm.length ? `<div class="list">${bm.map((b) => `<a class="item" href="#/mushaf/${b.s}/${b.a}">${icon('bookmark', 'gold')}<span class="grow">${esc(surahName(b.s))} — ${tr("الآية")} ${num(b.a)}</span></a>`).join('')}</div>` : `<div class="card empty">${icon('bookmark')}<p>${tr("لا علامات بعد. اضغط على أي آية في المصحف لإضافة علامة")}.</p></div>`;
    }
    return `<div class="list">${meta.surahs.map(surahRow).join('')}</div>`;
  }

  const TRY = lang === 'ar'
    ? ['الكهف', 'رحمة', 'الصبر', '٢:٢٥٥', 'البقرة ٢٥٥', 'صفحة ٥٠', 'جزء ٣٠', 'mercy']
    : lang === 'fr'
      ? ['Al-Kahf', 'Yasin', '2:255', 'page 50', 'juz 30', 'mercy', 'patience', 'رحمة']
      : ['Al-Kahf', 'Yasin', '2:255', 'page 50', 'juz 30', 'mercy', 'patience', 'رحمة'];

  root.innerHTML = `<div class="page-h"><div><h1>${tr("المصحف")}</h1><p>${RIWAYA[st.riwaya]} · ${tr("نص مجمع الملك فهد")}</p></div><a class="btn sm teal" href="#/downloads">${icon('headphones')} ${tr("تنزيلاتي")}</a></div>
    <form class="qs" role="search" data-qs>
      ${icon('search')}
      <input type="search" data-q enterkeyhint="search" autocomplete="off" spellcheck="false" value="${esc(query)}"
        placeholder="${L('كلمة من القرآن، أو سورة، أو ٢:٢٥٥، أو صفحة ٥٠…', 'A word in the Quran, a surah, 2:255, page 50…', 'Un mot du Coran, une sourate, 2:255, page 50…')}"
        aria-label="${L('ابحث في القرآن', 'Search the Quran', 'Rechercher dans le Coran')}">
      <button type="button" class="icon-btn qs-x" data-clear aria-label="${L('امسح البحث', 'Clear the search', 'Effacer la recherche')}" ${query ? '' : 'hidden'}>${icon('x')}</button>
      <kbd class="qs-k" aria-hidden="true">/</kbd>
    </form>
    <div data-empty ${query ? 'hidden' : ''}>
      <div class="qs-try"><span class="tiny muted">${L('جرّب:', 'Try:', 'Essayez :')}</span>${TRY.map((t) => `<button type="button" class="chip sm" data-try="${esc(t)}" ${isArabic(t) ? 'lang="ar" dir="rtl"' : 'dir="ltr"'}>${esc(t)}</button>`).join('')}</div>
      <div class="tabs" role="tablist">${[['surahs', tr("السور")], ['juz', tr("الأجزاء")], ['bm', tr("العلامات")]].map(([k, l]) => `<button role="tab" aria-selected="${listTab === k}" data-tab="${k}">${l}</button>`).join('')}</div>
      <div data-list>${list()}</div>
    </div>
    <div data-results aria-live="polite" ${query ? '' : 'hidden'}></div>`;

  const input = root.querySelector('[data-q]');
  const out = root.querySelector('[data-results]');
  let run = 0, timer = 0, found = null, first = null;

  // ---------- results ----------
  const placeLabel = (p) => {
    if (p.kind === 'verse') return [`${esc(surahName(p.s))} · ${tr("الآية")} ${num(p.a)}`, L('اذهب إلى الآية', 'Go to the verse', 'Aller au verset')];
    if (p.kind === 'page') return [`${L('الصفحة', 'Page', 'Page')} ${num(p.n)}`, `${L('تبدأ من', 'Starts at', 'Commence à')} ${esc(surahName(p.s))} ${num(p.a)}`];
    const j = juzPlace(st.riwaya, p.n);
    return [`${tr("الجزء")} ${num(p.n)}`, j ? `${L('يبدأ من', 'Starts at', 'Commence à')} ${esc(surahName(j.s))} ${num(j.a)}` : ''];
  };
  const placeHref = (p) => { if (p.kind === 'juz') { const j = juzPlace(st.riwaya, p.n); return j ? `#/mushaf/${j.s}/${j.a}` : '#/mushaf'; } return `#/mushaf/${p.s}/${p.a}`; };

  function snippetAr(v, marks) {
    const words = v.t.split(/\s+/).filter(Boolean), set = new Set(marks);
    let from = 0, to = words.length;
    if (words.length > 34) { const f = Math.min(...marks); from = Math.max(0, f - 12); to = Math.min(words.length, from + 30); }
    return `${from ? '… ' : ''}${words.slice(from, to).map((w, j) => set.has(from + j) ? `<mark>${esc(w)}</mark>` : esc(w)).join(' ')}${to < words.length ? ' …' : ''}`;
  }
  function snippetEn(text, marks) {
    let from = 0, to = text.length;
    if (text.length > 320 && !marks.length) { to = text.lastIndexOf(' ', 300); }
    else if (text.length > 320) {
      from = Math.max(0, marks[0][0] - 120); from = from ? text.indexOf(' ', from) + 1 : 0;
      to = Math.min(text.length, from + 300); const sp = text.lastIndexOf(' ', to); if (to < text.length && sp > from) to = sp;
    }
    let html = '', at = from;
    for (const [a, b] of marks) { if (a < at || b > to) continue; html += esc(text.slice(at, a)) + `<mark>${esc(text.slice(a, b))}</mark>`; at = b; }
    return `${from ? '… ' : ''}${html}${esc(text.slice(at, to))}${to < text.length ? ' …' : ''}`;
  }
  const verseCard = (r, en) => {
    const { v } = r;
    const hafsNo = st.riwaya === 'warsh' && en && (v.h.length > 1 || v.h[0] !== v.a) ? ` <span class="tiny muted">${L('بترقيم حفص', 'Hafs numbering', 'numérotation Hafs')} ${v.h.map(num).join('–')}</span>` : '';
    return `<a class="qr" href="#/mushaf/${v.s}/${v.a}" data-go>
      <span class="qr-h"><b>${esc(surahName(v.s))}</b> <span class="pill">${num(v.s)}:${num(v.a)}</span>${hafsNo}</span>
      ${en ? `<span class="qr-en" lang="en" dir="ltr">${snippetEn(r.text, r.marks)}</span><span class="qr-ar sm" lang="ar" dir="rtl">${snippetAr(v, [])}</span>`
           : `<span class="qr-ar" lang="ar" dir="rtl">${snippetAr(v, r.marks)}</span>${lang !== 'ar' && englishOf(v) ? `<span class="qr-en sm" lang="en" dir="ltr">${snippetEn(englishOf(v), [])}</span>` : ''}`}
    </a>`;
  };

  function versesHTML() {
    if (!found) return '';
    const en = found.lang === 'en';
    const all = found.results;
    if (!all.length) return `<div class="card empty mt">${icon('search')}<p>${en
      ? L('لا توجد آية بهذه الكلمات في الترجمة الإنجليزية.', 'No verse has these words in the English translation.', 'Aucun verset n’a ces mots dans la traduction anglaise.')
      : L('لا توجد آية بهذه الكلمات. جرّب كلمة واحدة أو جذرها.', 'No verse has these words. Try one word, or a shorter part of it.', 'Aucun verset n’a ces mots. Essayez un seul mot, ou une partie plus courte.')}</p></div>`;
    const per = new Map(); for (const r of all) per.set(r.v.s, (per.get(r.v.s) || 0) + 1);
    const list = sFilter ? all.filter((r) => r.v.s === sFilter) : all;
    const exact = list.filter((r) => r.level === 3), other = list.filter((r) => r.level < 3);
    const ordered = [...exact, ...other].slice(0, shown);
    const chips = per.size > 1 ? `<div class="qs-filter">${`<button type="button" class="chip sm${sFilter ? '' : ' on'}" data-sf="0">${L('كل السور', 'All surahs', 'Toutes')} <span class="badge">${num(all.length)}</span></button>`}${[...per].sort((a, b) => b[1] - a[1] || a[0] - b[0]).slice(0, 12).map(([s, n]) => `<button type="button" class="chip sm${sFilter === s ? ' on' : ''}" data-sf="${s}">${esc(surahName(s))} <span class="badge">${num(n)}</span></button>`).join('')}</div>` : '';
    let html = `<p class="qs-count">${versesWord(all.length)} ${L('في', 'in', 'dans')} ${countWord(per.size, tr("سورة واحدة"), L('سورتين', '2 surahs', '2 sourates'), L('سور', 'surahs', 'sourates'), L('سورة', 'surahs', 'sourates'))}${en ? ` · <span class="tiny muted">${L('البحث في ترجمة معاني القرآن، لا في نصه', 'searching the translation of the meanings, not the Arabic text', 'recherche dans la traduction des sens, pas dans le texte arabe')}</span>` : ''}</p>${chips}`;
    let label = '';
    ordered.forEach((r, i) => {
      const l = r.level === 3 ? 'x' : 'o';
      if (l !== label && exact.length && other.length) {
        label = l;
        html += `<h3 class="qs-sub">${l === 'x' ? (en ? L('الكلمات نفسها', 'These exact words', 'Ces mots exacts') : L('الكلمة نفسها', 'The word itself', 'Le mot lui-même')) + ` <span class="badge">${num(exact.length)}</span>`
          : (en ? L('كلمات قريبة منها', 'Related words', 'Mots apparentés') : L('صيغ أخرى ورسم مختلف', 'Other forms and spellings', 'Autres formes et graphies')) + ` <span class="badge">${num(other.length)}</span>`}</h3>`;
      }
      html += verseCard(r, en);
      if (i === 0) first ??= `#/mushaf/${r.v.s}/${r.v.a}`;
    });
    if (list.length > shown) html += `<button type="button" class="btn mt wide" data-more>${L('أظهر المزيد', 'Show more', 'Afficher plus')} <span class="tiny muted">(${num(list.length - shown)})</span></button>`;
    return html;
  }

  async function search(fresh) {
    const q = query.trim();
    const me = ++run;
    root.querySelector('[data-empty]').hidden = !!q;
    root.querySelector('[data-clear]').hidden = !query;
    out.hidden = !q;
    if (!q) { out.innerHTML = ''; return; }
    if (fresh) { sFilter = 0; shown = PAGE; found = null; }
    first = null;
    const [places, surahs] = await Promise.all([findPlaces(q, st.riwaya).catch(() => []), findSurahs(q).catch(() => [])]);
    if (me !== run) return;
    const strong = surahs.filter((s) => s.score >= 40);
    const top = (strong.length ? strong : surahs).slice(0, places.length ? 3 : 6);
    if (places[0]) first = placeHref(places[0]); else if (top[0]?.score >= 50) first = `#/mushaf/${top[0].n}`;
    const fallback = top[0] ? `#/mushaf/${top[0].n}` : null;
    const head = `${places.length ? `<div class="qs-places">${places.map((p) => { const [a, b] = placeLabel(p); return `<a class="qs-place" href="${placeHref(p)}" data-go>${icon(p.kind === 'verse' ? 'book' : p.kind === 'page' ? 'layers' : 'flag')}<span class="grow"><b>${a}</b><span class="tiny muted">${b}</span></span>${icon(lang === 'ar' ? 'chevL' : 'chevR')}</a>`; }).join('')}</div>` : ''}
      ${top.length ? `<h2 class="qs-h">${tr("السور")}</h2><div class="list">${top.map((x) => surahRow(meta.surahs[x.n - 1])).join('')}</div>` : ''}`;
    const wantsVerses = !/^[\d٠-٩۰-۹\s:：.,/\-]+$/.test(q) && !places.length && !(!isArabic(q) && surahs[0]?.score >= 70);
    const verseHead = `<h2 class="qs-h">${L('في الآيات', 'In the verses', 'Dans les versets')}</h2>`;
    if (!wantsVerses) { first ??= fallback; out.innerHTML = head || `<div class="card empty">${icon('search')}<p>${L('لا شيء بهذا الرقم.', 'Nothing has this number.', 'Rien ne porte ce numéro.')}</p></div>`; return; }
    const loading = () => `${head}${verseHead}<div class="qs-load"><span class="tiny muted">${L('أجهّز البحث في القرآن…', 'Getting the Quran ready to search…', 'Préparation de la recherche…')}</span><div class="bar"><i data-prog style="width:2%"></i></div></div>`;
    if (!found) out.innerHTML = loading();
    try {
      const prog = (x) => { const b = out.querySelector('[data-prog]'); if (b) b.style.width = `${Math.round(x * 100)}%`; };
      const res = found || await findVerses(q, st.riwaya, prog, { withEnglish: lang !== 'ar' });
      if (me !== run) return;
      found = res;
      queueMicrotask(() => { first ??= fallback; });
      out.innerHTML = head + (res ? (res.results.length || !top.length ? verseHead + versesHTML() : '') : `<p class="tiny muted mt">${L('اكتب حرفين على الأقل للبحث في الآيات، أو ثلاثة أحرف بالإنجليزية.', 'Type at least two Arabic letters, or three English letters, to search the verses.', 'Tapez au moins deux lettres arabes, ou trois lettres latines, pour chercher dans les versets.')}</p>`);
    } catch {
      if (me !== run) return;
      out.innerHTML = head + verseHead + `<div class="card empty">${icon('wifiOff')}<p>${L('تعذّر تحميل نص القرآن للبحث. تحقّق من الاتصال ثم أعد المحاولة.', 'The Quran text could not be loaded for searching. Check the connection, then try again.', 'Le texte n’a pas pu être chargé pour la recherche. Vérifiez la connexion puis réessayez.')}</p><button type="button" class="btn" data-retry>${L('أعد المحاولة', 'Try again', 'Réessayer')}</button></div>`;
    }
  }

  const restore = () => { if (back != null) { const y = back; back = null; requestAnimationFrame(() => scrollTo(0, y)); } };
  if (query) search(true).then(restore); else restore();

  // ---------- input ----------
  root.oninput = (e) => {
    if (e.target !== input) return;
    query = input.value;
    clearTimeout(timer);
    found = null;
    timer = setTimeout(() => search(true), isArabic(query) ? 220 : 300);
    root.querySelector('[data-clear]').hidden = !query;
    if (!query.trim()) search(true);
  };
  root.onsubmit = (e) => {
    e.preventDefault();
    clearTimeout(timer);
    search(!found).then(() => { if (first) { back = scrollY; go(first); } });
  };
  root.onclick = (e) => {
    const d = e.target.closest('[data-dl]'); if (d) return openDownload({ s: +d.dataset.dl });
    const t = e.target.closest('[data-tab]'); if (t) { listTab = t.dataset.tab; root.querySelectorAll('[data-tab]').forEach((b) => b.setAttribute('aria-selected', b === t)); root.querySelector('[data-list]').innerHTML = list(); return; }
    const tryIt = e.target.closest('[data-try]'); if (tryIt) { input.value = query = tryIt.dataset.try; input.focus(); return search(true); }
    if (e.target.closest('[data-clear]')) { input.value = query = ''; found = null; search(true); input.focus(); return; }
    if (e.target.closest('[data-retry]')) return search(true);
    const sf = e.target.closest('[data-sf]'); if (sf) { sFilter = +sf.dataset.sf; shown = PAGE; return search(false); }
    if (e.target.closest('[data-more]')) { shown += PAGE * 2; return search(false); }
    if (e.target.closest('[data-go], .item')) back = scrollY;
  };
  // "/" or Ctrl+K puts the cursor in the search box
  const key = (e) => {
    if (!root.isConnected) return removeEventListener('keydown', key);
    const typing = /INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName) || document.activeElement?.isContentEditable;
    if ((e.key === '/' && !typing) || ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k')) { e.preventDefault(); input.focus(); input.select(); }
    else if (e.key === 'Escape' && document.activeElement === input && query) { input.value = query = ''; found = null; search(true); }
  };
  removeEventListener('keydown', render.key || (() => {}));
  render.key = key;
  addEventListener('keydown', key);
}
