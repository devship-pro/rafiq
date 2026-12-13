import { tr } from './locale.js';
// Choose where new memorisation starts: a ready-made order, or any surah.
import { getMeta, surahName, count, fold } from './quran.js';
import { STARTS, startId, startPatch, settings, saveSettings, coverage } from './plan.js';
import { movePassage } from './passage.js';
import { icon, esc, num, sheet, toast, versesWord } from './ui.js';

export function openStartPicker(onDone) {
  const st = settings();
  const meta = getMeta();
  const cov = coverage(st.riwaya);
  const cur = startId(st);
  let order = cur === 'custom' ? st.order : 'asc', q = '';
  const left = (s) => { const n = count(st.riwaya, s), c = cov.get(s); let k = n; if (c) for (const x of c) if (x >= 2) k--; return k; };
  const rows = () => {
    const f = fold(q);
    return meta.surahs.filter((s) => !f || fold(s.ar).includes(f) || fold(s.en).includes(f) || String(s.n) === q.trim()).map((s) => {
      const n = count(st.riwaya, s.n), l = left(s.n);
      const on = cur === 'custom' && st.start.s === s.n;
      return `<button class="item" data-surah="${s.n}" ${l ? '' : 'disabled'} ${on ? 'aria-current="true"' : ''}><span class="grow">${num(s.n)}. ${esc(surahName(s.n))}</span><span class="meta">${!l ? tr("محفوظة") : l < n ? `${tr("بقي")} ${versesWord(l)}` : versesWord(n)}</span></button>`;
    }).join('') || `<p class="muted small" style="padding:10px">${tr("لا نتيجة")}</p>`;
  };
  sheet(`<h2 class="sheet-title">${tr("من أين تريد أن تبدأ؟")}</h2>
    <p class="small muted">${tr("لا يتغيّر محفوظك ولا مراجعاتك، ويتخطى التطبيق ما حفظته")}.</p>
    <div class="stack mt" role="group" aria-label="${tr("بدايات جاهزة")}">${STARTS.map((x, i) => `<button class="choice" aria-pressed="${cur === x.id}" data-preset="${x.id}" ${i ? '' : 'autofocus'}><span class="dot"></span><span><b>${x.label}</b><small>${x.desc}</small></span></button>`).join('')}</div>
    <h3 class="mt">${tr("أو اختر سورة")}</h3>
    <div class="row wrap gap-s mt-s"><span class="small muted">${tr("وبعدها أكمل")}</span><div class="seg" role="group" aria-label="${tr("اتجاه الإكمال")}">${[['asc', tr("نحو آخر المصحف")], ['desc', tr("نحو أول المصحف")]].map(([k, l]) => `<button data-dir="${k}" aria-pressed="${order === k}">${l}</button>`).join('')}</div></div>
    <input type="search" class="mt-s" placeholder="${tr("ابحث عن سورة…")}" aria-label="${tr("ابحث عن سورة")}" data-q>
    <div class="surah-pick start-pick mt-s" data-rows>${rows()}</div>`, {
    label: tr("بداية الحفظ"),
    onMount: (el, close) => {
      const save = async (patch, text) => { await saveSettings(patch); close(); toast(text); await movePassage(); onDone?.(); };
      el.addEventListener('input', (e) => { if (e.target.dataset.q !== undefined) { q = e.target.value; el.querySelector('[data-rows]').innerHTML = rows(); } });
      el.addEventListener('click', (e) => {
        const b = e.target.closest('button'); if (!b) return;
        if (b.dataset.dir) { order = b.dataset.dir; el.querySelectorAll('[data-dir]').forEach((x) => x.setAttribute('aria-pressed', x === b)); }
        else if (b.dataset.preset) save(startPatch(b.dataset.preset), `${tr("بداية الحفظ")}: ${STARTS.find((x) => x.id === b.dataset.preset).label}`);
        else if (b.dataset.surah) save({ startMode: 'custom', start: { s: +b.dataset.surah, a: 1 }, order }, `${tr("بداية الحفظ: سورة")} ${surahName(+b.dataset.surah)}`);
      });
    },
  });
}
export const startButton = () => `<button class="btn sm ghost" data-pickstart aria-haspopup="dialog">${icon('book')} ${tr("اختر سورة أخرى")}</button>`;
