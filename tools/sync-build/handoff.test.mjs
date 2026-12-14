import {chromium} from 'playwright';
import assert from 'node:assert/strict';
const b=await chromium.launch({channel:'chrome'});
const setup=async(width)=>{
 const c=await b.newContext({serviceWorkers:'block',viewport:{width,height:810}});
 await c.route('**/js/sync-config.js',r=>r.fulfill({contentType:'text/javascript',body:"export const FIREBASE={projectId:'demo-rafiq',apiKey:'test',endpoint:'http://127.0.0.1:8766',liveTest:true}"}));
 const p=await c.newPage();
 p.on('pageerror',e=>console.log('ERROR',e.message));p.on('console',e=>{if(['error','warning'].includes(e.type()))console.log(e.text().slice(0,160))});
 p.setDefaultTimeout(12500);
 await p.goto('http://localhost:5817/');await boot(p);return p;
};
async function boot(p){
 await p.waitForSelector('[data-next], [data-cloud]');
 await p.evaluate(async()=>{window.d=await import('/js/db.js');window.s=await import('/js/sync.js');window.rep=await import('/js/repetitions.js')});
}
try{
const a=await setup(1280),c=await setup(375);
for (const p of [a,c]) assert.equal(await p.evaluate(async()=>(await import('/js/sync-config.js')).FIREBASE.projectId),'demo-rafiq');
const id=await a.evaluate(async()=>{
 await d.setKV('profile',{onboarded:true});
 await d.put('notes',{id:'n1',s:1,a1:1,a2:1,riwaya:'hafs',text:'first',createdAt:new Date().toISOString()});
 await d.setKV('activeSession',{id:'s1',step:1,tri:{listen:0,read:0,pr:{},attempts:[]},mod:Date.now()});
 const e=await s.enableSync();if(e)throw Error(e);return d.state.kv.sync.id;
});
await a.evaluate(()=>location.hash='#/settings/sync');
const qr=await a.locator('.pair .qr').screenshot();
await c.locator('[data-pair]').first().click();
await c.locator('[data-image]').setInputFiles({name:'pair.png',mimeType:'image/png',buffer:qr});
await c.waitForFunction(()=>document.querySelector('[data-code]')?.value.length===32);
assert.equal(await c.locator('[data-code]').inputValue(),id);
await c.locator('[data-go]').click();
await c.waitForSelector('[data-cloud]');
await a.evaluate(()=>location.hash='#/home');
console.log('QR image scanned');
console.log('linked');
await c.waitForFunction(()=>d.state.notes.get('n1')?.text==='first');
const t=Date.now();
await a.evaluate(()=>d.setKV('readPosition',{riwaya:'hafs',s:2,a:82}));
await c.waitForFunction(()=>d.state.kv.readPosition?.a===82);
console.log('live update',Date.now()-t);
await Promise.all([a,c].map(p=>p.context().setOffline(true)));
for(const [p,txt] of [[a,'left'],[c,'right']])await p.evaluate(async txt=>{
 const x=d.state.kv.activeSession;
 rep.repeat(x.tri,'listen',d.state.kv.device,1);
 rep.repeat(x.tri,'pr:fajr',d.state.kv.device,1);
 x.mod=Date.now();await d.setKV('activeSession',x);
 await d.put('notes',{...d.state.notes.get('n1'),text:txt});
 if(!d.state.kv.syncPending)throw Error('missing pending');
},txt);
await Promise.all([a,c].map(p=>p.context().setOffline(false)));
for(const p of [a,c]){
 await p.waitForFunction(()=>d.state.kv.activeSession.tri.listen===2&&d.state.notes.size===2&&!d.state.kv.syncPending);
 console.log(await p.evaluate(()=>[d.state.kv.activeSession.tri.pr.fajr.n,[...d.state.notes.values()].map(x=>x.text),s.syncInfo.state]));
}
await a.evaluate(()=>d.setKV('remember','after-restart'));await a.reload();await boot(a);
await c.waitForFunction(()=>d.state.kv.remember==='after-restart');
console.log('restart ok');
await c.evaluate(()=>d.del('notes','n1'));await a.waitForFunction(()=>!d.state.notes.has('n1'));console.log('delete ok');
await a.evaluate(()=>s.deleteCloud());await c.waitForFunction(()=>!d.state.kv.sync);console.log('unlink ok');
}finally{await b.close()}
