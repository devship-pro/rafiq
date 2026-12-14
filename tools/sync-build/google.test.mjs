import {chromium} from 'playwright';
import assert from 'node:assert/strict';
const endpoint='http://127.0.0.1:8766', projectId='demo-rafiq';
const config={endpoint,projectId,apiKey:'test',authDomain:projectId+'.firebaseapp.com',authEmulator:'http://127.0.0.1:9099',liveTest:true,googleLogin:true,protectedRooms:true,webClientId:'123-test.apps.googleusercontent.com'};
const b=await chromium.launch({channel:'chrome'});
async function setup(native=false){
 const c=await b.newContext({serviceWorkers:'block',viewport:{width:native?375:1280,height:810}});
 await c.route('**/js/sync-config.js',r=>r.fulfill({contentType:'text/javascript',body:'export const FIREBASE='+JSON.stringify(config)}));
 const p=await c.newPage();
 p.setDefaultTimeout(8000);
 p.on('pageerror',e=>console.log(e.message));
 if(native) await p.addInitScript(()=>{window.RafiqPhone={queueSync(){},googleLogin(){window.rafiqGoogleResult(window.mockToken,window.mockError||'')}}});
 await p.goto('http://localhost:5817/');
 await p.waitForSelector('[data-google-login]');
 await p.evaluate(async()=>{window.d=await import('/js/db.js');window.s=await import('/js/sync.js')});
 return p;
}
try{
 const a=await setup();
 await a.waitForSelector('[data-account=guest]');
 await a.click('[data-google-login]');
 const popup=a.context().waitForEvent('page',{timeout:8000});
 await a.click('[data-google-continue]');
 const w=await popup;await w.waitForLoadState();
 await w.getByText('Add new account').click();
 const email='test'+Date.now()+'@example.org';
 await w.fill('#email-input',email);
 await w.getByRole('button',{name:'Sign in with Google.com'}).click();
 await a.waitForSelector('[data-mail-off]');
 const sub=await a.evaluate(async()=>{
   const d=await import('/js/db.js'),s=await import('/js/sync.js');
   await d.put('notes',{id:'web',text:'web',s:1,a1:1,a2:1,riwaya:'hafs',createdAt:new Date().toISOString()});
   await s.syncNow();
   const {services}=await import('/js/vendor/access.js');
   const auth=services({projectId:'demo-rafiq'}).auth;
   await auth.authStateReady(); return auth.currentUser.providerData[0].uid;
 });
 const c=await setup(true);
 await c.evaluate(async({sub,email})=>{
   window.mockToken=JSON.stringify({sub,email,email_verified:true,iss:'https://accounts.google.com',aud:'123-test.apps.googleusercontent.com'});
   await d.put('notes',{id:'mobile',text:'mobile',s:1,a1:1,a2:1,riwaya:'hafs',createdAt:new Date().toISOString()});
 },{sub,email});
 await c.click('[data-google-login]');
 await c.evaluate(()=>{window.savedToken=window.mockToken;window.mockToken='';window.mockError='cancel'});
 await c.click('[data-google-continue]');
 await c.waitForSelector('[data-result] bdi');
 assert.match(await c.innerText('[data-result]'),/SHA-1.*Google \/ cancel/);
 await c.evaluate(()=>{window.mockToken=window.savedToken;window.mockError=''});
 await c.route('**/documents/profiles/**',r=>r.fulfill({status:403,contentType:'application/json',body:'{"error":{"status":"PERMISSION_DENIED"}}',headers:{'Access-Control-Allow-Origin':'*'}}));
 await c.click('[data-google-continue]');
 await c.waitForFunction(()=>document.querySelector('[data-result]')?.textContent.includes('Firestore / denied'));
 assert.equal(await c.evaluate(()=>d.state.notes.size),1);
 await c.unroute('**/documents/profiles/**');
 console.log('PASS visible Android cancellation and Firestore denial, local notes preserved');
 await c.click('[data-google-continue]');
 await c.waitForSelector('[data-mail-off]');
 for(const p of [c,a]){
  const ids=await p.evaluate(async()=>{
    const d=await import('/js/db.js'),s=await import('/js/sync.js');
    await s.syncNow();return [...d.state.notes.keys()].sort();
  });
  assert.deepEqual(ids,['mobile','web']);
 }
 assert.equal(await c.innerText('[data-account=google] bdi'),email);
 for(let i=0;i<7;i++) await c.click('[data-next]');
 await c.waitForSelector('[data-map]');
 await c.evaluate(async()=>{await (await import('/js/sync.js')).syncNow()});
 assert.equal(await c.innerText('[data-account=google] bdi'),email);
 assert.ok((await c.innerText('[data-cloud]')).match(/[0-9٠-٩]/));
 await c.context().setOffline(true);
 await c.waitForFunction(()=>!navigator.onLine);
 assert.equal(await c.innerText('[data-account=google] bdi'),email);
 await c.context().setOffline(false);
 await c.click('[data-account] a');
 await c.waitForSelector('#sec-sync');
 assert.equal(await c.innerText('[data-account=google] bdi'),email);
 assert.ok(await c.evaluate(()=>document.body.scrollWidth<=innerWidth));
 console.log('PASS signed-in email on welcome, home, offline, settings and last sync time');
 await c.click('[data-account] [data-mail-off]');
 await c.click('[data-ok]');
 await c.waitForSelector('[data-google-login]');
 await c.waitForSelector('[data-account=guest]');
 assert.ok(!(await c.innerText('body')).includes(email));
 assert.equal(await c.evaluate(async()=> (await import('/js/db.js')).state.notes.size),0);
 assert.equal(await a.evaluate(async()=> (await import('/js/db.js')).state.notes.size),2);
 console.log('PASS sign-out clears only the local device');
 console.log('PASS Google popup, simulated mobile credential, guest merge, bidirectional notes');
}finally{await b.close()}
