// Kaldi-compatible log mel features for Abdou/quran-asr-tiny. Mono 16 kHz.
const array=(n,f)=>Array.from({length:n},(_,i)=>f(i));
const win=array(400,i=>(.5-.5*Math.cos(2*Math.PI*i/399))**.85);
const rev=array(512,i=>parseInt(i.toString(2).padStart(9,'0').split('').reverse().join(''),2));
const cos=array(256,i=>Math.cos(Math.PI*i/256)),sin=array(256,i=>-Math.sin(Math.PI*i/256));
const mel=f=>Math.log1p(f/700);
const bands=array(80,b=>array(256,i=>[i,1-Math.abs((mel(i*16000/512)-mel(20))*81/(mel(7600)-mel(20))-b-1)]).filter(x=>x[1]>0));
function features(pcm) {
  const frames=Math.round(pcm.length/160), out=new Float32Array(frames*80);
  const re=new Float64Array(512), im=new Float64Array(512), frame=new Float64Array(400);
  for(let t=0;t<frames;t++){
    re.fill(0);im.fill(0);
    let avg=0;
    for(let i=0;i<400;i++){
      const j=t*160-120+i;
      avg+=frame[i]=pcm[j<0?-j-1:j>=pcm.length?2*pcm.length-j-1:j];
    }
    avg/=400;
    for(let i=0;i<400;i++) re[rev[i]]=(frame[i]-avg-.97*(frame[Math.max(0,i-1)]-avg))*win[i];
    for(let h=1;h<512;h*=2) for(let base=0;base<512;base+=2*h) for(let j=0;j<h;j++){
      const a=base+j,b=a+h,k=j*256/h;
      const x=cos[k]*re[b]-sin[k]*im[b],y=sin[k]*re[b]+cos[k]*im[b];
      re[b]=re[a]-x;im[b]=im[a]-y;re[a]+=x;im[a]+=y;
    }
    for(let i=0;i<256;i++)re[i]=re[i]*re[i]+im[i]*im[i];
    for(let b=0;b<80;b++){
      let sum=0;
      for(const [i,w] of bands[b])sum+=re[i]*w;
      out[t*80+b]=Math.log(Math.max(1.1920929e-7,sum));
    }
  }
  return out;
}
const dir=new URL('../data/recite/',import.meta.url);
async function bytes(name){
  const res=await fetch(new URL(name,dir));
  if(!res.ok) throw Error('asset');
  return res.arrayBuffer();
}
export async function engine(){
  const ort=await import('../data/recite/ort.wasm.bundle.min.mjs');
  ort.env.wasm.numThreads=1;
  ort.env.wasm.wasmBinary=await bytes('ort-wasm-simd-threaded.wasm');
  const model=await ort.InferenceSession.create(await bytes('quran-tiny.onnx'),{executionProviders:['wasm']});
  const letters='_ءابتثجحخدذرزسشصضطظعغفقكلمنهوي ';
  return async pcm=>{
    // Suppress predictions from silence and isolated clicks, even outside the live voice gate.
    let voiced=0;
    for(let i=0;i<pcm.length && voiced<480;i++)if(Math.abs(pcm[i])>.004)voiced++;
    if(pcm.length<4000 || voiced<480) return '';
    const f=features(pcm),n=f.length/80;
    const result=await model.run({x:new ort.Tensor('float32',f,[1,n,80]),x_lens:new ort.Tensor('int64',BigInt64Array.of(BigInt(n)),[1])});
    const data=result.log_probs.data;
    let prev=0,text='';
    for(let t=0;t<Number(result.log_probs_len.data[0]);t++){
      let best=0;
      for(let i=1;i<31;i++)if(data[t*31+i]>data[t*31+best])best=i;
      if(best && best!==prev)text+=letters[best];
      prev=best;
    }
    return text.trim();
  };
}
if(typeof document==='undefined'){
  const ready=engine();
  ready.then(()=>postMessage({ready:true}),()=>postMessage({error:true}));
  onmessage=async e=>{
    try{postMessage({text:await (await ready)(e.data)});}catch{postMessage({error:true});}
  };
}
