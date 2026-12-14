import { tr } from '../locale.js';
// The downloaded parts: play them in order or repeated, save the file again, share or delete.
import { library } from '../library.js';
import { listSaved, savedFile, deleteSaved } from '../audio.js';
import { openDownload, saveFile } from '../download-sheet.js';
import { surahName, RIWAYA } from '../quran.js';
import { icon, esc, num, toast, confirmSheet, fileSize, clock, countWord } from '../ui.js';

export const partName = (x) => `${tr("سورة")} ${esc(surahName(x.s))} <bdi dir="ltr">${x.a1 === x.a2 ? num(x.a1) : `${num(x.a1)}–${num(x.a2)}`}</bdi>`;
const MODES = [['next', tr("بالترتيب مرة")], ['all', tr("كرّر الكل")], ['one', tr("كرّر المقطع")]];
const canShare = (() => { try { return !!navigator.canShare?.({ files: [new File([new Uint8Array(1)], 'a.mp3', { type: 'audio/mpeg' })] }); } catch { return false; } })();

export async function render(root) {
  let list = await listSaved(), dragging = false;
  const nowHTML = () => {
    const x = library.cur; if (!x) return '';
    return `<section class="card now mb" aria-label="${tr("المشغّل")}">
      <div class="center"><h2>${partName(x)}</h2><p class="small muted">${esc(x.rec.name.split(' — ')[0])} · ${RIWAYA[x.riwaya]}</p></div>
      <div class="now-line mt" dir="ltr"><span class="tiny muted" data-t>0:00</span><input type="range" min="0" max="1000" value="0" data-seek aria-label="${tr("موضع الاستماع")}"><span class="tiny muted" data-d>${clock(x.sec)}</span></div>
      <div class="now-keys" dir="ltr"><button class="icon-btn" data-prev aria-label="${tr("المقطع السابق")}">${icon('prev')}</button><button class="play-btn" data-toggle></button><button class="icon-btn" data-next aria-label="${tr("المقطع التالي")}">${icon('next')}</button></div>
      <p class="tiny muted center" data-err role="status"></p>
      <div class="row wrap gap mt now-opts">
        <div class="seg" role="group" aria-label="${tr("التكرار")}">${MODES.map(([k, l]) => `<button data-mode="${k}">${l}</button>`).join('')}</div>
        <div class="seg" role="group" aria-label="${tr("سرعة التشغيل")}">${[0.75, 1, 1.25].map((r) => `<button data-rate="${r}">${r === 1 ? tr("عادية") : r < 1 ? tr("أبطأ") : tr("أسرع")}</button>`).join('')}</div>
      </div></section>`;
  };
  function paint() {
    const total = list.reduce((a, x) => a + x.bytes, 0);
    root.innerHTML = `<div class="page-h"><div><h1>${tr("تنزيلاتي")}</h1><p>${list.length ? `${countWord(list.length, tr("مقطع واحد"), tr("مقطعان"), tr("مقاطع"), tr("مقطعاً"))} · ${fileSize(total)}` : tr("استمع إلى ما نزّلته دون اتصال")}</p></div><button class="btn primary" data-new>${icon('download')} ${tr("نزّل مقطعاً")}</button></div>
      <div data-now>${nowHTML()}</div>
      ${list.length ? `<div class="row between gap mb"><h2>${tr("المقاطع")}</h2><button class="btn sm teal" data-all>${icon('play')} ${tr("شغّل الكل")}</button></div>
      <div class="list">${list.map((x, i) => `<div class="item dl-item" data-key="${esc(x.key)}"><button class="dl-play" data-i="${i}"><span class="num-badge" data-ic>${icon('play')}</span><span class="grow"><b>${partName(x)}</b><span class="meta">${esc(x.rec.name.split(' — ')[0])} · ${RIWAYA[x.riwaya].split(' ')[0]}${x.sec ? ` · ${clock(x.sec)}` : ''}${x.bytes ? ` · ${fileSize(x.bytes)}` : ''}</span></span></button>
        ${canShare ? `<button class="icon-btn" data-share="${i}" aria-label="${tr("شارك الملف")}">${icon('share')}</button>` : ''}<button class="icon-btn" data-file="${i}" aria-label="${tr("احفظ ملف MP3 على الجهاز")}">${icon('download')}</button><button class="icon-btn" data-del="${i}" aria-label="${tr("احذف من التطبيق")}">${icon('trash')}</button></div>`).join('')}</div>
      <p class="small muted mt">${tr("يستمر التشغيل عند إطفاء الشاشة أو الانتقال إلى تطبيق آخر، وتتحكم به من شاشة القفل")}.</p>`
        : `<div class="card empty">${icon('headphones')}<h2>${tr("لا تنزيلات بعد")}</h2><p class="muted mt-s">${tr("نزّل سورة كاملة أو الآيات التي تريدها، ثم استمع إليها هنا ولو كانت الشاشة مطفأة")}.</p></div>`}`;
    live();
  }
  let shown;
  function live() {
    const x = library.cur, on = library.state === 'playing' || library.state === 'loading';
    if (shown !== x?.key) { shown = x?.key; root.querySelector('[data-now]').innerHTML = nowHTML(); }
    for (const it of root.querySelectorAll('[data-key]')) { const me = it.dataset.key === x?.key; it.classList.toggle('on', me); it.querySelector('[data-ic]').innerHTML = icon(me && on ? 'pause' : 'play'); }
    if (!x) return;
    const t = root.querySelector('[data-toggle]');
    t.innerHTML = icon(on ? 'pause' : 'play'); t.setAttribute('aria-label', on ? tr("إيقاف مؤقت") : tr("تشغيل"));
    root.querySelector('[data-err]').textContent = library.state === 'error' ? `${tr("تعذّر تشغيل هذا المقطع. احذفه ثم نزّله من جديد")}.` : '';
    root.querySelectorAll('[data-mode]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.mode === library.mode));
    root.querySelectorAll('[data-rate]').forEach((b) => b.setAttribute('aria-pressed', +b.dataset.rate === library.rate));
    time();
  }
  function time() {
    const s = root.querySelector('[data-seek]'); if (!s) return;
    const el = library.el, d = isFinite(el.duration) && el.duration > 0 ? el.duration : library.cur?.sec || 0;
    root.querySelector('[data-d]').textContent = clock(d);
    if (dragging || !d) return;
    root.querySelector('[data-t]').textContent = clock(el.currentTime);
    s.value = (el.currentTime / d) * 1000;
    s.setAttribute('aria-valuetext', clock(el.currentTime));
  }
  const reload = async () => { list = await listSaved(); shown = undefined; if (root.isConnected) paint(); };
  paint();
  const unsub = library.subscribe(live);
  library.el.addEventListener('timeupdate', time);
  addEventListener('rafiq-downloads', reload);

  root.oninput = (e) => { if (e.target.dataset.seek !== undefined) { dragging = true; root.querySelector('[data-t]').textContent = clock((e.target.value / 1000) * (library.el.duration || 0)); } };
  root.onchange = (e) => { if (e.target.dataset.seek !== undefined) { dragging = false; library.seek((e.target.value / 1000) * (library.el.duration || 0)); } };
  root.onclick = async (e) => {
    const b = e.target.closest('button'); if (!b) return;
    const ds = b.dataset, has = (k) => ds[k] !== undefined;
    if (has('new')) return openDownload();
    if (has('all')) return library.play(list, 0);
    if (has('i')) { const x = list[+ds.i]; return x.key === library.cur?.key ? library.toggle() : library.play(list, +ds.i); }
    if (has('toggle')) return library.toggle();
    if (has('next')) return library.next();
    if (has('prev')) return library.prev();
    if (has('mode')) return library.setMode(ds.mode);
    if (has('rate')) return library.setRate(+ds.rate);
    if (has('file')) { const f = await savedFile(list[+ds.file].key).catch(() => null); if (f) { try { return await saveFile(f); } catch {} } return toast(tr("تعذّرت قراءة الملف"), 'warn'); }
    if (has('share')) {
      try { await navigator.share({ files: [await savedFile(list[+ds.share].key)] }); } catch (err) { if (err.name !== 'AbortError') toast(tr("تعذّرت المشاركة من هذا المتصفح"), 'warn'); }
      return;
    }
    if (has('del')) {
      const x = list[+ds.del];
      if (!(await confirmSheet(tr("حذف المقطع؟"), `${tr("سورة")} ${surahName(x.s)} (${x.a1 === x.a2 ? x.a1 : `${x.a1}–${x.a2}`}): ${tr("يُحذف من التطبيق فقط. ملف MP3 الذي حفظته على جهازك يبقى، ولا يتأثر حفظك")}.`, tr("احذف"), true))) return;
      await deleteSaved(x.key); await library.refresh(); reload();
    }
  };
  return () => { unsub(); library.el.removeEventListener('timeupdate', time); removeEventListener('rafiq-downloads', reload); };
}

/** the small player under every other page */
export function mountMini() {
  const bar = document.createElement('div');
  bar.id = 'mini'; bar.hidden = true; bar.setAttribute('role', 'region'); bar.setAttribute('aria-label', tr("مشغّل التنزيلات"));
  document.body.append(bar);
  const paint = () => {
    const x = library.cur, hide = !x || /^#\/(downloads|onboarding)/.test(location.hash);
    bar.hidden = hide; document.documentElement.classList.toggle('has-mini', !hide);
    if (hide) return;
    const on = library.state === 'playing' || library.state === 'loading';
    bar.innerHTML = `<button class="icon-btn on" data-t aria-label="${on ? tr("إيقاف مؤقت") : tr("تشغيل")}">${icon(on ? 'pause' : 'play')}</button><a class="grow" href="#/downloads"><b>${partName(x)}</b><span class="tiny muted">${esc(x.rec.name.split(' — ')[0])}</span></a><button class="icon-btn" data-x aria-label="${tr("أغلق المشغّل")}">${icon('x')}</button>`;
  };
  bar.onclick = (e) => { if (e.target.closest('[data-t]')) library.toggle(); else if (e.target.closest('[data-x]')) library.close(); };
  library.subscribe(paint);
  addEventListener('hashchange', paint);
}
