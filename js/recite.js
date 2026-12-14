import {library} from './library.js';
import {label as L,tr} from './locale.js';
import {sheet,esc,num,icon} from './ui.js';
import {count,getMeta,loadSurah,surahName,RIWAYA} from './quran.js';
import {player} from './audio.js';
import {compare} from './recite-match.js';
import {recognizer,listener,microphone} from './recite-audio.js';

const names={
  waiting:L('لم تُسمّع بعد','Waiting','En attente'),
  good:L('تم التعرّف','Detected','Détecté'),
  unsure:L('الصوت غير واضح','Unclear audio','Audio incertain'),
  miss:L('لم تُلتقط الآية','Verse not detected','Verset non détecté'),
};
const start=L('ابدأ التسميع','Start reciting','Commencer');
const title=L('تسميع ترتيب الآيات','Verse order','Ordre des versets');
const working=L('جارٍ التحقق…','Checking…','Vérification…');
const retry=L('أعد الآية','Retry verse','Réessayer');
export function openRecite({riwaya,s=1,a1=1,a2}){
  player.pause();library.pause();
  const model=recognizer();
  let loaded=false,closed=false,stopMic,session,el,active=false,range=[],result=[],focus=-1,hint=-1;
  let editing=true,memo={},prior;
  const q=sel=>el.querySelector(sel);
  const status=text=>{q('[data-msg]').textContent=text;};
  const max=()=>count(riwaya,s);
  const nums=(a,b,val)=>Array.from({length:b-a+1},(_,i)=>'<option value="'+(a+i)+'" '+(a+i===val?'selected':'')+'>'+num(a+i)+'</option>').join('');
  function fields(){
    a1=Math.max(1,Math.min(max(),a1));a2=Math.min(max(),Math.max(a1,a2||max()));
    q('[data-first]').innerHTML=nums(1,max(),a1);
    q('[data-last]').innerHTML=nums(a1,max(),a2);
    range=[];result=[];hint=-1;editing=true;draw();status('');
  }
  function controls(busy,listening=false){
    active=busy;
    el.querySelectorAll('select').forEach(x=>x.disabled=busy);
    q('[data-start]').hidden=busy;
    q('[data-end]').hidden=!listening;q('[data-hint]').hidden=!listening;
    q('meter').hidden=!listening;
  }
  function draw(){
    const gaps=result.flatMap((r,i)=>r.state==='miss'?[num(a1+i)]:[]);
    const notice=gaps.length?L('ربما تجاوزت الآية','Possible skipped verse','Verset peut-être sauté')+' · '+gaps.join('، '):'';
    if(q('[data-gap]').textContent!==notice)q('[data-gap]').textContent=notice;
    q('[data-setup]').hidden=!editing;
    q('[data-edit-range]').hidden=editing||active;
    q('[data-edit-range]').textContent=surahName(s)+' · '+num(a1)+'–'+num(a2)+' · '+L('تغيير','Change','Modifier');
    q('[data-start]').textContent=range.length?L('محاولة جديدة','New attempt','Nouvel essai'):start;

    q('[data-total]').textContent=range.length ? num(result.filter(r=>r.state==='good').length)+' / '+num(range.length)+' · '+names.good : '';
    q('[data-lines]').innerHTML=range.map((v,i)=>{
      const r=result[i]||{state:'waiting'},hidden=r.state==='waiting';
      let text=hidden?(i===hint?v.t.split(' ')[0]+' …':'•••'):esc(v.t);
      return `<div class="rec-line ${r.state}" data-verse="${i}">
      <div class="row between gap-s"><b class="small">${num(a1+i)} · ${names[r.state]}</b>
      ${!active&&!hidden?'<button class="link small" data-again="'+i+'">'+retry+'</button>':''}</div>
      <div lang="ar" dir="rtl" class="q">${text}</div>
      </div>`;
    }).join('');
    if(active){
      const i=focus>=0?focus:result.reduce((last,r,i)=>r.state==='good'?i+1:last,0);
      const line=q('[data-verse="'+(Math.min(i,range.length-1))+'"]');
      if(line)q('[data-lines]').scrollTop=Math.max(0,line.offsetTop-110);
    }
  }
  function score(text,done,committed=true){
    if(!done&&!committed)return;
    const rows=compare(focus<0?range:[range[focus]],text,done,memo);
    if(focus<0)result=rows;else result[focus]=rows[0];
    draw();
  }
  function clean(){
    stopMic?.();stopMic=null;session?.cancel();session=null;
    if(focus>=0&&prior&&result[focus]?.state!=='good')result[focus]=prior;
    prior=null;memo={};controls(false);draw();
  }
  function failure(e){
    if(closed)return;
    clean();
    status(e.name==='NotAllowedError'||e.name==='NotFoundError'||e.name==='NotReadableError'
      ?L('تحقق من إذن الميكروفون ثم حاول مجدداً.','Check microphone access and try again.','Vérifiez l’accès au micro et réessayez.')
      :L('تعذّر بدء التسميع. تحقق من اتصالك عند أول استخدام ومن دعم المتصفح.','Could not start. Check browser support and connect for first use.','Vérifiez le navigateur et la connexion lors du premier usage.'));
  }
  async function begin(index=-1){
    if(active||closed)return;
    controls(true);memo={};focus=index;hint=-1;
    editing=false;el.scrollTop=0;
    try{
      if(!loaded){
        status(L('جارٍ تجهيز نموذج التسميع…','Preparing the speech model…','Préparation du modèle…'));
        await model.load();loaded=true;
      }
      if(closed)return;
      if(document.hidden){clean();return;}
      if(index<0){
        range=(await loadSurah(riwaya,s)).slice(a1-1,a2);
        result=range.map(()=>({state:'waiting'}));
      }else {prior=result[index];result[index]={state:'waiting'};}
      if(closed)return;
      if(document.hidden){clean();return;}
      draw();
      status(L('بانتظار الميكروفون…','Waiting for microphone…','En attente du micro…'));
      const meter=q('meter');
      const run=session=listener(model,(text,committed)=>score(text,false,committed),failure,value=>meter.value=value);
      const stop=await microphone(run.feed,finish);
      if(closed||session!==run||document.hidden){stop();if(!closed)clean();return;}
      stopMic=stop;
      controls(true,true);
      status(L('أستمع الآن','Listening','Écoute en cours')+(index>=0?' · '+tr('الآية')+' '+num(a1+index):''));
    }catch(e){failure(e);}
  }
  async function finish(){
    if(!stopMic)return;
    stopMic();stopMic=null;controls(true);status(working);
    const run=session;
    const text=await run.finish();
    if(closed||session!==run)return;
    if(text)score(text,true);
    clean();
    const panel=q('[data-lines]');
    el.scrollTop=0;
    const first=result.findIndex(r=>r.state==='miss');
    panel.scrollTop=panel.querySelector('[data-verse="'+first+'"]')?.offsetTop||0;
    status(text&&(focus<0?result.some(r=>r.state==='good'):result[focus]?.state==='good')?L('تتبّع ترتيب الآيات فقط. قد يخطئ التطبيق في السماع.','Verse order only. Recognition may miss a verse.','Ordre uniquement. Un verset peut ne pas être reconnu.'):
      L('لم أسمع تلاوة واضحة. حاول مجدداً.','No clear recitation detected. Try again.','Aucune récitation claire. Réessayez.'));
  }
  const pause=()=>{if(document.hidden)finish();};
  function close(){closed=true;stopMic?.();session?.cancel();model.close();document.removeEventListener('visibilitychange',pause);window.removeEventListener('hashchange',dismiss);}
  let dismiss;
  sheet(`<h2 class="sheet-title">${title}</h2>
    <p class="tiny muted">${RIWAYA[riwaya]} · ${L('تجريبي · الصوت يبقى على جهازك','Beta · Audio stays on this device','Bêta · Audio traité sur cet appareil')}</p>
    <div data-setup><div class="rec-fields mt">
    <label class="field"><span>${tr('سورة')}</span><select data-surah>${getMeta().surahs.map(x=>'<option value="'+x.n+'" '+(x.n===s?'selected':'')+'>'+num(x.n)+' · '+esc(surahName(x.n))+'</option>').join('')}</select></label>
    <label class="field"><span>${L('من','From','De')}</span><select data-first></select></label>
    <label class="field"><span>${L('إلى','To','À')}</span><select data-last></select></label></div>
    <p class="tiny muted mt-s">${L('سأنبّهك فقط إذا بدا أنك تجاوزت آية كاملة بين آيتين. لا تصحيح للكلمات.','Only possible whole verses skipped between two detected verses are flagged. No word corrections.','Seuls les versets entiers manquants entre deux versets détectés sont signalés. Aucun mot corrigé.')}</p>
    ${window.rafiqMobile?'':'<p class="tiny muted">'+L('أول استخدام يتطلب تنزيل 30 ميغابايت تقريباً.','First use downloads about 30 MB.','Environ 30 Mo à télécharger au premier usage.')+'</p>'}
    </div>
    <button class="link small" data-edit-range hidden></button>
    <div class="row gap wrap mt"><button class="btn primary" data-start>${icon('play')} ${start}</button>
    <button class="btn primary" data-end hidden>${icon('check')} ${L('إنهاء التسميع','Finish','Terminer')}</button>
    <button class="btn ghost" data-hint hidden>${L('تلميح','Hint','Indice')}</button><meter min="0" max="1" value="0" hidden aria-label="${L('الصوت','Input level','Niveau sonore')}"></meter></div>
    <div class="row between wrap gap-s mt-s"><span class="small" role="status" data-msg></span><b class="small teal" data-total></b></div>
    <div class="rec-notice" data-gap role="alert"></div>
    <div class="rec-lines" data-lines></div>`,{
    label:title,onClose:close,onMount(root,hide){
      el=root;dismiss=hide;fields();
      q('[data-edit-range]').onclick=()=>{if(!active)fields();};
      document.addEventListener('visibilitychange',pause);window.addEventListener('hashchange',dismiss);
      q('[data-surah]').onchange=e=>{s=+e.target.value;a1=1;a2=max();fields();};
      q('[data-first]').onchange=e=>{a1=+e.target.value;fields();};
      q('[data-last]').onchange=e=>{a2=+e.target.value;fields();};
      q('[data-start]').onclick=()=>begin();
      q('[data-end]').onclick=finish;
      q('[data-hint]').onclick=()=>{hint=focus>=0?focus:result.reduce((last,r,i)=>r.state==='good'?i+1:last,0);draw();};
      q('[data-lines]').onclick=e=>{
        const b=e.target.closest('[data-again]');
        if(b)return begin(+b.dataset.again);
      };
    }
  });
}
