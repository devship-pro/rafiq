// One isolated recognizer per sheet. No recording is sent to a server.
export function recognizer(){
  let worker,local,pending,disposed=false;
  async function load(){
    try{
      worker=new Worker(new URL('./recite-engine.js',import.meta.url),{type:'module'});
      worker.onerror=()=>pending?.reject(Error('engine'));
      worker.onmessage=({data})=>data.error?pending?.reject(Error('engine')):pending?.resolve(data.text);
      await new Promise((resolve,reject)=>{pending={resolve,reject};});
    }catch{
      worker?.terminate(); worker=null;
      if(disposed)throw Error('closed');
      local=await (await import('./recite-engine.js')).engine();
    }
  }
  return {load,run:pcm=>local?local(pcm):new Promise((resolve,reject)=>{
    pending={resolve,reject};worker.postMessage(pcm,[pcm.buffer]);
  }),close(){disposed=true;worker?.terminate();local=null;pending?.reject(Error('closed'));}};
}

export async function microphone(onData,onEnd){
  const ctx=new AudioContext({sampleRate:16000});
  let stream,source,node,closed=false;
  function close(){
    if(closed)return;
    closed=true;
    stream?.getTracks().forEach(t=>t.stop());
    source?.disconnect();node?.disconnect();ctx.close().catch(()=>{});
  }
  try{
    await ctx.resume();
    stream=await navigator.mediaDevices.getUserMedia({audio:{channelCount:1,echoCancellation:true,noiseSuppression:true}});
    source=ctx.createMediaStreamSource(stream);
    const send=a=>{if(!closed)onData(a);};
    try{
      await ctx.audioWorklet.addModule(new URL('./recite-input.js',import.meta.url));
      node=new AudioWorkletNode(ctx,'rafiq-capture');
      node.port.onmessage=e=>send(e.data);
    }catch{
      node=ctx.createScriptProcessor(2048,1,1);
      node.onaudioprocess=e=>send(e.inputBuffer.getChannelData(0).slice());
    }
    source.connect(node);node.connect(ctx.destination);
    stream.getAudioTracks()[0].onended=()=>{if(!closed)onEnd();};
    return close;
  }catch(e){close();throw e;}
}

// Only finalized audio is needed for verse order.
export function listener(model,update,fail,level){
  let samples=[],length=0,quiet=0,floor=Infinity,spoken=false,closed=false,working=false;
  let text='';
  const queue=[];
  async function drain(){
    if(working||closed)return;
    working=true;
    try{
      while(!closed&&queue.length){
        const words=await model.run(queue.shift());
        if(closed)return;
        text=(text+' '+words).trim();
        update(text,true);
      }
    }catch(e){if(!closed)fail(e);}
    finally{working=false;}
  }
  function submit(){
    if(spoken&&length>=4000){
      const pcm=new Float32Array(length);let i=0;
      for(const a of samples){pcm.set(a,i);i+=a.length;}
      queue.push(pcm);drain();
    }
    samples=[];length=quiet=0;floor=Infinity;spoken=false;
  }
  return {
    feed(a){
      if(closed)return;
      let peak=0;
      // Measure 20 ms slices so a short verse boundary isn't masked by a
      // loud syllable elsewhere in the same 128 ms microphone buffer.
      for(let i=0;i<a.length;i+=320){
        const part=a.subarray(i,i+320);
        let sum=0;for(const x of part)sum+=x*x;
        const rms=Math.sqrt(sum/part.length);peak=Math.max(peak,rms);
        // Only raise the silence threshold for sustained background noise.
        // In quiet recordings keep soft consonants inside the word.
        floor=Math.min(floor,rms);
        const threshold=length>16000&&floor>.006 ? Math.min(.022,floor*2.8) : .006;
        if(rms>threshold){spoken=true;quiet=0;}else quiet+=part.length;
        samples.push(part);length+=part.length;
        while(!spoken&&length>4000)length-=samples.shift().length;
        if(spoken&&(quiet>=9600||length>=288000||(length>=32000&&quiet>=2560)))submit();
      }
      level(Math.min(1,peak*16));

    },
    async finish(){
      submit();
      while(working&&!closed)await new Promise(r=>setTimeout(r,40));
      return text;
    },
    cancel(){closed=true;samples=[];queue.length=0;}
  };
}
