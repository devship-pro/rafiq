// Runs in the audio rendering thread. Batch 128-sample render quanta.
class Capture extends AudioWorkletProcessor {
  constructor(){super();this.chunk=new Float32Array(2048);this.at=0;}
  process(inputs){
    const channel=inputs[0]?.[0];
    if(channel){
      this.chunk.set(channel,this.at);this.at+=channel.length;
      if(this.at===this.chunk.length){this.port.postMessage(this.chunk);this.at=0;}
    }
    return true;
  }
}
registerProcessor('rafiq-capture',Capture);
