import { checklist, toggleTask, mountTasks, editorHTML } from '../note-tasks.js';
import { cartouche } from '../ornament.js';
import { tr } from '../locale.js';
// Quran explorer: surahs, juz, bookmarks, reader with tafsir, audio, notes and memorisation status.
import { openWorkshop, workshopButton } from '../workshop.js';
import { openMap, pageParts } from '../memory-map.js';
import { state, setKV, put, del, uid } from '../db.js';
import { getMeta, surahName, loadSurah, count, fold, juzRanges, juzOf, RIWAYA } from '../quran.js';
import { settings, saveSettings, coverage, verseStatus, STATUS, addPrior, learningPassage } from '../plan.js';
import { player } from '../audio.js';
import { openDownload } from '../download-sheet.js';
import { verseHTML, tafsirGroups, tafsirHTML, TAFSIR_SRC, mark } from '../verses.js';
import { icon, esc, num, toast, sheet, confirmSheet, versesWord } from '../ui.js';
import { go } from '../main.js';

let listTab = 'surahs', query = '', showTafsir = false;
const NOTE_CATS = [['similar', tr("متشابهات")], ['meaning', tr("معنى")], ['vocab', tr("كلمة صعبة")], ['benefit', tr("فائدة")], ['reflection', tr("تأمل")], ['difficult', tr("صعبة الحفظ")], ['recitation', tr("تسميع")], ['sheikh', tr("ملاحظة الشيخ")]];

const bookmarks = () => (state.kv.bookmarks || []).filter((b) => b.riwaya === settings().riwaya);
const isBm = (s, a) => bookmarks().some((b) => b.s === s && b.a === a);
async function toggleBm(s, a) {
  const st = settings();
  const all = state.kv.bookmarks || [];
  const has = all.some((b) => b.riwaya === st.riwaya && b.s === s && b.a === a);
  if (has && state.kv.sync) await setKV('_tomb', { ...state.kv._tomb, ['bookmark:' + [st.riwaya,s,a].join(':')]: Date.now() });
  await setKV('bookmarks', has ? all.filter((b) => !(b.riwaya === st.riwaya && b.s === s && b.a === a)) : [...all, { riwaya: st.riwaya, s, a, at: new Date().toISOString() }]);
  toast(has ? tr("أُزيلت العلامة") : tr("أُضيفت علامة"));
}

export async function render(root, params) {
  if (params[0]) return reader(root, +params[0], +(params[1] || 0));
  const st = settings();
  const meta = getMeta();
  const cov = coverage(st.riwaya);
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
    const rows = meta.surahs.filter((s) => !f || fold(s.ar).includes(f) || fold(s.en).includes(f) || String(s.n) === query.trim());
    return rows.length ? `<div class="list">${rows.map((s) => {
      const total = st.riwaya === 'warsh' ? s.w.c : s.h.c;
      const fr = memFrac(s.n, total);
      return `<div class="item-row"><a class="item" href="#/mushaf/${s.n}"><span class="num-badge">${num(s.n)}</span><span class="grow"><b style="font-weight:500;font-family:Amiri,serif;font-size:1.15rem">${esc(surahName(s.n))}</b><br><span class="meta">${tr(s.type)} · ${versesWord(total)}</span>${fr ? `<div class="bar mt-s" style="height:4px"><i style="width:${fr * 100}%"></i></div>` : ''}</span>${fr >= 1 ? `<span class="pill gold">${tr("محفوظة")}</span>` : fr ? `<span class="tiny muted">${num(fr * 100)}${tr("٪")}</span>` : ''}</a><button class="icon-btn" data-dl="${s.n}" aria-label="${tr("نزّل سورة")} ${esc(surahName(s.n))} ${tr("ملف MP")}3">${icon('download')}</button></div>`;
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

async function reader(root, s, focusA) {
  const st = settings();
  const meta = getMeta();
  if (!(s >= 1 && s <= 114)) return go('#/mushaf');
  const verses = await loadSurah(st.riwaya, s);
  const info = meta.surahs[s - 1];
  const pages = pageParts(verses);
  function practice(a) {
    const part = pages.find(x => a >= x.a1 && a <= x.a2) || pages[0];
    player.pause();
    openWorkshop({ ...part, s, riwaya: st.riwaya }, verses, { focus: a });
  }
  function showMap(a, single = false) {
    const part = pages.find(x => a >= x.a1 && a <= x.a2) || pages[0];
    openMap({ ...part, s, riwaya: st.riwaya }, verses, { pages, focus: a, single });
  }
  const groups = showTafsir ? await tafsirGroups(st.riwaya, s, 1, verses.length) : null;
  const notesFor = (a) => [...state.notes.values()].filter((x) => x.riwaya === st.riwaya && x.s === s && a >= x.a1 && a <= x.a2);
  const basmala = s !== 9 && !(s === 1 && st.riwaya === 'hafs');
  const pg = st.riwaya === 'warsh' ? info.w.p : info.h.p;

  const listenLabel = () => (player.state === 'loading' ? `${icon('headphones')} ${tr("جارٍ التحميل…")}` : player.state === 'playing' ? `${icon('pause')} ${tr("إيقاف مؤقت")}` : player.state === 'paused' ? `${icon('play')} ${tr("متابعة")}` : `${icon('headphones')} ${tr("استمع إلى السورة")}`);
  const playFrom = (a) => player.play({ riwaya: st.riwaya, reciter: st.reciter[st.riwaya], s, verses: Array.from({ length: verses.length - a + 1 }, (_, i) => a + i) });
  function paint() {
    const cls = (a) => `vs s${verseStatus(s, a, st.riwaya)} ${isBm(s, a) ? 'bm' : ''}`;
    root.innerHTML = `
      <div class="row between gap mb"><a class="btn sm ghost" href="#/mushaf">${icon('chevR')} ${tr("السور")}</a>
        <div class="row gap-s">${s > 1 ? `<a class="icon-btn" href="#/mushaf/${s - 1}" aria-label="${tr("السورة السابقة")}">${icon('chevR')}</a>` : ''}${s < 114 ? `<a class="icon-btn" href="#/mushaf/${s + 1}" aria-label="${tr("السورة التالية")}">${icon('chevL')}</a>` : ''}</div></div>
      ${cartouche(`<h2>${tr("سورة")} ${esc(surahName(s))}</h2>`, 'wide')}
      <div class="row between wrap gap mb"><p class="small muted">${tr(info.type)} · ${versesWord(verses.length)} · ${tr("الصفحات")} ${num(pg[0])}${pg[1] !== pg[0] ? '–' + num(pg[1]) : ''} · ${tr("الجزء")} ${num(juzOf(st.riwaya, s, 1))}</p>
        <div class="row wrap gap-s"><button class="btn sm teal" data-map>${icon('map')} ${tr("خريطة المعاني")}</button>${workshopButton(true)}<button class="btn sm ${showTafsir ? 'teal' : 'ghost'}" data-taf aria-pressed="${showTafsir}">${icon('book')} ${tr("التفسير")}</button><button class="btn sm ghost" data-playsurah>${listenLabel()}</button><button class="btn sm ghost" data-dl>${icon('download')} ${tr("نزّل MP")}3</button></div></div>
      ${showTafsir ? `<p class="src mb">${TAFSIR_SRC}</p><div class="stack">${groups.map((g) => `<div class="verse-card">${g.verses.map((a) => `<span id="v-${a}" class="${cls(a)} q sm" data-v="${a}" role="button" tabindex="0">${verseHTML(verses[a - 1].t, a)}</span>`).join(' ')}<div class="mt-s">${tafsirHTML(g, st.riwaya)}</div></div>`).join('')}</div>`
        : `<div class="mushaf">${basmala ? '<p class="basmala" style="font-family:Amiri,serif" aria-label="بسم الله الرحمن الرحيم">﷽</p>' : ''}<p class="q">${verses.map((v, i) => `<span id="v-${i + 1}" class="${cls(i + 1)}" data-v="${i + 1}" role="button" tabindex="0">${esc(v.t)} ${mark(i + 1)}</span>`).join(' ')}</p></div>`}
      <div class="row wrap gap mt small muted">${STATUS.slice(1).map((x) => `<span class="row gap-s"><span class="dot-s st-${x.k}"></span>${x.label}</span>`).join('')}</div>`;
  }

  function verseSheet(a) {
    const v = verses[a - 1];
    const stc = verseStatus(s, a, st.riwaya);
    const notes = notesFor(a);
    sheet(`<h2 class="sheet-title">${esc(surahName(s))} — ${tr("الآية")} ${num(a)}</h2>
      <p class="q sm">${verseHTML(v.t, a)}</p>
      <div class="row wrap gap-s mt-s"><span class="pill"><span class="dot-s st-${stc}"></span>${STATUS[stc].label}</span><span class="pill">${tr("الصفحة")} ${num(v.p)}</span><span class="pill">${tr("الجزء")} ${num(v.j)}</span></div>
      <div data-taf class="mt"><p class="small muted">${tr("جارٍ تحميل التفسير…")}</p></div>
      <div class="row wrap gap-s mt">
        <button class="btn sm teal" data-play>${icon('headphones')} ${tr("استمع")}</button>
        ${a < verses.length ? `<button class="btn sm ghost" data-playfrom>${icon('play')} ${tr("استمع من هنا")}</button>` : ''}
        <button class="btn sm ghost" data-map>${icon('map')} ${tr("خريطة معنى الآية")}</button>${workshopButton(true)}
        <button class="btn sm ghost" data-dl>${icon('download')} ${tr("نزّل MP")}3</button>
        <button class="btn sm ghost" data-bm>${icon('bookmark')} ${isBm(s, a) ? tr("أزل العلامة") : tr("علامة")}</button>
        <button class="btn sm ghost" data-note>${icon('pen')} ${tr("ملاحظة")}</button>
      </div>
      ${notes.length ? `<h3 class="mt">${tr("ملاحظاتك")}</h3><div class="stack mt-s">${notes.map((n) => `<div class="personal small"><span class="tiny muted">${NOTE_CATS.find((c) => c[0] === n.cat)?.[1] || ''}</span><br>${n.word ? `<b class="q" style="font-size:1.1rem">${esc(n.word)}</b>: ` : ''}${esc(n.text).replace(/\n/g, '<br>')}${checklist(n)}</div>`).join('')}</div>` : ''}
      <h3 class="mt">${tr("الحفظ")}</h3>
      ${stc ? `<p class="small muted mt-s">${tr("هذه الآية ضمن محفوظك؛ تجدها في")} <a href="#/review">${tr("المراجعة")}</a>.</p>` : `<div class="row wrap gap-s mt-s"><button class="btn sm primary" data-memo>${icon('sparkle')} ${tr("احفظ من هنا الآن")}</button><button class="btn sm ghost" data-start>${tr("اجعلها بداية خطتي")}</button><button class="btn sm ghost" data-prior>${tr("أحفظها مسبقاً")}</button></div>`}`,
    {
      label: `${tr("الآية")} ` + a,
      onMount: async (el, close) => {
        el.oninput=e=>{if(e.target.matches('[data-task]'))toggleTask(e.target);};
        el.onclick = async (e) => {
          const b = e.target.closest('button'); if (!b) return;
          if ('workshop' in b.dataset) { close(); return practice(a); }
          if ('dl' in b.dataset) { close(); return openDownload({ s, a1: a, a2: a }); }
          if ('map' in b.dataset) { close(); return showMap(a, true); }
          if (b.dataset.play !== undefined) player.play({ riwaya: st.riwaya, reciter: st.reciter[st.riwaya], s, verses: [a] });
          if (b.dataset.playfrom !== undefined) { close(); playFrom(a); }
          if (b.dataset.bm !== undefined) { await toggleBm(s, a); close(); paint(); }
          if (b.dataset.note !== undefined) { close(); noteSheet(a); }
          if (b.dataset.memo !== undefined) { close(); go(`#/session/from/${s}/${a}`); }
          if (b.dataset.start !== undefined) {
            await saveSettings({ startMode: 'custom', start: { s, a }, order: st.order || 'asc' });
            close(); toast(`${tr("صارت بداية خطتك")}: ${surahName(s)} ${a}${learningPassage() ? `، ${tr("بعد إتمام جلستك الحالية")}` : ''}`);
          }
          if (b.dataset.prior !== undefined) { close(); priorSheet(a); }
        };
        const taf = el.querySelector('[data-taf]');
        try {
          const [g] = await tafsirGroups(st.riwaya, s, a, a);
          taf.innerHTML = `<p class="src">${TAFSIR_SRC}</p><div class="mt-s">${tafsirHTML(g, st.riwaya)}</div>`;
        } catch {
          taf.textContent = `${tr("التفسير غير متاح حالياً. أعد فتح الآية عند الاتصال")}.`;
        }
      },
    });
  }

  function noteSheet(a) {
    sheet(`<h2 class="sheet-title">${tr("ملاحظة على")} ${esc(surahName(s))} ${num(a)}</h2>
      <div class="chips" role="radiogroup" aria-label="${tr("نوع الملاحظة")}">${NOTE_CATS.filter((c) => c[0] !== 'vocab').map(([k, l], i) => `<button class="chip" role="radio" aria-checked="${i === 0}" data-cat="${k}">${l}</button>`).join('')}</div>
      <label class="field mt"><span>${tr("الملاحظة")}</span><textarea data-t autofocus dir="auto"></textarea></label>
      ${editorHTML()}
      <div class="row end mt"><button class="btn primary" data-save>${tr("حفظ")}</button></div>`, {
      label: tr("ملاحظة"),
      onMount: (el, close) => {
        const getTasks=mountTasks(el);
        let cat = 'meaning';
        el.onclick = async (e) => {
          const c = e.target.closest('[data-cat]');
          if (c) { cat = c.dataset.cat; el.querySelectorAll('[data-cat]').forEach((x) => x.setAttribute('aria-checked', x === c)); }
          if (e.target.closest('[data-save]')) {
            const text = el.querySelector('[data-t]').value.trim();
            const tasks=getTasks();
            if (!text && !tasks.length) return toast(tr("اكتب الملاحظة أولاً"));
            const now = new Date().toISOString();
            await put('notes', { id: uid(), riwaya: st.riwaya, s, a1: a, a2: a, cat, text, tasks, createdAt: now, updatedAt: now });
            close(); toast(tr("حُفظت في الدفتر")); paint();
          }
        };
      },
    });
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
            const k = await addPrior(st.riwaya, [[s, f, t]], str);
            close(); toast(k ? tr("سُجّل في محفوظك") : tr("هذه الآيات مسجلة من قبل")); paint();
          }
        };
      },
    });
  }

  paint();
  if (focusA) setTimeout(() => { const el = root.querySelector('#v-' + focusA); el?.scrollIntoView({ block: 'center' }); el?.classList.add('sel'); setTimeout(() => el?.classList.remove('sel'), 2500); }, 50);

  let heard = player.state;
  const unsub = player.subscribe(() => {
    const pb = root.querySelector('[data-playsurah]'); if (pb && heard !== player.state) pb.innerHTML = listenLabel();
    if (heard !== player.state && player.state === 'error') toast(`${tr("تعذّر تشغيل الصوت. تحقق من الاتصال بالإنترنت")}.`);
    if (heard !== player.state && player.state === 'offline') toast(`${tr("أنت دون اتصال والصوت غير محفوظ على الجهاز")}.`);
    heard = player.state;
    root.querySelectorAll('.vs.sel').forEach((x) => x.classList.remove('sel'));
    if (player.cur) root.querySelector('#v-' + player.cur.a)?.classList.add('sel');
  });
  root.onclick = async (e) => {
    if (e.target.closest('[data-workshop]')) return practice(focusA || 1);
    if (e.target.closest('[data-map]')) return showMap(focusA || 1);
    if (e.target.closest('[data-dl]')) return openDownload({ s });
    if (e.target.closest('[data-taf]')) { showTafsir = !showTafsir; return go(location.hash); }
    if (e.target.closest('[data-playsurah]')) {
      if (player.state === 'playing' || player.state === 'loading') return player.pause();
      if (player.state === 'paused') return player.resume();
      const from = +(root.querySelector('.vs.sel')?.dataset.v || 1);
      return playFrom(from);
    }
    const v = e.target.closest('[data-v]');
    if (v && !e.target.closest('.qw.hid')) verseSheet(+v.dataset.v);
  };
  root.onkeydown = (e) => { const v = e.target.closest?.('[data-v]'); if (v && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); verseSheet(+v.dataset.v); } };
  let timer;
  let initial = true;
  const savePosition = () => {
    if (!root.isConnected || document.querySelector('.sheet-back')) return;
    const verse = [...root.querySelectorAll('[data-v]')].find(el => el.getBoundingClientRect().bottom > innerHeight * .28);
    const a = initial && focusA >= 1 && focusA <= verses.length ? focusA : Number(verse?.dataset.v || 1);
    initial = false;
    const old = state.kv.readPosition;
    if (old?.s !== s || old.a !== a || old.riwaya !== st.riwaya)
      setKV('readPosition', {riwaya: st.riwaya, s, a});
  };
  const moved = () => { clearTimeout(timer); timer = setTimeout(savePosition, 700); };
  moved();
  window.addEventListener('scroll', moved, {passive:true});
  return () => { clearTimeout(timer); window.removeEventListener('scroll', moved); unsub(); player.stop(); };
}
