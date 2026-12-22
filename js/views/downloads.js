import { sheet } from '../ui.js';
import { fold } from '../quran.js';
import { tr, label as L } from '../locale.js';
// The downloaded parts: play them in order or repeated, save the file again, share or delete.
import { library } from '../library.js';
import { listSaved, savedFile, deleteSaved } from '../audio.js';
import { openDownload, saveFile } from '../download-sheet.js';
import { surahName, RIWAYA } from '../quran.js';
import { icon, esc, num, toast, confirmSheet, fileSize, clock, countWord } from '../ui.js';

export const partName = (x) => `${tr("سورة")} ${esc(surahName(x.s))} <bdi dir="ltr">${x.a1 === x.a2 ? num(x.a1) : `${num(x.a1)}–${num(x.a2)}`}</bdi>`;
const MODES = [['next', L('بلا تكرار','No repeat','Une fois')], ['one', L('هذا المقطع','This one','Ce titre')], ['all', L('الكل','All','Tout')]];
const canShare = (() => { try { return !!navigator.canShare?.({ files: [new File([new Uint8Array(1)], 'a.mp3', { type: 'audio/mpeg' })] }); } catch { return false; } })();

export async function render(root) {
  let list = await listSaved(), dragging = false;
  const fav=L('المفضلة','Favorites','Favoris'), all=L('الكل','All','Tout'), queue=L('قائمة الانتظار','Queue','File de lecture');
  const playlists=L('قوائم التشغيل','Playlists','Listes de lecture');
  const later=L('إضافة إلى الانتظار','Add to queue','Ajouter à la file'),next=L('تشغيل تالياً','Play next','Lire ensuite');
  const sleep=L('مؤقت النوم','Sleep timer','Minuterie'),end=L('نهاية المقطع','End of track','Fin du titre');
  const shuffle=L('تشغيل عشوائي','Shuffle','Aléatoire'),resume=L('تابع الاستماع','Resume','Reprendre');
  const remove=L('إزالة','Remove','Retirer'), create=L('قائمة جديدة','New playlist','Nouvelle liste');
  const search=L('ابحث بالسورة أو القارئ','Find a surah or reciter','Sourate ou récitateur');
  const storage='rafiq-collections-v1';
  let prefs;
  try{prefs=JSON.parse(localStorage.getItem(storage));}catch{}
  prefs ||= {stars:[],sets:[]};
  let view='all',query='',visible=[],disposed=false;
  const save=()=>{try{localStorage.setItem(storage,JSON.stringify(prefs));}catch{toast(L('تعذّر الحفظ','Could not save','Échec de l’enregistrement'));}};
  const star=x=>prefs.stars.includes(x.key);
  const button=(act,name,ic,pressed)=>`<button class="icon-btn" data-${act} title="${esc(name)}" aria-label="${esc(name)}" ${pressed===undefined?'':'aria-pressed="'+pressed+'"'}>${icon(ic)}</button>`;
  const nowHTML = () => {
    const x=library.cur;
    if(!x){
      const saved=library.saved(list);
      return saved?`<button class="btn teal mb deck-resume" data-resume>${icon('play')} ${resume} · ${partName(saved.queue[saved.i])} · ${clock(saved.time)}</button>`:'';
    }
    const tool=(act,ic,name)=>`<button data-${act}><span class="tool-ic" dir="ltr" aria-hidden="true">${ic}</span><span class="tool-l">${name}</span></button>`;
    const skip=(n,name)=>`<button class="icon-btn skip ${n>0?'fwd':''}" data-jump="${n}" title="${name}" aria-label="${name}">${icon('turn')}<small aria-hidden="true">10</small></button>`;
    return `<section class="deck lapis mb" aria-label="${tr('المشغّل')}">
      <div class="deck-top"><div class="deck-art" aria-hidden="true"><span>${num(x.s)}</span></div>
        <div class="grow"><h2>${partName(x)}</h2><p class="small">${esc(x.rec.name.split(' — ')[0])} · ${RIWAYA[x.riwaya].split(' ')[0]}</p></div>
        ${button('favorite',fav,'star',star(x))}</div>
      <div class="deck-seek" dir="ltr"><input type="range" min="0" max="1000" value="0" data-seek aria-label="${tr("موضع الاستماع")}"><span data-t>0:00</span><span data-d>${clock(x.sec)}</span></div>
      <div class="now-keys" dir="ltr">
        ${skip(-10,L('ارجع ١٠ ثوانٍ','Back 10 seconds','Reculer de 10 secondes'))}
        ${button('prev',tr('المقطع السابق'),'prev')}
        <button class="play-btn" data-toggle></button>
        ${button('next',tr('المقطع التالي'),'next')}
        ${skip(10,L('تقدّم ١٠ ثوانٍ','Forward 10 seconds','Avancer de 10 secondes'))}
      </div>
      <div class="rep-seg" role="group" aria-label="${L('التكرار','Repeat','Répétition')}">${icon('repeat')}${MODES.map(([k,l])=>`<button data-mode="${k}">${l}</button>`).join('')}</div>
      <div class="deck-tools">
        ${tool('loop','A–B','')}${tool('speed','',L('السرعة','Speed','Vitesse'))}
        ${tool('sleep',icon('moon'),sleep)}${tool('shuffle',icon('shuffle'),L('عشوائي','Shuffle','Aléatoire'))}
      </div>
      <button class="deck-queue" data-view="queue">${icon('layers')} <span>${queue} <bdi data-index></bdi></span> <span data-up></span></button>
      <p class="small center" data-err role="status"></p></section>`;
  };
  const currentSet=()=>prefs.sets.find(p=>p.id===view);
  function tracks(){
    const set=currentSet(), keys=new Map(list.map(x=>[x.key,x]));
    const base=view==='queue'?library.queue:view==='fav'?list.filter(star):set?set.keys.map(k=>keys.get(k)).filter(Boolean):list;
    return base.filter(x=>fold([x.s,surahName(x.s),x.rec.name,RIWAYA[x.riwaya]].join(' ')).includes(fold(query)));
  }
  function rows(){
    visible=tracks();
    const set=currentSet();
    const tabs=[['all',all],['fav',fav],['queue',queue],...prefs.sets.map(p=>[p.id,p.name])];
    root.querySelector('[data-tabs]').innerHTML=tabs.map(([id,name])=>`<button class="chip" data-view="${esc(id)}" aria-pressed="${view===id}">${esc(name)}</button>`).join('')+`<button class="chip" data-create>${icon('plus')} ${create}</button>`;
    root.querySelector('[data-tracks]').innerHTML=`<div class="row between wrap gap-s mb mt-s">
      <span class="tiny muted">${num(visible.length)} · ${clock(visible.reduce((sum,t)=>sum+t.sec,0))}</span>
      ${set?button('rename',tr('تعديل'),'pen')+button('drop',tr('حذف'),'trash'):''}
      ${visible.length?`<button class="btn sm teal" data-all>${icon('play')} ${tr('شغّل الكل')}</button>`:''}
      </div><div class="list">${visible.map(x=>{
        const i=list.findIndex(it=>it.key===x.key),k=view==='queue'?library.queue.indexOf(x):set?.keys.indexOf(x.key);
        return `<div class="item dl-item" data-key="${esc(x.key)}">
        <button class="dl-play" data-i="${i}"><span class="num-badge" data-ic>${icon('play')}</span><span class="grow"><b>${partName(x)}</b><span class="meta">${esc(x.rec.name.split(' — ')[0])} · ${RIWAYA[x.riwaya].split(' ')[0]} · ${clock(x.sec)}</span></span></button>
        ${button('fav="'+i+'"',fav,'star',star(x))}
        <button class="icon-btn" data-more="${i}" aria-label="${L('خيارات','Options','Options')}">•••</button>
        ${(set||view==='queue')&&!query?`<div class="deck-order row gap-s"><button data-move="-1" data-k="${k}" aria-label="${L('لأعلى','Up','Monter')}" ${k===0?'disabled':''}>↑</button><button data-move="1" data-k="${k}" aria-label="${L('لأسفل','Down','Descendre')}" ${k===visible.length-1?'disabled':''}>↓</button>${set||x.key!==library.cur?.key?`<button data-move="0" data-k="${k}">${remove}</button>`:''}</div>`:''}</div>`;
      }).join('')||`<p class="muted center mt">${L('لا مقاطع هنا','No tracks here','Aucun titre ici')}</p>`}</div>`;
    mark();
  }
  function paint(){
    if(disposed)return;
    const total=list.reduce((a,x)=>a+x.bytes,0);
    root.innerHTML=`<div class="page-h"><div><h1>${tr('تنزيلاتي')}</h1><p>${list.length?num(list.length)+' · '+fileSize(total):tr('استمع إلى ما نزّلته دون اتصال')}</p></div><div class="row gap-s wrap dl-acts"><a class="btn ghost" href="#/offline">${icon('wifiOff')} ${L('رفيق دون اتصال','Rafiq without internet','Rafiq sans internet')}</a><button class="btn primary" data-new>${icon('download')} ${tr('نزّل مقطعاً')}</button></div></div>
      <div data-now>${nowHTML()}</div>
      ${list.length?`<input type="search" data-query placeholder="${search}" aria-label="${search}" value="${esc(query)}">
        <div class="chips mt-s" data-tabs></div><div data-tracks></div>`:
        `<div class="card empty">${icon('headphones')}<h2>${tr("لا تنزيلات بعد")}</h2><p class="muted mt-s">${tr('نزّل سورة كاملة أو الآيات التي تريدها، ثم استمع إليها هنا ولو كانت الشاشة مطفأة')}.</p></div>`}`;
    if(list.length)rows();
    shown=library.cur?.key;
    live();
  }
  function mark(){
    for(const it of root.querySelectorAll('[data-key]')){
      const me=it.dataset.key===library.cur?.key;
      it.classList.toggle('on',me);
      it.querySelector('[data-ic]').innerHTML=icon(me&&['playing','loading'].includes(library.state)?'pause':'play');
    }
  }
  let shown;
  function live(){
    if(disposed)return;
    const x=library.cur,on=['playing','loading'].includes(library.state),q=s=>root.querySelector(s);
    if(shown!==x?.key){dragging=false;shown=x?.key;q('[data-now]').innerHTML=nowHTML();}
    if(view==='queue'&&list.length)rows();else mark();
    if(!x)return;
    const t=q('[data-toggle]');
    t.innerHTML=icon(on?'pause':'play');
    t.setAttribute('aria-label',on?tr('إيقاف مؤقت'):tr('تشغيل'));
    q('[data-err]').textContent=library.state==='error'?tr('تعذّر تشغيل هذا المقطع. احذفه ثم نزّله من جديد'):'';
    t.dataset.state=library.state;
    q('[data-speed] .tool-ic').textContent=library.rate+'×';
    q('[data-speed]').setAttribute('aria-pressed',library.rate!==1);
    q('[data-shuffle]').setAttribute('aria-pressed',!!library.original);
    for(const m of root.querySelectorAll('[data-mode]'))m.setAttribute('aria-pressed',m.dataset.mode===library.mode);
    // repeating a part: 1 start chosen, waiting for the end · 2 repeating
    const part=library.loop,lp=q('[data-loop]');
    lp.setAttribute('aria-pressed',!!part.length);
    lp.dataset.step=part.length;
    lp.querySelector('.tool-ic').textContent=part.length===2?'A↔B':part.length?clock(part[0])+' –':'A–B';
    lp.querySelector('.tool-l').textContent=part.length===2?L('ألغِ التكرار','Stop repeating','Arrêter'):part.length?L('حدّد النهاية','Set the end','Marquer la fin'):L('كرّر جزءاً','Repeat a part','Répéter un passage');
    q('[data-sleep]').setAttribute('aria-pressed',!!library.sleep);
    q('[data-index]').textContent=(library.i+1)+' / '+library.queue.length;
    const up=library.queue[library.i+1]||(library.mode==='all'?library.queue[0]:null);
    q('[data-up]').textContent=library.mode==='one'?'':up?L('التالي: ','Next: ','Suivant : ')+surahName(up.s)+' · '+(up.a1===up.a2?up.a1:up.a1+'–'+up.a2):'';
    time();
  }

  function time() {
    const s = root.querySelector('[data-seek]'); if (!s) return;
    root.querySelector('[data-sleep] .tool-l').textContent=library.sleep===-1?end:library.sleep>0?clock(Math.max(0,(library.sleep-Date.now())/1000)):sleep;
    const el = library.el, d = isFinite(el.duration) && el.duration > 0 ? el.duration : library.cur?.sec || 0;
    root.querySelector('[data-d]').textContent = clock(d);
    const [from,to]=library.loop, pc=(v)=>(d?v/d*100:0)+'%';
    s.style.setProperty('--a',from===undefined?'0%':pc(from));
    s.style.setProperty('--b',from===undefined?'0%':pc(to??Math.max(from,el.currentTime)));
    if (dragging || !d) return;
    root.querySelector('[data-t]').textContent = clock(el.currentTime);
    s.value = (el.currentTime / d) * 1000;
    s.style.setProperty('--p',pc(el.currentTime));
    s.setAttribute('aria-valuetext', clock(el.currentTime));
  }
  const tick=setInterval(()=>{if(library.sleep)time();},1000);
  const reload = async () => { list = await listSaved(); shown = undefined; if (root.isConnected) paint(); };
  paint();
  const unsub = library.subscribe(live);
  library.el.addEventListener('timeupdate', time);
  addEventListener('rafiq-downloads', reload);

  root.oninput = (e) => { if(e.target.matches('[data-query]')){query=e.target.value;rows();return;} if (e.target.dataset.seek !== undefined) { dragging = true; e.target.style.setProperty('--p',e.target.value/10+'%'); root.querySelector('[data-t]').textContent = clock((e.target.value / 1000) * (library.el.duration || 0)); } };
  root.onchange = (e) => { if (e.target.dataset.seek !== undefined) { dragging = false; library.seek((e.target.value / 1000) * (library.el.duration || 0)); } };
  function nameSheet(set,track){
    const title=set?tr('تعديل'):create;
    sheet(`<h2 class="sheet-title">${title}</h2><input type="text" dir="auto" maxlength="48" autofocus aria-label="${playlists}" value="${esc(set?.name)}"><button class="btn primary mt" data-ok>${tr('حفظ')}</button>`,{
      label:title,onMount(el,close){
        const input=el.querySelector('input');
        el.querySelector('[data-ok]').onclick=()=>{
          const name=input.value.trim();
          if(!name)return input.focus();
          if(set)set.name=name;
          else{
            const id='p'+Date.now();
            prefs.sets.push({id,name,keys:track?[track.key]:[]});
            view=id;query='';
          }
          save();close();paint();
        };
        input.onkeydown=e=>{if(e.key==='Enter')el.querySelector('[data-ok]').click();};
      }
    });
  }
  function options(title,items){
    sheet(`<h2 class="sheet-title">${title}</h2><div class="stack">${items.map(([name],i)=>`<button class="btn ghost" data-opt="${i}">${esc(name)}</button>`).join('')}</div>`,{
      label:playlists,onMount(el,close){el.onclick=e=>{
        const b=e.target.closest('[data-opt]');if(!b)return;
        close();items[+b.dataset.opt][1]();
      };}
    });
  }
  function menu(i){
    const x=list[i];
    options(partName(x)+' · '+fileSize(x.bytes),[
      ...(x.key!==library.cur?.key?[[next,()=>library.enqueue(x,true)],[later,()=>library.enqueue(x)]]:[]),
      ...prefs.sets.map(p=>[ (p.keys.includes(x.key)?'− ':'+ ')+p.name,()=>{
        p.keys=p.keys.includes(x.key)?p.keys.filter(k=>k!==x.key):[...p.keys,x.key];save();rows();
      }]),
      ['+ '+create,()=>nameSheet(null,x)],
      [tr('احفظ ملف MP3 على الجهاز'),()=>act({file:i})],
      ...(canShare?[[tr('شارك الملف'),()=>act({share:i})]]:[]),
      [tr('احذف من التطبيق'),()=>act({del:i})]
    ]);
  }
  root.onclick=e=>{
    const b=e.target.closest('button');if(b)return act(b.dataset);
  };
  async function act(ds){
    const has=k=>ds[k]!==undefined;
    if(has('new'))return openDownload();
    if(has('view')){
      view=ds.view;query='';root.querySelector('[data-query]').value='';rows();
      if(view==='queue')root.querySelector('[data-tabs]').scrollIntoView({block:'nearest'});
      return;
    }
    if(has('resume')){
      const saved=library.saved(list);
      if(saved)return library.play(saved.queue,saved.i,saved.time);
    }
    if(has('more'))return menu(+ds.more);
    if(has('create'))return nameSheet();
    if(has('rename'))return nameSheet(currentSet());
    if(has('drop')){
      const set=currentSet();
      if(await confirmSheet(L('حذف القائمة؟','Delete playlist?','Supprimer la liste ?'),L('ستبقى المقاطع في التنزيلات.','Your downloads will stay.','Vos fichiers seront conservés.'),tr('حذف'),true)){
        prefs.sets=prefs.sets.filter(p=>p!==set);view='all';save();rows();
      }
      return;
    }
    if(has('move')){
      const set=currentSet(),k=+ds.k,d=+ds.move;
      if(!set)return library.move(k,d);
      const [key]=set.keys.splice(k,1);
      if(d)set.keys.splice(k+d,0,key);
      save();rows();return;
    }
    if(has('favorite')||has('fav')){
      const x=has('fav')?list[+ds.fav]:library.cur;
      prefs.stars=star(x)?prefs.stars.filter(k=>k!==x.key):[...prefs.stars,x.key];
      save();rows();
      if(library.cur)root.querySelector('[data-favorite]').setAttribute('aria-pressed',star(library.cur));
      return;
    }
    if(has('all'))return library.play(visible);
    if(has('i')){
      const x=list[+ds.i];
      if(x.key===library.cur?.key)return library.toggle();
      return view==='queue'?library.jump(library.queue.indexOf(x)):library.play(visible,visible.indexOf(x));
    }
    if(has('shuffle'))return library.shuffle();
    if(has('loop')){
      library.segment();
      if(library.loop.length===1)toast(L('بدأ الجزء هنا. اضغط «حدّد النهاية» حين ينتهي','The part starts here. Press “Set the end” when it is over','Le passage commence ici. Touchez « Marquer la fin » quand il se termine'));
      return;
    }
    if(has('jump'))return library.seek(library.el.currentTime+Number(ds.jump));
    if(has('speed'))return options(tr('سرعة التشغيل'),[.5,.75,1,1.25,1.5,1.75,2].map(r=>[(r===library.rate?'✓ ':'')+r+'×',()=>library.setRate(r)]));
    if(has('sleep'))return options(sleep,[0,-1,5,10,15,30,45,60,90].map(m=>[m===-1?end:m===0?L('إيقاف المؤقت','Off','Désactiver'):num(m)+' '+L('دقيقة','min','min'),()=>library.setSleep(m)]));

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
      await deleteSaved(x.key);
      prefs.stars=prefs.stars.filter(k=>k!==x.key);
      prefs.sets.forEach(p=>p.keys=p.keys.filter(k=>k!==x.key));save(); await library.refresh(); reload();
    }
  };
  return () => { disposed=true;clearInterval(tick);unsub(); library.el.removeEventListener('timeupdate', time); removeEventListener('rafiq-downloads', reload); };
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
    bar.innerHTML = `<button class="icon-btn on" data-t aria-label="${on ? tr("إيقاف مؤقت") : tr("تشغيل")}">${icon(on ? 'pause' : 'play')}</button><a class="grow" href="#/downloads"><b>${partName(x)}</b><span class="tiny muted">${esc(x.rec.name.split(' — ')[0])}</span></a><button class="icon-btn" data-next-mini aria-label="${tr("المقطع التالي")}">${icon("next")}</button><button class="icon-btn" data-x aria-label="${tr("أغلق المشغّل")}">${icon('x')}</button>`;
  };
  bar.onclick = (e) => { if(e.target.closest('[data-next-mini]'))library.next();else if (e.target.closest('[data-t]')) library.toggle(); else if (e.target.closest('[data-x]')) library.close(); };
  library.subscribe(paint);
  addEventListener('hashchange', paint);
}
