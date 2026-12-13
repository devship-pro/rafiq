import { tr } from './locale.js';
import { count, getMeta, loadPairs, loadSurah, RIWAYA, surahName, words } from './quran.js';
import { state, put, uid } from './db.js';
import { esc, icon, num, sheet, toast } from './ui.js';
import { mark } from './verses.js';
import { differences, windows, bridgePair } from './practice.js';

const tabs = [['target',tr("التركيز")], ['layers',tr("المتشابهات")], ['link',tr("الجسر")], ['moon',tr("التسميع")]];
const ref = (s,a) => `${esc(surahName(s))} · ${num(a)}`;
const btn = (action,text,cls='ghost') => `<button class="btn ${cls}" data-do="${action}">${text}</button>`;

export function workshopButton(compact = false) {
  if (compact) return `<button class="btn sm ghost" data-workshop aria-haspopup="dialog">${icon('target')} ${tr("عدسة الحفظ")}</button>`;
  return `<button class="lens-open" data-workshop aria-haspopup="dialog">
    <span class="lens-emblem">${icon('target')}</span>
    <span class="grow"><b>${tr("عدسة الحفظ")}</b><small>${tr("ركّز في آية، ميّز المتشابهات واربط الصفحات")}</small></span>${icon('chevL')}</button>`;
}

export function openWorkshop({ s, a1, a2, riwaya }, verses, { focus = a1, pair, onSaved } = {}) {
  let a = Math.min(a2, Math.max(a1, focus)), mode = pair ? 1 : 0;
  let phase = 'look', split = false, part = 0, timer, revision = 0, closed = false;
  let target = pair, suggestions = [], masked = false, cue = '', checking = false, hideBridge = false;
  const bridge = bridgePair(a2,verses);
  const counterKey = ['rafiq-bridge',riwaya,s,bridge.from,bridge.to].join('-');
  let reps = 0;
  try { reps = Math.min(10, Math.max(0, parseInt(sessionStorage.getItem(counterKey),10) || 0)); } catch {}
  const label = tr("عدسة الحفظ");
  const { el, close } = sheet(`<h2 class="sheet-title">${icon('target')} ${label}</h2>
    <div class="small muted">${esc(surahName(s))} · ${a1 === a2 ? `${tr("الآية")} `+num(a1) : `${tr("الآيات")} <bdi dir="ltr">`+num(a1)+'–'+num(a2)+'</bdi>'} · ${RIWAYA[riwaya]}</div>
    <div class="lens-tabs">${tabs.map(([ic,name],i)=>`<button data-mode="${i}">${icon(ic)}${name}</button>`).join('')}</div>
    <div data-exercise></div>`, {
    wide: true, label, onClose() {
      closed = true; clearInterval(timer);
      window.removeEventListener('hashchange',close);
    }
  });
  window.addEventListener('hashchange',close);
  el.classList.add('lens');
  const box = el.querySelector('[data-exercise]');

  function verseNav() {
    return `<div class="row between gap-s lens-nav">
      <button class="icon-btn" data-delta="-1" aria-label="${tr("الآية السابقة")}" ${a === a1 ? 'disabled' : ''}>${icon('chevR')}</button>
      <select data-ayah aria-label="${tr("آية التدريب")}">${verses.slice(a1-1,a2).map((_,i)=>`<option value="${i+a1}" ${i+a1 === a ? 'selected' : ''}>${tr("الآية")} ${num(i+a1)} · ${tr("صفحة")} ${num(verses[i+a1-1].p)}</option>`).join('')}</select>
      <button class="icon-btn" data-delta="1" aria-label="${tr("الآية التالية")}" ${a === a2 ? 'disabled' : ''}>${icon('chevL')}</button>
    </div>`;
  }
  function focusView() {
    const v = verses[a-1], chunks = windows(v.t);
    const ws = split ? chunks[part] : words(v.t);
    const first = ws.findIndex(w => /[ء-يٱ]/u.test(w));
    const last = ws.findLastIndex(w => /[ء-يٱ]/u.test(w));
    const hidden = phase === 'hidden', running = phase === 'count';
    const size = !v.pe || v.p === v.pe ? v.le-v.l+1 : 16-v.l;
    return `${verseNav()}
      <p class="small muted center mb">${hidden ? `${tr("تخيّل موضع الكلمتين ثم سمّع من ذاكرتك")}.` : `${tr("انظر إلى أوّل كلمة وآخرها، ثم اختبر نفسك دون نظر")}.`}</p>
      <div class="lens-window">
        <div class="lens-lines" aria-label="${tr("موضع الآية في الصفحة، تبدأ بالسطر")} ${num(v.l)}">${Array.from({length:15},(_,i)=>`<i class="${i+1>=v.l && i+1<v.l+size?'lit':''}"></i>`).join('')}</div>
        <div class="grow center">${hidden ? `<div class="lens-hidden" role="status">${icon('eyeOff')}<p>${tr("حان دورك")}</p></div>` :
          `<p class="q">${ws.map((w,i) => i===first||i===last ? `<span class="lens-edge">${esc(w)}</span>` : esc(w)).join(' ')} ${!split || part===chunks.length-1 ? mark(a) : ''}</p>`}
        </div>
      </div>
      ${chunks.length>1 ? `<div class="row wrap between gap-s mt-s">
        ${btn('split',split?tr("الآية كاملة"):tr("قسّم إلى أجزاء بصرية"),'sm ghost')}
        ${split ? `<div class="row gap-s"><button class="icon-btn" data-part="-1" aria-label="${tr("الجزء السابق")}" ${!part?'disabled':''}>${icon('chevR')}</button><span class="tiny muted">${tr("جزء")} ${num(part+1)} ${tr("من")} ${num(chunks.length)}</span><button class="icon-btn" data-part="1" aria-label="${tr("الجزء التالي")}" ${part===chunks.length-1?'disabled':''}>${icon('chevL')}</button></div>` : ''}</div>
        ${split ? `<p class="tiny muted mt-s">${tr("تقسيم بصري للتذكّر فقط. اتّبع علامات الوقف في التلاوة")}.</p>` : ''}` : ''}
      <div class="lens-actions">${hidden ? btn('look',tr("أظهر وتحقّق"),'primary') : running ? btn('hide',`${tr("أخفِ الآن")} · <span data-seconds>5</span>`,'primary')+btn('look',tr("إلغاء")) : btn('count',icon('clock')+` ${tr("ركّز ٥ ثوانٍ")}`,'primary')+btn('hide',icon('eyeOff')+` ${tr("أخفِ الآن")}`)}</div>
      ${running ? '<div class="bar mt-s"><i data-time style="width:100%"></i></div>' : ''}
      ${hidden && a<a2 ? `<div class="center mt-s"><button class="link" data-delta="1">${tr("الآية التالية")}</button></div>` : ''}`;
  }

  function saved() {
    return [...state.notes.values()].filter(n => n.cat==='similar' && n.riwaya===riwaya && n.s===s && n.a1===a &&
      Number.isInteger(n.pair?.s) && n.pair.s>=1 && n.pair.s<=114 &&
      Number.isInteger(n.pair.a) && n.pair.a>=1 && n.pair.a<=count(riwaya,n.pair.s));
  }
  const same = (x,y) => x && y && x.s===y.s && x.a===y.a;
  const note = () => saved().find(n => same(n.pair,target));
  const valid = stamp => stamp===revision && !closed;
  async function compare(stamp) {
    const host = box.querySelector('[data-pairs]');
    const stored = saved();
    let automatic = [];
    try {
      automatic = (await loadPairs(riwaya))[s-1][a-1].map(([s,a])=>({s,a}));
    } catch { /* Manual comparison still works offline with previously opened surahs. */ }
    if (!valid(stamp)) return;
    suggestions = [...stored.map(n=>n.pair),...automatic].filter((x,i,all)=>all.findIndex(y=>same(x,y))===i);
    target ||= suggestions[0];
    const otherS = target?.s || s;
    host.innerHTML = `<p class="small muted mb">${suggestions.length ? `${tr("اختر آية محفوظة في دفترك أو مقترحة لتشابه الألفاظ")}.` : `${tr("اختر آية أخرى للمقارنة من السورة نفسها أو من سورة أخرى")}.`}</p>
      <div class="row wrap gap-s">${suggestions.map((x,i)=>`<button class="chip" data-pair="${i}" aria-pressed="${!!same(x,target)}">${i<stored.length ? icon('bookmark') : ''}${ref(x.s,x.a)}</button>`).join('')}</div>
      <form class="lens-select mt-s">
        <select aria-label="${tr("سورة المقارنة")}" data-other>${getMeta().surahs.map(x=>`<option value="${x.n}" ${x.n===otherS?'selected':''}>${x.n}. ${esc(surahName(x.n))}</option>`).join('')}</select>
        <input aria-label="${tr("رقم آية المقارنة")}" type="number" min="1" max="${count(riwaya,otherS)}" value="${target?.a ?? (a===1?2:1)}" required>
        <button class="btn sm ghost" type="submit">${tr("قارِن")}</button>
      </form>
      <div data-both></div>`;
    const both = host.querySelector('[data-both]');
    if (!target) {
      both.innerHTML = `<div class="verse-card mt"><p class="small teal">${ref(s,a)}</p><p class="q sm">${esc(verses[a-1].t)} ${mark(a)}</p></div>`;
      return;
    }
    let other;
    try { other = (await loadSurah(riwaya,target.s))[target.a-1]; }
    catch {
      if (valid(stamp)) both.innerHTML = `<p class="small muted mt">${tr("تعذّر تحميل السورة. اختر سورة متاحة على الجهاز أو أعد المحاولة عند الاتصال")}.</p>`;
      return;
    }
    if (!valid(stamp)) return;
    const ts = [verses[a-1].t,other.t];
    const diff = differences(...ts);
    const identical = !diff[0].size && !diff[1].size;
    const here = note();
    const example = riwaya==='warsh' ? 172 : 173;
    const refs = [{s,a},target];
    const videoPair = refs.some(x=>x.s===2 && x.a===example) && refs.some(x=>x.s===16 && x.a===115);
    both.innerHTML = `
      <div class="lens-duo mt">${refs.map((x,i) => `<article class="verse-card">
        <h3>${ref(x.s,x.a)}</h3>
        <p class="q sm">${words(ts[i]).map((word,j) => !diff[i].has(j) ? esc(word)
          : masked ? `<span class="lens-gap" aria-label="${tr("كلمة مخفية")}">•••</span>` : `<span class="lens-diff">${esc(word)}</span>`).join(' ')} ${mark(x.a)}</p>
      </article>`).join('')}</div>
      ${identical ? `<p class="small muted mt-s">${tr("تطابقت الكلمات. استعن بسياق كل موضع لتتذكّره")}.</p>` :
        `<div class="row wrap between gap-s mt-s"><span class="tiny muted">${masked?`${tr("سمّع الكلمات المخفية في كل موضع")}.`:`${tr("الخطّ الملوّن يحدّد الكلمات المختلفة")}.`}</span>${btn('mask',masked?tr("اكشف الفروق"):tr("اختبر الفروق"),'teal sm')}</div>`}
      <div class="lens-note mt" ${masked?'hidden':''}>
        ${videoPair ? `<p class="small gold mb">${tr("مفتاح الباء")} · ${tr("في البقرة تتقدّم «به» على «لغير الله»، وفي النحل تتأخّر عنها")}.</p>` : ''}
        <label class="field"><span>${tr("مفتاحي لتذكّر الفرق")}</span><textarea rows="2" placeholder="${tr("اربط الكلمة باسم السورة أو بما قبل الآية…")}" data-cue>${esc(cue || here?.text || '')}</textarea></label>
        <div class="row end mt-s">${btn('save',icon('note')+(here?` ${tr("تحديث الملاحظة")}`:` ${tr("حفظ في دفتر المتشابهات")}`),'teal sm')}</div>
      </div>`;
  }

  function bridgeView() {
    const { from, to, ending, nextPage, preview } = bridge;
    const title = ending ? tr("خاتمة السورة") : nextPage ? tr("جسر الصفحتين") : tr("جسر المقطعين");
    return `<div class="row between gap"><h3 class="gold">${title}</h3><span class="pill teal">${num(reps)} ${tr("من")} 10</span></div>
      <p class="small muted mt-s">${ending ? `${tr("هذه نهاية السورة. اربط الآيتين الأخيرتين")}.` : `${tr("اقرأ نهاية وردك مع الآية التالية، ثم حاول الوصل دون نظر. تبقى الآية التالية خارج حساب الحفظ")}.`}</p>
      <div class="lens-bridge mt">${[from,to].map(x=>`<div>
        <p class="tiny teal">${tr("صفحة")} ${num(verses[x-1].p)} · ${tr("الآية")} ${num(x)} ${x<a1?`· ${tr("قبل الورد")}`:x>a2?`· ${tr("بعد الورد")}`:''}</p>
        ${hideBridge ? `<p class="tiny muted mt-s">${tr("سمّع من ذاكرتك")}</p>` : `<p class="q sm">${esc(verses[x-1].t)} ${mark(x)}</p>`}
      </div>`).join('')}</div>
      <div class="lens-dots mt">${Array.from({length:10},(_,i)=>`<i class="${i<reps?'lit':''}"></i>`).join('')}</div>
      <div class="lens-actions">${reps<10 ? btn('add',icon('plus')+` ${tr("ربطتُهما مرة")}`,'primary') : btn('recall',tr("سمّع دون نظر"),'primary')}
      ${btn('toggle-bridge',hideBridge?tr("أظهر الآيتين"):tr("أخفِ الآيتين"))}${reps ? btn('undo',tr("تراجع")) : ''}${reps===10?btn('reset',tr("جولة جديدة")):''}</div>
      ${preview.length && !hideBridge ? `<details class="mt small muted" ${reps===10?'open':''}><summary>${tr("لمحة من الآية")} ${num(to+1)} · ${tr("ماذا يأتي بعدها؟")}</summary><p class="q sm center">${esc(preview.join(' '))}${words(verses[to].t).filter(w=>w!=='۞').length>2?'…':''}</p></details>` : ''}`;
  }

  function recallView() {
    return checking ? `<div class="row between mb"><h3>${tr("راجع ما سمّعت")}</h3>${btn('recall',tr("أخفِ النص"),'sm ghost')}</div>
      <p class="q sm">${verses.slice(a1-1,a2).map((v,i)=>esc(v.t)+' '+mark(a1+i)).join(' ')}</p>
      <div class="lens-actions">${btn('restart',tr("عُد إلى التركيز"),'teal')}${btn('finish',tr("إنهاء التمرين"))}</div>` :
      `<div class="lens-away center">${icon('moon')}<h3>${tr("أبعد نظرك عن الشاشة")}</h3>
        <p class="muted mt-s">${tr("سمّع الورد بصوت مسموع وأنت جالس أو أثناء مشي هادئ في مكان آمن. عُد للتحقّق حين تنتهي")}.</p>
        <p class="tiny muted mt">${tr("يمكنك تلاوة ما حفظته في صلاتك أيضاً. هذا تمرين اختياري لا يُحتسب ضمن محاولات الجلسة")}.</p>
        <div class="lens-actions">${btn('check',icon('eye')+` ${tr("انتهيت، أظهر الورد")}`,'primary')}</div></div>`;
  }

  function paint() {
    clearInterval(timer);
    const stamp = ++revision;
    el.querySelectorAll('[data-mode]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.mode===mode));
    if (mode===0) {
      box.innerHTML = focusView();
      if (phase==='count') {
        const deadline = performance.now()+5000;
        timer = setInterval(()=>{
          const remaining = deadline-performance.now();
          if (remaining<=0) { phase='hidden'; paint(); }
          else {
            box.querySelector('[data-time]').style.width = remaining/50+'%';
            box.querySelector('[data-seconds]').textContent = num(Math.ceil(remaining/1000));
          }
        },100);
      }
    } else if (mode===1) {
      box.innerHTML = verseNav()+`<div data-pairs><p class="muted small">${tr("جارٍ البحث عن المتشابهات…")}</p></div>`;
      compare(stamp);
    } else box.innerHTML = mode===2 ? bridgeView() : recallView();
  }

  function chooseVerse(next) {
    a = next; split = false; part = 0; phase='look'; target=null; cue=''; masked=false;
    paint();
  }
  function choosePair(next) {
    if (next.s===s && next.a===a) return toast(tr("اختر آية أخرى للمقارنة"));
    target=next; masked=false; cue='';
    paint();
  }
  el.onchange = e => {
    if (e.target.matches('[data-ayah]')) chooseVerse(+e.target.value);
    if (e.target.matches('[data-other]')) {
      const input = box.querySelector('input');
      input.max = count(riwaya,+e.target.value);
      input.value = 1;
    }
  };
  el.onsubmit = e => {
    e.preventDefault();
    const other = +box.querySelector('[data-other]').value, n = +box.querySelector('input').value;
    if (Number.isInteger(n) && n>=1 && n<=count(riwaya,other)) choosePair({s:other,a:n});
  };
  el.oninput = e => { if (e.target.matches('[data-cue]')) cue=e.target.value; };
  el.onclick = async e => {
    const button = e.target.closest('button');
    if (!button || button.hasAttribute('data-close') || button.type==='submit' && button.form) return;
    const d = button.dataset;
    if ('mode' in d) {
      mode=+d.mode; phase='look'; checking=false; el.scrollTop=0;
    } else if (d.delta) return chooseVerse(a+Number(d.delta));
    else if ('pair' in d) return choosePair(suggestions[+d.pair]);
    else if (d.part) { part+=Number(d.part); phase='look'; }
    else if (d.do==='split') { split=!split; part=0; phase='look'; }
    else if (d.do==='mask') masked=!masked;
    else if (d.do==='save') {
      const text = box.querySelector('[data-cue]').value.trim();
      if (!text) return toast(tr("اكتب مفتاحاً لتذكّر الفرق أولاً"));
      const now = new Date().toISOString();
      button.disabled = true;
      await put('notes', { ...(note() || { id:uid(), createdAt:now }), updatedAt:now,
        cat:'similar', s, a1:a, a2:a, riwaya, pair:target, text });
      onSaved?.();
      toast(tr("حُفظ مفتاحك في دفتر المتشابهات"));
      if (closed) return;
    } else if (['undo','reset','add'].includes(d.do)) {
      reps = d.do==='reset'?0:Math.max(0,Math.min(10,reps+(d.do==='add'?1:-1)));
      try { sessionStorage.setItem(counterKey,String(reps)); } catch {}
    } else if (d.do==='toggle-bridge') hideBridge=!hideBridge;
    else if (d.do==='check') checking=true;
    else if (d.do==='recall') { mode=3; checking=false; }
    else if (d.do==='restart') { mode=0; phase='look'; }
    else if (d.do==='finish') return close();
    else phase = d.do==='hide' ? 'hidden' : d.do;
    paint();
    if (d.do==='count' || d.do==='hide' || d.part || d.do==='split') {
      box.querySelector('.lens-window')?.scrollIntoView({block:'nearest'});
    }
    if (d.do==='mask') box.querySelector('[data-both]')?.scrollIntoView({block:'start'});
    if (d.do==='toggle-bridge' || d.do==='check' || d.do==='recall') el.scrollTop=0;
  };
  paint();
}
