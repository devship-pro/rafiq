// Compare only the selected reading. This model does not emit vowel marks.
export const normalize = s=>s.replace(/ے/g,'ي').normalize('NFC').replace(/[أإآٱٲٳ]/g,'ا').replace(/ک/g,'ك').replace(/ؤ/g,'و').replace(/[ىئیۓ]/g,'ي').replace(/ة/g,'ه').replace(/[^ءابتثجحخدذرزسشصضطظعغفقكلمنهوي]/g,'');
const tokens=s=>s.split(/\s+/).map(normalize).filter(Boolean);

// Recognizer spacing can split a word or join adjacent words. Only
// repair boundaries if the full sequence of letters is unchanged.
function prepareSpeech(input,target){
  const heard=tokens(input);
  const starts=(words,list)=>words.every((w,i)=>w===list[i]);
  const first=target.map(t=>t.w);
  for(const intro of ['اعوذ بالله من الشيطان الرجيم','بسم الله الرحمن الرحيم']){
    const words=tokens(intro);
    if(starts(words,heard)&&!starts(words,first))heard.splice(0,words.length);
  }
  // Recognizer spelling of the opening of An-Naba only.
  if(first[0]==='عم'&&first[1]==='يتساءلون'&&heard[0]==='عما'&&heard[1]===first[1])heard[0]=first[0];
  const vocabulary=new Set(target.flatMap(t=>[t.w,t.alt]));
  const pairs=new Map();
  for(let i=1;i<target.length;i++){
    const a=target[i-1],b=target[i];
    pairs.set(a.w+b.w,[a.w,b.w]);
    pairs.set(a.alt+b.alt,[a.alt,b.alt]);
  }
  const out=[];
  for(let i=0;i<heard.length;i++){
    const word=heard[i],next=heard[i+1];
    if(next&&(!vocabulary.has(word)||!vocabulary.has(next))&&vocabulary.has(word+next)){
      out.push(word+next);i++;
    }else if(!vocabulary.has(word)&&pairs.has(word))out.push(...pairs.get(word));
    else out.push(word);
  }
  // A separated echo of the final consonant is common after a long hold.
  if(out.length>1&&out.at(-1).length===1&&out.at(-2).endsWith(out.at(-1))&&
    out.at(-2)===first.at(-1))out.pop();
  return out;
}

// Recover compact phrases only in unused transcript spans, without
// borrowing audio from an adjacent verse or reusing the same phrase.
function recover(rows,target,heard){
  let first=0,from=0;
  for(let stop=0;stop<=rows.length;stop++){
    const right=rows[stop];
    if(right&&!right.hits.length)continue;
    const limit=right?right.hits[0]:heard.length;
    // Without a right anchor, restrict guesses to nearby upcoming verses.
    const last=right?stop:Math.min(stop,first+limit-from+2);
    const candidates=[];
    for(let i=first;i<last&&from<limit;i++){
      const row=rows[i];
      const words=target.slice(row.start,row.start+row.size);
      for(const ref of new Set(['w','alt'].map(key=>words.map(w=>w[key]).join('')))){
        if(ref.length<5||ref.length>100)continue;
        const tolerance=Math.min(5,Math.floor(ref.length*.24));
        for(let start=from;start<limit;start++){
          let phrase='';
          for(let end=start;end<limit;end++){
            phrase+=heard[end];
            if(phrase.length>ref.length+tolerance)break;
            if(phrase.length<ref.length-tolerance)continue;
            const errors=distance(phrase,ref);
            if(errors<=tolerance)candidates.push({i,start,end,score:errors/ref.length});
          }
        }
      }
    }
    const taken=[];
    for(const c of candidates.sort((a,b)=>a.score-b.score)){
      if(taken.some(t=>t.i===c.i || (t.i<c.i?t.end>=c.start:t.start<=c.end)))continue;
      taken.push(c);
      rows[c.i].hits=c.start===c.end?[c.start]:[c.start,c.end];
      rows[c.i].recovered=true;
    }
    if(right)from=right.hits.at(-1)+1;
    first=stop+1;
  }
}

function distance(a,b){
  const d=Array.from({length:b.length+1},(_,i)=>i);
  for(let i=1;i<=a.length;i++){
    let prev=d[0];d[0]=i;
    for(let j=1;j<=b.length;j++){
      const old=d[j];
      d[j]=Math.min(old+1,d[j-1]+1,prev+Number(a[i-1]!==b[j-1]));
      prev=old;
    }
  }
  return d[b.length];
}

export function compare(verses,speech,done=false,memo={}){
  const target=[],rows=[];
  for(const v of verses){
    const display=v.t.split(/\s+/).filter(w=>normalize(w));
    const raw=display.map(normalize),simple=tokens(v.e||v.t);
    const row={start:target.length,size:raw.length,hits:[]};
    rows.push(row);
    raw.forEach((w,i)=>target.push({w,alt:raw.length===simple.length?simple[i]:w,display:display[i],row,i}));
  }
  // Align words in order. A skipped verse must cost less than skipping the
  // next correctly recited phrase. Leave the unrecited suffix hidden.
  const heard=prepareSpeech(speech,target);
  const n=target.length,m=heard.length;
  // Retain the alignment for finalized audio. Store each backtrack step in
  // two bits so even a complete long surah fits without dropping progress.
  const reuse=memo.verses===verses && memo.heard.every((w,i)=>w===heard[i]);
  const path=reuse?memo.path:[null];
  let prev=reuse?memo.scores:new Int32Array(n+1),next=new Int32Array(n+1);
  if(!reuse)for(let j=1;j<=n;j++)prev[j]=-j;
  for(let i=path.length;i<=m;i++){
    const step=new Uint8Array((n>>2)+1);
    path.push(step);
    next[0]=-3*i;
    for(let j=1;j<=n;j++){
      const a=target[j-1],b=heard[i-1],equal=a.w===b||a.alt===b;
      const diag=prev[j-1]+(equal?6:-2),skip=next[j-1]-1,extra=prev[j]-3;
      const best=next[j]=Math.max(diag,skip,extra);
      const op=equal&&diag===best?1:skip===best?2:diag===best?3:0;
      step[j>>2]|=op<<((j&3)*2);
    }
    [prev,next]=[next,prev];
  }
  Object.assign(memo,{verses,heard,path,scores:prev});
  let end=0;
  for(let j=1;j<=n;j++)if(prev[j]>prev[end])end=j;
  // Only infer a gap between two well-supported anchors. Unrecognized
  // audio between them may be a verse the model transcribed poorly.
  for(let i=m,j=end;i&&j;){
    const op=(path[i][j>>2]>>((j&3)*2))&3;
    if(op===1)target[j-1].row.hits.unshift(i-1);
    if(op!==2)i--;
    if(op!==0)j--;
  }
  recover(rows,target,heard);
  const states=rows.map(({hits,size,recovered})=>({state:recovered||hits.length>=Math.max(1,Math.ceil(size*.35))?'good':'waiting'}));
  let passed=false;
  for(let i=states.length-1;i>=0;i--){
    if(states[i].state==='good')passed=true;
    else if(passed)states[i].state='unsure';
  }
  let left=-1;
  rows.forEach(({hits,size,recovered},i)=>{
    if(!hits.length)return;
    const strong=recovered||hits.length>=Math.min(2,size)&&hits.length>=size*.55;
    if(strong && left>=0 && i>left+1 && hits[0]===rows[left].hits.at(-1)+1 && (done||hits.at(-1)<m-1||hits.length===size||recovered)){
      for(let k=left+1;k<i;k++)states[k].state='miss';
    }
    left=strong?i:-1;
  });
  return states;
}
