// Choose a surah, the first and last ayah and a reciter, then get that part as one MP3 file.
import { getMeta, surahName, count } from './quran.js';
import { settings } from './plan.js';
import { RECITERS, reciterOf, rangeInfo, downloadPassage } from './audio.js';
import { library } from './library.js';
import { icon, esc, num, toast, sheet, versesWord, fileSize, clock } from './ui.js';

/** hands a file to the browser, which puts it in the device's downloads */
export function saveFile(file) {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(file);
  a.download = file.name;
  document.body.append(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 120000);
}
export const downloadError = (e) => toast(!navigator.onLine ? 'أنت دون اتصال، والتنزيل يحتاج إلى الإنترنت.' : e?.message === 'format' ? 'الملف الذي وصل غير سليم، فلم يُحفظ. جرّب قارئاً آخر.' : 'تعذّر تنزيل الصوت. تحقق من الاتصال ثم أعد المحاولة.', 'warn');
export const NO_ROOM = 'نُزّل الملف، لكن لا مساحة تكفي لإبقائه داخل التطبيق أيضاً.';

/** one tap: download a range with a reciter and save the file */
export async function downloadNow(riwaya, reciter, s, a1, a2, onProgress) {
  const { file, stored } = await downloadPassage(riwaya, reciter, s, a1, a2, onProgress);
  saveFile(file);
  toast(stored ? `نُزّل ملف «${file.name.slice(0, -4)}»` : NO_ROOM, stored ? 'gold' : 'warn');
  dispatchEvent(new Event('rafiq-downloads'));
  return { file, stored };
}

/** openDownload({s, a1, a2}): a2 defaults to the end of the surah */
export function openDownload({ s = 1, a1 = 1, a2 } = {}) {
  const st = settings(), rw = st.riwaya;
  let n = count(rw, s);
  sheet(`<h2 class="sheet-title">تنزيل ملف MP3</h2>
    <div class="stack">
      <label class="field"><span>السورة</span><select data-s>${getMeta().surahs.map((x) => `<option value="${x.n}" ${x.n === s ? 'selected' : ''}>${x.n}. ${esc(surahName(x.n))}</option>`).join('')}</select></label>
      <div class="grid two-col"><label class="field"><span>من الآية</span><input type="number" inputmode="numeric" min="1" max="${n}" value="${a1}" data-a1></label><label class="field"><span>إلى الآية</span><input type="number" inputmode="numeric" min="1" max="${n}" value="${a2 || n}" data-a2></label></div>
      <button class="chip" data-whole style="justify-self:start"></button>
      <label class="field"><span>القارئ</span><select data-r>${RECITERS[rw].map((r) => `<option value="${r.id}" ${r === reciterOf(rw, st.reciter[rw]) ? 'selected' : ''}>${esc(r.name)}</option>`).join('')}</select></label>
      <p class="small muted" data-info aria-live="polite"></p>
      <div class="bar" data-bar hidden><i style="width:0;animation:none"></i></div>
      <button class="btn primary" data-go>${icon('download')} نزّل</button>
      <div class="row wrap gap-s" data-done hidden><button class="btn sm teal" data-listen>${icon('play')} استمع الآن</button><a class="btn sm ghost" href="#/downloads" data-close>${icon('headphones')} كل تنزيلاتي</a></div>
    </div>`, {
    label: 'تنزيل ملف MP3',
    onMount: (el) => {
      const q = (k) => el.querySelector(`[data-${k}]`);
      let last = null, ask = 0;
      const read = () => ({ s: +q('s').value, a1: parseInt(q('a1').value, 10), a2: parseInt(q('a2').value, 10), r: q('r').value });
      const ok = (v) => v.a1 >= 1 && v.a2 <= n && v.a1 <= v.a2;
      async function show() {
        const v = read(), me = ++ask;
        q('done').hidden = true;
        q('whole').textContent = `السورة كاملة (${versesWord(n)})`;
        q('whole').setAttribute('aria-pressed', v.a1 === 1 && v.a2 === n);
        q('go').disabled = !ok(v);
        if (!ok(v)) { q('info').textContent = `اختر آيات بين 1 و${n}، على أن تكون البداية قبل النهاية.`; return; }
        try {
          const i = await rangeInfo(rw, v.r, v.s, v.a1, v.a2);
          if (me === ask) q('info').textContent = `${versesWord(v.a2 - v.a1 + 1)} · المدة ${clock(i.sec)} · الحجم نحو ${fileSize(i.bytes)}`;
        } catch { if (me === ask) q('info').textContent = `${versesWord(v.a2 - v.a1 + 1)}`; }
      }
      el.addEventListener('input', (e) => {
        if (e.target === q('s')) { n = count(rw, +q('s').value); q('a1').value = 1; q('a2').value = n; q('a1').max = q('a2').max = n; }
        show();
      });
      el.addEventListener('click', async (e) => {
        if (e.target.closest('[data-whole]')) { q('a1').value = 1; q('a2').value = n; return show(); }
        if (e.target.closest('[data-listen]') && last) return library.play([last]);
        if (!e.target.closest('[data-go]')) return;
        const v = read(); if (!ok(v)) return;
        const lock = (on) => { for (const x of el.querySelectorAll('select,input,[data-go],[data-whole]')) x.disabled = on; q('bar').hidden = !on; };
        lock(true);
        q('go').textContent = 'جارٍ التنزيل…';
        try {
          const { stored } = await downloadNow(rw, v.r, v.s, v.a1, v.a2, (f) => { q('bar').firstElementChild.style.width = `${f * 100}%`; q('go').textContent = `جارٍ التنزيل… ${num(f * 100)}٪`; });
          const { listSaved } = await import('./audio.js');
          last = stored && (await listSaved()).find((x) => x.riwaya === rw && x.rec.id === v.r && x.s === v.s && x.a1 === v.a1 && x.a2 === v.a2);
          lock(false); q('done').hidden = !last;
        } catch (err) { lock(false); downloadError(err); }
        q('go').innerHTML = `${icon('download')} نزّل`;
      });
      show();
    },
  });
}
