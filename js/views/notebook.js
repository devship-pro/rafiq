import { checklist, tasksOf, toggleTask, mountTasks, editorHTML } from '../note-tasks.js';
import { tr, label } from '../locale.js';
// Personal notebook (دفتر التدبر): private notes, clearly separate from authoritative tafsir.
import { state, put, del, uid } from '../db.js';
import { openWorkshop } from '../workshop.js';
import { loadSurah, getMeta, surahName, count, fold } from '../quran.js';
import { settings } from '../plan.js';
import { icon, esc, num, toast, sheet, confirmSheet, dateLabel , countWord } from '../ui.js';

export const CATS = [
  { k: 'similar', label: tr("دفتر المتشابهات") },
  { k: 'meaning', label: tr("معاني الآيات") },
  { k: 'vocab', label: tr("الكلمات الصعبة") },
  { k: 'benefit', label: tr("الفوائد والهدايات") },
  { k: 'reflection', label: tr("تأملاتي") },
  { k: 'difficult', label: tr("آيات يصعب حفظها") },
  { k: 'recitation', label: tr("ملاحظات التسميع") },
  { k: 'sheikh', label: tr("ملاحظات الشيخ") },
];
const F = { mode: 'all', q: '', cat: '', s: '', from: '', to: '' };

export async function render(root) {
  const st = settings();
  const meta = getMeta();

  const paired = n => n.cat === 'similar' && Number.isInteger(n.pair?.s) && n.pair.s>=1 && n.pair.s<=114 &&
    Number.isInteger(n.pair.a) && n.pair.a>=1 && n.pair.a<=count(st.riwaya,n.pair.s);
  const modes = { all: label('الكل','All','Tout'), open: label('مهام متبقية','To do','À faire'), done: label('مكتملة','Completed','Terminées'), pinned: label('مثبّتة','Pinned','Épinglées') };
  const pinTitle = n => n.pinned ? label('إلغاء التثبيت','Unpin','Désépingler') : label('تثبيت','Pin','Épingler');
  function filtered() {
    const q = fold(F.q);
    return [...state.notes.values()].filter((n) => n.riwaya === st.riwaya || !n.riwaya)
      .filter(n => {
        const tasks=tasksOf(n);
        if(F.mode==='open')return tasks.some(t=>!t.done);
        if(F.mode==='done')return tasks.length && tasks.every(t=>t.done);
        return F.mode!=='pinned'||n.pinned;
      })
      .filter((n) => !F.cat || n.cat === F.cat)
      .filter((n) => !F.s || n.s === +F.s || (paired(n) && n.pair.s === +F.s))
      .filter((n) => !F.from || n.createdAt.slice(0, 10) >= F.from)
      .filter((n) => !F.to || n.createdAt.slice(0, 10) <= F.to)
      .filter((n) => !q || fold(tasksOf(n).map(t=>t.text).join(' ') + ' ' + n.text + ' ' + (n.word || '') + ' ' + surahName(n.s) + (paired(n) ? ' '+surahName(n.pair.s) : '')).includes(q))
      .sort((a, b) => Number(!!b.pinned)-Number(!!a.pinned) || (b.updatedAt || b.createdAt).localeCompare(a.updatedAt || a.createdAt));
  }
  function listHTML() {
    const list = filtered();
    const total = [...state.notes.values()].filter((n) => n.riwaya === st.riwaya || !n.riwaya).length;
    if (!list.length) return `<div class="card empty">${icon('note')}<p>${total ? `${tr("لا ملاحظات تطابق البحث")}.` : `${tr("دفترك فارغ. تُضاف هنا تأملاتك وفهمك من جلسات الحفظ، ويمكنك الكتابة مباشرة")}.`}</p></div>`;
    return `<p class="tiny muted mb">${countWord(list.length, tr("ملاحظة واحدة"), tr("ملاحظتان"), tr("ملاحظات"), tr("ملاحظة"))}</p><div class="stack">${list.map((n) => `
      <article class="card tight nt-card" data-note="${esc(n.id)}">
        <div class="row between gap"><div class="row wrap gap-s"><span class="pill teal">${CATS.find((c) => c.k === n.cat)?.label || tr("ملاحظة")}</span><a class="small" href="#/mushaf/${n.s}/${n.a1}">${esc(surahName(n.s))} ${n.a1 === n.a2 ? num(n.a1) : num(n.a1) + '–' + num(n.a2)}</a></div>
          <div class="row"><button class="icon-btn nt-pin" data-pin="${esc(n.id)}" aria-pressed="${!!n.pinned}" title="${pinTitle(n)}" aria-label="${pinTitle(n)}">${icon('bookmark')}</button><button class="icon-btn" data-edit="${esc(n.id)}" aria-label="${tr("تعديل")}">${icon('pen')}</button><button class="icon-btn" data-del="${esc(n.id)}" aria-label="${tr("حذف")}">${icon('trash')}</button></div></div>
        ${paired(n) ? `<button class="btn sm teal mt-s" data-compare="${esc(n.id)}">${icon('layers')} ${tr("قارِن مع")} ${esc(surahName(n.pair.s))} · ${num(n.pair.a)}</button>` : ''}
        ${n.conflictOf ? '<p class="tiny warn">' + label('نسخة من تعديل متزامن','Copy from a simultaneous edit','Copie d’une modification simultanée') + '</p>' : ''}
        <div class="personal mt-s">${n.word ? `<p class="q" style="font-size:1.25rem;line-height:1.8">${esc(n.word)}</p>` : ''}<p dir="auto" style="white-space:pre-wrap">${esc(n.text)}</p></div>
        ${checklist(n)}
        <p class="tiny muted mt-s">${dateLabel(n.createdAt.slice(0, 10), { day: 'numeric', month: 'long', year: 'numeric' })}</p>
      </article>`).join('')}</div>`;
  }

  root.innerHTML = `
    <div class="page-h"><div><h1>${tr("دفتر التدبر")}</h1><p>${label('اربط ملاحظاتك ومهامك بالآيات.','Keep notes and tasks alongside your verses.','Reliez vos notes et tâches aux versets.')}</p></div><button class="btn primary" data-new>${icon('plus')} ${tr("ملاحظة")}</button></div>
    <div class="card tight mb">
      <input type="search" placeholder="${tr("ابحث في ملاحظاتك…")}" value="${esc(F.q)}" data-f="q" aria-label="${tr("بحث في الملاحظات")}">
      <div class="chips mt-s nt-modes">${Object.entries(modes).map(([key,text])=>`<button class="chip" data-mode="${key}" aria-pressed="${F.mode===key}">${text}</button>`).join('')}</div>
      <details class="mt-s" ${F.cat||F.s||F.from||F.to?'open':''}><summary class="small muted">${label('النوع والسورة والتاريخ','Category, surah and date','Type, sourate et date')}</summary>
      <div class="grid three mt-s" style="grid-template-columns:repeat(auto-fit,minmax(150px,1fr))">
        <label class="field"><span class="tiny">${tr("النوع")}</span><select data-f="cat"><option value="">${tr("كل الأنواع")}</option>${CATS.map((c) => `<option value="${c.k}" ${F.cat === c.k ? 'selected' : ''}>${c.label}</option>`).join('')}</select></label>
        <label class="field"><span class="tiny">${tr("السورة")}</span><select data-f="s"><option value="">${tr("كل السور")}</option>${meta.surahs.map((s) => `<option value="${s.n}" ${+F.s === s.n ? 'selected' : ''}>${s.n}. ${esc(surahName(s.n))}</option>`).join('')}</select></label>
        <label class="field"><span class="tiny">${tr("من تاريخ")}</span><input type="date" value="${F.from}" data-f="from"></label>
        <label class="field"><span class="tiny">${tr("إلى تاريخ")}</span><input type="date" value="${F.to}" data-f="to"></label>
      </div>
    </details></div>
    <div data-list>${listHTML()}</div>`;

  const refresh = () => { root.querySelector('[data-list]').innerHTML = listHTML(); };
  root.oninput = async (e) => {
    if(e.target.matches('[data-task]')){
      const id=e.target.dataset.task;
      await toggleTask(e.target);
      refresh();
      Array.from(root.querySelectorAll('[data-task]')).find(x=>x.dataset.task===id)?.focus({preventScroll:true});
      return;
    }
    const k = e.target.dataset.f; if (k) { F[k] = e.target.value; refresh(); } };
  root.onclick = async (e) => {
    const b = e.target.closest('button'); if (!b) return;
    if(b.dataset.mode){
      F.mode=b.dataset.mode;
      root.querySelectorAll('[data-mode]').forEach(x=>x.setAttribute('aria-pressed',x===b));
      return refresh();
    }
    if(b.dataset.pin){
      const n=state.notes.get(b.dataset.pin);
      if(n)await put('notes',{...n,pinned:!n.pinned});
      return refresh();
    }
    if (b.dataset.compare) {
      const n = state.notes.get(b.dataset.compare);
      if (!n || !paired(n)) return refresh();
      try {
        const vs = await loadSurah(st.riwaya,n.s);
        return openWorkshop(n,vs,{ pair:n.pair, onSaved:refresh });
      } catch { return toast(`${tr("تعذّر فتح السورة. تحقّق من الاتصال")}.`); }
    }
    if (b.dataset.new !== undefined) editSheet(null);
    if (b.dataset.edit) editSheet(state.notes.get(b.dataset.edit));
    if (b.dataset.del && await confirmSheet(tr("حذف الملاحظة؟"), `${tr("لا يمكن التراجع عن الحذف")}.`, tr("حذف"), true)) { await del('notes', b.dataset.del); toast(tr("حُذفت")); refresh(); }
  };

  function editSheet(n) {
    const cur = n || { cat: 'reflection', s: 1, a1: 1, a2: 1, text: '' };
    sheet(`<h2 class="sheet-title">${n ? tr("تعديل ملاحظة") : tr("ملاحظة جديدة")}</h2>
      <label class="field"><span>${tr("النوع")}</span><select data-c>${CATS.filter(c=>c.k!=='similar' || cur.cat==='similar').map((c) => `<option value="${c.k}" ${cur.cat === c.k ? 'selected' : ''}>${c.label}</option>`).join('')}</select></label>
      <div class="grid three mt-s" style="grid-template-columns:2fr 1fr 1fr">
        <label class="field"><span>${tr("السورة")}</span><select data-s>${meta.surahs.map((s) => `<option value="${s.n}" ${cur.s === s.n ? 'selected' : ''}>${s.n}. ${esc(surahName(s.n))}</option>`).join('')}</select></label>
        <label class="field"><span>${tr("من آية")}</span><input type="number" min="1" value="${cur.a1}" data-a1></label>
        <label class="field"><span>${tr("إلى آية")}</span><input type="number" min="1" value="${cur.a2}" data-a2></label>
      </div>
      <label class="field mt-s" ${cur.cat === 'vocab' ? '' : 'hidden'} data-wordbox><span>${tr("الكلمة")}</span><input type="text" value="${esc(cur.word || '')}" data-w></label>
      <label class="field mt-s"><span>${tr("النص")}</span><textarea data-t rows="3" dir="auto">${esc(cur.text)}</textarea></label>
      ${editorHTML()}
      <div class="row end mt"><button class="btn primary" data-save>${tr("حفظ")}</button></div>`, {
      label: tr("ملاحظة"),
      onMount: (el, close) => {
        const getTasks=mountTasks(el,cur);
        el.querySelector('[data-c]').onchange = (e) => { el.querySelector('[data-wordbox]').hidden = e.target.value !== 'vocab'; };
        el.querySelector('[data-save]').onclick = async () => {
          const s = +el.querySelector('[data-s]').value;
          let a1 = +el.querySelector('[data-a1]').value, a2 = +el.querySelector('[data-a2]').value;
          const max = count(st.riwaya, s);
          if (!(a1 >= 1 && a1 <= max)) return toast(`${tr("رقم الآية بين 1 و")}${max}`);
          if (!(a2 >= a1 && a2 <= max)) a2 = a1;
          const text = el.querySelector('[data-t]').value.trim();
          const tasks=getTasks();
          if (!text && !tasks.length) return toast(label('اكتب ملاحظة أو أضف مهمة','Write a note or add a task','Ajoutez une note ou une tâche'));
          const cat = el.querySelector('[data-c]').value;
          const now = new Date().toISOString();
          await put('notes', { ...(n || { id: uid(), createdAt: now }), riwaya: st.riwaya, s, a1, a2, cat, text, tasks, word: cat === 'vocab' ? el.querySelector('[data-w]').value.trim() : undefined, updatedAt: now });
          close(); toast(tr("حُفظت"));
          if(!filtered().some(x=>x.updatedAt===now)){
            Object.assign(F,{q:'',cat:'',s:'',from:'',to:'',mode:'all'});
            return render(root);
          }
          refresh();
        };
      },
    });
  }
}
