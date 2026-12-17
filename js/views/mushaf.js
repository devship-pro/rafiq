import { tr, lang } from '../locale.js';
// Quran explorer: surahs, juz and bookmarks. A surah opens in the reader (reader.js).
import { getMeta, surahName, count, fold, juzRanges } from '../quran.js';
import { settings, coverage } from '../plan.js';
import { openDownload } from '../download-sheet.js';
import { icon, esc, num, toast, versesWord } from '../ui.js';
import { loadAbout } from '../english.js';
import { bookmarks } from './reader.js';
import { RIWAYA } from '../quran.js';
import { go } from '../main.js';

let listTab = 'surahs', query = '';

export async function render(root, params) {
  if (params[0]) return (await import('./reader.js')).render(root, +params[0], +(params[1] || 0));
  const st = settings();
  const meta = getMeta();
  const cov = coverage(st.riwaya);
  const about = await loadAbout().catch(() => null);
  const memFrac = (n, total) => { const arr = cov.get(n); if (!arr) return 0; let m = 0; for (const x of arr) if (x >= 2) m++; return m / total; };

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
    const f = fold(query);
    const rows = meta.surahs.filter((s) => !f || fold(s.ar).includes(f) || fold(s.en).includes(f) || (about && fold(about.names[s.n - 1]).includes(f)) || String(s.n) === query.trim());
    return rows.length ? `<div class="list">${rows.map((s) => {
      const total = st.riwaya === 'warsh' ? s.w.c : s.h.c;
      const fr = memFrac(s.n, total);
      return `<div class="item-row"><a class="item" href="#/mushaf/${s.n}"><span class="num-badge">${num(s.n)}</span><span class="grow"><b style="font-weight:500;font-family:Amiri,serif;font-size:1.15rem">${esc(surahName(s.n))}</b>${about ? ` <span class="en-name" lang="en" dir="ltr">${lang === 'ar' ? `${esc(s.en)} · ` : ''}${esc(about.names[s.n - 1])}</span>` : ''}<br><span class="meta">${tr(s.type)} · ${versesWord(total)}</span>${fr ? `<div class="bar mt-s" style="height:4px"><i style="width:${fr * 100}%"></i></div>` : ''}</span>${fr >= 1 ? `<span class="pill gold">${tr("محفوظة")}</span>` : fr ? `<span class="tiny muted">${num(fr * 100)}${tr("٪")}</span>` : ''}</a><button class="icon-btn" data-dl="${s.n}" aria-label="${tr("نزّل سورة")} ${esc(surahName(s.n))} ${tr("ملف MP")}3">${icon('download')}</button></div>`;
    }).join('')}</div>` : `<div class="card empty">${icon('search')}<p>${tr("لا توجد سورة بهذا الاسم")}.</p></div>`;
  }

  root.innerHTML = `<div class="page-h"><div><h1>${tr("المصحف")}</h1><p>${RIWAYA[st.riwaya]} · ${tr("نص مجمع الملك فهد")}</p></div><a class="btn sm teal" href="#/downloads">${icon('headphones')} ${tr("تنزيلاتي")}</a></div>
    <div class="row gap wrap mb">
      <input type="search" class="grow" style="min-width:200px" placeholder="${tr("ابحث عن سورة بالاسم أو الرقم…")}" value="${esc(query)}" data-q aria-label="${tr("ابحث عن سورة")}">
      <form class="row gap-s" data-goto style="flex:0 1 auto;max-width:100%"><select data-gs aria-label="${tr("السورة")}" style="flex:0 1 150px;min-width:0">${meta.surahs.map((s) => `<option value="${s.n}">${s.n}. ${esc(surahName(s.n))}</option>`).join('')}</select><input type="number" min="1" value="1" data-ga aria-label="${tr("رقم الآية")}" style="width:80px"><button class="btn" type="submit">${tr("اذهب")}</button></form>
    </div>
    <div class="tabs" role="tablist">${[['surahs', tr("السور")], ['juz', tr("الأجزاء")], ['bm', tr("العلامات")]].map(([k, l]) => `<button role="tab" aria-selected="${listTab === k}" data-tab="${k}">${l}</button>`).join('')}</div>
    <div data-list>${list()}</div>`;
  root.onclick = (e) => { const d = e.target.closest('[data-dl]'); if (d) return openDownload({ s: +d.dataset.dl }); const b = e.target.closest('[data-tab]'); if (b) { listTab = b.dataset.tab; render(root, []); } };
  root.oninput = (e) => { if (e.target.dataset.q !== undefined) { query = e.target.value; if (listTab !== 'surahs') listTab = 'surahs'; root.querySelector('[data-list]').innerHTML = list(); } };
  root.onsubmit = (e) => {
    e.preventDefault();
    const s = +root.querySelector('[data-gs]').value, a = +root.querySelector('[data-ga]').value || 1;
    const n = count(st.riwaya, s);
    if (a < 1 || a > n) return toast(`${tr("سورة")} ${surahName(s)} ${tr("فيها")} ${versesWord(n)} ${tr("فقط")}`);
    go(`#/mushaf/${s}/${a}`);
  };
}
