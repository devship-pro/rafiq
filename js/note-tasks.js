import { state, put, uid } from './db.js';
import { esc, num, icon } from './ui.js';
import { label as L } from './locale.js';

export const tasksOf = n => Array.isArray(n?.tasks) ? n.tasks.filter(t => t && typeof t.text === 'string' && t.text.trim()) : [];
const title = () => L('المهام','Checklist','Tâches');
const add = () => L('إضافة مهمة','Add task','Ajouter une tâche');
export function editorHTML() {
  return `<div class="mt"><div class="row between gap"><strong>${title()}</strong>
    <button type="button" class="btn sm teal" data-task-add>${icon('plus')} ${add()}</button></div>
    <div data-task-fields></div></div>`;
}

export function mountTasks(el,n) {
  const fields=el.querySelector('[data-task-fields]');
  function append(task={},focus=true) {
    const row=document.createElement('div');
    row.className='nt-edit mt-s';
    row.dataset.id=task.id || uid();
    row.innerHTML=`<input type="checkbox" aria-label="${L('مكتملة','Completed','Terminée')}" ${task.done?'checked':''}>
      <input type="text" dir="auto" enterkeyhint="next" aria-label="${title()}" placeholder="${L('مثلاً، مراجعة الآيات','Review these verses','Réviser ces versets')}" value="${esc(task.text)}">
      <button class="icon-btn" type="button" aria-label="${L('حذف المهمة','Remove task','Supprimer la tâche')}">${icon('x')}</button>`;
    fields.append(row);
    const input=row.querySelector('[type=text]');
    row.querySelector('button').onclick=()=>row.remove();
    input.onkeydown=e=>{
      if(e.key!=='Enter'||e.isComposing)return;
      e.preventDefault();
      const next=row.nextElementSibling;
      if(next)next.querySelector('[type=text]').focus();
      else if(input.value.trim())append();
    };
    if(focus)input.focus();
  }
  tasksOf(n).forEach(t=>append(t,false));
  el.querySelector('[data-task-add]').onclick=()=>append();
  return ()=>Array.from(fields.children,row=>({
    id:row.dataset.id,text:row.querySelector('[type=text]').value.trim(),done:row.querySelector('[type=checkbox]').checked
  })).filter(t=>t.text);
}

export function checklist(note) {
  const tasks=tasksOf(note);
  if(!tasks.length)return '';
  const done=tasks.filter(t=>t.done).length;
  return `<div class="nt-list mt-s" data-owner="${esc(note.id)}">
    <div class="row gap tiny teal"><strong>${done===tasks.length?L('اكتملت المهام','All done','Tout est fait'):title()}</strong>
      <progress aria-label="${title()}" value="${done}" max="${tasks.length}"></progress>
      <bdi dir="ltr">${num(done)} / ${num(tasks.length)}</bdi></div>
    ${tasks.map(t=>`<label><input type="checkbox" data-task="${esc(t.id)}" ${t.done?'checked':''}><span dir="auto">${esc(t.text)}</span></label>`).join('')}
  </div>`;
}

export async function toggleTask(input) {
  const box=input.closest('[data-owner]');
  const n=state.notes.get(box.dataset.owner);
  if(!n)return;
  const tasks=tasksOf(n).map(t=>t.id===input.dataset.task?{...t,done:input.checked}:t);
  const next={...n,tasks,updatedAt:new Date().toISOString()};
  await put('notes',next);
  if(box.isConnected)box.outerHTML=checklist(state.notes.get(n.id));
}
