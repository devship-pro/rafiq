import{c as M}from"./sync-O6WOJRX5.js";var xf=()=>{};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ff=function(r){let t=[],e=0;for(let n=0;n<r.length;n++){let s=r.charCodeAt(n);s<128?t[e++]=s:s<2048?(t[e++]=s>>6|192,t[e++]=s&63|128):(s&64512)===55296&&n+1<r.length&&(r.charCodeAt(n+1)&64512)===56320?(s=65536+((s&1023)<<10)+(r.charCodeAt(++n)&1023),t[e++]=s>>18|240,t[e++]=s>>12&63|128,t[e++]=s>>6&63|128,t[e++]=s&63|128):(t[e++]=s>>12|224,t[e++]=s>>6&63|128,t[e++]=s&63|128)}return t},gm=function(r){let t=[],e=0,n=0;for(;e<r.length;){let s=r[e++];if(s<128)t[n++]=String.fromCharCode(s);else if(s>191&&s<224){let i=r[e++];t[n++]=String.fromCharCode((s&31)<<6|i&63)}else if(s>239&&s<365){let i=r[e++],o=r[e++],u=r[e++],B=((s&7)<<18|(i&63)<<12|(o&63)<<6|u&63)-65536;t[n++]=String.fromCharCode(55296+(B>>10)),t[n++]=String.fromCharCode(56320+(B&1023))}else{let i=r[e++],o=r[e++];t[n++]=String.fromCharCode((s&15)<<12|(i&63)<<6|o&63)}}return t.join("")},Pf={byteToCharMap_:null,charToByteMap_:null,byteToCharMapWebSafe_:null,charToByteMapWebSafe_:null,ENCODED_VALS_BASE:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",get ENCODED_VALS(){return this.ENCODED_VALS_BASE+"+/="},get ENCODED_VALS_WEBSAFE(){return this.ENCODED_VALS_BASE+"-_."},HAS_NATIVE_SUPPORT:typeof atob=="function",encodeByteArray(r,t){if(!Array.isArray(r))throw Error("encodeByteArray takes an array as a parameter");this.init_();let e=t?this.byteToCharMapWebSafe_:this.byteToCharMap_,n=[];for(let s=0;s<r.length;s+=3){let i=r[s],o=s+1<r.length,u=o?r[s+1]:0,B=s+2<r.length,l=B?r[s+2]:0,f=i>>2,d=(i&3)<<4|u>>4,_=(u&15)<<2|l>>6,b=l&63;B||(b=64,o||(_=64)),n.push(e[f],e[d],e[_],e[b])}return n.join("")},encodeString(r,t){return this.HAS_NATIVE_SUPPORT&&!t?btoa(r):this.encodeByteArray(Ff(r),t)},decodeString(r,t){return this.HAS_NATIVE_SUPPORT&&!t?atob(r):gm(this.decodeStringToByteArray(r,t))},decodeStringToByteArray(r,t){this.init_();let e=t?this.charToByteMapWebSafe_:this.charToByteMap_,n=[];for(let s=0;s<r.length;){let i=e[r.charAt(s++)],u=s<r.length?e[r.charAt(s)]:0;++s;let l=s<r.length?e[r.charAt(s)]:64;++s;let d=s<r.length?e[r.charAt(s)]:64;if(++s,i==null||u==null||l==null||d==null)throw new Cu;let _=i<<2|u>>4;if(n.push(_),l!==64){let b=u<<4&240|l>>2;if(n.push(b),d!==64){let p=l<<6&192|d;n.push(p)}}}return n},init_(){if(!this.byteToCharMap_){this.byteToCharMap_={},this.charToByteMap_={},this.byteToCharMapWebSafe_={},this.charToByteMapWebSafe_={};for(let r=0;r<this.ENCODED_VALS.length;r++)this.byteToCharMap_[r]=this.ENCODED_VALS.charAt(r),this.charToByteMap_[this.byteToCharMap_[r]]=r,this.byteToCharMapWebSafe_[r]=this.ENCODED_VALS_WEBSAFE.charAt(r),this.charToByteMapWebSafe_[this.byteToCharMapWebSafe_[r]]=r,r>=this.ENCODED_VALS_BASE.length&&(this.charToByteMap_[this.ENCODED_VALS_WEBSAFE.charAt(r)]=r,this.charToByteMapWebSafe_[this.ENCODED_VALS.charAt(r)]=r)}}},Cu=class extends Error{constructor(){super(...arguments),this.name="DecodeBase64StringError"}},mm=function(r){let t=Ff(r);return Pf.encodeByteArray(t,!0)},qs=function(r){return mm(r).replace(/\./g,"")},Lf=function(r){try{return Pf.decodeString(r,!0)}catch(t){console.error("base64Decode failed: ",t)}return null};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Vf(){if(typeof self<"u")return self;if(typeof window<"u")return window;if(typeof global<"u")return global;throw new Error("Unable to locate global object.")}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Em=()=>Vf().__FIREBASE_DEFAULTS__,_m=()=>{if(typeof process>"u"||typeof process.env>"u")return;let r=process.env.__FIREBASE_DEFAULTS__;if(r)return JSON.parse(r)},Dm=/^(?:(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)*localhost|127\.0\.0\.1|\[::1\]|::1)$/i,ym=/^(?:(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)*localhost|127\.0\.0\.1|\[::1\]):(\d{1,5})$/i,Nf=new Set;function fu(r){Nf.has(r)||(Nf.add(r),console.warn(`[@firebase/util] ${r}`))}function wm(r){if(typeof r!="string")return!1;let t=ym.exec(r);if(!t)return!1;let e=Number(t[1]);return e>=1&&e<=65535}function Im(r){if(!r||typeof r!="object"||Array.isArray(r))return;let t=r;if("forceEnvironment"in t&&(fu("Ignoring `forceEnvironment` in the __FIREBASE_DEFAULTS__ cookie."),delete t.forceEnvironment),"emulatorHosts"in t){let e=typeof location<"u"&&location?location.hostname:document.location?.hostname;if(!e||!Dm.test(e))fu(`Ignoring \`emulatorHosts\` in the __FIREBASE_DEFAULTS__ cookie because '${e||"unknown"}' is not a loopback address, so the SDK will connect to production services. Call connect*Emulator() to use the emulators here.`),delete t.emulatorHosts;else if(!t.emulatorHosts||typeof t.emulatorHosts!="object"||Array.isArray(t.emulatorHosts))delete t.emulatorHosts;else{for(let n of Object.keys(t.emulatorHosts)){let s=t.emulatorHosts[n];wm(s)||(fu(`Ignoring \`emulatorHosts.${n}\` in the __FIREBASE_DEFAULTS__ cookie because '${String(s)}' is not a loopback host, so '${n}' will connect to production. Call connect*Emulator() to use an emulator on another host.`),delete t.emulatorHosts[n])}Object.keys(t.emulatorHosts).length===0&&delete t.emulatorHosts}}return Object.keys(t).length>0?t:void 0}var Tm=()=>{if(typeof document>"u")return;let r;try{r=document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/)}catch{return}let t=r&&Lf(r[1]);return t?Im(JSON.parse(t)):void 0},io=()=>{try{return xf()||Em()||_m()||Tm()}catch(r){console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${r}`);return}},bm=r=>io()?.emulatorHosts?.[r],kf=r=>{let t=bm(r);if(!t)return;let e=t.lastIndexOf(":");if(e<=0||e+1===t.length)throw new Error(`Invalid host ${t} with no separate hostname and port!`);let n=parseInt(t.substring(e+1),10);return t[0]==="["?[t.substring(1,e-1),n]:[t.substring(0,e),n]},gu=()=>io()?.config,My=r=>io()?.[`_${r}`];/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var so=class{constructor(){this.reject=()=>{},this.resolve=()=>{},this.promise=new Promise((t,e)=>{this.resolve=t,this.reject=e})}wrapCallback(t){return(e,n)=>{e?this.reject(e):this.resolve(n),typeof t=="function"&&(this.promise.catch(()=>{}),t.length===1?t(e):t(e,n))}}};/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Mf(r,t){if(r.uid)throw new Error('The "uid" field is no longer supported by mockUserToken. Please use "sub" instead for Firebase Auth User ID.');let e={alg:"none",type:"JWT"},n=t||"demo-project",s=r.iat||0,i=r.sub||r.user_id;if(!i)throw new Error("mockUserToken must contain 'sub' or 'user_id' field!");let o={iss:`https://securetoken.google.com/${n}`,aud:n,iat:s,exp:s+3600,auth_time:s,sub:i,user_id:i,firebase:{sign_in_provider:"custom",identities:{}},...r};return[qs(JSON.stringify(e)),qs(JSON.stringify(o)),""].join(".")}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function oo(){return typeof navigator<"u"&&typeof navigator.userAgent=="string"?navigator.userAgent:""}function Gy(){return typeof window<"u"&&!!(window.cordova||window.phonegap||window.PhoneGap)&&/ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test(oo())}function Am(){let r=io()?.forceEnvironment;if(r==="node")return!0;if(r==="browser")return!1;try{return Object.prototype.toString.call(global.process)==="[object process]"}catch{return!1}}function Hy(){return typeof navigator<"u"&&navigator.userAgent==="Cloudflare-Workers"}function Uy(){let r=typeof chrome=="object"?chrome.runtime:typeof browser=="object"?browser.runtime:void 0;return typeof r=="object"&&r.id!==void 0}function qy(){return typeof navigator=="object"&&navigator.product==="ReactNative"}function jy(){let r=oo();return r.indexOf("MSIE ")>=0||r.indexOf("Trident/")>=0}function Gf(){return!Am()&&!!navigator.userAgent&&navigator.userAgent.includes("Safari")&&!navigator.userAgent.includes("Chrome")}function mu(){try{return typeof indexedDB=="object"}catch{return!1}}function Hf(){return new Promise((r,t)=>{try{let e=!0,n="validate-browser-context-for-indexeddb-analytics-module",s=self.indexedDB.open(n);s.onsuccess=()=>{s.result.close(),e||self.indexedDB.deleteDatabase(n),r(!0)},s.onupgradeneeded=()=>{e=!1},s.onerror=()=>{t(s.error?.message||"")}}catch(e){t(e)}})}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var vm="FirebaseError",Ze=class r extends Error{constructor(t,e,n){super(e),this.code=t,this.customData=n,this.name=vm,Object.setPrototypeOf(this,r.prototype),Error.captureStackTrace&&Error.captureStackTrace(this,js.prototype.create)}},js=class{constructor(t,e,n){this.service=t,this.serviceName=e,this.errors=n}create(t,...e){let n=e[0]||{},s=`${this.service}/${t}`,i=this.errors[t],o=i?Sm(i,n):"Error",u=`${this.serviceName}: ${o} (${s}).`;return new Ze(s,u,n)}};function Sm(r,t){try{let e=0,n="";for(;e<r.length;){let s=r.indexOf("{$",e);if(s===-1){n+=r.substring(e);break}let i=r.indexOf("}",s+2);if(i===-1){n+=r.substring(e);break}let o=r.substring(s+2,i),u=t[o];n+=r.substring(e,s)+(u!=null?String(u):`<${o}?>`),e=i+1}return n}catch{return r}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Jy(r){for(let t in r)if(Object.prototype.hasOwnProperty.call(r,t))return!1;return!0}function $n(r,t){if(r===t)return!0;let e=Object.keys(r),n=Object.keys(t);for(let s of e){if(!n.includes(s))return!1;let i=r[s],o=t[s];if(Of(i)&&Of(o)){if(!$n(i,o))return!1}else if(i!==o)return!1}for(let s of n)if(!e.includes(s))return!1;return!0}function Of(r){return r!==null&&typeof r=="object"}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Ky(r){let t=[];for(let[e,n]of Object.entries(r))Array.isArray(n)?n.forEach(s=>{t.push(encodeURIComponent(e)+"="+encodeURIComponent(s))}):t.push(encodeURIComponent(e)+"="+encodeURIComponent(n));return t.length?"&"+t.join("&"):""}function zy(r){let t={};return r.replace(/^\?/,"").split("&").forEach(n=>{if(n){let[s,i]=n.split("=");t[decodeURIComponent(s)]=decodeURIComponent(i)}}),t}function Qy(r){let t=r.indexOf("?");if(!t)return"";let e=r.indexOf("#",t);return r.substring(t,e>0?e:void 0)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function $y(r,t){let e=new pu(r,t);return e.subscribe.bind(e)}var pu=class{constructor(t,e){this.observers=[],this.unsubscribes=[],this.observerCount=0,this.task=Promise.resolve(),this.finalized=!1,this.onNoObservers=e,this.task.then(()=>{t(this)}).catch(n=>{this.error(n)})}next(t){this.forEachObserver(e=>{e.next(t)})}error(t){this.forEachObserver(e=>{e.error(t)}),this.close(t)}complete(){this.forEachObserver(t=>{t.complete()}),this.close()}subscribe(t,e,n){let s;if(t===void 0&&e===void 0&&n===void 0)throw new Error("Missing Observer.");Rm(t,["next","error","complete"])?s=t:s={next:t,error:e,complete:n},s.next===void 0&&(s.next=du),s.error===void 0&&(s.error=du),s.complete===void 0&&(s.complete=du);let i=this.unsubscribeOne.bind(this,this.observers.length);return this.finalized&&this.task.then(()=>{try{this.finalError?s.error(this.finalError):s.complete()}catch{}}),this.observers.push(s),i}unsubscribeOne(t){this.observers===void 0||this.observers[t]===void 0||(delete this.observers[t],this.observerCount-=1,this.observerCount===0&&this.onNoObservers!==void 0&&this.onNoObservers(this))}forEachObserver(t){if(!this.finalized)for(let e=0;e<this.observers.length;e++)this.sendOne(e,t)}sendOne(t,e){this.task.then(()=>{if(this.observers!==void 0&&this.observers[t]!==void 0)try{e(this.observers[t])}catch(n){typeof console<"u"&&console.error&&console.error(n)}})}close(t){this.finalized||(this.finalized=!0,t!==void 0&&(this.finalError=t),this.task.then(()=>{this.observers=void 0,this.onNoObservers=void 0}))}};function Rm(r,t){if(typeof r!="object"||r===null)return!1;for(let e of t)if(e in r&&typeof r[e]=="function")return!0;return!1}function du(){}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Wy=14400*1e3;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Ce(r){return r&&r._delegate?r._delegate:r}/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Eu(r){try{return(r.startsWith("http://")||r.startsWith("https://")?new URL(r).hostname:r).endsWith(".cloudworkstations.dev")}catch{return!1}}async function Uf(r){return(await fetch(r,{credentials:"include"})).ok}/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var tn=class{constructor(t,e,n){this.name=t,this.instanceFactory=e,this.type=n,this.multipleInstances=!1,this.serviceProps={},this.instantiationMode="LAZY",this.onInstanceCreated=null}setInstantiationMode(t){return this.instantiationMode=t,this}setMultipleInstances(t){return this.multipleInstances=t,this}setServiceProps(t){return this.serviceProps=t,this}setInstanceCreatedCallback(t){return this.onInstanceCreated=t,this}};/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Wn="[DEFAULT]";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var _u=class{constructor(t,e){this.name=t,this.container=e,this.component=null,this.instances=new Map,this.instancesDeferred=new Map,this.instancesOptions=new Map,this.onInitCallbacks=new Map}get(t){let e=this.normalizeInstanceIdentifier(t);if(!this.instancesDeferred.has(e)){let n=new so;if(this.instancesDeferred.set(e,n),this.isInitialized(e)||this.shouldAutoInitialize())try{let s=this.getOrInitializeService({instanceIdentifier:e});s&&n.resolve(s)}catch{}}return this.instancesDeferred.get(e).promise}getImmediate(t){let e=this.normalizeInstanceIdentifier(t?.identifier),n=t?.optional??!1;if(this.isInitialized(e)||this.shouldAutoInitialize())try{return this.getOrInitializeService({instanceIdentifier:e})}catch(s){if(n)return null;throw s}else{if(n)return null;throw Error(`Service ${this.name} is not available`)}}getComponent(){return this.component}setComponent(t){if(t.name!==this.name)throw Error(`Mismatching Component ${t.name} for Provider ${this.name}.`);if(this.component)throw Error(`Component for ${this.name} has already been provided`);if(this.component=t,!!this.shouldAutoInitialize()){if(Nm(t))try{this.getOrInitializeService({instanceIdentifier:Wn})}catch{}for(let[e,n]of this.instancesDeferred.entries()){let s=this.normalizeInstanceIdentifier(e);try{let i=this.getOrInitializeService({instanceIdentifier:s});n.resolve(i)}catch{}}}}clearInstance(t=Wn){this.instancesDeferred.delete(t),this.instancesOptions.delete(t),this.instances.delete(t)}async delete(){let t=Array.from(this.instances.values());await Promise.all([...t.filter(e=>"INTERNAL"in e).map(e=>e.INTERNAL.delete()),...t.filter(e=>"_delete"in e).map(e=>e._delete())])}isComponentSet(){return this.component!=null}isInitialized(t=Wn){return this.instances.has(t)}getOptions(t=Wn){return this.instancesOptions.get(t)||{}}initialize(t={}){let{options:e={}}=t,n=this.normalizeInstanceIdentifier(t.instanceIdentifier);if(this.isInitialized(n))throw Error(`${this.name}(${n}) has already been initialized`);if(!this.isComponentSet())throw Error(`Component ${this.name} has not been registered yet`);let s=this.getOrInitializeService({instanceIdentifier:n,options:e});for(let[i,o]of this.instancesDeferred.entries()){let u=this.normalizeInstanceIdentifier(i);n===u&&o.resolve(s)}return s}onInit(t,e){let n=this.normalizeInstanceIdentifier(e),s=this.onInitCallbacks.get(n)??new Set;s.add(t),this.onInitCallbacks.set(n,s);let i=this.instances.get(n);return i&&t(i,n),()=>{s.delete(t)}}invokeOnInitCallbacks(t,e){let n=this.onInitCallbacks.get(e);if(n)for(let s of n)try{s(t,e)}catch{}}getOrInitializeService({instanceIdentifier:t,options:e={}}){let n=this.instances.get(t);if(!n&&this.component&&(n=this.component.instanceFactory(this.container,{instanceIdentifier:xm(t),options:e}),this.instances.set(t,n),this.instancesOptions.set(t,e),this.invokeOnInitCallbacks(n,t),this.component.onInstanceCreated))try{this.component.onInstanceCreated(this.container,t,n)}catch{}return n||null}normalizeInstanceIdentifier(t=Wn){return this.component?this.component.multipleInstances?t:Wn:t}shouldAutoInitialize(){return!!this.component&&this.component.instantiationMode!=="EXPLICIT"}};function xm(r){return r===Wn?void 0:r}function Nm(r){return r.instantiationMode==="EAGER"}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ao=class{constructor(t){this.name=t,this.providers=new Map}addComponent(t){let e=this.getProvider(t.name);if(e.isComponentSet())throw new Error(`Component ${t.name} has already been registered with ${this.name}`);e.setComponent(t)}addOrOverwriteComponent(t){this.getProvider(t.name).isComponentSet()&&this.providers.delete(t.name),this.addComponent(t)}getProvider(t){if(this.providers.has(t))return this.providers.get(t);let e=new _u(t,this);return this.providers.set(t,e),e}getProviders(){return Array.from(this.providers.values())}};/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var qf;(function(r){r.LAZY="LAZY",r.EAGER="EAGER",r.EXPLICIT="EXPLICIT"})(qf||(qf={}));var jf;(function(r){r.PUBLIC="PUBLIC",r.PRIVATE="PRIVATE",r.VERSION="VERSION"})(jf||(jf={}));/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Om=[],ct;(function(r){r[r.DEBUG=0]="DEBUG",r[r.VERBOSE=1]="VERBOSE",r[r.INFO=2]="INFO",r[r.WARN=3]="WARN",r[r.ERROR=4]="ERROR",r[r.SILENT=5]="SILENT"})(ct||(ct={}));var Fm={debug:ct.DEBUG,verbose:ct.VERBOSE,info:ct.INFO,warn:ct.WARN,error:ct.ERROR,silent:ct.SILENT},Pm=ct.INFO,Lm={[ct.DEBUG]:"log",[ct.VERBOSE]:"log",[ct.INFO]:"info",[ct.WARN]:"warn",[ct.ERROR]:"error"},Vm=(r,t,...e)=>{if(t<r.logLevel)return;let n=new Date().toISOString(),s=Lm[t];if(s)console[s](`[${n}]  ${r.name}:`,...e);else throw new Error(`Attempted to log a message with an invalid logType (value: ${t})`)},Or=class{constructor(t){this.name=t,this._logLevel=Pm,this._logHandler=Vm,this._userLogHandler=null,Om.push(this)}get logLevel(){return this._logLevel}set logLevel(t){if(!(t in ct))throw new TypeError(`Invalid value "${t}" assigned to \`logLevel\``);this._logLevel=t}setLogLevel(t){this._logLevel=typeof t=="string"?Fm[t]:t}get logHandler(){return this._logHandler}set logHandler(t){if(typeof t!="function")throw new TypeError("Value assigned to `logHandler` must be a function");this._logHandler=t}get userLogHandler(){return this._userLogHandler}set userLogHandler(t){this._userLogHandler=t}debug(...t){this._userLogHandler&&this._userLogHandler(this,ct.DEBUG,...t),this._logHandler(this,ct.DEBUG,...t)}log(...t){this._userLogHandler&&this._userLogHandler(this,ct.VERBOSE,...t),this._logHandler(this,ct.VERBOSE,...t)}info(...t){this._userLogHandler&&this._userLogHandler(this,ct.INFO,...t),this._logHandler(this,ct.INFO,...t)}warn(...t){this._userLogHandler&&this._userLogHandler(this,ct.WARN,...t),this._logHandler(this,ct.WARN,...t)}error(...t){this._userLogHandler&&this._userLogHandler(this,ct.ERROR,...t),this._logHandler(this,ct.ERROR,...t)}};var km=(r,t)=>t.some(e=>r instanceof e),Jf,Kf;function Mm(){return Jf||(Jf=[IDBDatabase,IDBObjectStore,IDBIndex,IDBCursor,IDBTransaction])}function Gm(){return Kf||(Kf=[IDBCursor.prototype.advance,IDBCursor.prototype.continue,IDBCursor.prototype.continuePrimaryKey])}var zf=new WeakMap,yu=new WeakMap,Qf=new WeakMap,Du=new WeakMap,Iu=new WeakMap;function Hm(r){let t=new Promise((e,n)=>{let s=()=>{r.removeEventListener("success",i),r.removeEventListener("error",o)},i=()=>{e(Me(r.result)),s()},o=()=>{n(r.error),s()};r.addEventListener("success",i),r.addEventListener("error",o)});return t.then(e=>{e instanceof IDBCursor&&zf.set(e,r)}).catch(()=>{}),Iu.set(t,r),t}function Um(r){if(yu.has(r))return;let t=new Promise((e,n)=>{let s=()=>{r.removeEventListener("complete",i),r.removeEventListener("error",o),r.removeEventListener("abort",o)},i=()=>{e(),s()},o=()=>{n(r.error||new DOMException("AbortError","AbortError")),s()};r.addEventListener("complete",i),r.addEventListener("error",o),r.addEventListener("abort",o)});yu.set(r,t)}var wu={get(r,t,e){if(r instanceof IDBTransaction){if(t==="done")return yu.get(r);if(t==="objectStoreNames")return r.objectStoreNames||Qf.get(r);if(t==="store")return e.objectStoreNames[1]?void 0:e.objectStore(e.objectStoreNames[0])}return Me(r[t])},set(r,t,e){return r[t]=e,!0},has(r,t){return r instanceof IDBTransaction&&(t==="done"||t==="store")?!0:t in r}};function $f(r){wu=r(wu)}function qm(r){return r===IDBDatabase.prototype.transaction&&!("objectStoreNames"in IDBTransaction.prototype)?function(t,...e){let n=r.call(uo(this),t,...e);return Qf.set(n,t.sort?t.sort():[t]),Me(n)}:Gm().includes(r)?function(...t){return r.apply(uo(this),t),Me(zf.get(this))}:function(...t){return Me(r.apply(uo(this),t))}}function jm(r){return typeof r=="function"?qm(r):(r instanceof IDBTransaction&&Um(r),km(r,Mm())?new Proxy(r,wu):r)}function Me(r){if(r instanceof IDBRequest)return Hm(r);if(Du.has(r))return Du.get(r);let t=jm(r);return t!==r&&(Du.set(r,t),Iu.set(t,r)),t}var uo=r=>Iu.get(r);function Yf(r,t,{blocked:e,upgrade:n,blocking:s,terminated:i}={}){let o=indexedDB.open(r,t),u=Me(o);return n&&o.addEventListener("upgradeneeded",B=>{n(Me(o.result),B.oldVersion,B.newVersion,Me(o.transaction),B)}),e&&o.addEventListener("blocked",B=>e(B.oldVersion,B.newVersion,B)),u.then(B=>{i&&B.addEventListener("close",()=>i()),s&&B.addEventListener("versionchange",l=>s(l.oldVersion,l.newVersion,l))}).catch(()=>{}),u}var Jm=["get","getKey","getAll","getAllKeys","count"],Km=["put","add","delete","clear"],Tu=new Map;function Wf(r,t){if(!(r instanceof IDBDatabase&&!(t in r)&&typeof t=="string"))return;if(Tu.get(t))return Tu.get(t);let e=t.replace(/FromIndex$/,""),n=t!==e,s=Km.includes(e);if(!(e in(n?IDBIndex:IDBObjectStore).prototype)||!(s||Jm.includes(e)))return;let i=async function(o,...u){let B=this.transaction(o,s?"readwrite":"readonly"),l=B.store;return n&&(l=l.index(u.shift())),(await Promise.all([l[e](...u),s&&B.done]))[0]};return Tu.set(t,i),i}$f(r=>({...r,get:(t,e,n)=>Wf(t,e)||r.get(t,e,n),has:(t,e)=>!!Wf(t,e)||r.has(t,e)}));/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Au=class{constructor(t){this.container=t}getPlatformInfoString(){return this.container.getProviders().map(e=>{if(zm(e)){let n=e.getImmediate();return`${n.library}/${n.version}`}else return null}).filter(e=>e).join(" ")}};function zm(r){return r.getComponent()?.type==="VERSION"}var vu="@firebase/app",Xf="0.16.8";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ge=new Or("@firebase/app"),Qm="@firebase/app-compat",$m="@firebase/analytics-compat",Wm="@firebase/analytics",Ym="@firebase/app-check-compat",Xm="@firebase/app-check",Zm="@firebase/auth",tE="@firebase/auth-compat",eE="@firebase/crashlytics",nE="@firebase/database",rE="@firebase/data-connect",sE="@firebase/database-compat",iE="@firebase/functions",oE="@firebase/functions-compat",aE="@firebase/installations",uE="@firebase/installations-compat",BE="@firebase/messaging",cE="@firebase/messaging-compat",lE="@firebase/performance",hE="@firebase/performance-compat",fE="@firebase/remote-config",dE="@firebase/remote-config-compat",CE="@firebase/storage",pE="@firebase/storage-compat",gE="@firebase/firestore",mE="@firebase/ai",EE="@firebase/firestore-compat",_E="firebase",DE="13.5.0";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Su="[DEFAULT]",yE={[vu]:"fire-core",[Qm]:"fire-core-compat",[Wm]:"fire-analytics",[$m]:"fire-analytics-compat",[Xm]:"fire-app-check",[Ym]:"fire-app-check-compat",[Zm]:"fire-auth",[tE]:"fire-auth-compat",[eE]:"fire-cls",[nE]:"fire-rtdb",[rE]:"fire-data-connect",[sE]:"fire-rtdb-compat",[iE]:"fire-fn",[oE]:"fire-fn-compat",[aE]:"fire-iid",[uE]:"fire-iid-compat",[BE]:"fire-fcm",[cE]:"fire-fcm-compat",[lE]:"fire-perf",[hE]:"fire-perf-compat",[fE]:"fire-rc",[dE]:"fire-rc-compat",[CE]:"fire-gcs",[pE]:"fire-gcs-compat",[gE]:"fire-fst",[EE]:"fire-fst-compat",[mE]:"fire-vertex","fire-js":"fire-js",[_E]:"fire-js-all"};/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Js=new Map,wE=new Map,Ru=new Map;function Zf(r,t){try{r.container.addComponent(t)}catch(e){Ge.debug(`Component ${t.name} failed to register with FirebaseApp ${r.name}`,e)}}function Ks(r){let t=r.name;if(Ru.has(t))return Ge.debug(`There were multiple attempts to register component ${t}.`),!1;Ru.set(t,r);for(let e of Js.values())Zf(e,r);for(let e of wE.values())Zf(e,r);return!0}function rd(r,t){let e=r.container.getProvider("heartbeat").getImmediate({optional:!0});return e&&e.triggerHeartbeat(),r.container.getProvider(t)}function sd(r){return r==null?!1:r.settings!==void 0}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var IE={"no-app":"No Firebase App '{$appName}' has been created - call initializeApp() first","bad-app-name":"Illegal App name: '{$appName}'","duplicate-app":"Firebase App named '{$appName}' already exists with different {$mismatchedParam}. Existing: '{$oldValue}'. New: '{$newValue}'.","app-deleted":"Firebase App named '{$appName}' already deleted","server-app-deleted":"Firebase Server App has been deleted","no-options":"Need to provide options, when not being deployed to hosting via source.","invalid-app-argument":"firebase.{$appName}() takes either no argument or a Firebase App instance.","invalid-log-argument":"First argument to `onLog` must be null or a function.","idb-open":"Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.","idb-get":"Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.","idb-set":"Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.","idb-delete":"Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}.","finalization-registry-not-supported":"FirebaseServerApp deleteOnDeref field defined but the JS runtime does not support FinalizationRegistry.","invalid-server-app-environment":"FirebaseServerApp is not for use in browser environments."},en=new js("app","Firebase",IE);/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var xu=class{constructor(t,e,n){this._isDeleted=!1,this._options={...t},this._config={...e},this._name=e.name,this._automaticDataCollectionEnabled=e.automaticDataCollectionEnabled,this._container=n,this.container.addComponent(new tn("app",()=>this,"PUBLIC"))}get automaticDataCollectionEnabled(){return this.checkDestroyed(),this._automaticDataCollectionEnabled}set automaticDataCollectionEnabled(t){this.checkDestroyed(),this._automaticDataCollectionEnabled=t}get name(){return this.checkDestroyed(),this._name}get options(){return this.checkDestroyed(),this._options}get config(){return this.checkDestroyed(),this._config}get container(){return this._container}get isDeleted(){return this._isDeleted}set isDeleted(t){this._isDeleted=t}checkDestroyed(){if(this.isDeleted)throw en.create("app-deleted",{appName:this._name})}};/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var id=DE;function TE(r,t={}){let e=r;typeof t!="object"&&(t={name:t});let n={name:Su,automaticDataCollectionEnabled:!0,...t},s=n.name;if(typeof s!="string"||!s)throw en.create("bad-app-name",{appName:String(s)});if(e||(e=gu()),!e)throw en.create("no-options");let i=Js.get(s);if(i)if($n(e,i.options)){if($n(n,i.config))return i;throw en.create("duplicate-app",{appName:s,mismatchedParam:"config",oldValue:JSON.stringify(i.config),newValue:JSON.stringify(n)})}else throw en.create("duplicate-app",{appName:s,mismatchedParam:"options",oldValue:JSON.stringify(i.options),newValue:JSON.stringify(e)});let o=new ao(s);for(let B of Ru.values())o.addComponent(B);let u=new xu(e,n,o);return Js.set(s,u),u}function od(r=Su){let t=Js.get(r);if(!t&&r===Su&&gu())return TE();if(!t)throw en.create("no-app",{appName:r});return t}function fw(){return Array.from(Js.values())}function wn(r,t,e){let n=yE[r]??r;e&&(n+=`-${e}`);let s=n.match(/\s|\//),i=t.match(/\s|\//);if(s||i){let o=[`Unable to register library "${n}" with version "${t}":`];s&&o.push(`library name "${n}" contains illegal characters (whitespace or "/")`),s&&i&&o.push("and"),i&&o.push(`version name "${t}" contains illegal characters (whitespace or "/")`),Ge.warn(o.join(" "));return}Ks(new tn(`${n}-version`,()=>({library:n,version:t}),"VERSION"))}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var bE="firebase-heartbeat-database",AE=1,zs="firebase-heartbeat-store",bu=null;function ad(){return bu||(bu=Yf(bE,AE,{upgrade:(r,t)=>{switch(t){case 0:try{r.createObjectStore(zs)}catch(e){console.warn(e)}}}}).catch(r=>{throw en.create("idb-open",{originalErrorMessage:r.message})})),bu}async function vE(r){try{let e=(await ad()).transaction(zs),n=await e.objectStore(zs).get(ud(r));return await e.done,n}catch(t){if(t instanceof Ze)Ge.warn(t.message);else{let e=en.create("idb-get",{originalErrorMessage:t?.message});Ge.warn(e.message)}}}async function td(r,t){try{let n=(await ad()).transaction(zs,"readwrite");await n.objectStore(zs).put(t,ud(r)),await n.done}catch(e){if(e instanceof Ze)Ge.warn(e.message);else{let n=en.create("idb-set",{originalErrorMessage:e?.message});Ge.warn(n.message)}}}function ud(r){return`${r.name}!${r.options.appId}`}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var SE=1024,RE=30,Nu=class{constructor(t){this.container=t,this._heartbeatsCache=null;let e=this.container.getProvider("app").getImmediate();this._storage=new Ou(e),this._heartbeatsCachePromise=this._storage.read().then(n=>(this._heartbeatsCache=n,n))}async triggerHeartbeat(){try{let e=this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(),n=ed();if(this._heartbeatsCache?.heartbeats==null&&(this._heartbeatsCache=await this._heartbeatsCachePromise,this._heartbeatsCache?.heartbeats==null)||this._heartbeatsCache.lastSentHeartbeatDate===n||this._heartbeatsCache.heartbeats.some(s=>s.date===n))return;if(this._heartbeatsCache.heartbeats.push({date:n,agent:e}),this._heartbeatsCache.heartbeats.length>RE){let s=NE(this._heartbeatsCache.heartbeats);this._heartbeatsCache.heartbeats.splice(s,1)}return this._storage.overwrite(this._heartbeatsCache)}catch(t){Ge.warn(t)}}async getHeartbeatsHeader(){try{if(this._heartbeatsCache===null&&await this._heartbeatsCachePromise,this._heartbeatsCache?.heartbeats==null||this._heartbeatsCache.heartbeats.length===0)return"";let t=ed(),{heartbeatsToSend:e,unsentEntries:n}=xE(this._heartbeatsCache.heartbeats),s=qs(JSON.stringify({version:2,heartbeats:e}));return this._heartbeatsCache.lastSentHeartbeatDate=t,n.length>0?(this._heartbeatsCache.heartbeats=n,await this._storage.overwrite(this._heartbeatsCache)):(this._heartbeatsCache.heartbeats=[],this._storage.overwrite(this._heartbeatsCache)),s}catch(t){return Ge.warn(t),""}}};function ed(){return new Date().toISOString().substring(0,10)}function xE(r,t=SE){let e=[],n=r.slice();for(let s of r){let i=e.find(o=>o.agent===s.agent);if(i){if(i.dates.push(s.date),nd(e)>t){i.dates.pop();break}}else if(e.push({agent:s.agent,dates:[s.date]}),nd(e)>t){e.pop();break}n=n.slice(1)}return{heartbeatsToSend:e,unsentEntries:n}}var Ou=class{constructor(t){this.app=t,this._canUseIndexedDBPromise=this.runIndexedDBEnvironmentCheck()}async runIndexedDBEnvironmentCheck(){return mu()?Hf().then(()=>!0).catch(()=>!1):!1}async read(){if(await this._canUseIndexedDBPromise){let e=await vE(this.app);return e?.heartbeats?e:{heartbeats:[]}}else return{heartbeats:[]}}async overwrite(t){if(await this._canUseIndexedDBPromise){let n=await this.read();return td(this.app,{lastSentHeartbeatDate:t.lastSentHeartbeatDate??n.lastSentHeartbeatDate,heartbeats:t.heartbeats})}else return}async add(t){if(await this._canUseIndexedDBPromise){let n=await this.read();return td(this.app,{lastSentHeartbeatDate:t.lastSentHeartbeatDate??n.lastSentHeartbeatDate,heartbeats:[...n.heartbeats,...t.heartbeats]})}else return}};function nd(r){return qs(JSON.stringify({version:2,heartbeats:r})).length}function NE(r){if(r.length===0)return-1;let t=0,e=r[0].date;for(let n=1;n<r.length;n++)r[n].date<e&&(e=r[n].date,t=n);return t}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function OE(r){Ks(new tn("platform-logger",t=>new Au(t),"PRIVATE")),Ks(new tn("heartbeat",t=>new Nu(t),"PRIVATE")),wn(vu,Xf,r),wn(vu,Xf,"esm2020"),wn("fire-js","")}/**
 * @license
 * Copyright 2026 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Fu="firebase-js-sdk-policy",FE=["https://www.googletagmanager.com/gtag/js","https://apis.google.com/js/api.js","https://www.google.com/recaptcha/api.js","https://www.google.com/recaptcha/enterprise.js"],Bo,Bd=!1;function cd(r){if(!FE.some(e=>r.startsWith(e)&&(r.length===e.length||r.charAt(e.length)==="?")))throw new TypeError(`Firebase: Refusing to load untrusted script URL: ${r}`);return r}function PE(){if(Bo===void 0){Bo=null;let r=typeof window<"u"?window.trustedTypes:void 0;if(r?.createPolicy)try{Bo=r.createPolicy(Fu,{createScriptURL:cd})}catch{Bd=!0}}return Bo}function dw(r,t){cd(t);let e=PE();if(e){r.src=e.createScriptURL(t);return}try{r.src=t}catch(n){throw Bd&&Ge.error(`Unable to load ${t} because this page requires Trusted Types for scripts but does not allow the "${Fu}" Trusted Types policy. To fix this, add "${Fu}" to the trusted-types directive of the page's Content-Security-Policy.`),n}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */OE("");var ld=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{},hd={};/** @license
Copyright The Closure Library Authors.
SPDX-License-Identifier: Apache-2.0
*/var nn,Pu;(function(){var r;/** @license

 Copyright The Closure Library Authors.
 SPDX-License-Identifier: Apache-2.0
*/function t(T,E){function y(){}y.prototype=E.prototype,T.F=E.prototype,T.prototype=new y,T.prototype.constructor=T,T.D=function(v,I,R){for(var D=Array(arguments.length-2),ae=2;ae<arguments.length;ae++)D[ae-2]=arguments[ae];return E.prototype[I].apply(v,D)}}function e(){this.blockSize=-1}function n(){this.blockSize=-1,this.blockSize=64,this.g=Array(4),this.C=Array(this.blockSize),this.o=this.h=0,this.u()}t(n,e),n.prototype.u=function(){this.g[0]=1732584193,this.g[1]=4023233417,this.g[2]=2562383102,this.g[3]=271733878,this.o=this.h=0};function s(T,E,y){y||(y=0);let v=Array(16);if(typeof E=="string")for(var I=0;I<16;++I)v[I]=E.charCodeAt(y++)|E.charCodeAt(y++)<<8|E.charCodeAt(y++)<<16|E.charCodeAt(y++)<<24;else for(I=0;I<16;++I)v[I]=E[y++]|E[y++]<<8|E[y++]<<16|E[y++]<<24;E=T.g[0],y=T.g[1],I=T.g[2];let R=T.g[3],D;D=E+(R^y&(I^R))+v[0]+3614090360&4294967295,E=y+(D<<7&4294967295|D>>>25),D=R+(I^E&(y^I))+v[1]+3905402710&4294967295,R=E+(D<<12&4294967295|D>>>20),D=I+(y^R&(E^y))+v[2]+606105819&4294967295,I=R+(D<<17&4294967295|D>>>15),D=y+(E^I&(R^E))+v[3]+3250441966&4294967295,y=I+(D<<22&4294967295|D>>>10),D=E+(R^y&(I^R))+v[4]+4118548399&4294967295,E=y+(D<<7&4294967295|D>>>25),D=R+(I^E&(y^I))+v[5]+1200080426&4294967295,R=E+(D<<12&4294967295|D>>>20),D=I+(y^R&(E^y))+v[6]+2821735955&4294967295,I=R+(D<<17&4294967295|D>>>15),D=y+(E^I&(R^E))+v[7]+4249261313&4294967295,y=I+(D<<22&4294967295|D>>>10),D=E+(R^y&(I^R))+v[8]+1770035416&4294967295,E=y+(D<<7&4294967295|D>>>25),D=R+(I^E&(y^I))+v[9]+2336552879&4294967295,R=E+(D<<12&4294967295|D>>>20),D=I+(y^R&(E^y))+v[10]+4294925233&4294967295,I=R+(D<<17&4294967295|D>>>15),D=y+(E^I&(R^E))+v[11]+2304563134&4294967295,y=I+(D<<22&4294967295|D>>>10),D=E+(R^y&(I^R))+v[12]+1804603682&4294967295,E=y+(D<<7&4294967295|D>>>25),D=R+(I^E&(y^I))+v[13]+4254626195&4294967295,R=E+(D<<12&4294967295|D>>>20),D=I+(y^R&(E^y))+v[14]+2792965006&4294967295,I=R+(D<<17&4294967295|D>>>15),D=y+(E^I&(R^E))+v[15]+1236535329&4294967295,y=I+(D<<22&4294967295|D>>>10),D=E+(I^R&(y^I))+v[1]+4129170786&4294967295,E=y+(D<<5&4294967295|D>>>27),D=R+(y^I&(E^y))+v[6]+3225465664&4294967295,R=E+(D<<9&4294967295|D>>>23),D=I+(E^y&(R^E))+v[11]+643717713&4294967295,I=R+(D<<14&4294967295|D>>>18),D=y+(R^E&(I^R))+v[0]+3921069994&4294967295,y=I+(D<<20&4294967295|D>>>12),D=E+(I^R&(y^I))+v[5]+3593408605&4294967295,E=y+(D<<5&4294967295|D>>>27),D=R+(y^I&(E^y))+v[10]+38016083&4294967295,R=E+(D<<9&4294967295|D>>>23),D=I+(E^y&(R^E))+v[15]+3634488961&4294967295,I=R+(D<<14&4294967295|D>>>18),D=y+(R^E&(I^R))+v[4]+3889429448&4294967295,y=I+(D<<20&4294967295|D>>>12),D=E+(I^R&(y^I))+v[9]+568446438&4294967295,E=y+(D<<5&4294967295|D>>>27),D=R+(y^I&(E^y))+v[14]+3275163606&4294967295,R=E+(D<<9&4294967295|D>>>23),D=I+(E^y&(R^E))+v[3]+4107603335&4294967295,I=R+(D<<14&4294967295|D>>>18),D=y+(R^E&(I^R))+v[8]+1163531501&4294967295,y=I+(D<<20&4294967295|D>>>12),D=E+(I^R&(y^I))+v[13]+2850285829&4294967295,E=y+(D<<5&4294967295|D>>>27),D=R+(y^I&(E^y))+v[2]+4243563512&4294967295,R=E+(D<<9&4294967295|D>>>23),D=I+(E^y&(R^E))+v[7]+1735328473&4294967295,I=R+(D<<14&4294967295|D>>>18),D=y+(R^E&(I^R))+v[12]+2368359562&4294967295,y=I+(D<<20&4294967295|D>>>12),D=E+(y^I^R)+v[5]+4294588738&4294967295,E=y+(D<<4&4294967295|D>>>28),D=R+(E^y^I)+v[8]+2272392833&4294967295,R=E+(D<<11&4294967295|D>>>21),D=I+(R^E^y)+v[11]+1839030562&4294967295,I=R+(D<<16&4294967295|D>>>16),D=y+(I^R^E)+v[14]+4259657740&4294967295,y=I+(D<<23&4294967295|D>>>9),D=E+(y^I^R)+v[1]+2763975236&4294967295,E=y+(D<<4&4294967295|D>>>28),D=R+(E^y^I)+v[4]+1272893353&4294967295,R=E+(D<<11&4294967295|D>>>21),D=I+(R^E^y)+v[7]+4139469664&4294967295,I=R+(D<<16&4294967295|D>>>16),D=y+(I^R^E)+v[10]+3200236656&4294967295,y=I+(D<<23&4294967295|D>>>9),D=E+(y^I^R)+v[13]+681279174&4294967295,E=y+(D<<4&4294967295|D>>>28),D=R+(E^y^I)+v[0]+3936430074&4294967295,R=E+(D<<11&4294967295|D>>>21),D=I+(R^E^y)+v[3]+3572445317&4294967295,I=R+(D<<16&4294967295|D>>>16),D=y+(I^R^E)+v[6]+76029189&4294967295,y=I+(D<<23&4294967295|D>>>9),D=E+(y^I^R)+v[9]+3654602809&4294967295,E=y+(D<<4&4294967295|D>>>28),D=R+(E^y^I)+v[12]+3873151461&4294967295,R=E+(D<<11&4294967295|D>>>21),D=I+(R^E^y)+v[15]+530742520&4294967295,I=R+(D<<16&4294967295|D>>>16),D=y+(I^R^E)+v[2]+3299628645&4294967295,y=I+(D<<23&4294967295|D>>>9),D=E+(I^(y|~R))+v[0]+4096336452&4294967295,E=y+(D<<6&4294967295|D>>>26),D=R+(y^(E|~I))+v[7]+1126891415&4294967295,R=E+(D<<10&4294967295|D>>>22),D=I+(E^(R|~y))+v[14]+2878612391&4294967295,I=R+(D<<15&4294967295|D>>>17),D=y+(R^(I|~E))+v[5]+4237533241&4294967295,y=I+(D<<21&4294967295|D>>>11),D=E+(I^(y|~R))+v[12]+1700485571&4294967295,E=y+(D<<6&4294967295|D>>>26),D=R+(y^(E|~I))+v[3]+2399980690&4294967295,R=E+(D<<10&4294967295|D>>>22),D=I+(E^(R|~y))+v[10]+4293915773&4294967295,I=R+(D<<15&4294967295|D>>>17),D=y+(R^(I|~E))+v[1]+2240044497&4294967295,y=I+(D<<21&4294967295|D>>>11),D=E+(I^(y|~R))+v[8]+1873313359&4294967295,E=y+(D<<6&4294967295|D>>>26),D=R+(y^(E|~I))+v[15]+4264355552&4294967295,R=E+(D<<10&4294967295|D>>>22),D=I+(E^(R|~y))+v[6]+2734768916&4294967295,I=R+(D<<15&4294967295|D>>>17),D=y+(R^(I|~E))+v[13]+1309151649&4294967295,y=I+(D<<21&4294967295|D>>>11),D=E+(I^(y|~R))+v[4]+4149444226&4294967295,E=y+(D<<6&4294967295|D>>>26),D=R+(y^(E|~I))+v[11]+3174756917&4294967295,R=E+(D<<10&4294967295|D>>>22),D=I+(E^(R|~y))+v[2]+718787259&4294967295,I=R+(D<<15&4294967295|D>>>17),D=y+(R^(I|~E))+v[9]+3951481745&4294967295,T.g[0]=T.g[0]+E&4294967295,T.g[1]=T.g[1]+(I+(D<<21&4294967295|D>>>11))&4294967295,T.g[2]=T.g[2]+I&4294967295,T.g[3]=T.g[3]+R&4294967295}n.prototype.v=function(T,E){E===void 0&&(E=T.length);let y=E-this.blockSize,v=this.C,I=this.h,R=0;for(;R<E;){if(I==0)for(;R<=y;)s(this,T,R),R+=this.blockSize;if(typeof T=="string"){for(;R<E;)if(v[I++]=T.charCodeAt(R++),I==this.blockSize){s(this,v),I=0;break}}else for(;R<E;)if(v[I++]=T[R++],I==this.blockSize){s(this,v),I=0;break}}this.h=I,this.o+=E},n.prototype.A=function(){var T=Array((this.h<56?this.blockSize:this.blockSize*2)-this.h);T[0]=128;for(var E=1;E<T.length-8;++E)T[E]=0;E=this.o*8;for(var y=T.length-8;y<T.length;++y)T[y]=E&255,E/=256;for(this.v(T),T=Array(16),E=0,y=0;y<4;++y)for(let v=0;v<32;v+=8)T[E++]=this.g[y]>>>v&255;return T};function i(T,E){var y=u;return Object.prototype.hasOwnProperty.call(y,T)?y[T]:y[T]=E(T)}function o(T,E){this.h=E;let y=[],v=!0;for(let I=T.length-1;I>=0;I--){let R=T[I]|0;v&&R==E||(y[I]=R,v=!1)}this.g=y}var u={};function B(T){return-128<=T&&T<128?i(T,function(E){return new o([E|0],E<0?-1:0)}):new o([T|0],T<0?-1:0)}function l(T){if(isNaN(T)||!isFinite(T))return d;if(T<0)return V(l(-T));let E=[],y=1;for(let v=0;T>=y;v++)E[v]=T/y|0,y*=4294967296;return new o(E,0)}function f(T,E){if(T.length==0)throw Error("number format error: empty string");if(E=E||10,E<2||36<E)throw Error("radix out of range: "+E);if(T.charAt(0)=="-")return V(f(T.substring(1),E));if(T.indexOf("-")>=0)throw Error('number format error: interior "-" character');let y=l(Math.pow(E,8)),v=d;for(let R=0;R<T.length;R+=8){var I=Math.min(8,T.length-R);let D=parseInt(T.substring(R,R+I),E);I<8?(I=l(Math.pow(E,I)),v=v.j(I).add(l(D))):(v=v.j(y),v=v.add(l(D)))}return v}var d=B(0),_=B(1),b=B(16777216);r=o.prototype,r.m=function(){if(O(this))return-V(this).m();let T=0,E=1;for(let y=0;y<this.g.length;y++){let v=this.i(y);T+=(v>=0?v:4294967296+v)*E,E*=4294967296}return T},r.toString=function(T){if(T=T||10,T<2||36<T)throw Error("radix out of range: "+T);if(p(this))return"0";if(O(this))return"-"+V(this).toString(T);let E=l(Math.pow(T,6));var y=this;let v="";for(;;){let I=st(y,E).g;y=J(y,I.j(E));let R=((y.g.length>0?y.g[0]:y.h)>>>0).toString(T);if(y=I,p(y))return R+v;for(;R.length<6;)R="0"+R;v=R+v}},r.i=function(T){return T<0?0:T<this.g.length?this.g[T]:this.h};function p(T){if(T.h!=0)return!1;for(let E=0;E<T.g.length;E++)if(T.g[E]!=0)return!1;return!0}function O(T){return T.h==-1}r.l=function(T){return T=J(this,T),O(T)?-1:p(T)?0:1};function V(T){let E=T.g.length,y=[];for(let v=0;v<E;v++)y[v]=~T.g[v];return new o(y,~T.h).add(_)}r.abs=function(){return O(this)?V(this):this},r.add=function(T){let E=Math.max(this.g.length,T.g.length),y=[],v=0;for(let I=0;I<=E;I++){let R=v+(this.i(I)&65535)+(T.i(I)&65535),D=(R>>>16)+(this.i(I)>>>16)+(T.i(I)>>>16);v=D>>>16,R&=65535,D&=65535,y[I]=D<<16|R}return new o(y,y[y.length-1]&-2147483648?-1:0)};function J(T,E){return T.add(V(E))}r.j=function(T){if(p(this)||p(T))return d;if(O(this))return O(T)?V(this).j(V(T)):V(V(this).j(T));if(O(T))return V(this.j(V(T)));if(this.l(b)<0&&T.l(b)<0)return l(this.m()*T.m());let E=this.g.length+T.g.length,y=[];for(var v=0;v<2*E;v++)y[v]=0;for(v=0;v<this.g.length;v++)for(let I=0;I<T.g.length;I++){let R=this.i(v)>>>16,D=this.i(v)&65535,ae=T.i(I)>>>16,qn=T.i(I)&65535;y[2*v+2*I]+=D*qn,W(y,2*v+2*I),y[2*v+2*I+1]+=R*qn,W(y,2*v+2*I+1),y[2*v+2*I+1]+=D*ae,W(y,2*v+2*I+1),y[2*v+2*I+2]+=R*ae,W(y,2*v+2*I+2)}for(T=0;T<E;T++)y[T]=y[2*T+1]<<16|y[2*T];for(T=E;T<2*E;T++)y[T]=0;return new o(y,0)};function W(T,E){for(;(T[E]&65535)!=T[E];)T[E+1]+=T[E]>>>16,T[E]&=65535,E++}function $(T,E){this.g=T,this.h=E}function st(T,E){if(p(E))throw Error("division by zero");if(p(T))return new $(d,d);if(O(T))return E=st(V(T),E),new $(V(E.g),V(E.h));if(O(E))return E=st(T,V(E)),new $(V(E.g),E.h);if(T.g.length>30){if(O(T)||O(E))throw Error("slowDivide_ only works with positive integers.");for(var y=_,v=E;v.l(T)<=0;)y=St(y),v=St(v);var I=gt(y,1),R=gt(v,1);for(v=gt(v,2),y=gt(y,2);!p(v);){var D=R.add(v);D.l(T)<=0&&(I=I.add(y),R=D),v=gt(v,1),y=gt(y,1)}return E=J(T,I.j(E)),new $(I,E)}for(I=d;T.l(E)>=0;){for(y=Math.max(1,Math.floor(T.m()/E.m())),v=Math.ceil(Math.log(y)/Math.LN2),v=v<=48?1:Math.pow(2,v-48),R=l(y),D=R.j(E);O(D)||D.l(T)>0;)y-=v,R=l(y),D=R.j(E);p(R)&&(R=_),I=I.add(R),T=J(T,D)}return new $(I,T)}r.B=function(T){return st(this,T).h},r.and=function(T){let E=Math.max(this.g.length,T.g.length),y=[];for(let v=0;v<E;v++)y[v]=this.i(v)&T.i(v);return new o(y,this.h&T.h)},r.or=function(T){let E=Math.max(this.g.length,T.g.length),y=[];for(let v=0;v<E;v++)y[v]=this.i(v)|T.i(v);return new o(y,this.h|T.h)},r.xor=function(T){let E=Math.max(this.g.length,T.g.length),y=[];for(let v=0;v<E;v++)y[v]=this.i(v)^T.i(v);return new o(y,this.h^T.h)};function St(T){let E=T.g.length+1,y=[];for(let v=0;v<E;v++)y[v]=T.i(v)<<1|T.i(v-1)>>>31;return new o(y,T.h)}function gt(T,E){let y=E>>5;E%=32;let v=T.g.length-y,I=[];for(let R=0;R<v;R++)I[R]=E>0?T.i(R+y)>>>E|T.i(R+y+1)<<32-E:T.i(R+y);return new o(I,T.h)}n.prototype.digest=n.prototype.A,n.prototype.reset=n.prototype.u,n.prototype.update=n.prototype.v,Pu=hd.Md5=n,o.prototype.add=o.prototype.add,o.prototype.multiply=o.prototype.j,o.prototype.modulo=o.prototype.B,o.prototype.compare=o.prototype.l,o.prototype.toNumber=o.prototype.m,o.prototype.toString=o.prototype.toString,o.prototype.getBits=o.prototype.i,o.fromNumber=l,o.fromString=f,nn=hd.Integer=o}).apply(typeof ld<"u"?ld:typeof self<"u"?self:typeof window<"u"?window:{});function jt(r,t,e,n){if(e==="a"&&!n)throw new TypeError("Private accessor was defined without a getter");if(typeof t=="function"?r!==t||!n:!t.has(r))throw new TypeError("Cannot read private member from an object whose class did not declare it");return e==="m"?n:e==="a"?n.call(r):n?n.value:t.get(r)}var co=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{},rn={};/** @license
Copyright The Closure Library Authors.
SPDX-License-Identifier: Apache-2.0
*/var Lu,LE,Fr,Vu,Qs,lo,ku,Mu,Gu;(function(){var r,t=Object.defineProperty;function e(a){a=[typeof globalThis=="object"&&globalThis,a,typeof window=="object"&&window,typeof self=="object"&&self,typeof co=="object"&&co];for(var c=0;c<a.length;++c){var h=a[c];if(h&&h.Math==Math)return h}throw Error("Cannot find global object")}var n=e(this);function s(a,c){if(c)t:{var h=n;a=a.split(".");for(var C=0;C<a.length-1;C++){var S=a[C];if(!(S in h))break t;h=h[S]}a=a[a.length-1],C=h[a],c=c(C),c!=C&&c!=null&&t(h,a,{configurable:!0,writable:!0,value:c})}}s("Symbol.dispose",function(a){return a||Symbol("Symbol.dispose")}),s("Array.prototype.values",function(a){return a||function(){return this[Symbol.iterator]()}}),s("Object.entries",function(a){return a||function(c){var h=[],C;for(C in c)Object.prototype.hasOwnProperty.call(c,C)&&h.push([C,c[C]]);return h}});/** @license

 Copyright The Closure Library Authors.
 SPDX-License-Identifier: Apache-2.0
*/var i=i||{},o=this||self;function u(a){var c=typeof a;return c=="object"&&a!=null||c=="function"}function B(a,c,h){return a.call.apply(a.bind,arguments)}function l(a,c,h){return l=B,l.apply(null,arguments)}function f(a,c){var h=Array.prototype.slice.call(arguments,1);return function(){var C=h.slice();return C.push.apply(C,arguments),a.apply(this,C)}}function d(a,c){function h(){}h.prototype=c.prototype,a.Z=c.prototype,a.prototype=new h,a.prototype.constructor=a,a.Ob=function(C,S,x){for(var j=Array(arguments.length-2),it=2;it<arguments.length;it++)j[it-2]=arguments[it];return c.prototype[S].apply(C,j)}}var _=typeof AsyncContext<"u"&&typeof AsyncContext.Snapshot=="function"?a=>a&&AsyncContext.Snapshot.wrap(a):a=>a;function b(a){let c=a.length;if(c>0){let h=Array(c);for(let C=0;C<c;C++)h[C]=a[C];return h}return[]}function p(a,c){for(let C=1;C<arguments.length;C++){let S=arguments[C];var h=typeof S;if(h=h!="object"?h:S?Array.isArray(S)?"array":h:"null",h=="array"||h=="object"&&typeof S.length=="number"){h=a.length||0;let x=S.length||0;a.length=h+x;for(let j=0;j<x;j++)a[h+j]=S[j]}else a.push(S)}}class O{constructor(c,h){this.i=c,this.j=h,this.h=0,this.g=null}get(){let c;return this.h>0?(this.h--,c=this.g,this.g=c.next,c.next=null):c=this.i(),c}}function V(a){o.setTimeout(()=>{throw a},0)}function J(){var a=T;let c=null;return a.g&&(c=a.g,a.g=a.g.next,a.g||(a.h=null),c.next=null),c}class W{constructor(){this.h=this.g=null}add(c,h){let C=$.get();C.set(c,h),this.h?this.h.next=C:this.g=C,this.h=C}}var $=new O(()=>new st,a=>a.reset());class st{constructor(){this.next=this.g=this.h=null}set(c,h){this.h=c,this.g=h,this.next=null}reset(){this.next=this.g=this.h=null}}let St,gt=!1,T=new W,E=()=>{let a=Promise.resolve(void 0);St=()=>{a.then(y)}};function y(){for(var a;a=J();){try{a.h.call(a.g)}catch(h){V(h)}var c=$;c.j(a),c.h<100&&(c.h++,a.next=c.g,c.g=a)}gt=!1}function v(){this.u=this.u,this.C=this.C}v.prototype.u=!1,v.prototype.dispose=function(){this.u||(this.u=!0,this.N())},v.prototype[Symbol.dispose]=function(){this.dispose()},v.prototype.N=function(){if(this.C)for(;this.C.length;)this.C.shift()()};function I(a,c){this.type=a,this.g=this.target=c,this.defaultPrevented=!1}I.prototype.h=function(){this.defaultPrevented=!0};var R=(function(){if(!o.addEventListener||!Object.defineProperty)return!1;var a=!1,c=Object.defineProperty({},"passive",{get:function(){a=!0}});try{let h=()=>{};o.addEventListener("test",h,c),o.removeEventListener("test",h,c)}catch{}return a})();function D(a){return/^[\s\xa0]*$/.test(a)}function ae(a,c){I.call(this,a?a.type:""),this.relatedTarget=this.g=this.target=null,this.button=this.screenY=this.screenX=this.clientY=this.clientX=0,this.key="",this.metaKey=this.shiftKey=this.altKey=this.ctrlKey=!1,this.state=null,this.pointerId=0,this.pointerType="",this.i=null,a&&this.init(a,c)}d(ae,I),ae.prototype.init=function(a,c){let h=this.type=a.type,C=a.changedTouches&&a.changedTouches.length?a.changedTouches[0]:null;this.target=a.target||a.srcElement,this.g=c,c=a.relatedTarget,c||(h=="mouseover"?c=a.fromElement:h=="mouseout"&&(c=a.toElement)),this.relatedTarget=c,C?(this.clientX=C.clientX!==void 0?C.clientX:C.pageX,this.clientY=C.clientY!==void 0?C.clientY:C.pageY,this.screenX=C.screenX||0,this.screenY=C.screenY||0):(this.clientX=a.clientX!==void 0?a.clientX:a.pageX,this.clientY=a.clientY!==void 0?a.clientY:a.pageY,this.screenX=a.screenX||0,this.screenY=a.screenY||0),this.button=a.button,this.key=a.key||"",this.ctrlKey=a.ctrlKey,this.altKey=a.altKey,this.shiftKey=a.shiftKey,this.metaKey=a.metaKey,this.pointerId=a.pointerId||0,this.pointerType=a.pointerType,this.state=a.state,this.i=a,a.defaultPrevented&&ae.Z.h.call(this)},ae.prototype.h=function(){ae.Z.h.call(this);let a=this.i;a.preventDefault?a.preventDefault():a.returnValue=!1};var qn="closure_listenable_"+(Math.random()*1e6|0),Mg=0;function Gg(a,c,h,C,S){this.listener=a,this.proxy=null,this.src=c,this.type=h,this.capture=!!C,this.ha=S,this.key=++Mg,this.da=this.fa=!1}function Ui(a){a.da=!0,a.listener=null,a.proxy=null,a.src=null,a.ha=null}function qi(a,c,h){for(let C in a)c.call(h,a[C],C,a)}function Hg(a,c){for(let h in a)c.call(void 0,a[h],h,a)}function Sh(a){let c={};for(let h in a)c[h]=a[h];return c}let Rh="constructor hasOwnProperty isPrototypeOf propertyIsEnumerable toLocaleString toString valueOf".split(" ");function xh(a,c){let h,C;for(let S=1;S<arguments.length;S++){C=arguments[S];for(h in C)a[h]=C[h];for(let x=0;x<Rh.length;x++)h=Rh[x],Object.prototype.hasOwnProperty.call(C,h)&&(a[h]=C[h])}}function ji(a){this.src=a,this.g={},this.h=0}ji.prototype.add=function(a,c,h,C,S){let x=a.toString();a=this.g[x],a||(a=this.g[x]=[],this.h++);let j=Ja(a,c,C,S);return j>-1?(c=a[j],h||(c.fa=!1)):(c=new Gg(c,this.src,x,!!C,S),c.fa=h,a.push(c)),c};function ja(a,c){let h=c.type;if(h in a.g){var C=a.g[h],S=Array.prototype.indexOf.call(C,c,void 0),x;(x=S>=0)&&Array.prototype.splice.call(C,S,1),x&&(Ui(c),a.g[h].length==0&&(delete a.g[h],a.h--))}}function Ja(a,c,h,C){for(let S=0;S<a.length;++S){let x=a[S];if(!x.da&&x.listener==c&&x.capture==!!h&&x.ha==C)return S}return-1}var Ka="closure_lm_"+(Math.random()*1e6|0),za={};function Nh(a,c,h,C,S){if(Array.isArray(c)){for(let x=0;x<c.length;x++)Nh(a,c[x],h,C,S);return null}return h=Ph(h),a&&a[qn]?a.J(c,h,u(C)?!!C.capture:!1,S):Ug(a,c,h,!1,C,S)}function Ug(a,c,h,C,S,x){if(!c)throw Error("Invalid event type");let j=u(S)?!!S.capture:!!S,it=$a(a);if(it||(a[Ka]=it=new ji(a)),h=it.add(c,h,C,j,x),h.proxy)return h;if(C=qg(),h.proxy=C,C.src=a,C.listener=h,a.addEventListener)R||(S=j),S===void 0&&(S=!1),a.addEventListener(c.toString(),C,S);else if(a.attachEvent)a.attachEvent(Fh(c.toString()),C);else if(a.addListener&&a.removeListener)a.addListener(C);else throw Error("addEventListener and attachEvent are unavailable.");return h}function qg(){function a(h){return c.call(a.src,a.listener,h)}let c=jg;return a}function Oh(a,c,h,C,S){if(Array.isArray(c))for(var x=0;x<c.length;x++)Oh(a,c[x],h,C,S);else C=u(C)?!!C.capture:!!C,h=Ph(h),a&&a[qn]?(a=a.i,x=String(c).toString(),x in a.g&&(c=a.g[x],h=Ja(c,h,C,S),h>-1&&(Ui(c[h]),Array.prototype.splice.call(c,h,1),c.length==0&&(delete a.g[x],a.h--)))):a&&(a=$a(a))&&(c=a.g[c.toString()],a=-1,c&&(a=Ja(c,h,C,S)),(h=a>-1?c[a]:null)&&Qa(h))}function Qa(a){if(typeof a!="number"&&a&&!a.da){var c=a.src;if(c&&c[qn])ja(c.i,a);else{var h=a.type,C=a.proxy;c.removeEventListener?c.removeEventListener(h,C,a.capture):c.detachEvent?c.detachEvent(Fh(h),C):c.addListener&&c.removeListener&&c.removeListener(C),(h=$a(c))?(ja(h,a),h.h==0&&(h.src=null,c[Ka]=null)):Ui(a)}}}function Fh(a){return a in za?za[a]:za[a]="on"+a}function jg(a,c){if(a.da)a=!0;else{c=new ae(c,this);let h=a.listener,C=a.ha||a.src;a.fa&&Qa(a),a=h.call(C,c)}return a}function $a(a){return a=a[Ka],a instanceof ji?a:null}var Wa="__closure_events_fn_"+(Math.random()*1e9>>>0);function Ph(a){return typeof a=="function"?a:(a[Wa]||(a[Wa]=function(c){return a.handleEvent(c)}),a[Wa])}function Xt(){v.call(this),this.i=new ji(this),this.M=this,this.G=null}d(Xt,v),Xt.prototype[qn]=!0,Xt.prototype.removeEventListener=function(a,c,h,C){Oh(this,a,c,h,C)};function ee(a,c){var h,C=a.G;if(C)for(h=[];C;C=C.G)h.push(C);if(a=a.M,C=c.type||c,typeof c=="string")c=new I(c,a);else if(c instanceof I)c.target=c.target||a;else{var S=c;c=new I(C,a),xh(c,S)}S=!0;let x,j;if(h)for(j=h.length-1;j>=0;j--)x=c.g=h[j],S=Ji(x,C,!0,c)&&S;if(x=c.g=a,S=Ji(x,C,!0,c)&&S,S=Ji(x,C,!1,c)&&S,h)for(j=0;j<h.length;j++)x=c.g=h[j],S=Ji(x,C,!1,c)&&S}Xt.prototype.N=function(){if(Xt.Z.N.call(this),this.i){var a=this.i;for(let c in a.g){let h=a.g[c];for(let C=0;C<h.length;C++)Ui(h[C]);delete a.g[c],a.h--}}this.G=null},Xt.prototype.J=function(a,c,h,C){return this.i.add(String(a),c,!1,h,C)},Xt.prototype.K=function(a,c,h,C){return this.i.add(String(a),c,!0,h,C)};function Ji(a,c,h,C){if(c=a.i.g[String(c)],!c)return!0;c=c.concat();let S=!0;for(let x=0;x<c.length;++x){let j=c[x];if(j&&!j.da&&j.capture==h){let it=j.listener,Gt=j.ha||j.src;j.fa&&ja(a.i,j),S=it.call(Gt,C)!==!1&&S}}return S&&!C.defaultPrevented}function Jg(a,c){if(typeof a!="function")if(a&&typeof a.handleEvent=="function")a=l(a.handleEvent,a);else throw Error("Invalid listener argument");return Number(c)>2147483647?-1:o.setTimeout(a,c||0)}function Lh(a){a.g=Jg(()=>{a.g=null,a.i&&(a.i=!1,Lh(a))},a.l);let c=a.h;a.h=null,a.m.apply(null,c)}class Kg extends v{constructor(c,h){super(),this.m=c,this.l=h,this.h=null,this.i=!1,this.g=null}j(c){this.h=arguments,this.g?this.i=!0:Lh(this)}N(){super.N(),this.g&&(o.clearTimeout(this.g),this.g=null,this.i=!1,this.h=null)}}function As(a){v.call(this),this.h=a,this.g={}}d(As,v);var Vh=[];function kh(a){qi(a.g,function(c,h){this.g.hasOwnProperty(h)&&Qa(c)},a),a.g={}}As.prototype.N=function(){As.Z.N.call(this),kh(this)},As.prototype.handleEvent=function(){throw Error("EventHandler.handleEvent not implemented")};var Ya=o.JSON.stringify,zg=o.JSON.parse,Qg=class{stringify(a){return o.JSON.stringify(a,void 0)}parse(a){return o.JSON.parse(a,void 0)}};function Mh(){}function Gh(){}var vs={OPEN:"a",hb:"b",ERROR:"c",tb:"d"};function Xa(){I.call(this,"d")}d(Xa,I);function Za(){I.call(this,"c")}d(Za,I);var jn={},Hh=null;function Ki(){return Hh=Hh||new Xt}jn.Ia="serverreachability";function Uh(a){I.call(this,jn.Ia,a)}d(Uh,I);function Ss(a){let c=Ki();ee(c,new Uh(c))}jn.STAT_EVENT="statevent";function qh(a,c){I.call(this,jn.STAT_EVENT,a),this.stat=c}d(qh,I);function ne(a){let c=Ki();ee(c,new qh(c,a))}jn.Ja="timingevent";function jh(a,c){I.call(this,jn.Ja,a),this.size=c}d(jh,I);function Rs(a,c){if(typeof a!="function")throw Error("Fn must not be null and must be a function");return o.setTimeout(function(){a()},c)}function xs(){this.g=!0}xs.prototype.ua=function(){this.g=!1};function $g(a,c,h,C,S,x){a.info(function(){if(a.g)if(x){var j="",it=x.split("&");for(let Dt=0;Dt<it.length;Dt++){var Gt=it[Dt].split("=");if(Gt.length>1){let qt=Gt[0];Gt=Gt[1];let ke=qt.split("_");j=ke.length>=2&&ke[1]=="type"?j+(qt+"="+Gt+"&"):j+(qt+"=redacted&")}}}else j=null;else j=x;return"XMLHTTP REQ ("+C+") [attempt "+S+"]: "+c+`
`+h+`
`+j})}function Wg(a,c,h,C,S,x,j){a.info(function(){return"XMLHTTP RESP ("+C+") [ attempt "+S+"]: "+c+`
`+h+`
`+x+" "+j})}function Rr(a,c,h,C){a.info(function(){return"XMLHTTP TEXT ("+c+"): "+Xg(a,h)+(C?" "+C:"")})}function Yg(a,c){a.info(function(){return"TIMEOUT: "+c})}xs.prototype.info=function(){};function Xg(a,c){if(!a.g)return c;if(!c)return null;try{let x=JSON.parse(c);if(x){for(a=0;a<x.length;a++)if(Array.isArray(x[a])){var h=x[a];if(!(h.length<2)){var C=h[1];if(Array.isArray(C)&&!(C.length<1)){var S=C[0];if(S!="noop"&&S!="stop"&&S!="close")for(let j=1;j<C.length;j++)C[j]=""}}}}return Ya(x)}catch{return c}}var zi={NO_ERROR:0,cb:1,qb:2,pb:3,kb:4,ob:5,rb:6,Ga:7,TIMEOUT:8,ub:9},Jh={ib:"complete",Fb:"success",ERROR:"error",Ga:"abort",xb:"ready",yb:"readystatechange",TIMEOUT:"timeout",sb:"incrementaldata",wb:"progress",lb:"downloadprogress",Nb:"uploadprogress"},Kh;function tu(){}d(tu,Mh),tu.prototype.g=function(){return new XMLHttpRequest},Kh=new tu;function Ns(a){return encodeURIComponent(String(a))}function Zg(a){var c=1;a=a.split(":");let h=[];for(;c>0&&a.length;)h.push(a.shift()),c--;return a.length&&h.push(a.join(":")),h}function gn(a,c,h,C){this.j=a,this.i=c,this.l=h,this.S=C||1,this.V=new As(this),this.H=45e3,this.J=null,this.o=!1,this.u=this.B=this.A=this.M=this.F=this.T=this.D=null,this.G=[],this.g=null,this.C=0,this.m=this.v=null,this.X=-1,this.K=!1,this.P=0,this.O=null,this.W=this.L=this.U=this.R=!1,this.h=new zh}function zh(){this.i=null,this.g="",this.h=!1}var Qh={},eu={};function nu(a,c,h){a.M=1,a.A=$i(Ve(c)),a.u=h,a.R=!0,$h(a,null)}function $h(a,c){a.F=Date.now(),Qi(a),a.B=Ve(a.A);var h=a.B,C=a.S;Array.isArray(C)||(C=[String(C)]),Bf(h.i,"t",C),a.C=0,h=a.j.L,a.h=new zh,a.g=Af(a.j,h?c:null,!a.u),a.P>0&&(a.O=new Kg(l(a.Y,a,a.g),a.P)),c=a.V,h=a.g,C=a.ba;var S="readystatechange";Array.isArray(S)||(S&&(Vh[0]=S.toString()),S=Vh);for(let x=0;x<S.length;x++){let j=Nh(h,S[x],C||c.handleEvent,!1,c.h||c);if(!j)break;c.g[j.key]=j}c=a.J?Sh(a.J):{},a.u?(a.v||(a.v="POST"),c["Content-Type"]="application/x-www-form-urlencoded",a.g.ea(a.B,a.v,a.u,c)):(a.v="GET",a.g.ea(a.B,a.v,null,c)),Ss(),$g(a.i,a.v,a.B,a.l,a.S,a.u)}gn.prototype.ba=function(a){a=a.target;let c=this.O;c&&_n(a)==3?c.j():this.Y(a)},gn.prototype.Y=function(a){try{if(a==this.g)t:{let it=_n(this.g),Gt=this.g.ya(),Dt=this.g.ca();if(!(it<3)&&(it!=3||this.g&&(this.h.h||this.g.la()||pf(this.g)))){this.K||it!=4||Gt==7||(Gt==8||Dt<=0?Ss(3):Ss(2)),ru(this);var c=this.g.ca();this.X=c;var h=tm(this);if(this.o=c==200,Wg(this.i,this.v,this.B,this.l,this.S,it,c),this.o){if(this.U&&!this.L){e:{if(this.g){var C,S=this.g;if((C=S.g?S.g.getResponseHeader("X-HTTP-Initial-Response"):null)&&!D(C)){var x=C;break e}}x=null}if(a=x)Rr(this.i,this.l,a,"Initial handshake response via X-HTTP-Initial-Response"),this.L=!0,su(this,a);else{this.o=!1,this.m=3,ne(12),Jn(this),Os(this);break t}}if(this.R){a=!0;let qt;for(;!this.K&&this.C<h.length;)if(qt=em(this,h),qt==eu){it==4&&(this.m=4,ne(14),a=!1),Rr(this.i,this.l,null,"[Incomplete Response]");break}else if(qt==Qh){this.m=4,ne(15),Rr(this.i,this.l,h,"[Invalid Chunk]"),a=!1;break}else Rr(this.i,this.l,qt,null),su(this,qt);if(Wh(this)&&this.C!=0&&(this.h.g=this.h.g.slice(this.C),this.C=0),it!=4||h.length!=0||this.h.h||(this.m=1,ne(16),a=!1),this.o=this.o&&a,!a)Rr(this.i,this.l,h,"[Invalid Chunked Response]"),Jn(this),Os(this);else if(h.length>0&&!this.W){this.W=!0;var j=this.j;j.g==this&&j.aa&&!j.P&&(j.j.info("Great, no buffering proxy detected. Bytes received: "+h.length),lu(j),j.P=!0,ne(11))}}else Rr(this.i,this.l,h,null),su(this,h);it==4&&Jn(this),this.o&&!this.K&&(it==4?wf(this.j,this):(this.o=!1,Qi(this)))}else Cm(this.g),c==400&&h.indexOf("Unknown SID")>0?(this.m=3,ne(12)):(this.m=0,ne(13)),Jn(this),Os(this)}}}catch{}};function tm(a){if(!Wh(a))return a.g.la();let c=pf(a.g);if(c==="")return"";let h="",C=c.length,S=_n(a.g)==4;if(!a.h.i){if(typeof TextDecoder>"u")return Jn(a),Os(a),"";a.h.i=new o.TextDecoder}for(let x=0;x<C;x++)a.h.h=!0,h+=a.h.i.decode(c[x],{stream:!(S&&x==C-1)});return c.length=0,a.h.g+=h,a.C=0,a.h.g}function Wh(a){return a.g?a.v=="GET"&&a.M!=2&&a.j.Aa:!1}function em(a,c){var h=a.C,C=c.indexOf(`
`,h);return C==-1?eu:(h=Number(c.substring(h,C)),isNaN(h)?Qh:(C+=1,C+h>c.length?eu:(c=c.slice(C,C+h),a.C=C+h,c)))}gn.prototype.cancel=function(){this.K=!0,Jn(this)};function Qi(a){a.T=Date.now()+a.H,Yh(a,a.H)}function Yh(a,c){if(a.D!=null)throw Error("WatchDog timer not null");a.D=Rs(l(a.aa,a),c)}function ru(a){a.D&&(o.clearTimeout(a.D),a.D=null)}gn.prototype.aa=function(){this.D=null;let a=Date.now();a-this.T>=0?(Yg(this.i,this.B),this.M!=2&&(Ss(),ne(17)),Jn(this),this.m=2,Os(this)):Yh(this,this.T-a)};function Os(a){a.j.I==0||a.K||wf(a.j,a)}function Jn(a){ru(a);var c=a.O;c&&typeof c.dispose=="function"&&c.dispose(),a.O=null,kh(a.V),a.g&&(c=a.g,a.g=null,c.abort(),c.dispose())}function su(a,c){try{var h=a.j;if(h.I!=0&&(h.g==a||iu(h.h,a))){if(!a.L&&iu(h.h,a)&&h.I==3){try{var C=h.Ba.g.parse(c)}catch{C=null}if(Array.isArray(C)&&C.length==3){var S=C;if(S[0]==0){t:if(!h.v){if(h.g)if(h.g.F+3e3<a.F)eo(h),Zi(h);else break t;cu(h),ne(18)}}else h.xa=S[1],0<h.xa-h.K&&S[2]<37500&&h.F&&h.A==0&&!h.C&&(h.C=Rs(l(h.Va,h),6e3));tf(h.h)<=1&&h.ta&&(h.ta=void 0)}else zn(h,11)}else if((a.L||h.g==a)&&eo(h),!D(c))for(S=h.Ba.g.parse(c),c=0;c<S.length;c++){let Dt=S[c],qt=Dt[0];if(!(qt<=h.K))if(h.K=qt,Dt=Dt[1],h.I==2)if(Dt[0]=="c"){h.M=Dt[1],h.ba=Dt[2];let ke=Dt[3];ke!=null&&(h.ka=ke,h.j.info("VER="+h.ka));let Qn=Dt[4];Qn!=null&&(h.za=Qn,h.j.info("SVER="+h.za));let Dn=Dt[5];Dn!=null&&typeof Dn=="number"&&Dn>0&&(C=1.5*Dn,h.O=C,h.j.info("backChannelRequestTimeoutMs_="+C)),C=h;let yn=a.g;if(yn){let ro=yn.g?yn.g.getResponseHeader("X-Client-Wire-Protocol"):null;if(ro){var x=C.h;x.g||ro.indexOf("spdy")==-1&&ro.indexOf("quic")==-1&&ro.indexOf("h2")==-1||(x.j=x.l,x.g=new Set,x.h&&(ou(x,x.h),x.h=null))}if(C.G){let hu=yn.g?yn.g.getResponseHeader("X-HTTP-Session-Id"):null;hu&&(C.wa=hu,Tt(C.J,C.G,hu))}}h.I=3,h.l&&h.l.ra(),h.aa&&(h.T=Date.now()-a.F,h.j.info("Handshake RTT: "+h.T+"ms")),C=h;var j=a;if(C.na=bf(C,C.L?C.ba:null,C.W),j.L){ef(C.h,j);var it=j,Gt=C.O;Gt&&(it.H=Gt),it.D&&(ru(it),Qi(it)),C.g=j}else Df(C);h.i.length>0&&to(h)}else Dt[0]!="stop"&&Dt[0]!="close"||zn(h,7);else h.I==3&&(Dt[0]=="stop"||Dt[0]=="close"?Dt[0]=="stop"?zn(h,7):Bu(h):Dt[0]!="noop"&&h.l&&h.l.qa(Dt),h.A=0)}}Ss(4)}catch{}}var nm=class{constructor(a,c){this.g=a,this.map=c}};function Xh(a){this.l=a||10,o.PerformanceNavigationTiming?(a=o.performance.getEntriesByType("navigation"),a=a.length>0&&(a[0].nextHopProtocol=="hq"||a[0].nextHopProtocol=="h2")):a=!!(o.chrome&&o.chrome.loadTimes&&o.chrome.loadTimes()&&o.chrome.loadTimes().wasFetchedViaSpdy),this.j=a?this.l:1,this.g=null,this.j>1&&(this.g=new Set),this.h=null,this.i=[]}function Zh(a){return a.h?!0:a.g?a.g.size>=a.j:!1}function tf(a){return a.h?1:a.g?a.g.size:0}function iu(a,c){return a.h?a.h==c:a.g?a.g.has(c):!1}function ou(a,c){a.g?a.g.add(c):a.h=c}function ef(a,c){a.h&&a.h==c?a.h=null:a.g&&a.g.has(c)&&a.g.delete(c)}Xh.prototype.cancel=function(){if(this.i=nf(this),this.h)this.h.cancel(),this.h=null;else if(this.g&&this.g.size!==0){for(let a of this.g.values())a.cancel();this.g.clear()}};function nf(a){if(a.h!=null)return a.i.concat(a.h.G);if(a.g!=null&&a.g.size!==0){let c=a.i;for(let h of a.g.values())c=c.concat(h.G);return c}return b(a.i)}var rf=RegExp("^(?:([^:/?#.]+):)?(?://(?:([^\\\\/?#]*)@)?([^\\\\/?#]*?)(?::([0-9]+))?(?=[\\\\/?#]|$))?([^?#]+)?(?:\\?([^#]*))?(?:#([\\s\\S]*))?$");function rm(a,c){if(a){a=a.split("&");for(let h=0;h<a.length;h++){let C=a[h].indexOf("="),S,x=null;C>=0?(S=a[h].substring(0,C),x=a[h].substring(C+1)):S=a[h],c(S,x?decodeURIComponent(x.replace(/\+/g," ")):"")}}}function mn(a){this.g=this.o=this.j="",this.u=null,this.m=this.h="",this.l=!1;let c;a instanceof mn?(this.l=a.l,Fs(this,a.j),this.o=a.o,this.g=a.g,Ps(this,a.u),this.h=a.h,au(this,cf(a.i)),this.m=a.m):a&&(c=String(a).match(rf))?(this.l=!1,Fs(this,c[1]||"",!0),this.o=Ls(c[2]||""),this.g=Ls(c[3]||"",!0),Ps(this,c[4]),this.h=Ls(c[5]||"",!0),au(this,c[6]||"",!0),this.m=Ls(c[7]||"")):(this.l=!1,this.i=new ks(null,this.l))}mn.prototype.toString=function(){let a=[];var c=this.j;c&&a.push(Vs(c,sf,!0),":");var h=this.g;return(h||c=="file")&&(a.push("//"),(c=this.o)&&a.push(Vs(c,sf,!0),"@"),a.push(Ns(h).replace(/%25([0-9a-fA-F]{2})/g,"%$1")),h=this.u,h!=null&&a.push(":",String(h))),(h=this.h)&&(this.g&&h.charAt(0)!="/"&&a.push("/"),a.push(Vs(h,h.charAt(0)=="/"?om:im,!0))),(h=this.i.toString())&&a.push("?",h),(h=this.m)&&a.push("#",Vs(h,um)),a.join("")},mn.prototype.resolve=function(a){let c=Ve(this),h=!!a.j;h?Fs(c,a.j):h=!!a.o,h?c.o=a.o:h=!!a.g,h?c.g=a.g:h=a.u!=null;var C=a.h;if(h)Ps(c,a.u);else if(h=!!a.h){if(C.charAt(0)!="/")if(this.g&&!this.h)C="/"+C;else{var S=c.h.lastIndexOf("/");S!=-1&&(C=c.h.slice(0,S+1)+C)}if(S=C,S==".."||S==".")C="";else if(S.indexOf("./")!=-1||S.indexOf("/.")!=-1){C=S.lastIndexOf("/",0)==0,S=S.split("/");let x=[];for(let j=0;j<S.length;){let it=S[j++];it=="."?C&&j==S.length&&x.push(""):it==".."?((x.length>1||x.length==1&&x[0]!="")&&x.pop(),C&&j==S.length&&x.push("")):(x.push(it),C=!0)}C=x.join("/")}else C=S}return h?c.h=C:h=a.i.toString()!=="",h?au(c,cf(a.i)):h=!!a.m,h&&(c.m=a.m),c};function Ve(a){return new mn(a)}function Fs(a,c,h){a.j=h?Ls(c,!0):c,a.j&&(a.j=a.j.replace(/:$/,""))}function Ps(a,c){if(c){if(c=Number(c),isNaN(c)||c<0)throw Error("Bad port number "+c);a.u=c}else a.u=null}function au(a,c,h){c instanceof ks?(a.i=c,Bm(a.i,a.l)):(h||(c=Vs(c,am)),a.i=new ks(c,a.l))}function Tt(a,c,h){a.i.set(c,h)}function $i(a){return Tt(a,"zx",Math.floor(Math.random()*2147483648).toString(36)+Math.abs(Math.floor(Math.random()*2147483648)^Date.now()).toString(36)),a}function Ls(a,c){return a?c?decodeURI(a.replace(/%25/g,"%2525")):decodeURIComponent(a):""}function Vs(a,c,h){return typeof a=="string"?(a=encodeURI(a).replace(c,sm),h&&(a=a.replace(/%25([0-9a-fA-F]{2})/g,"%$1")),a):null}function sm(a){return a=a.charCodeAt(0),"%"+(a>>4&15).toString(16)+(a&15).toString(16)}var sf=/[#\/\?@]/g,im=/[#\?:]/g,om=/[#\?]/g,am=/[#\?@]/g,um=/#/g;function ks(a,c){this.h=this.g=null,this.i=a||null,this.j=!!c}function Kn(a){a.g||(a.g=new Map,a.h=0,a.i&&rm(a.i,function(c,h){a.add(decodeURIComponent(c.replace(/\+/g," ")),h)}))}r=ks.prototype,r.add=function(a,c){Kn(this),this.i=null,a=xr(this,a);let h=this.g.get(a);return h||this.g.set(a,h=[]),h.push(c),this.h+=1,this};function of(a,c){Kn(a),c=xr(a,c),a.g.has(c)&&(a.i=null,a.h-=a.g.get(c).length,a.g.delete(c))}function af(a,c){return Kn(a),c=xr(a,c),a.g.has(c)}r.forEach=function(a,c){Kn(this),this.g.forEach(function(h,C){h.forEach(function(S){a.call(c,S,C,this)},this)},this)};function uf(a,c){Kn(a);let h=[];if(typeof c=="string")af(a,c)&&(h=h.concat(a.g.get(xr(a,c))));else for(a=Array.from(a.g.values()),c=0;c<a.length;c++)h=h.concat(a[c]);return h}r.set=function(a,c){return Kn(this),this.i=null,a=xr(this,a),af(this,a)&&(this.h-=this.g.get(a).length),this.g.set(a,[c]),this.h+=1,this},r.get=function(a,c){return a?(a=uf(this,a),a.length>0?String(a[0]):c):c};function Bf(a,c,h){of(a,c),h.length>0&&(a.i=null,a.g.set(xr(a,c),b(h)),a.h+=h.length)}r.toString=function(){if(this.i)return this.i;if(!this.g)return"";let a=[],c=Array.from(this.g.keys());for(let C=0;C<c.length;C++){var h=c[C];let S=Ns(h);h=uf(this,h);for(let x=0;x<h.length;x++){let j=S;h[x]!==""&&(j+="="+Ns(h[x])),a.push(j)}}return this.i=a.join("&")};function cf(a){let c=new ks;return c.i=a.i,a.g&&(c.g=new Map(a.g),c.h=a.h),c}function xr(a,c){return c=String(c),a.j&&(c=c.toLowerCase()),c}function Bm(a,c){c&&!a.j&&(Kn(a),a.i=null,a.g.forEach(function(h,C){let S=C.toLowerCase();C!=S&&(of(this,C),Bf(this,S,h))},a)),a.j=c}function cm(a,c){let h=new xs;if(o.Image){let C=new Image;C.onload=f(En,h,"TestLoadImage: loaded",!0,c,C),C.onerror=f(En,h,"TestLoadImage: error",!1,c,C),C.onabort=f(En,h,"TestLoadImage: abort",!1,c,C),C.ontimeout=f(En,h,"TestLoadImage: timeout",!1,c,C),o.setTimeout(function(){C.ontimeout&&C.ontimeout()},1e4),C.src=a}else c(!1)}function lm(a,c){let h=new xs,C=new AbortController,S=setTimeout(()=>{C.abort(),En(h,"TestPingServer: timeout",!1,c)},1e4);fetch(a,{signal:C.signal}).then(x=>{clearTimeout(S),x.ok?En(h,"TestPingServer: ok",!0,c):En(h,"TestPingServer: server error",!1,c)}).catch(()=>{clearTimeout(S),En(h,"TestPingServer: error",!1,c)})}function En(a,c,h,C,S){try{S&&(S.onload=null,S.onerror=null,S.onabort=null,S.ontimeout=null),C(h)}catch{}}function hm(){this.g=new Qg}function Wi(a){this.i=a.Sb||null,this.h=a.ab||!1}d(Wi,Mh),Wi.prototype.g=function(){return new Yi(this.i,this.h)};function Yi(a,c){Xt.call(this),this.H=a,this.o=c,this.m=void 0,this.status=this.readyState=0,this.responseType=this.responseText=this.response=this.statusText="",this.onreadystatechange=null,this.A=new Headers,this.h=null,this.F="GET",this.D="",this.g=!1,this.B=this.j=this.l=null,this.v=new AbortController}d(Yi,Xt),r=Yi.prototype,r.open=function(a,c){if(this.readyState!=0)throw this.abort(),Error("Error reopening a connection");this.F=a,this.D=c,this.readyState=1,Gs(this)},r.send=function(a){if(this.readyState!=1)throw this.abort(),Error("need to call open() first. ");if(this.v.signal.aborted)throw this.abort(),Error("Request was aborted.");this.g=!0;let c={headers:this.A,method:this.F,credentials:this.m,cache:void 0,signal:this.v.signal};a&&(c.body=a),(this.H||o).fetch(new Request(this.D,c)).then(this.Pa.bind(this),this.ga.bind(this))},r.abort=function(){this.response=this.responseText="",this.A=new Headers,this.status=0,this.v.abort(),this.j&&this.j.cancel("Request was aborted.").catch(()=>{}),this.readyState>=1&&this.g&&this.readyState!=4&&(this.g=!1,Ms(this)),this.readyState=0},r.Pa=function(a){if(this.g&&(this.l=a,this.h||(this.status=this.l.status,this.statusText=this.l.statusText,this.h=a.headers,this.readyState=2,Gs(this)),this.g&&(this.readyState=3,Gs(this),this.g)))if(this.responseType==="arraybuffer")a.arrayBuffer().then(this.Na.bind(this),this.ga.bind(this));else if(typeof o.ReadableStream<"u"&&"body"in a){if(this.j=a.body.getReader(),this.o){if(this.responseType)throw Error('responseType must be empty for "streamBinaryChunks" mode responses.');this.response=[]}else this.response=this.responseText="",this.B=new TextDecoder;lf(this)}else a.text().then(this.Oa.bind(this),this.ga.bind(this))};function lf(a){a.j.read().then(a.Ma.bind(a)).catch(a.ga.bind(a))}r.Ma=function(a){if(this.g){if(this.o&&a.value)this.response.push(a.value);else if(!this.o){var c=a.value?a.value:new Uint8Array(0);(c=this.B.decode(c,{stream:!a.done}))&&(this.response=this.responseText+=c)}a.done?Ms(this):Gs(this),this.readyState==3&&lf(this)}},r.Oa=function(a){this.g&&(this.response=this.responseText=a,Ms(this))},r.Na=function(a){this.g&&(this.response=a,Ms(this))},r.ga=function(){this.g&&Ms(this)};function Ms(a){a.readyState=4,a.l=null,a.j=null,a.B=null,Gs(a)}r.setRequestHeader=function(a,c){this.A.append(a,c)},r.getResponseHeader=function(a){return this.h&&this.h.get(a.toLowerCase())||""},r.getAllResponseHeaders=function(){if(!this.h)return"";let a=[],c=this.h.entries();for(var h=c.next();!h.done;)h=h.value,a.push(h[0]+": "+h[1]),h=c.next();return a.join(`\r
`)};function Gs(a){a.onreadystatechange&&a.onreadystatechange.call(a)}Object.defineProperty(Yi.prototype,"withCredentials",{get:function(){return this.m==="include"},set:function(a){this.m=a?"include":"same-origin"}});function hf(a){let c="";return qi(a,function(h,C){c+=C,c+=":",c+=h,c+=`\r
`}),c}function uu(a,c,h){t:{for(C in h){var C=!1;break t}C=!0}C||(h=hf(h),typeof a=="string"?h!=null&&Ns(h):Tt(a,c,h))}function Rt(a){Xt.call(this),this.headers=new Map,this.L=a||null,this.h=!1,this.g=null,this.D="",this.o=0,this.l="",this.j=this.B=this.v=this.A=!1,this.m=null,this.F="",this.H=!1}d(Rt,Xt);var fm=/^https?$/i,dm=["POST","PUT"];r=Rt.prototype,r.Fa=function(a){this.H=a},r.ea=function(a,c,h,C){if(this.g)throw Error("[goog.net.XhrIo] Object is active with another request="+this.D+"; newUri="+a);c=c?c.toUpperCase():"GET",this.D=a,this.l="",this.o=0,this.A=!1,this.h=!0,this.g=this.L?this.L.g():Kh.g(),this.g.onreadystatechange=_(l(this.Ca,this));try{this.B=!0,this.g.open(c,String(a),!0),this.B=!1}catch(x){ff(this,x);return}if(a=h||"",h=new Map(this.headers),C)if(Object.getPrototypeOf(C)===Object.prototype)for(var S in C)h.set(S,C[S]);else if(typeof C.keys=="function"&&typeof C.get=="function")for(let x of C.keys())h.set(x,C.get(x));else throw Error("Unknown input type for opt_headers: "+String(C));C=Array.from(h.keys()).find(x=>x.toLowerCase()=="content-type"),S=o.FormData&&a instanceof o.FormData,!(Array.prototype.indexOf.call(dm,c,void 0)>=0)||C||S||h.set("Content-Type","application/x-www-form-urlencoded;charset=utf-8");for(let[x,j]of h)this.g.setRequestHeader(x,j);this.F&&(this.g.responseType=this.F),"withCredentials"in this.g&&this.g.withCredentials!==this.H&&(this.g.withCredentials=this.H);try{this.m&&(clearTimeout(this.m),this.m=null),this.v=!0,this.g.send(a),this.v=!1}catch(x){ff(this,x)}};function ff(a,c){a.h=!1,a.g&&(a.j=!0,a.g.abort(),a.j=!1),a.l=c,a.o=5,df(a),Xi(a)}function df(a){a.A||(a.A=!0,ee(a,"complete"),ee(a,"error"))}r.abort=function(a){this.g&&this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1,this.o=a||7,ee(this,"complete"),ee(this,"abort"),Xi(this))},r.N=function(){this.g&&(this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1),Xi(this,!0)),Rt.Z.N.call(this)},r.Ca=function(){this.u||(this.B||this.v||this.j?Cf(this):this.Xa())},r.Xa=function(){Cf(this)};function Cf(a){if(a.h&&typeof i<"u"){if(a.v&&_n(a)==4)setTimeout(a.Ca.bind(a),0);else if(ee(a,"readystatechange"),_n(a)==4){a.h=!1;try{let x=a.ca();t:switch(x){case 200:case 201:case 202:case 204:case 206:case 304:case 1223:var c=!0;break t;default:c=!1}var h;if(!(h=c)){var C;if(C=x===0){let j=String(a.D).match(rf)[1]||null;!j&&o.self&&o.self.location&&(j=o.self.location.protocol.slice(0,-1)),C=!fm.test(j?j.toLowerCase():"")}h=C}if(h)ee(a,"complete"),ee(a,"success");else{a.o=6;try{var S=_n(a)>2?a.g.statusText:""}catch{S=""}a.l=S+" ["+a.ca()+"]",df(a)}}finally{Xi(a)}}}}function Xi(a,c){if(a.g){a.m&&(clearTimeout(a.m),a.m=null);let h=a.g;a.g=null,c||ee(a,"ready");try{h.onreadystatechange=null}catch{}}}r.isActive=function(){return!!this.g};function _n(a){return a.g?a.g.readyState:0}r.ca=function(){try{return _n(this)>2?this.g.status:-1}catch{return-1}},r.la=function(){try{return this.g?this.g.responseText:""}catch{return""}},r.La=function(a){if(this.g){var c=this.g.responseText;return a&&c.indexOf(a)==0&&(c=c.substring(a.length)),zg(c)}};function pf(a){try{if(!a.g)return null;if("response"in a.g)return a.g.response;switch(a.F){case"":case"text":return a.g.responseText;case"arraybuffer":if("mozResponseArrayBuffer"in a.g)return a.g.mozResponseArrayBuffer}return null}catch{return null}}function Cm(a){let c={};a=(a.g&&_n(a)>=2&&a.g.getAllResponseHeaders()||"").split(`\r
`);for(let C=0;C<a.length;C++){if(D(a[C]))continue;var h=Zg(a[C]);let S=h[0];if(h=h[1],typeof h!="string")continue;h=h.trim();let x=c[S]||[];c[S]=x,x.push(h)}Hg(c,function(C){return C.join(", ")})}r.ya=function(){return this.o},r.Ha=function(){return typeof this.l=="string"?this.l:String(this.l)};function Hs(a,c,h){return h&&h.internalChannelParams&&h.internalChannelParams[a]||c}function gf(a){this.za=0,this.i=[],this.j=new xs,this.ba=this.na=this.J=this.W=this.g=this.wa=this.G=this.H=this.u=this.U=this.o=null,this.Ya=this.V=0,this.Sa=Hs("failFast",!1,a),this.F=this.C=this.v=this.m=this.l=null,this.X=!0,this.xa=this.K=-1,this.Y=this.A=this.D=0,this.Qa=Hs("baseRetryDelayMs",5e3,a),this.Za=Hs("retryDelaySeedMs",1e4,a),this.Ta=Hs("forwardChannelMaxRetries",2,a),this.va=Hs("forwardChannelRequestTimeoutMs",2e4,a),this.ma=a&&a.xmlHttpFactory||void 0,this.Ua=a&&a.Rb||void 0,this.Aa=a&&a.useFetchStreams||!1,this.O=void 0,this.L=a&&a.supportsCrossDomainXhr||!1,this.M="",this.h=new Xh(a&&a.concurrentRequestLimit),this.Ba=new hm,this.S=a&&a.fastHandshake||!1,this.R=a&&a.encodeInitMessageHeaders||!1,this.S&&this.R&&(this.R=!1),this.Ra=a&&a.Pb||!1,a&&a.ua&&this.j.ua(),a&&a.forceLongPolling&&(this.X=!1),this.aa=!this.S&&this.X&&a&&a.detectBufferingProxy||!1,this.ia=void 0,a&&a.longPollingTimeout&&a.longPollingTimeout>0&&(this.ia=a.longPollingTimeout),this.ta=void 0,this.T=0,this.P=!1,this.ja=this.B=null}r=gf.prototype,r.ka=8,r.I=1,r.connect=function(a,c,h,C){ne(0),this.W=a,this.H=c||{},h&&C!==void 0&&(this.H.OSID=h,this.H.OAID=C),this.F=this.X,this.J=bf(this,null,this.W),to(this)};function Bu(a){if(mf(a),a.I==3){var c=a.V++,h=Ve(a.J);if(Tt(h,"SID",a.M),Tt(h,"RID",c),Tt(h,"TYPE","terminate"),Us(a,h),c=new gn(a,a.j,c),c.M=2,c.A=$i(Ve(h)),h=!1,o.navigator&&o.navigator.sendBeacon)try{h=o.navigator.sendBeacon(c.A.toString(),"")}catch{}!h&&o.Image&&(new Image().src=c.A,h=!0),h||(c.g=Af(c.j,null),c.g.ea(c.A)),c.F=Date.now(),Qi(c)}Tf(a)}function Zi(a){a.g&&(lu(a),a.g.cancel(),a.g=null)}function mf(a){Zi(a),a.v&&(o.clearTimeout(a.v),a.v=null),eo(a),a.h.cancel(),a.m&&(typeof a.m=="number"&&o.clearTimeout(a.m),a.m=null)}function to(a){if(!Zh(a.h)&&!a.m){a.m=!0;var c=a.Ea;St||E(),gt||(St(),gt=!0),T.add(c,a),a.D=0}}function pm(a,c){return tf(a.h)>=a.h.j-(a.m?1:0)?!1:a.m?(a.i=c.G.concat(a.i),!0):a.I==1||a.I==2||a.D>=(a.Sa?0:a.Ta)?!1:(a.m=Rs(l(a.Ea,a,c),If(a,a.D)),a.D++,!0)}r.Ea=function(a){if(this.m)if(this.m=null,this.I==1){if(!a){this.V=Math.floor(Math.random()*1e5),a=this.V++;let S=new gn(this,this.j,a),x=this.o;if(this.U&&(x?(x=Sh(x),xh(x,this.U)):x=this.U),this.u!==null||this.R||(S.J=x,x=null),this.S)t:{for(var c=0,h=0;h<this.i.length;h++){e:{var C=this.i[h];if("__data__"in C.map&&(C=C.map.__data__,typeof C=="string")){C=C.length;break e}C=void 0}if(C===void 0)break;if(c+=C,c>4096){c=h;break t}if(c===4096||h===this.i.length-1){c=h+1;break t}}c=1e3}else c=1e3;c=_f(this,S,c),h=Ve(this.J),Tt(h,"RID",a),Tt(h,"CVER",22),this.G&&Tt(h,"X-HTTP-Session-Id",this.G),Us(this,h),x&&(this.R?c="headers="+Ns(hf(x))+"&"+c:this.u&&uu(h,this.u,x)),ou(this.h,S),this.Ra&&Tt(h,"TYPE","init"),this.S?(Tt(h,"$req",c),Tt(h,"SID","null"),S.U=!0,nu(S,h,null)):nu(S,h,c),this.I=2}}else this.I==3&&(a?Ef(this,a):this.i.length==0||Zh(this.h)||Ef(this))};function Ef(a,c){var h;c?h=c.l:h=a.V++;let C=Ve(a.J);Tt(C,"SID",a.M),Tt(C,"RID",h),Tt(C,"AID",a.K),Us(a,C),a.u&&a.o&&uu(C,a.u,a.o),h=new gn(a,a.j,h,a.D+1),a.u===null&&(h.J=a.o),c&&(a.i=c.G.concat(a.i)),c=_f(a,h,1e3),h.H=Math.round(a.va*.5)+Math.round(a.va*.5*Math.random()),ou(a.h,h),nu(h,C,c)}function Us(a,c){a.H&&qi(a.H,function(h,C){Tt(c,C,h)}),a.l&&qi({},function(h,C){Tt(c,C,h)})}function _f(a,c,h){h=Math.min(a.i.length,h);let C=a.l?l(a.l.Ka,a.l,a):null;t:{var S=a.i;let it=-1;for(;;){let Gt=["count="+h];it==-1?h>0?(it=S[0].g,Gt.push("ofs="+it)):it=0:Gt.push("ofs="+it);let Dt=!0;for(let qt=0;qt<h;qt++){var x=S[qt].g;let ke=S[qt].map;if(x-=it,x<0)it=Math.max(0,S[qt].g-100),Dt=!1;else try{x="req"+x+"_"||"";try{var j=ke instanceof Map?ke:Object.entries(ke);for(let[Qn,Dn]of j){let yn=Dn;u(Dn)&&(yn=Ya(Dn)),Gt.push(x+Qn+"="+encodeURIComponent(yn))}}catch(Qn){throw Gt.push(x+"type="+encodeURIComponent("_badmap")),Qn}}catch{C&&C(ke)}}if(Dt){j=Gt.join("&");break t}}j=void 0}return a=a.i.splice(0,h),c.G=a,j}function Df(a){if(!a.g&&!a.v){a.Y=1;var c=a.Da;St||E(),gt||(St(),gt=!0),T.add(c,a),a.A=0}}function cu(a){return a.g||a.v||a.A>=3?!1:(a.Y++,a.v=Rs(l(a.Da,a),If(a,a.A)),a.A++,!0)}r.Da=function(){if(this.v=null,yf(this),this.aa&&!(this.P||this.g==null||this.T<=0)){var a=4*this.T;this.j.info("BP detection timer enabled: "+a),this.B=Rs(l(this.Wa,this),a)}},r.Wa=function(){this.B&&(this.B=null,this.j.info("BP detection timeout reached."),this.j.info("Buffering proxy detected and switch to long-polling!"),this.F=!1,this.P=!0,ne(10),Zi(this),yf(this))};function lu(a){a.B!=null&&(o.clearTimeout(a.B),a.B=null)}function yf(a){a.g=new gn(a,a.j,"rpc",a.Y),a.u===null&&(a.g.J=a.o),a.g.P=0;var c=Ve(a.na);Tt(c,"RID","rpc"),Tt(c,"SID",a.M),Tt(c,"AID",a.K),Tt(c,"CI",a.F?"0":"1"),!a.F&&a.ia&&Tt(c,"TO",a.ia),Tt(c,"TYPE","xmlhttp"),Us(a,c),a.u&&a.o&&uu(c,a.u,a.o),a.O&&(a.g.H=a.O);var h=a.g;a=a.ba,h.M=1,h.A=$i(Ve(c)),h.u=null,h.R=!0,$h(h,a)}r.Va=function(){this.C!=null&&(this.C=null,Zi(this),cu(this),ne(19))};function eo(a){a.C!=null&&(o.clearTimeout(a.C),a.C=null)}function wf(a,c){var h=null;if(a.g==c){eo(a),lu(a),a.g=null;var C=2}else if(iu(a.h,c))h=c.G,ef(a.h,c),C=1;else return;if(a.I!=0){if(c.o)if(C==1){h=c.u?c.u.length:0,c=Date.now()-c.F;var S=a.D;C=Ki(),ee(C,new jh(C,h)),to(a)}else Df(a);else if(S=c.m,S==3||S==0&&c.X>0||!(C==1&&pm(a,c)||C==2&&cu(a)))switch(h&&h.length>0&&(c=a.h,c.i=c.i.concat(h)),S){case 1:zn(a,5);break;case 4:zn(a,10);break;case 3:zn(a,6);break;default:zn(a,2)}}}function If(a,c){let h=a.Qa+Math.floor(Math.random()*a.Za);return a.isActive()||(h*=2),h*c}function zn(a,c){if(a.j.info("Error code "+c),c==2){var h=l(a.bb,a),C=a.Ua;let S=!C;C=new mn(C||"//www.google.com/images/cleardot.gif"),o.location&&o.location.protocol=="http"||Fs(C,"https"),$i(C),S?cm(C.toString(),h):lm(C.toString(),h)}else ne(2);a.I=0,a.l&&a.l.pa(c),Tf(a),mf(a)}r.bb=function(a){a?(this.j.info("Successfully pinged google.com"),ne(2)):(this.j.info("Failed to ping google.com"),ne(1))};function Tf(a){if(a.I=0,a.ja=[],a.l){let c=nf(a.h);(c.length!=0||a.i.length!=0)&&(p(a.ja,c),p(a.ja,a.i),a.h.i.length=0,b(a.i),a.i.length=0),a.l.oa()}}function bf(a,c,h){var C=h instanceof mn?Ve(h):new mn(h);if(C.g!="")c&&(C.g=c+"."+C.g),Ps(C,C.u);else{var S=o.location;C=S.protocol,c=c?c+"."+S.hostname:S.hostname,S=+S.port;let x=new mn(null);C&&Fs(x,C),c&&(x.g=c),S&&Ps(x,S),h&&(x.h=h),C=x}return h=a.G,c=a.wa,h&&c&&Tt(C,h,c),Tt(C,"VER",a.ka),Us(a,C),C}function Af(a,c,h){if(c&&!a.L)throw Error("Can't create secondary domain capable XhrIo object.");return c=a.Aa&&!a.ma?new Rt(new Wi({ab:h})):new Rt(a.ma),c.Fa(a.L),c}r.isActive=function(){return!!this.l&&this.l.isActive(this)};function vf(){}r=vf.prototype,r.ra=function(){},r.qa=function(){},r.pa=function(){},r.oa=function(){},r.isActive=function(){return!0},r.Ka=function(){};function no(){}no.prototype.g=function(a,c){return new de(a,c)};function de(a,c){Xt.call(this),this.g=new gf(c),this.l=a,this.h=c&&c.messageUrlParams||null,a=c&&c.messageHeaders||null,c&&c.clientProtocolHeaderRequired&&(a?a["X-Client-Protocol"]="webchannel":a={"X-Client-Protocol":"webchannel"}),this.g.o=a,a=c&&c.initMessageHeaders||null,c&&c.messageContentType&&(a?a["X-WebChannel-Content-Type"]=c.messageContentType:a={"X-WebChannel-Content-Type":c.messageContentType}),c&&c.sa&&(a?a["X-WebChannel-Client-Profile"]=c.sa:a={"X-WebChannel-Client-Profile":c.sa}),this.g.U=a,(a=c&&c.Qb)&&!D(a)&&(this.g.u=a),this.A=c&&c.supportsCrossDomainXhr||!1,this.v=c&&c.sendRawJson||!1,(c=c&&c.httpSessionIdParam)&&!D(c)&&(this.g.G=c,a=this.h,a!==null&&c in a&&(a=this.h,c in a&&delete a[c])),this.j=new Nr(this)}d(de,Xt),de.prototype.m=function(){this.g.l=this.j,this.A&&(this.g.L=!0),this.g.connect(this.l,this.h||void 0)},de.prototype.close=function(){Bu(this.g)},de.prototype.o=function(a){var c=this.g;if(typeof a=="string"){var h={};h.__data__=a,a=h}else this.v&&(h={},h.__data__=Ya(a),a=h);c.i.push(new nm(c.Ya++,a)),c.I==3&&to(c)},de.prototype.N=function(){this.g.l=null,delete this.j,Bu(this.g),delete this.g,de.Z.N.call(this)};function Sf(a){Xa.call(this),a.__headers__&&(this.headers=a.__headers__,this.statusCode=a.__status__,delete a.__headers__,delete a.__status__);var c=a.__sm__;if(c){t:{for(let h in c){a=h;break t}a=void 0}(this.i=a)&&(a=this.i,c=c!==null&&a in c?c[a]:void 0),this.data=c}else this.data=a}d(Sf,Xa);function Rf(){Za.call(this),this.status=1}d(Rf,Za);function Nr(a){this.g=a}d(Nr,vf),Nr.prototype.ra=function(){ee(this.g,"a")},Nr.prototype.qa=function(a){ee(this.g,new Sf(a))},Nr.prototype.pa=function(a){ee(this.g,new Rf)},Nr.prototype.oa=function(){ee(this.g,"b")},no.prototype.createWebChannel=no.prototype.g,de.prototype.send=de.prototype.o,de.prototype.open=de.prototype.m,de.prototype.close=de.prototype.close,Gu=rn.createWebChannelTransport=function(){return new no},Mu=rn.getStatEventTarget=function(){return Ki()},ku=rn.Event=jn,lo=rn.Stat={jb:0,mb:1,nb:2,Hb:3,Mb:4,Jb:5,Kb:6,Ib:7,Gb:8,Lb:9,PROXY:10,NOPROXY:11,Eb:12,Ab:13,Bb:14,zb:15,Cb:16,Db:17,fb:18,eb:19,gb:20},zi.NO_ERROR=0,zi.TIMEOUT=8,zi.HTTP_ERROR=6,Qs=rn.ErrorCode=zi,Jh.COMPLETE="complete",Vu=rn.EventType=Jh,Gh.EventType=vs,vs.OPEN="a",vs.CLOSE="b",vs.ERROR="c",vs.MESSAGE="d",Xt.prototype.listen=Xt.prototype.J,Fr=rn.WebChannel=Gh,LE=rn.FetchXmlHttpFactory=Wi,Rt.prototype.listenOnce=Rt.prototype.K,Rt.prototype.getLastError=Rt.prototype.Ha,Rt.prototype.getLastErrorCode=Rt.prototype.ya,Rt.prototype.getStatus=Rt.prototype.ca,Rt.prototype.getResponseJson=Rt.prototype.La,Rt.prototype.getResponseText=Rt.prototype.la,Rt.prototype.send=Rt.prototype.ea,Rt.prototype.setWithCredentials=Rt.prototype.Fa,Lu=rn.XhrIo=Rt}).apply(typeof co<"u"?co:typeof self<"u"?self:typeof window<"u"?window:{});/*!
* re2js
* RE2JS is the JavaScript port of RE2, a regular expression engine that provides linear time matching
*
* @version v2.11.0
* @author Oleksii Vasyliev
* @homepage https://github.com/le0pard/re2js#readme
* @repository [object Object]
* @license MIT
*/var wt,P=(wt=class{},M(wt,"FOLD_CASE",1),M(wt,"LITERAL",2),M(wt,"CLASS_NL",4),M(wt,"DOT_NL",8),M(wt,"ONE_LINE",16),M(wt,"NON_GREEDY",32),M(wt,"PERL_X",64),M(wt,"UNICODE_GROUPS",128),M(wt,"WAS_DOLLAR",256),M(wt,"LOOKBEHIND",512),M(wt,"MATCH_NL",wt.CLASS_NL|wt.DOT_NL),M(wt,"PERL",wt.CLASS_NL|wt.ONE_LINE|wt.PERL_X|wt.UNICODE_GROUPS),M(wt,"POSIX",0),M(wt,"UNANCHORED",0),M(wt,"ANCHOR_START",1),M(wt,"ANCHOR_BOTH",2),wt),$t={CASE_INSENSITIVE:1,DOTALL:2,MULTILINE:4,DISABLE_UNICODE_GROUPS:8,LONGEST_MATCH:16,LOOKBEHINDS:512},Xs=128,Ku=new Int32Array(Xs),zu=new Int32Array(Xs),ho=65535;for(let r=0;r<Xs;r++)r>=97&&r<=122?Ku[r]=r-32:Ku[r]=r,r>=65&&r<=90?zu[r]=r+32:zu[r]=r;var Ju,L=(Ju=class{static toUpperCase(r){if(r<Xs)return Ku[r];let t=String.fromCodePoint(r).toUpperCase(),e=t.codePointAt(0)>ho?2:1;if(t.length>e)return r;let n=String.fromCodePoint(t.codePointAt(0)).toLowerCase(),s=n.codePointAt(0)>ho?2:1;return n.length>s||n.codePointAt(0)!==r?r:t.codePointAt(0)}static toLowerCase(r){if(r<Xs)return zu[r];let t=String.fromCodePoint(r).toLowerCase(),e=t.codePointAt(0)>ho?2:1;if(t.length>e)return r;let n=String.fromCodePoint(t.codePointAt(0)).toUpperCase(),s=n.codePointAt(0)>ho?2:1;return n.length>s||n.codePointAt(0)!==r?r:t.codePointAt(0)}},M(Ju,"CODES",Object.freeze({"\x07":7,"\b":8,"	":9,"\n":10,"\v":11,"\f":12,"\r":13," ":32,'"':34,$:36,"&":38,"'":39,"(":40,")":41,"*":42,"+":43,"-":45,".":46,0:48,1:49,2:50,3:51,4:52,5:53,6:54,7:55,8:56,9:57,":":58,"<":60,">":62,"?":63,A:65,B:66,C:67,F:70,P:80,Q:81,U:85,Z:90,"[":91,"\\":92,"]":93,"^":94,_:95,"`":96,a:97,b:98,f:102,i:105,m:109,n:110,r:114,s:115,t:116,v:118,x:120,z:122,"{":123,"|":124,"}":125})),Ju),g=class{constructor(r,t=!1){this.data=r,this.isStride1=t,this.SIZE=t?2:3}getLo(r){return this.data[r*this.SIZE]}getHi(r){return this.data[r*this.SIZE+1]}getStride(r){return this.isStride1?1:this.data[r*this.SIZE+2]}get length(){return this.data.length/this.SIZE}},VE="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+-",jd=new Uint8Array(256);for(let r=0;r<64;r++)jd[VE.charCodeAt(r)]=r;var Jd=r=>{let t=[],e=0,n=0;for(let s=0;s<r.length;s++){let i=jd[r.charCodeAt(s)];e|=(i&31)<<n,(i&32)===0?(t.push(e),e=0,n=0):n+=5}return t},m=(r,t)=>{let e=Jd(r),n=t?e.length/2:e.length/3,s=new Uint32Array(n*3),i=0,o=0;for(let u=0;u<n;u++)i+=e[o++],s[u*3]=i,i+=e[o++],s[u*3+1]=i,s[u*3+2]=t?1:e[o++];return s},kE=r=>{let t=Jd(r),e=new Map,n=0;for(let s=0;s<t.length;s+=2){n+=t[s];let i=t[s+1],o=i>>>1^-(i&1);e.set(n,n+o)}return e},fo=class{constructor(r){this.initializer=r,this.cache=new Map}has(r){return Object.hasOwn(this.initializer,r)}get(r){if(this.cache.has(r))return this.cache.get(r);let t=this.has(r)?this.initializer[r]():null;return this.cache.set(r,t),t}},In,pe=(In=class{static get CASE_ORBIT(){return this._CASE_ORBIT||(this._CASE_ORBIT=kE("rCgCIgCY+rQI4QiCuuBLgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCCgCBgCBgCBgCBgCBgCBgCB+7OB-BB-BB-BB-BB-BBskQB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BC-BB-BB-BB-BB-BB-BB-BByHBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBDCBBBCBBBCBBCCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBCCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBxHBCBBBCBBBCBBB3SBmMBkNBCBBBCBBB8MBCBBB6MB6MBCBBC+EB0MB2MBCBBB6MB+MBiGBmNBiNBCBBBmKBikzCBmNBqNBkIBsNBCBBBCBBBCBBB0NBCBBB0NDCBBB0NBCBBByNByNBCBBBCBBB2NBCBBDCBBCwDFCBCBDBCBCBDBCBCBDBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBB9EBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBCCBCBDBCBBBhGBvDBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBjICCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBH2iVBCBBBlKBwiVB+jVB+jVBCBBBlMBqEBuEBCBBBCBBBCBBBCBBBCBBB+hVB4hVB8hVBjNB7MC5MB5MCzMC1MB+0yCE5MB20yCC9MBu2yCBwyyCBo0yCChNBlNBo0yCBu-UBi0yCDlNC6-UBpNDrNIu+UDzNCm0yCBzNE0yyCBzNBpEBxNBxNBtEG1NLqxyCBkxyCnFoFrBCBBBCBBDCBBEkIBkIBkICoHHsCCqCBqCBqCCgEC+DB+DBmkOBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCC+BBgCBgCBgCBgCBgCBgCBgCBgCBrCBpCBpCBpCBmjOB-BB8BB-BB-BBgEB-BB-BByBBqgOBsDB-BBtwBB-BB-BB-BBsBBgDBCB-BB-BB-BBeB-BB-BB61OB-BB-BB-DB9DB9DBQB7DBmCE9CBrDBPBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBrFB-EBOBnHB3FB-FCCBBBNBCBBCjIBjIBjIBgFBgFBgFBgFBgFBgFBgFBgFBgFBgFBgFBgFBgFBgFBgFBgFBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCB-BB-BB8kMB-BB6kMB-BB-BB-BB-BB-BB-BB-BB-BB-BBokMB-BB-BBkkMBkkMB-BB-BB-BB-BB-BB-BB-BB4jMB-BB-BB-BB-BB-BB-EB-EB-EB-EB-EB-EB-EB-EB-EB-EB-EB-EB-EB-EB-EB-EBCBBBCBoiMBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBJCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBeBCBBBCBBBCBBBCBBBCBBBCBBBCBBBdBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBCgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDL-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-C64CgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOCgmOGgmODg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FDg8FBg8FBg8FhVg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBQBQBQBQBQBQDPBPBPBPBPBPjkC7mMB5mMBnmMBjmMBCBlmMB3lMBpiMBk8kCBCBBG-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FD-7FB-7FB-7F6FoglCEsuHRwjlCyDCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCB0DBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBG1DD97OCCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBQBQBQBQBQBQBQBQBPBPBPBPBPBPBPBPBQBQBQBQBQBQDPBPBPBPBPBPDQBQBQBQBQBQBQBQBPBPBPBPBPBPBPBPBQBQBQBQBQBQBQBQBPBPBPBPBPBPBPBPBQBQBQBQBQBQDPBPBPBPBPBPEQCQCQCQCPCPCPCPBQBQBQBQBQBQBQBQBPBPBPBPBPBPBPBPB0EB0EBsFBsFBsFBsFBoGBoGBgIBgIBgHBgHB8HB8HDQBQBQBQBQBQBQBQBPBPBPBPBPBPBPBPBQBQBQBQBQBQBQBQBPBPBPBPBPBPBPBPBQBQBQBQBQBQBQBQBPBPBPBPBPBPBPBPBQBQCSFPBPBzEBzEBRCxnOFSFrFBrFBrFBrFBREQBQClkOFPBPBnGBnGFQBQCljOCODPBPB-GB-GBNHSF-HB-HB7HB7HBRqJ53OE9tQBrmQH4Bc3BSgBBgBBgBBgBBgBBgBBgBBgBBgBBgBBgBBgBBgBBgBBgBBgBBfBfBfBfBfBfBfBfBfBfBfBfBfBfBfBfECBByZ0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzB34BgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CBCBBBt-UBruHBt+UB1iVBviVBCBBBCBBBCBBB3hVB5-UB9hVB7hVCCBBCCBBI9jVB9jVBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBICBBBCBBECBBN-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOC-lOG-lOzoeCBBBCBBBCBBBCBBBCBBBCBl8kCBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBTCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBnECBBBCBBBCBBBCBBBCBBBCBBBCBBDCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBKCBBBCBBBnglCBCBBBCBBBCBBBCBBBCBBECBBBvyyCDCBBBCBBBgDCCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBn0yCB90yCB10yCBh0yCBn0yCCjxyCBzyyCBpxyCBg6BBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBB-CBl0yCBvjlCBCBBBCBBBt2yCBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBhkzCZCBB9a-5Bd-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCm6TCBB7gBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCH-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BmlBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvChDwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCFvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvC1DuCBuCBuCBuCBuCBuCBuCBuCBuCBuCBuCCuCBuCBuCBuCBuCBuCBuCBuCBuCBuCBuCBuCBuCBuCBuCCuCBuCBuCBuCBuCBuCBuCCuCBuCCtCBtCBtCBtCBtCBtCBtCBtCBtCBtCBtCCtCBtCBtCBtCBtCBtCBtCBtCBtCBtCBtCBtCBtCBtCBtCCtCBtCBtCBtCBtCBtCBtCCtCBtCk2BgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEO-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-D+CgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCL-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-B74CgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BhrVgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BhB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BD1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BtxekCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjC")),this._CASE_ORBIT}static get Print(){return this._Print||(this._Print=new g(m("hB9CBjBLBCpWBDFBFGBCCCBSBCsMBClBBDxBBDCBC2BBJaBFFBSVBC-FBCvBBD6BBDkDBP6BBDwBBDOBCbBDCCBJBGfBIqCBCgFBCHBDBBDVBCGBCEEBCBDIBDBBDDBJFFBCCBDBDYBDCBCFBFBBDVBCGBCBBCBBCBBDCCBDBFBBDCBEIIBCBCIIBPBLCBCIBCCBCVBCGBCBBCEBDJBCCBCCBDQQBCBDLBIGBCCBCHBDBBDVBCGBCBBCEBDIBDBBDCBICBFBBCEBDRBLBBCFBECBCDBEBBCCCBEEBEEBBBELBFEBECBCDBDHHPUBGMBCCBCWBCPBDIBCCBCDBIBBCCBCBBDDBDJBIVBCCBCWBCJBCEBDIBCCBCDBIBBGCBCDBDJBCCBNMBCCBCyBBCCBCFBFPBDZBCCBCRBEXBCIBCDDBFBEFFBEBCCCBGBHJBDCBN5BBFcBmBBBCCCBDBCXBCCCBVBDEBCCCBFBCJBDDBhBnCBCjBBFmBBCjBBCOBCMBmBlGBCGGD4LBCDBDGBCCCBCBDoBBCDBDgBBCDBDGBCCCBCBDOBC4BBCDBDiCBDfBEZBH1CBDFBD-TBCbBE4CBIVBKXBKTBNMBCCBCBBN9CBDJBHJBHNBCKBH4CBIqBBGlCBLeBCLBFLBFEEBoBBDEBMrBBFZBHKBE9BBDgCBCcBDKBHJBHNBDtBBDLBVsCBClFBJ7BBEOBE9BBGqBBDKBJqBBG1QBDFBDlBBDFBDHBCGCBdBD0BBCOBCNBDFBCSBDCBCIBSXBJuBBSBBDaBCMBEhBBPgBBQrEBF5UBXKBWz4BBD9LBGsBBCGGD3BBIBBPXBKGBCGBCGBCGBCGBCGBCGBCGBC9DBjBZBC4CBN1GBbPBC+BBC1CBDmDBGqBBC9CBC1CBKvBBCszcBE2BBK7KBV3FBJ8GBV7BBEJBH3BBJlCBJLBHzDBMdBEtCBCKBFgBBC2BBKNBDJBDmDBZbBLFBDFBDFBKGBCGBC7BBF9DBDJBHj9KBNWBFwBBloItLBDpDBnBGBNEBGZBCEBCCCBCCBCCBoUBhBpBBHyBBCSBCDBFEBCmEBF9FBEFBDFBDFBDCBEGBCGBOBBDLBCZBCSBCBBCOBDNBjB6DBGCBFsBBE3CBCMBEwBwBBsBBjEcBEwBBQbBFjBBKdBGqBBGdBCkBBFNBrB9EBDJBHjBBFjBBFnBBJzBBMLBCOBCGBCBBCKBCOBCGBCBBEzBBN2JBKVBLHBZFBCpBBCIBmCFBDCCBqBBCBBEDDBVBCnCBJIBxBSBCBBGgBBEaBGaBnB3BBFTBDxBBCBBGHBCCBCcBDCBFJBIIBI-BBhBmBBFLBK1BBEcBDaBGZBIDBNGBxCoCB4ByBBOyBBItBBJJBHlBBEcBJBBxGeBCpBBCCBDBBRFBJIBiBtBBJpBBXZBnBbBVWBKtCBFjBBK9BBCEBOYBIJBH0BBCRBJmBBK-CBCTBMRBCuBB-BGBCCCBCBCOBCKBH6BBGJBHDBCHBDBBDVBCGBCBBCEBCJBDBBDCBDHHGGBDGBEEBMJBCDDClBBCJBCDDCDBCJBCBBJBBe7CBCEBfnCBJJBnF1BBDlBBjBkCBMJBHMBU5BBHJBHTBdaBDOBFWB6F7BBlDyCBNHBDDDBGBCBBCdBCBBDLBKJBnCHBDtBBDKBcnCBJyCBOoCBIJB3CHB5ChBBPJBHIBCsBBCNBLcBEfBDVBCNBqCGBCBBCrBBECCBCCBHBJJBHFBCBBCkBBCBBCFBIJBHrBBFJB3HYBIQBCoBBEcB2CQQBwBBO6cBnDuDBCEBMjGBtyCiDBOvhBBRVBL68DBGmSB61G5BBn2B4RBIeBCJBFwCBCJBHdBDFBLlCBLJBCGBCUBGSBxN5BBnG6CBGYBDYBtBqCBF4BBIQBhCEBMGBK1mHBqBfBiDyDB+vIDBCGBCBBCiJBQeeBBBDPPBCBJrMBloCqDBGMBEIBIJBDDBh7D8HBEzNBHWBQQBQtBBDWBKzDB9B1HBLmBBDpCBJvDBWlCB7DTBNTBN2CBKYBoE0CBCmCBCBBDDDBDDBCBCLBCCCBFBCgCBCDBDHBCGBCbBCDBCEBCEEBFBCzKBDjJBD9VBQEBCOBxiBeBHFB2GGBCQBDGBCBBCEBG9BBiBxDxDBrBBENBDJBFBBhKeBS5BBGxOxOBoBB3GqBBFhGhGBdBCVBJBBhHGBCDBCBBCOBCkGBDPBqBrCBFJBFBByYjCBtC8BBjGDBCaBCBBCDDCJBCDBCCCHFFCECBBBCBBCDDCICBCCDDBCGBCDBCDBCCCBIBCQBGCBCEBCQB1BBBvIrBBFjDBNOBDOBCOBCkBBLtFB5BcBOrBBFIBIBBPFB7E4eBEQBEMBE5GBHLBFQQBKBF3BBJJBHnBBJdBDLBFBBPIBoB3KBJNBDMBEKBE4BBCFFBOBDLBFJBIyEBCmDBmgB-2pBBhB9oEBDt0FBDwpHBQtTBjtC9QBjvBq6EBGppIBnkzVvHB",!1))),this._Print}},M(In,"_CASE_ORBIT",null),M(In,"_Print",null),M(In,"CATEGORIES",new fo({C:()=>new g(m("AfBgDgBBOrWrWBHHBCBICCVuMuMnBBBzBBBE4B4BBGBcDBHQBXhGhGxBBB8BBBmDNB8BBByBBBQddBCCMEBhBGBsCiFiFJBBDBBXIICCBFBBKBBDBBFHBCDBDGGBaaBEEHDBDBBXIIDGDBCCGDBDBBECBCGBFCCBFBSJBEKKEXXIDDGBBLIEBCCBNBFBBNGBIEEJBBDBBXIIDGGBKKBDDBEEBFBEDBDGGBTTBIBDHHBBBEFFBBBDCCDCBDCBECBNDBGCBEFFBCCBEBCNBWEBOEEYRRBKKEFFBFBDEEDBBFBBLGBXEEYLLGBBKEEFGBDEBEFFBLLELBOEE0BEEHDBRBBbEETCBZKKCBBICBCDBHCCJFBLBBELB7BDBekBBDCCGZZCYYBGGCIILBBFfBpClBlBBCBoBlBlBQOOBjBBnGCCBDBCBB6LFFBIICFFBqBqBFBBiBFFBIICFFBQQ6BFFBkCkCBhBhBBBBbFB3CBBHBB+UCB6CGBXIBZIBVLBOEEDLB-CBBLFBLFBPMMBEB6CGBsBEBnCJBgBNNBCBNDBCCBrBBBGKBtBDBbFBMCB-BBBiCeeBMMBEBLFBPBBvBBBNTBuCnFnFBGB9BCBQCB-BEBsBBBMHBsBEB3QBBHBBnBBBHBBJGCgBBB2BQQPBBHUUBEEKMMBDBbEByBPBDBBcOOBBBjBNBiBOBtEDB7UVBMUB14BBB-LEBuBCCBDBCBB5BGBDNBZIBI4BI-DhBBb6C6CBKB3GZBxC3C3CBoDoDBDBsB-C-C3CIBxBuzcuzcBBB4BIB9KTB5FHB+GTB9BCBLFB5BHBnCHBNFB1DKBfCBvCMMBCBiB4B4BBHBPBBLBBoDXBdJBHBBHBBHIBIII9BDB-DBBLFBl9KLBYDByBjoIBvLBBrDlBBILBGEBbGGCGDrUfBrBFB0BUUFDBGoEoEBCB-FCBHBBHBBHBBECBIIIBLBDBBNbbUDDQBBPhBB8DEBEDBuBCB5COOBBBCuBBvBhEBeCByBOBdDBlBIBfEBsBEBfmBmBBCBPpBB-EBBLFBlBDBlBDBpBHB1BKBNQQIDDMQQIDDBBB1BLB4JIBXJBJXBHrBrBKkCBHBBCtBtBDCBCBBYpCpCBGBKvBBUDDBDBiBCBcEBclBB5BDBVBBzBDDBDBJEEeBBEDBLGBKGBhCfBoBDBNIB3BCBeBBcEBbGBFLBIvCBqC2BB0BMB0BGBvBHBLFBnBCBeHBDvGBgBrBrBEBBDPBHHBKgBBvBHBrBVBblBBdTBYIBvCDBlBIB-BGGBLBaGBLFB2BTTBGBoBIBhDVVBJBTwBwBB8BBICCFQQMFB8BEBLFBFJJBDDBXXIDDGLLBDDBEEBCCBEBCEBIBBICBGKBLCCBCCnBLLCBBCFFLDDBGBDcB9CGGBcBpCHBLlFB3BBBnBhBBmCKBLFBOSB7BFBLFBVbBcBBQDBY4FB9BjDB0CLBJBBCBBJDDfDDBNNBHBLlCBJBBvBBBMaBpCHB0CMBqCGBL1CBJ3CBjBNBLFBKuBuBPJBeCBhBBBXPPBnCBIDDtBCBCDDKHBLFBHDDmBDDHGBLFBtBDBL1HBaGBSqBqBBBBe0CBCOBzBMB8clDBwDGGBJBlGryCBkDMBxhBPBXJB88DEBoS41GB7Bl2BB6RGBgBLLBCByCLLBEBfBBHJBnCJBLIIWEBUvNB7BlGB8CEBaBBarBBsCDB6BGBS-BBGKBIIB3mHoBBhBgDB0D8vIBFIIDkJkJBNBCcBEBBCNBFHBtMjoCBsDEBOCBKGBLBBF-6DB+HCB1NFBYOBSOBvBBBYIB1D7BB3HJBoBBBrCHBxDUBnC5DBVLBVLB4CIBamEB2CoCoCDBBCBBDBBFNNCIIiCFFBJJIddFGGCCBI1K1KBlJlJB-V-VBNBGQQBuiBBgBFBH0GBISSBIIDGGBDB-BgBBCvDBuBCBPBBLDBD-JBgBQB7BEBCvOBrB1GBsBDBC-FBgBXXBGBD-GBIFFDQQmGBBRoBBtCDBLDBDwYBlCrCB+BhGBFccDCCBCCLFFCCCBEBCDBCECEDDCBBCICDCCBFFIKFCLLSEBEGGSzBBDtIBtBDBlDLBQBBQQQmBJBvF3BBeMBtBDBKGBDNBH5EB6eCBSCBOCB7GFBNDBCOBNDB5BHBLFBpBHBfBBNDBDNBKmBB5KHBPBBOCBMCB6BCCBCBRBBNDBLGB0EoDoDBjgBBh3pBfB-oEBBv0FBBypHOBvThtCB-QhvBBs6EEBrpIlkzVBxHvw-FB",!1)),Cc:()=>new g(m("AfgDgB",!0)),Cf:()=>new g(m("tFzqBzqBBEBXhGhGyBhMhMBxCxCs5D9-B9-BBDBbEByBEBCJBw03B6H6HBBBimEQQj7IPBhjiBDBwmFHBn0rYffB+CB",!1)),Cn:()=>new g(m("4bBBHDBICCVuMuMnBBBzBBBE4B4BBGBcDBHKBvI9B9BBmDmDBMB8BBByBBBQddBCCMEBjBEBuHJJBDDBXXICCBBBFBBKBBDBBFHBCDBDGGBaaBEEHDBDBBXIIDGDBCCGDBDBBECBCGBFCCBFBSJBEKKEXXIDDGBBLIEBCCBNBFBBNGBIEEJBBDBBXIIDGGBKKBDDBEEBFBEDBDGGBTTBIBDHHBBBEFFBBBDCCDCBDCBECBNDBGCBEFFBCCBEBCNBWEBOEEYRRBKKEFFBFBDEEDBBFBBLGBXEEYLLGBBKEEFGBDEBEFFBLLELBOEE0BEEHDBRBBbEETCBZKKCBBICBCDBHCCJFBLBBELB7BDBekBBDCCGZZCYYBGGCIILBBFfBpClBlBBCBoBlBlBQOOBjBBnGCCBDBCBB6LFFBIICFFBqBqBFBBiBFFBIICFFBQQ6BFFBkCkCBhBhBBBBbFB3CBBHBB+UCB6CGBXIBZIBVLBOEEDLB-CBBLFBLFBbFB6CGBsBEBnCJBgBNNBCBNDBCCBrBBBGKBtBDBbFBMCB-BBBiCeeBMMBEBLFBPBBvBBBNTBuCnFnFBGB9BCBQCB-BEBsBBBMHBsBEB3QBBHBBnBBBHBBJGCgBBB2BQQPBBHUUBEEKmDmDNBBcOOBBBjBNBiBOBtEDB7UVBMUB14BBB-LEBuBCCBDBCBB5BGBDNBZIBI4BI-DhBBb6C6CBKB3GZBxC3C3CBoDoDBDBsB-C-C3CIBxBuzcuzcBBB4BIB9KTB5FHB+GTB9BCBLFB5BHBnCHBNFB1DKBfCBvCMMBCBiB4B4BBHBPBBLBBoDXBdJBHBBHBBHIBIII9BDB-DBBLFBl9KLBYDByBDBvzIBBrDlBBILBGEBbGGCGDrUfBrBFB0BUUFDBGoEoEBCC-FCBHBBHBBHBBECBIIIBIBGBBNbbUDDQBBPhBB8DEBEDBuBCB5COOBBBCuBBvBhEBeCByBOBdDBlBIBfEBsBEBfmBmBBCBPpBB-EBBLFBlBDBlBDBpBHB1BKBNQQIDDMQQIDDBBB1BLB4JIBXJBJXBHrBrBKkCBHBBCtBtBDCBCBBYpCpCBGBKvBBUDDBDBiBCBcEBclBB5BDBVBBzBDDBDBJEEeBBEDBLGBKGBhCfBoBDBNIB3BCBeBBcEBbGBFLBIvCBqC2BB0BMB0BGBvBHBLFBnBCBeHBDvGBgBrBrBEBBDPBHHBKgBBvBHBrBVBblBBdTBYIBvCDBlBIBlCJBCBBaGBLFB2BTTBGBoBIBhDVVBJBTwBwBB8BBICCFQQMFB8BEBLFBFJJBDDBXXIDDGLLBDDBEEBCCBEBCEBIBBICBGKBLCCBCCnBLLCBBCFFLDDBGBDcB9CGGBcBpCHBLlFB3BBBnBhBBmCKBLFBOSB7BFBLFBVbBcBBQDBY4FB9BjDB0CLBJBBCBBJDDfDDBNNBHBLlCBJBBvBBBMaBpCHB0CMBqCGBL1CBJ3CBjBNBLFBKuBuBPJBeCBhBBBXPPBnCBIDDtBCBCDDKHBLFBHDDmBDDHGBLFBtBDBL1HBaGBSqBqBBBBe0CBCOBzBMB8clDBwDGGBJBlGryCBkDMB3iBJB88DEBoS41GB7Bl2BB6RGBgBLLBCByCLLBEBfBBHJBnCJBLIIWEBUvNB7BlGB8CEBaBBarBBsCDB6BGBS-BBGKBIIB3mHoBBhBgDB0D8vIBFIIDkJkJBNBCcBEBBCNBFHBtMjoCBsDEBOCBKGBLBBJ76DB+HCB1NFBYOBSOBvBBBYIB1D7BB3HJBoBBBjGUBnC5DBVLBVLB4CIBamEB2CoCoCDBBCBBDBBFNNCIIiCFFBJJIddFGGCCBI1K1KBlJlJB-V-VBNBGQQBuiBBgBFBH0GBISSBIIDGGBDB-BgBBCvDBuBCBPBBLDBD-JBgBQB7BEBCvOBrB1GBsBDBC-FBgBXXBGBD-GBIFFDQQmGBBRoBBtCDBLDBDwYBlCrCB+BhGBFccDCCBCCLFFCCCBEBCDBCECEDDCBBCICDCCBFFIKFCLLSEBEGGSzBBDtIBtBDBlDLBQBBQQQmBJBvF3BBeMBtBDBKGBDNBH5EB6eCBSCBOCB7GFBNDBCOBNDB5BHBLFBpBHBfBBNDBDNBKmBB5KHBPBBOCBMCB6BCCBCBRBBNDBLGB0EoDoDBjgBBh3pBfB-oEBBv0FBBypHOBvThtCB-QhvBBs6EEBrpIm8yVBCdBhD-DBxHvw-BB---BBB---BBB",!1)),Co:()=>new g(m("gg4B-nGh4hc9--BD9--B",!0)),Cs:()=>new g(m("gg2B--B",!0)),L:()=>new g(m("hCZBHZBwBLLFGGBVBCeBCpOBFLBPEBICCiEEBCBBDDBCHHCCBCCCBSBCyCBCqEBJlFBClBBDHHBnBBoCaBFDBuBqBBkBBBCiDBCQQBIIBLLBBBDRRCdBe4CBMZZBfBKBBFGGBUBFKKEYYBXBIKBGXBCGBRpBB7B1BBETTIJBQPBFHBDBBDVBCGBCEEBCBERROBBCCBPBBLJJBEBFBBDVBCGBCBBCBBCBBgBDBCUUBBBRIBCCBCVBCGBCBBCEBETTQBBYMMBGBDBBDVBCGBCBBCEBEffBCCBBBQSSCFBECBCDBEBBCCCBEEBEEBBBELBX1B1BBGBCCBCWBCPBEbbBBBCBBDBBfFFBGBCCBCWBCJBCEBEffBBBCBBQBBSIBCCBCoBBDRRGCBJCBZFBGRBEXBCIBCDDBFB7BvBBCBBNGB7BBBCCCBDBCXBCCCBIBCBBKDDBDBCWWBCBhBgCgCBGBCjBBcEB0DqBBVRRBEBFDBEEEBIIBBBFMBNSSBkBBCGGDqBBCsKBCDBDGBCCCBCBDoBBCDBDgBBCDBDGBCCCBCBDOBC4BBCDBDiCBmBPBR1CBDFBErTBDQBCZBGqCBHHBIRBOSBPRBPMBCCBQzBBkBFFkC4CBIEBDhBBCGGBkCBLeByBdBDEBMrBBFZB3BWBK0BBzC+C+CBtBBSHB3BdBOBBLrBBbjBBqBCBLjBBDKBGqBBDCBqBDBCFBCBBEGGB+FBhC1IBDFBDlBBDFBDHBCGCBdBD0BBCGBCEEBBBCGBEDBDFBFMBGCBCGB1DOORMBmDFFDJBCEEBDBHGCBCBCKBDDBGEBF1B1BB8zC8zCBjHBHDBEBBNlBBCGGD3BBIRRBVBKGBCGBCGBCGBCGBCGBCGBCGBxC2O2OBrBrBBDBGBBF1CBHCBC5CBCDBGqBBC9CBSfBxBPBhQ-tGBhCs0VBkCtBBDsIBEPBLBBVuBBReBDlCByBIBDmDBDxCBVQBCCBCDBCWBezBBPxBB-BFBECCBMMBaBLWBacBIuBBdRRBDBCJBLEBCoBBYCBCHBVWBEEEBwBBCEEBDDBDBDCCZCBDKBICBNFBDFBDFBKGBCGBCqBBCNBHyDBej9KBNWBFwBBloItLBDpDBnBGBNEBGCCBIBCMBCEBCCCBCCBCCBqDBiBqLBT-BBD1BBpBLB1DEBCmEBlBZBHZBM4CBEFBDFBDFBDCBkBLBCZBCSBCBBCOBDNBjB6DBmMcBEwBBwBfBOTBCHBHlBBLdBDjBBFHBxB9EBTjBBFjBBFnBBJzBBNKBCOBCGBCBBCKBCOBCGBCBBEzBBN2JBKVBLHBZFBCpBBCIBmCFBDCCBqBBCBBEDDBVBLWBKeBiCSBCBBLVBLZBHZBnB3BBHBBhCQQBCBCCBCcBrBcBEcBkBHBCbBc1BBLVBLSBORBvDoCB4ByBBOyBBOjBBnBbBKWB7HpBBHBBRFB5BcBLJJBUBrBRBvBUBcWBN0BB6BBBDOOBrBBhBYBbjBBeDDJiBBENNBuBBPDBWCCkBRBCYBUBBgCGBCCCBCBCOBCJBIuBBnBHBDBBDVBCGBCBBCEBETTNEBfJBCDDClBBCaaCtBtBBzBBTDBVCBfvBBVBBC5F5FBtBBqBDBlBvBBV8B8BBpBBOoCoCBZBmBGB6FrBB1D-BBgBHBDDDBGBCBBCXBQCC-CHBDmBBRCCdLLBmBBIWWMtBBUTTBnCBoGgBBgBIBCkBBSyByBBcBxDGBCBBClBBWaaBEBCBBCfBPYYBqBBlISBQCCBLBChBB9DwCwCB4cBnHjGBtyCgDBQvhBBSFBa68DBGmSB61GdBj3B4RBIeBSuCBSdBTvBBRDBgBUBGSBxNsBB0G-BBhBYBDYBtBqCBGjCjCBLBhCBBCPPBNNB0mHBqBfBiDyDB+vIDBCGBCBBCiJBQeeBBBDPPBCBJrMBloCqDBGMBEIBIJBn7F0CBCmCBCBBDDDBDDBCBCLBCCCBFBCgCBCDBDHBCGBCbBCDBCEBCEEBFBCzKBDYBCYBCeBCYBCeBCYBCeBCYBCeBCYBCHB15BeBHFBmI9BBzEsBBLGBRiKiKBcBTrBBlPbBlHdBDwGwGBdBCCBCBBCGBDEBKBBhHGBCDBCBBCOBCkGB8BjCBI1lB1lBBCBCaBCBBCDDCJBCDBCCCHFFCECBBBCBBCDDCICBCCDDBCGBCDBCDBCCCBIBCQBGCBCEBCQBlqE-2pBBhB9oEBDt0FBDwpHBQtTBjtC9QBjvBq6EBGppIB",!1)),LC:()=>new g(m("hCZBHZB7BLLBVBCeBCiGBCDBFvGBDZBhGDBDBBECBCHHCCBCCCBSBCyCBCqEBJlFBClBBKoBB44ClBBCGGDqBBDCBhV1CBDFBjkCKBGqBBDCBhCrBBgCMBChBBmD1IBDFBDlBBDFBDHBCGCBdBD0BBCGBCEEBBBCGBEDBDFBFMBGCBCGBmIFFDJBCEEBDBHGCBCBCFBFDDBCBGEBF1B1BB8zC8zCB6DBDmDBHDBEBBNlBBCGGzoetBBTbBnEtCBCWBEDBCsCBZBBE2Z2ZBpBBGIBIvCBh6TGBNEBqgBZBHZBmlBvCBhDjBBFjBB1DKBCOBCGBCBBCKBCOBCGBCBBk2ByBBOyBB+CVBLVB74C-BBhrV-BBhBYBDYBtpZ0CBCmCBCBBDDDBDDBCBCLBCCCBFBCgCBCDBDHBCGBCbBCDBCEBCEEBFBCzKBDYBCYBCeBCYBCeBCYBCeBCYBCeBCYBCHB15BJBCTBHFB2uCjCB",!1)),Ll:()=>new g(m("hDZB7BqBqBBWBCHBC2BCBQCBuBCDECBBBDCCDEEBFFDEEBBBDDDCCCDCCBCCDEECDDBDDBBBHGDCOCBSCBDDCEEC4BCBFBDDDBCCFICBjCBDZBiGCCEEEBBBTccBhBBCBBECBCWCBDBCGDB0B0BBuBBCgBCK0BCDMCBgDCxBoBBo6CqBBDCB5XFBjkCIBC2D2DBqBBgCMBChBBnD0ECBHBCgDCBHBJFBLHBJHBJFBLHBJHBJNBDHBJHBJHBJEBCBBHEEBBBCBBJDBDBBJHBLCBCBBzIEEBEEcKFDBBJDBF2B2Bs1CvBBCEEBGCFCCBCCBEBGiDCBIICFFNlBBCGG0oesBCUaCoEMCBBBC+BCBGBCCCDICFCCDCCBBBCSCGGGCMCFCCDOCbEE2ZqBBGIBIvCBh6TGBNEBqhBZBumBnBBpEjBB8EKBCOBCGBCBBk4ByBB+DVB75CfBhsVfB8BYBnqZZBbGBCRBbZBbDBCCCBFBCKBbZBbZBbZBbZBbZBbZBbZBbZBbbBdYBCFBbYBCFBbYBCFBbYBCFBbYBCFBC15B15BBIBCTBHFB4vChBB",!1)),Lm:()=>new g(m("wVRBFLBPEBICCmEGG-OnHnHlFBBuIBBFgBgBKEEhFoFoF1mBgEgE2R72B72BsDkTkTxOFBvF+BBOjBjBBjBByVOORMBg-CBByHgGgG2OsBsBBDBGiDiDB+C+CBBB34bjnBjnBBEBvIzDzDdBB6DIBxCYYpDDBEBB2OXXqEtDtDWBBoDDBKngVngVuBBBh-BFBCpBBCIB0sBhBhB2K04D04DnrTDB9PCBpBBBnRMBhCBBCPPB9-P9-PBCBCGBCBByhM9BBqGGBud0Q0QsSAB",!1)),Lo:()=>new g(m("qFQQhIFFBCBxGBB7ZaBFDBuBfBCJBkBBBCiDBCZZBLLBBBDRRCdBe4CBMZZBfBWVBrBYBIKBGXBCGBRoBB8B1BBETTIJBROBFHBDBBDVBCGBCEEBCBERROBBCCBPBBLJJBEBFBBDVBCGBCBBCBBCBBgBDBCUUBBBRIBCCBCVBCGBCBBCEBETTQBBYMMBGBDBBDVBCGBCBBCEBEffBCCBBBQSSCFBECBCDBEBBCCCBEEBEEBBBELBX1B1BBGBCCBCWBCPBEbbBBBCBBDBBfFFBGBCCBCWBCJBCEBEffBBBCBBQBBSIBCCBCoBBDRRGCBJCBZFBGRBEXBCIBCDDBFB7BvBBCBBNFB8BBBCCCBDBCXBCCCBIBCBBKDDBDBYDBhBgCgCBGBCjBBcEB0DqBBVRRBEBFDBEEEBIIBBBFMBNyDyDBnKBCDBDGBCCCBCBDoBBCDBDgBBCDBDGBCCCBCBDOBC4BBCDBDiCBmBPByDrTBDQBCZBGqCBHHBIRBOSBPRBPMBCCBQzBBpBkCkCBhBBC0BBIEBDhBBCGGBkCBLeByBdBDEBMrBBFZB3BWBK0BBxFuBBSHB3BdBOBBLrBBbjBBqBCBLdByDDBCFBCBBE7hB7hBBCB4-C3BBZWBKGBCGBCGBCGBCGBCGBCGBCGBoR2B2BF1CBJCCB4CBFGGBpBBC9CBSfBxBPBhQ-tGBhC0wUBC2jBBkCnBBJrIBFPBLBBjCyByBBkCBqFoDoDEGBCCBCDBCWBezBBPxBB-BFBECCBMMBaBLWBacBIuBBuBEBDIBLEBCoBBYCBCHBVPBCFBEEEBwBBCEEBDDBDBDCCZBBEKBIPPBEBDFBDFBKGBCGByEiBBej9KBNWBFwBBloItLBDpDBkCCCBIBCMBCEBCCCBCCBCCBqDBiBqLBT-BBD1BBpBLB1DEBCmEBqDJBCsBBDeBEFBDFBDFBDCBkBLBCZBCSBCBBCOBDNBjB6DBmMcBEwBBwBfBOTBCHBHlBBLdBDjBBFHBhEtCBjDnBBJzBB9CzBBN2JBKVBLHB5EFBDCCBqBBCBBEDDBVBLWBKeBiCSBCBBLVBLZBHZBnB3BBHBBhCQQBCBCCBCcBrBcBEcBkBHBCbBc1BBLVBLSBORBvDoCB4FjBBnBDBCxJxJBoBBHBBRCBCBB5BcBLJJBUBrBRBvBUBcWBN0BB6BBBDOOBrBBhBYBbjBBeDDJiBBENNBuBBPDBWCCkBRBCYBUBBgCGBCCCBCBCOBCJBIuBBnBHBDBBDVBCGBCBBCEBETTNEBfJBCDDClBBCaaCtBtBBzBBTDBVCBfvBBVBBC5F5FBtBBqBDBlBvBBV8B8BBpBBOoCoCBZBmBGB6FrBB0GHBDDDBGBCBBCXBQCC-CHBDmBBRCCdLLBmBBIWWMtBBUTTBnCBoGgBBgBIBCkBBSyByBBcBxDGBCBBClBBWaaBEBCBBCfBPYYBnBBCBBlISBQCCBLBChBB9DwCwCB4cBnHjGBtyCgDBQvhBBSFBa68DBGmSB61GdBj3B4RBIeBSuCBSdBTvBB0BUBGSB0NnBB2MqCBGwFwFB0mHBqBfBiDyDBuwIiJBQeeBBBDPPBCBJrMBloCqDBGMBEIBIJBxzI2P2PBrBBiBiKiKBcBTrBBlPaBmHdBDwGwGBdBCCBCBBCGBDEBKiHiHBFBCDBCBBCOBCkGB8pBDBCaBCBBCDDCJBCDBCCCHFFCECBBBCBBCDDCICBCCDDBCGBCDBCDBCCCBIBCQBGCBCEBCQBlqE-2pBBhB9oEBDt0FBDwpHBQtTBjtC9QBjvBq6EBGppIB",!1)),Lt:()=>new g(m("lOGDnB2sH2sHBGBJHBJHBNQQwBAB",!1)),Lu:()=>new g(m("hCZBmDWBCGBiB2BCDOCDuBCBECEBBCCCBCCBBBDDBCBBCCBEBBCBBCECBCCDCCBCCBBBCCCBEEIJDCMCDQCDDDCCBC4BCIBBCBBDCCBCBCGCiJCCEJJHCCBBBCCCBCCBPBCIBkBDDBBBEWCGDDCBBDyBBxBgBCK2BCBMCD+CCDlBBq6ClBBCGGzW1CB0kCHHBpBBDCBhK0ECKgDCKHBJFBLHBJHBJFBMGCJHBpCDBNDBNDBNEBMDBnIFFECBDCBDEEBDBHGCBCBDDBLBBG+B+B9zCvBBxBCCBBBDGCBCBCDDJCBCgDCJCCFuqeuqeCqBCUaCoEMCE8BCLECBICFCCDCCEUCBDBCEBCOCBCBCCCBQCZs5Vs5VBYBmmBnBBpEjBB9EKBCOBCGBCBBr3ByBB+EVB75CfBhsVfBhCYBoqZZBbZBbZBbCCBGDBDDBCBCHBbZBbBBCDBDHBCGBcBBCDBCEBCEEBFBcZBbZBbZBbZBbZBbZBfYBiBYBiBYBiBYBiBYBiB2pE2pEBgBB",!1)),M:()=>new g(m("gYvDB0IGBoIsBBCCCBCCBCCpCKBxBUBRmDmDBFBDFBDBBCDBkBffBZB8CKB7BIBKZZBCBCIBCCBCEBsBCB8BIBrBXBCgBB3BCBCRBCGBLBBeCB5BCCBFBDBBDCBKLLBbbDCB5BCCBDBFBBDCBEffBEEMCB5BCCBGBCCBCCBVBBXFBCCB5BCCBFBDBBDCBICBLBBf8B8BBDBECBCDBKpBpBBDB4BCCBFBCCBCDBIBBMBBeCB5BCCBFBCCBCDBIBBMBBQNNBCB4BBBCGBCCBCDBKLLBeeBBBnCFFBEBCCCBGBTBB+BDDBFBNHBjDDDBHBMGBqCBBcECFBByBTBCBBGKBCjBBKlDlDBSBYDBFCBCCBDGBEDBOLBCLLBCBgWCBzdDBdCBeBBfBBhCfBKuBuBBBBC2D2DBjBjB3DLBFLB8GEB6BJBCcBDxBxBBsBBDLBVEBwBQBnBIBNCBfMB5BNBxBTB5ECBCUBFHHDCBnG-BBxWgBB--CCBuEhDhDBeBrRFBqDBB1udDBCJBhBBBxCBBxIEEFYYBDBF0C0CBzBzBBQBbRBOnBnBBGBaMBtBDBwBNBlBkCkCBMBNJJBuBuBBBBzBCCBBBDBBGBBCqBqBBDBGBBtHHBCBBx5TiXiXBOBRPBuejHjH2EEBn0BCBCBBGDBpBCBFmFmFB+R+RBCBiCEB+JBBuCFBnCKByBDB7DCB2BOBqBDDBLLBCBuBKBI+B+BBBBlBNBRBBtBNNBBBxBNBJDBCBB9CLBHDD+ELBWDB4BBBCGBDBBDCBKLLBDDBFBEEBkCIBCDDCDBCEBCPPBzCzCBQBYyCyCBSBsHGBDIBcBBzCQBrDMBmDOBhIOB2HFBCBBDDBCCCBuEuEBFBDGBEddBIBpBGBCDBJKKBJBvBPBnGHBoGHBCHBzCVBCNB7DFBECCBCCBFBCjCjCBDBCBBCEB8KDBKBBCxBxBBFBEEBYmnFmnFHOBpmLRBhuCEB8BGB5gBCCB1BBIDByCMMBslTslTBizEizEBsBBDWB-QEBEFBJHBDGBfDB1ECB89B2BBFxBBJPPXEBCOBxqBGBCQBDGBCBBCEBlDhFhFBFB4L+B+BBCB9PDB-HBB0HDDIBBG7O7OBFBuDGB29lYvHB",!1)),Mc:()=>new g(m("joC4B4BDCBJDBCBBzBBB7BCBHBBDBBLsBsB7BCBjC7B7BBBBJCCB2B2BB7B7BCHHBDDBLLnDBBCBBECBCCBLqBqBBBB+BDB+BBB7BCCBDBDBBCBBKBBdPPB7B7BBBBGCBCCBLrBrBBsCsCBBBHHBTBBrKBBgCsFsFBFFHDDBaaBLLBBBDGBWBBDFBDLLBBB5zBffiEIIBGBCBB7KDBDCBFBBCFBhHBB7BCCKCCBJJBEByExBxBGCCBDBCBB+BffFBBD9B9BDCBCEEBxBxBBGBJBBsFWW35EBB0-dBBD5C5CBzBzBBOBvEBBwBxBxBBFFBDDBBBvDBBDBBZuBuBCuDuDDBBGuHuHBCCBCCBCC0gZCCgEuBuBBBBFBB0DZZB8B8BxBCBKBBO+C+CBBBEBBCrFrFBBBgBBB7BBBCDBDBBDCBKLLB1C1CBBBIDDCDBCBBCmDmDBBBJBBErDrDBBBHCCBCBDuHuHBBBHDBDyDyDBBBJBBCuDuDCBBHoDoDCBBFmImIBBBK4H4HBEBCBBFDDCvEvEBBBJDBF1C1CeBB-BqGqGECCoGPPrDIID2G2GBDBFBBC-K-KBNNxBBBJBBCpvQpvQBBBlxD2BBpDBB0rYBBHFB",!1)),Me:()=>new g(m("okBBB1xF-wB-wBBCBCCBsshBCB",!1)),Mn:()=>new g(m("gYvDB0IEBqIsBBCCCBCCBCCpCKBxBUBRmDmDBFBDFBDBBCDBkBffBZB8CKB7BIBKZZBCBCIBCCBCEBsBCB8BIBrBXBCfB4BCCFHBFEEBFBLBBe7B7BFDBJVVBbbDBB6BFFBFFBDDBBBEffBEEMBB6BFFBDBCBBFVVBXXBEBC7B7BDCCBCBJIIBMMBff+BNNzBEE4BCCBBBGCBCDBIBBMBBe7B7BDHHGBBVBBdBB6BBBFDBJVVBeepCIIBBBC7C7CDGBNHBjDDDBHBMGBqCBBcEC4BNBCEBCBBGKBCjBBKnDnDBCBCFBCBBDBBaBBFCBRDBODDBHHQgWgWBBBzdCBeBBfBBfBBhCBBCGBJDDBJBKuBuBBBBC2D2DBjBjB3DCBFBBKHHBBB8GBBD7B7BCGBCCCDHBHJBDxBxBBMBCeBDLBVDBxBCCBDBCGGpBIBNBBhBDBDBBCCB5BCCBEECCB7BHBDBB5ECBCMBCGBFHHEBBnG-BBxWMBFEEBKB--CCBuEhDhDBeBrRDBsDBB1udFFBIBhBBBxCBBxIEEFaaBGG4EBBbRBOnBnBBGBaKBvBCBxBDDBCBDBBoBkCkCBEBDBBDBBNJJwB0B0BCCBDBBGBBCrBrBBJJvHDDFx5Tx5TiXPBRPBuejHjH2EEBn0BCBCBBGDBpBCBFmFmFB+R+RBCBiCEB+JBBuCFBnCKByBDB8D3B3BBNBqBDDBLLBBByBDBDBBI+B+BBBBlBEBCHB-BNNB1B1BBHBLDBDgDgDBBBDCCBHHD+E+EEHBWBB6BBBEmBmBBFBEEBnCFBOECPBB2CHBDCBCYY1CFBCFFBCCBvHvHBCBHBBCBBcBB2CHBDCCBrDrDCDDBEBCmDmDCDDBCBCEBkIIBCBBhIBBCFFxEDBDBBFhBhBBIBpBFBDDBJKKBEBDCBvBMBCBBnGCCBBBCqGqGBFBCFBCzCzCBUBDGBCBBCBB7DFBECCBCCBFBCpCpCBEEC8K8KBMMB1B1BBDBGCCYmnFmnFHOBpmLLBECBhuCEB8BGB5gBgCgCBCByC5lT5lTBizEizEBsBBDWBhRCBSHBDGBfDB1ECB89B2BBFxBBJPPXEBCOBxqBGBCQBDGBCBBCEBlDhFhFBFB4L+B+BBCB9PDB-HBB0HDDIBBG7O7OBFBuDGB29lYvHB",!1)),N:()=>new g(m("wBJB5DBBGDDBBBitBJBnEJBnGJB9MJB3DJBFFBtDJB3DJB3DJBDFBvDMB0DJBJGBoDJBpDGBISBuDJBhDJB3DJBnCTBtIJBnCJBwWTBybCBwHJBHJBXJBtJJBhEKBmFJBHJB3FJB3CJBnEJBHJB3gBEEBEBHJBnGyBBDEB3W7BBvCVB3TdBqrBqYqYaIBPCB4KDBrEJBfHBCOBhBJBoBOBh7cJB9FJBhKFB7EJBnBJBnGJBXJB3CJB3MJB34UJBuPsBBN4BBSBB2KaBlBDBeJJnEEBrGJBvdHBaGBoBIBsCEBXFBhFBBDPBDtBBhCIB1BBBfCBsCEBpDHBZHBqBGBrKFBxBJBHJB3IeB-EJBrBDBxDGBnEdBhEJB9BJBxEJBITB8HJB3KJB3DJB3LJBnDJBHTBtCLBlNSB+CJB3UJB3CcBkHJBnCJB3BJBnLJBnDUBshBuDBimPJBnpCJB3CJBnEJBCGBvQJBnIWB+KCB6nXJBnuBTBNTBtDYB2iBxBBhqCJBnNJB3PJB4HJBtWIBhEJB4Y6BBCCBCDBtCsBBCOBjeMBk3CJB",!1)),Nd:()=>new g(m("wBJnxBJnEJnGJ9MJ3DJ3DJ3DJ3DJ3DJ3DJ3DJ3DJ3DJhDJ3DJnCJ3IJnCJn6BJnBJtJJhEJnFJHJ3FJ3CJnEJHJnuiBJnVJnBJnGJXJ3CJ3MJ34UJnsBJnkCJHJ9YJhEJ9BJxEJ3IJ3KJ3DJ3LJnDJHTtCJnNJnDJ3UJ3CJ3HJnCJ3BJnLJ3uQJnpCJ3CJnEJ3QJ37XJ12CxBhqCJnNJ3PJ4HJ2aJ30EJ",!0)),Nl:()=>new g(m("u3FCBwzCiBBDDB-zDaaBHBPCBs1dJBxyW0BBtOJJnEEBrhIuDBm8SCB",!1)),No:()=>new g(m("yFBBGDDBBB2pCFB5LFB5DCBmEGB6GGBSIByNJB2hBTB0jBJBhP20B20BEFBHJBnGPBqB3W3WB6BBvCVB3TdBqrB1kB1kBBCBrEJBfHBCOBhBJBoBOBxrdFBymWsBBiCDBSBB2KaBlBDB1pBHBaGBoBIBsCEBXFBhFBBDPBDtBBhCIB1BBBfCBsCEBpDHBZHBqBGBrKFBhLeB-EJBrBDBxDGBnETB8LTBmqBBBvNIBobSB0aUBn8SGB-YWBqhZTBNTBtDYBvqFIBid6BBCCBCDBtCsBBCOBjeMB",!1)),P:()=>new g(m("hBCBCFBCDBLBBEBBbCBCccCkBkBGEELBBEEE-VJJzOFBqBBB0BCCDDDtBBBVBBCBBOCCBBBrCDBnDsBsBBMBqHCB3BOBgBmImIBLLtE5D5D6DnMnMNwLwL7CLLBpFpFBNBCmBmBBCBoCrCrCBDBFBBwDFBsFlTlTBHB4EuTuTtBBBvCCBoCBB+ECBCCBmBKB6JBB5GBBhEGBCFBhFBBLGBdCB9DDB8BEB-BBBhCHBM9Z9ZBWBJTBCMBCLBfBBPBB6TDBeBB+hBNBwCBBgBJB0MVBgCDBhBBB8XDBCBBxDwEwEBtBBCfBDLBkNCBFJBDLBRNNjD7C7CjgdBBuICBkDLL0DFB9LDB3CBBpBCBCyByBBwBwBiDMBRBB9DDB-DBBRBB6HzqUzqUBxGxGBIBXiBBCNBCFFCBB2ECBCFBCDBLBBEBBbCBCccCCCBFB7MCB9UxBxB-MoXoXoGgBgBxIIBnBxDxDBFBjCGB6CDByO-J-JjBlElEBDBtBDB+FGBuDBBCDB-DDBxBBBwCDBFOOCCB5CFBsDrJrJBCCBzDzDBDBLBBCpDpD7HWBqDCBdMBtCjEjEBBB9HpIpIBBB8E9C9CBGB0CCBCEB+CJB4GgDgDBDBrBBBmUBBrCMBwFxjBxjBBDB97CBB8zOBBmEiCiCBDBJpRpRBBBoJDBoK9lT9lTovHEB07C-a-aBAB",!1)),Pc:()=>new g(m("-Cg-Hg-HBUU-u3BBBZCBwHAB",!1)),Pd:()=>new g(m("tB9qB9qB0BiyDiyDmgBqgCqgCBEBiwDDDgBBBFdd-NUUwDxszBxszBBmBmBLqFqFhzD-J-J",!1)),Pe:()=>new g(m("pB0B0BgB+1D+1DC-6B-6BqtC4B4BQ7T7TCff-hBMCxChBhBCGC1MUChCCCiBmhBmhBCECtBGCtNICEGCDBB-ozB6G6GeOCESSCCCrF0B0BgBGD",!1)),Pf:()=>new g(m("7F+6H+6HEddpuDCCFDDQEE",!1)),Pi:()=>new g(m("rFt7Ht7HDBBDaapuDCCFDDQEE",!1)),Po:()=>new g(m("hBCBCCBDECBLLBEEBcclCGGPBBI-V-VJzOzOBEBqB3B3BDDDtBBBVBBCBBOCCBBBrCDBnDsBsBBMBqHCB3BOBgBmImIBLLtE5D5D6DnMnMNwLwL7CLLBpFpFBNBCxDxDrCEBFBBwDFBsFlTlTBHBmY9D9DBBBoCBB+ECBCCBmBFBCDB6JBB5GBBhEGBCFBhFBBLGBdCB9DDB8BEB-BBBhCHBMjajaBJJBGBJIBDDBDCBEKBCCCBIB7kDDBCBBxDwEwEBFFBBBDDDBHBCBBCDDBLLBDBCJBDDBCCCBLBDCBtNCB6B+F+FjgdBBuICBkDLL0DFB9LDB3CBBpBCBCyByBBwBwBiDMBRBB9DDB-DBBRBB6HlxUlxUBFBDXXVBBDDBECBCDBICBHCCB2E2EBBBCCBDECBLLBEEBcclBDDB7M7MBBB9UxBxB-MoXoXoGgBgBxIIBnBxDxDBFBjCGB6CDB0ZlElEBDBtBDB+FGBuDBBCDB-DDBxBBBwCDBFOOCCB5CFBsDrJrJBCCBzDzDBDBLBBCpDpD7HWBqDCBdMBtCjEjEBBB9HpIpIBBB8E9C9CBGB0CCBCEB+CJB4GgDgDBDBrBBBmUBBrCMBwFxjBxjBBDB97CBB8zOBBmEiCiCBDBJpRpRBBBoJDBoK9lT9lTovHEB07C-a-aBAB",!1)),Ps:()=>new g(m("oBzBzBgB-1D-1DC-6B-6B-rCEEnB4B4BQ7T7TCff-hBMCxChBhBCGC1MUChCCCiBmhBmhBCECaTTCECtNICEGCDipzBipzB4GeeCMCESSCCCrFzBzBgBEEDAB",!1)),S:()=>new g(m("kBHHRCBgBCCcCCkBEBCBBDCCBCBDEEfgBgBrODBNNBGGBCCCBPB2DPPBxDxDsErIrIBBB3DCBDDDBvGvGLUUB4H4HIBBpEqLqLBHHB2H2H-DjEjEBGBlEwGwGqBmGmGiGCBQCCBBBDFBVECmEHBCFBCBBGDBmGBBxXJB0WuLuLlL+E+EBgBBiLJBKIBhiBCCBBBMCBOCBOCBOBBmCOOoBCBOCBUhBB-BBBCDBCBBLCCBBBGFBCECFMMBFFBDBGDBC7B7BBFFB2LBFcBD+HBXKByCtCBXnTBtBwBBDeBLyMBX+BBFfBD1LBDpEBmHFBmLBBvBZBC4CBN1GBbPBFOOBNNWBBHBB8CBB0HBBFJBhBlBBKRRBdBMdBJQQBeBLmBBQ-JBhuG-BBx0V2BB6RWBKBBoDBB+EDBLDB+RCBiHPPB+9T+9TpEgBBuLPBhCBB3BHBtBDBjDCCBBBD7E7EHRRBBBgBCCcCCiEGBCGBOBB6JIB6BQBDCBCMBEwBwBBrBB7zBBBwSmWmWBiKiKBGBnjC2kC2kCBbBr6SDBG3qU3qUk7DvHBLCBEzNBHWBQQBgDzDB9B1HBLmBBD7BBGCBXBBIdBF8BBWhCBE7F7FB1CBrbaagBaagBaagBaagBaa9B-PB4BDBzBHBCNBCBBp2BwNwNttCEE+DiOiOBvIvIBqBBFjDBNOBDOBCOBCkBBYgFB5BcBOrBBFIBIBBPFB7E4eBEQBEMBE5GBHLBFQQBKBF3BBJJBHnBBJdBDLBFBBPIBoB3KBJNBDMBEKBE4BBCFFBOBDLBFJBIyEBC7CBLAB",!1)),Sc:()=>new g(m("kB+D+DBCBqnB8D8DzPBBzPBBI2H2HoImSmS8sClmClmCBgBB37hBkuVkuVtD7E7E8GBBEBB3-HDB-4wBxtCxtC",!1)),Sk:()=>new g(m("+CCCoCHHFEEqQDBNNBGGBCCCBPB2DPPBjoBjoB15FCCBBBMCBOCBOCBOBB9kEBBkzdWBKBBoDBBxePPBniUniUBPB8bCCjF4g9B4g9BBDB",!1)),Sm:()=>new g(m("rBRRBBB+BCCuBFFmBgBgB-XwQwQBBB8xGOOoBCBOCBsEoBoBBDBHlClCBDBGBBFGDIgBgBBDDCgBgBBqIBhBBB7CffBXBpBFB2OKK3BHBwDxKxKBDBDeBLPBhIiEBX+BBFfBDhIBxBUBDFB9+zB5Z5ZCCBlFRRBBB+BCCkEHHBCBitDBBhrwBx+Bx+BagBgBagBgBagBgBagBgBat5Ft5FB-uC-uCBHB",!1)),So:()=>new g(m("mFDDFCCyerIrIBgEgEBvGvGLUUB4H4HkQ2L2LjEFBClElEwGqBqBoMCBQCCBBBDFBVECmEHBCFBCBBGDBmGBBxXJB0WzWzW+EhBBiLJBKIBksBBBCDBCBBLCCBHHBEBCECFMMBPPCBBC7B7BBKKBDBDDBCBBCBBCGBCeBDBBCCCBdBtIHBFTBDGBDwCBCdBanBBHnCBXKByCtCBX2FBCIBC1BBJuDBC3HBtBrBBhC-HBhQvBBWBBHmBBDpEBmHFBmLBBvBZBC4CBN1GBbPBFOOBNNWBBHBBxKBBFJBhBlBBKRRBdBMdBJQQBeBLmBBQ-JBhuG-BBx0V2BBibDBLBBC+R+RBBBqqUPBuLPBhCBB3BHBuBCBlPEEFBBOBB6JIB6BQBDCBCMBEwBwBBrBB7zBBBwSpgBpgBBGBnjC2kC2kCBGBFQBr6SDBG3qU3qUk7DvHBLCBEzNBHWBQPBhDzDB9B1HBLmBBD7BBGCBXBBIdBF8BBWhCBE7F7FB1CBqlB-PB4BDBzBHBCNBCBBp2B96C96CiEyWyWBqBBFjDBNOBDOBCOBCkBBYgFB5BcBOrBBFIBIBBPFB7E6HBG4WBEQBEMBE5GBHLBFQQBKBF3BBJJBHnBBJdBDLBFBB-B3KBJNBDMBEKBE4BBCFFBOBDLBFJBIyEBC7CBLAB",!1)),Z:()=>new g(m("gBgEgEgvFgsCgsCBJBeBBGwBwBh9DAB",!1)),Zl:()=>new g(m("ohIA",!0)),Zp:()=>new g(m("phIA",!0)),Zs:()=>new g(m("gBgEgEgvFgsCgsCBJBlBwBwBh9DAB",!1)),ASCII_Hex_Digit:()=>new g(m("wBJIFbF",!0)),Alphabetic:()=>new g(m("hCZBHZBwBLLFGGBVBCeBCpOBFLBPEBICC3CeeBQBCBBDDBCHHCCBCCCBSBCyCBCqEBJlFBClBBDHHBnBBoBNBCCCBCCBCCJaBFDBeKBG3BBCGBPlDBCHBFHBFCBLCBDRRBuBBOkDBZgBBKBBFGGBWBDSBUYBIKBGXBCGBIJJBoBBLLBEGBHrCBCPBCCBFOBOSBCHBDBBDVBCGBCEEBCBEHBDBBDBBCJJFBBCEBNBBLFFBBBCFBFBBDVBCGBCBBCBBCBBFEBFBBDBBFIIBCBCSSBEBMCBCIBCCBCVBCGBCBBCEBEIBCCBCBBEQQBCBWDBFCBCHBDBBDVBCGBCBBCEBEHBDBBDBBKBBFBBCEBORRBCCBEBECBCDBEBBCCCBEEBEEBBBELBFEBECBCCBEHHpBMBCCBCWBCPBEHBCCBCCBJBBCCBCBBDDBdDBCHBCCBCWBCJBCEBEHBCCBCCBJBBGCBCDBOCBNMBCCBCoBBDHBCCBCCBCGGBCBIEBXFBCCBCRBEXBCIBCDDBFBJFBCCCBGBTBBO5BBGGBH0B0BBECBDBCXBCCCBRBCCBDEBCHHPDBhBgCgCBGBCjBBFSBFPBCjBBkC2BBCDDBDBR-BBLDBDlBBCGGDqBBCsKBCDBDGBCCCBCBDoBBCDBDgBBCDBDGBCCCBCBDOBC4BBCDBDiCBmBPBR1CBDFBErTBDQBCZBGqCBEKBITBMUBNTBNMBCCBCBBNzBBDSBPFFkC4CBIqBBGlCBLeBCLBFIBYdBDEBMrBBFZB3BbBF+BBDTBzBYYBMMBBByBzBBCOBCHB0BpBBDDBLrBBCKBP2BBXCBLjBBDKBGqBBDCBqBDBCFBCBBEGGB+FBUhBBM1IBDFBDlBBDFBDHBCGCBdBD0BBCGBCEEBBBCGBEDBDFBFMBGCBCGB1DOORMBmDFFDJBCEEBDBHGCBCBCKBDDBGEBFSSBnBBuZzBB34BkHBHDBEBBNlBBCGGD3BBIRRBVBKGBCGBCGBCGBCGBCGBCGBCGBCfBwB2O2OBBBaIBIEBDEBF1CBHCBC5CBCDBGqBBC9CBSfBxBPBhQ-tGBhCs0VBkCtBBDsIBEPBLBBVuBBGHBEwDBoBIBDmDBDxCBVUBCgBBZzBBNjCBCtBtBBEBECCBBBLgBBGiBBOcBEyBBCLBQRRBOBLEBC2BBKNBTWBEkCBCCCZCBDPBDDBMFBDFBDFBKGBCGBCqBBCNBH6DBWj9KBNWBFwBBloItLBDpDBnBGBNEBGLBCMBCEBCCCBCCBCCBqDBiBqLBT-BBD1BBpBLB1DEBCmEBlBZBHZBM4CBEFBDFBDFBDCBkBLBCZBCSBCBBCOBDNBjB6DBmC0BBsIcBEwBBwBfBOdBGqBBGdBDjBBFHBCEBrB9EBTjBBFjBBFnBBJzBBNKBCOBCGBCBBCKBCOBCGBCBBEzBBN2JBKVBLHBZFBCpBBCIBmCFBDCCBqBBCBBEDDBVBLWBKeBiCSBCBBLVBLZBHZBnB3BBHBBhCDBCBBGHBCCBCcBrBcBEcBkBHBCbBc1BBLVBLSBORBvDoCB4ByBBOyBBOnBBjBbBEGGBVB7HpBBCBBEBBRFBzBCBEcBLJJBUBrBRBvBUBcWBKlCBsBEBL4BBKOOBXBYyBBSDBJiBBEKKB+BBCDBKBBLCCkBRBChBBDHHBCB-BGBCCCBCBCOBCJBI4BBYDBCHBDBBDVBCGBCBBCEBEHBDBBDBBEHHGGBdJBCDDClBBCJBCDDCDBCBBECCtBhCBCCBCDBVCBfhCBDBBC5F5FB0BBDGBaFBjB+BBCEE8B1BBDoCoCBZBDNBWGB6F4BBoD-BBgBHBDDDBGBCBBCdBCBBDBBDDB+CHBDtBBDFBCCCBccBxBBDJBSnCBGTTBnCBoDHB5CgBBgBIBCsBBCGBCyByBBcBDVBCNBqCGBCBBCrBBECCBCCBBBCDDBZZBEBCBBCkBBCBBCDBCYYBqBBlIWBKQBCoBBECBwDwCwCB4cBnDuDBSjGBtyCgDBQvhBBSFBa68DBGmSB61GuBBy2B4RBIeBSuCBSdBTvBBRDBgBUBGSBxNsBB0G-BBhBYBDYBtBqCBF4BBIQBhCBBCNNBFBK1mHBqBfBiDyDB+vIDBCGBCBBCiJBQeeBBBDPPBCBJrMBloCqDBGMBEIBIJBFi7Fi7FBzCBCmCBCBBDDDBDDBCBCLBCCCBFBCgCBCDBDHBCGBCbBCDBCEBCEEBFBCzKBDYBCYBCeBCYBCeBCYBCeBCYBCeBCYBCHB15BeBHFB2GGBCQBDGBCBBCEBG9BBiBxDxDBrBBLGBRiKiKBcBTrBBlPbBlHdBDwGwGBdBCVBJBBhHGBCDBCBBCOBCkGB8BjCBEEE1lBDBCaBCBBCDDCJBCDBCCCHFFCECBBBCBBCDDCICBCCDDBCGBCDBCDBCCCBIBCQBGCBCEBCQB1TZBHZBHZB3zD-2pBBhB9oEBDt0FBDwpHBQtTBjtC9QBjvBq6EBGppIB",!1)),Dash:()=>new g(m("tB9qB9qB0BiyDiyDmgBqgCqgCBEB+BoBoBQnMnMlgDDDgBBBFdd-NUUwDxszBxszBBmBmBLqFqFhzD-J-J",!1)),Emoji:()=>new g(m("jBHHGJBwDFFu8HNN5GXX7CFBQBBwLBBNnFnFaKBFCBoGoHoHBLLK7B7BBCBCEBKGDBDDFDDCBBDIEBJJBBBGCCGLBMBBDCCBCCTDDBTTBEBCCCBEEBGGDBBFBBMBBGBBDGGBECBVVBGGBEBCDBDFFDDDBEBCDDCCCHEEHLLBQQDFFCFFBBBCMMBxBxBBBBKeP1LBBwOCBUBB0BFF7mBNN6SCCrrvDrGrGhFBBNBBPDDBIBsCZBCBBYVVDIBWBBvFhBBDvDBDBBCCBDyCBDCBCmIBC+BBMFBCXBIBBDHBNDDBCBDFFBOOBDDJBBKGGBBBNCBJCBDCCFHHEHHB0CBxBlCBGHBDDBEJBECCBEEDJBkHLBF8I8IBtBBCJBC4FBxDMBEKBE4BBCFFBOBDLBFJB",!1)),Emoji_Component:()=>new g(m("jBHHGJB0+H2G2Gsp3B3+8B3+8BBYB8PEBxtBDBtzhY-CB",!1)),Emoji_Modifier:()=>new g(m("7-8DE",!0)),Emoji_Modifier_Base:()=>new g(m("9wJ8G8GRDB4jzD9B9BBBBDDDBBB2DBBDKBWSBEFFBBBCCBICCZqGqGBFFWFFBvFvFBBBEEB0CRRBBBKMMgSDDJHBHKKBIBDCB5B+B+BBCCBCCSCBCMBmHCBrBIB",!1)),Emoji_Presentation:()=>new g(m("64IBBuGDBEDDqQBBWBBzBLBsBUUOJJBSSBGGBJJGWWIBBCFFDIIFBBdkBkBCFFBBBC+B+BBBBZPP8aBB0BFFvlxDrGrG-FDDBIBsCZBCZZVDDBDBCCBWBBvFgBBNIBClCBCVBNqBBFEBNQBEEEBlCBCCCB5FBD+BBODBCXBTbbBOO3C0CBxBlCBHEEBBBDDBEDBMBBIIBkHLBF8I8IBtBBCJBC4FBxDMBEKBE4BBCFFBOBDLBFJB",!1)),Extended_Pictographic:()=>new g(m("pFFFu8HNN5GXX7CFBQBBwLBBNnFnFaKBFCBoGoHoHBLLK7B7BBCBCEBKGDBDDFDDCBBDIEBJJBBBGCCGLBMBBDCCBCCTDDBTTBEBCCCBEEBGGDBBFBBMBBGBBDGGBECBVVBGGBEBCDBDFFDDDBEBCDDCCCHEEHLLBQQDFFCFFBBBCMMBxBxBBBBKeP1LBBwOCBUBB0BFF7mBNN6SCCrrvDoBoBBCBlDLBQBBQPPBmBmBBIBxDBBNBBPDDBIBU3BBcOBLVVDIBCDBKWBH7FBDvDBDBBCCBDyCBDCBCDBG9HBC+BBMFBCXBIBBDHBNDDBCBDFFBOOBDDJBBKGGBBBNCBJCBDCCFHHEHHB0CBxBlCBGHBDQBECCBEBDMB7GlBBNDB5BHBLFBpBHBfBBNDBDNBKmBBNuBBCJBC4FB5CHBPxEBhI9fB",!1)),Hex_Digit:()=>new g(m("wBJIFbFq1-BJIFbF",!0)),Lowercase:()=>new g(m("hDZBwBLLFlBlBBWBCHBC2BCBQCBuBCDECBBBDCCDEEBFFDEEBBBDDDCCCDCCBCCDEECDDBDDBBBHGDCOCBSCBDDCEEC4BCBFBDDDBCCFICBjCBDiBBIBBfEBhDsBsBCEEDDBTccBhBBCBBECBCWCBDBCGDB0B0BBuBBCgBCK0BCDMCBgDCxBoBBo6CqBBCDB5XFBjkCIBC2D2DB+FBiC0ECBHBCgDCBHBJFBLHBJHBJFBLHBJHBJNBDHBJHBJHBJEBCBBHEEBBBCBBJDBDBBJHBLCBCBB6DOORMBuDEEBEEcKFDBBJDBFiBiBBOBFsasaBYBn6BvBBCEEBGCFCCBCCBGBEiDCBIICFFNlBBCGG0oesBCUaCBBBmEMCBBBC8BCBIBCCCDICFCCDCCBBBCSCGGGCMCFCCDOCWDBCCCBBB2ZqBBCNBHvCBh6TGBNEBqhBZBumBnBBpEjBB8EKBCOBCGBCBBkODDBBBCpBBCIBmoByBB+DVB75CfBhsVfB8BYBnqZZBbGBCRBbZBbDBCCCBFBCKBbZBbZBbZBbZBbZBbZBbZBbZBbbBdYBCFBbYBCFBbYBCFBbYBCFBbYBCFBC15B15BBIBCTBHFBmI9BB1lChBB",!1)),Math:()=>new g(m("rBRRBBBgBeeCuBuBFmBmBgB5W5WBBBDbbBDDBBBwQCBuwGccBBBMEEOPPBCBWEBMEBiCMBFEEBFFBDBTFFDJBCDDBEBHEEBDDBCCBBBCFBENBClClCBWBCFBCBBFBBFfBCHHBPPBqIBJDBVBB7CffBZBCZZMGB+NBBNJBFFBFBBDBBEEBPCCDFBMHBGBB6BCCeDBKCBxK-BBhI-PBxBUBDFB9+zB4Z4ZBEBCjFjFRCBeCCeCCkEHHBCBitDBBhrwBwoBwoBBzCBCmCBCBBDDDBDDBCBCLBCCCBFBCgCBCDBDHBCGBCbBCDBCEBCEEBFBCzKBDjJBDxBBhwFDBCaBCBBCDDCJBCDBCCCHFFCECBBBCBBCDDCICBCCDDBCGBCDBCDBCCCBIBCQBGCBCEBCQB1BBB-uCIB",!1)),Quotation_Mark:()=>new g(m("iBFFkEQQ96HHBaBBowDqOqOBCBOCBixzBDB+FFF7CBB",!1)),Terminal_Punctuation:()=>new g(m("hBLLCMMBEE-ZJJiQ6B6BpCPPCCB1FsBsBBJBCsHsHB3B3BBEBCHBgBmImIB1nB1nBBtFtFFFB4JBB2YHBmY9D9DBBBoCBB+ECBEoBoBBCBDBB7JBBjLDBjFBBLBBCCBeCB8FEB-BBBldYYBKKBBBwlDCBzJOOFLLCBBEBBtNBB8ndBBuICBkHEB-LBB3CBBgD4E4EBBB0ECBgERRB6H6HnxUDDB6B6BBBBCDBqFLLCMMBEEiCDD7hBxBxBnkBoGoG3JBB5EFBlCFB6CDB5dEBtBDB+FGBxDDBgECBiEBBHRRB5C5CBDBtDrJrJB2D2DBBBNBBnLDBEOBqDBB6HCBmQCC8HBB4CBBFBB-MCBuBmUmUBrCrCBspBspBBDB6vRBBmEiCiCBBBLqRqRBoJoJBnwTnwTovHDB",!1)),Uppercase:()=>new g(m("hCZBmDWBCGBiB2BCDOCDuBCBECEBBCCCBCCBBBDDBCBBCCBEBBCBBCECBCCDCCBCCBBBCCCBEEIJDCMCDQCDDDCCBC4BCIBBCBBDCCBCBCGCiJCCEJJHCCBBBCCCBCCBPBCIBkBDDBBBEWCGDDCBBDyBBxBgBCK2BCBMCD+CCDlBBq6ClBBCGGzW1CB0kCHHBpBBDCBhK0ECKgDCKHBJFBLHBJHBJFBMGCJHBpCDBNDBNDBNEBMDBnIFFECBDCBDEEBDBHGCBCBDDBLBBGbbBOBUzZzZBYBx5BvBBxBCCBBBDGCBCBCDDJCBCgDCJCCFuqeuqeCqBCUaCoEMCE8BCLECBICFCCDCCEUCBDBCEBCOCBCBCCCBQCZs5Vs5VBYBmmBnBBpEjBB9EKBCOBCGBCBBr3ByBB+EVB75CfBhsVfBhCYBoqZZBbZBbZBbCCBGDBDDBCBCHBbZBbBBCDBDHBCGBcBBCDBCEBCEEBFBcZBbZBbZBbZBbZBbZBfYBiBYBiBYBiBYBiBYBiB2pE2pEBgBBvgCZBHZBHZB",!1)),White_Space:()=>new g(m("JEBTlDlDbgvFgvFgsCKBeBBGwBwBh9DAB",!1))})),M(In,"SCRIPTS",new fo({Adlam:()=>new g(m("go6DrCFJFB",!0)),Ahom:()=>new g(m("g4lCaDOFW",!0)),Anatolian_Hieroglyphs:()=>new g(m("ggxCmS",!0)),Arabic:()=>new g(m("gwBEBCFBCNBCCBCfBCJBMZBCrDBChBBxCvBBxHhBBGqCBCcBxy8BtPBDvEBhBPBxDEBCmEBk7DeBkCFBJIBiBFBh43BDBCaBCBBCDDCJBCDBCCCHFFCECBBBCBBCDDCICBCCDDBCGBCDBCDBCCCBIBCQBGCBCEBCQB1BBB",!1)),Armenian:()=>new g(m("xpBlBDxBDCks9BE",!0)),Avestan:()=>new g(m("g4iC1BEG",!0)),Balinese:()=>new g(m("g4GsCCxB",!0)),Bamum:()=>new g(m("g1pB3CpowB4R",!0)),Bassa_Vah:()=>new g(m("w26CdDF",!0)),Batak:()=>new g(m("g+GzBJD",!0)),Bengali:()=>new g(m("gsCDBCHBDBBDVBCGBCEEBCBDIBDBBDDBJFFBCCBDBDYB",!1)),Beria_Erfe:()=>new g(m("g17CYDY",!0)),Bhaiksuki:()=>new g(m("ggnCICsBCNLc",!0)),Bopomofo:()=>new g(m("qXB6wLqBxDf",!0)),Brahmi:()=>new g(m("ggkCtCFjBKA",!0)),Braille:()=>new g(m("ggK-H",!0)),Buginese:()=>new g(m("gwGbDB",!0)),Buhid:()=>new g(m("g6FT",!0)),Canadian_Aboriginal:()=>new g(m("ggF-TxRlC7tgCP",!0)),Carian:()=>new g(m("g1gCwB",!0)),Caucasian_Albanian:()=>new g(m("wphCzBMA",!0)),Chakma:()=>new g(m("gokC0BCR",!0)),Cham:()=>new g(m("gwqB2BKNDJDD",!0)),Cherokee:()=>new g(m("g9E1CDFz7lBvC",!0)),Chorasmian:()=>new g(m("w9jCb",!0)),Common:()=>new g(m("AgCBbFBbuBBCOBCEBYgBgBiOmBBGEBDTB1DKKHCC+THHPEEhB9E9ElQiEiEB6mB6mB2MDBjJwvBwvBBBBoCBBsGBBCumBumBOIIBCBCFBCCBDmYmYBKBD2CBCKBEKBCOBShBB-BlBBCCBDFBCaBCQBqBCBF5UBXKBW-cBhIzTBDpEBhQ9CBzMUBCCCBXBQHBFDB8CBBE7C7CB0E0EBOBhBlBBKxBxBB+BBgBwCBwB5C5CBmFBhuG-BBhoWhBBnDCBmFJB1HhFhFsMPPBzuUzuUBxGxGBIBXiBBCSBCDB0ECCBeBbFBbKBLuBuBBhChCBFBCGBLEBjICBFsBBEIBxCMB0BsBBlHaBltuBDB96D8HBEzNBHWBQQBgDzDB9B1HBLmBBD9BBEQBJBBIdBF8BB2GTBNTBN2CBKYBoE0CBCmCBCBBDDDBDDBCBCLBCCCBFBCgCBCDBDHBCGBCbBCDBCEBCEEBFBCzKBDjJBDxBByjFjCBtC8BBjWrBBFjDBNOBDOBCOBCkBBLtFB5BZBCBBOrBBFIBIBBPFB7E4eBEQBEMBE5GBHLBFQQBKBF3BBJJBHnBBJdBDLBFBBPIBoB3KBJNBDMBEKBE4BBCFFBOBDLBFJBIyEBCmDBnghYffB+CB",!1)),Coptic:()=>new g(m("ifNxkKzDGG",!0)),Cuneiform:()=>new g(m("ggoC5cnDuDCEMjG",!0)),Cypriot:()=>new g(m("ggiCFBDCCBqBBCBBEDD",!1)),Cypro_Minoan:()=>new g(m("w8rCiD",!0)),Cyrillic:()=>new g(m("ggBkEBDoFBx6FKBhFtCtCojEfBhie-CBv8VBBhw4B9BBiBAB",!1)),Deseret:()=>new g(m("gghCvC",!0)),Devanagari:()=>new g(m("goCwCFODZh7nBfhwcJ",!0)),Dives_Akuru:()=>new g(m("gomCGBDDDBGBCBBCdBCBBDLBKJB",!1)),Dogra:()=>new g(m("ggmC7B",!0)),Duployan:()=>new g(m("ggvDqDGMEIIJDD",!0)),Egyptian_Hieroglyphs:()=>new g(m("ggsC1iBL68D",!0)),Elbasan:()=>new g(m("gohCnB",!0)),Elymaic:()=>new g(m("g-jCW",!0)),Ethiopic:()=>new g(m("gwEoCBCDBDGBCCCBCBDoBBCDBDgBBCDBDGBCCCBCBDOBC4BBCDBDiCBDfBEZBnvGWBKGBCGBCGBCGBCGBCGBCGBCGBjpfFBDFBDFBKGBCGBylvCGBCDBCBBCOB",!1)),Garay:()=>new g(m("gqjClBEcJB",!0)),Georgian:()=>new g(m("glElBBCGGDqBBCDBx8CqBBDCBhiElBBCGG",!1)),Glagolitic:()=>new g(m("ggL-Ch9sDGCQDGCBCE",!0)),Gothic:()=>new g(m("w5gCa",!0)),Grantha:()=>new g(m("g4kCDBCHBDBBDVBCGBCBBCEBDIBDBBDCBDHHGGBDGBEEB",!1)),Greek:()=>new g(m("wbDBCCBDDBCFFCCCBBBCCCBSBC+BBPPBnpGEBzBEBFEB1ChKhKBUBDFBDlBBDFBDHBCGCBdBD0BBCOBCNBDFBCSBDCBCIBoJ-xiB-xiB7uVuCBSgj0Bgj0BBkCB",!1)),Gujarati:()=>new g(m("h0CCBCIBCCBCVBCGBCBBCEBDJBCCBCCBDQQBCBDLBIGB",!1)),Gunjala_Gondi:()=>new g(m("grnCFCBCkBCBCFIJ",!0)),Gurmukhi:()=>new g(m("hwCCBCFBFBBDVBCGBCBBCBBCBBDCCBDBFBBDCBEIIBCBCIIBPB",!1)),Gurung_Khema:()=>new g(m("go4C5B",!0)),Han:()=>new g(m("g0LZBC4CBN1GBwBCCaIBPDBle-tGBhC-vUBhoWtLBDpDBpodBBNGBqgkB-2pBBhB9oEBDt0FBDwpHBQtTBjtC9QBjvBq6EBGppIB",!1)),Hangul:()=>new g(m("goE-HvxHBiI9CyDeiCei3dckUj9KNWFwBl9JeEFDFDFDC",!0)),Hanifi_Rohingya:()=>new g(m("gojCnBJJ",!0)),Hanunoo:()=>new g(m("g5FU",!0)),Hatran:()=>new g(m("gniCSCBGE",!0)),Hebrew:()=>new g(m("xsB2BBJaBFFBpp9BZBCEBCCCBCCBCCBIB",!1)),Hiragana:()=>new g(m("hiM1CBHCBi7-C+IBTeeBBBulQAB",!1)),Imperial_Aramaic:()=>new g(m("giiCVCI",!0)),Inherited:()=>new g(m("gYvDB2IBBlOKBbhXhXBCB8qEtBBDLBlPCBCMBCGBFHHEBBnG-BBtQBBjGgBB65DDBsDBBmrzBPBRNBwejHjH7iEl+uBl+uBBsBBDWBhRCBSHBDGBfDBz6rYvHB",!1)),Inscriptional_Pahlavi:()=>new g(m("g7iCSGH",!0)),Inscriptional_Parthian:()=>new g(m("g6iCVDH",!0)),Javanese:()=>new g(m("gsqBtCDJFB",!0)),Kaithi:()=>new g(m("gkkCiCLA",!0)),Kannada:()=>new g(m("gkDMCCCWCJCEDICCCDIBGCCDDJCC",!0)),Katakana:()=>new g(m("hlM5CBDCBxHPBxGuBBC3CBvgzBJBCsBBzisBDBCGBCBBCgJgJBBBzBPPBCB",!1)),Kawi:()=>new g(m("g4nCQCoBEc",!0)),Kayah_Li:()=>new g(m("goqBtBCA",!0)),Kharoshthi:()=>new g(m("gwiCDCBGHCCCcDCFJII",!0)),Khitan_Small_Script:()=>new g(m("k-7C84G84GB0OBqBAB",!1)),Khmer:()=>new g(m("g8F9CDJHJnPf",!0)),Khojki:()=>new g(m("gwkCRCuB",!0)),Khudawadi:()=>new g(m("w1kC6BGJ",!0)),Kirat_Rai:()=>new g(m("gq7C5B",!0)),Lao:()=>new g(m("h0DBBCCCBDBCXBCCCBVBDEBCCCBFBCJBDDB",!1)),Latin:()=>new g(m("hCZBHZBwBQQGWBCeBCgOBoBEB8wGlBBHwBBGDBGMBClCBiC-HByLOORMBuEBBHccSoBB42CfBj1elDBExCBVOBxZqBBCIBCDB38TGB7gBZBHZBmhCFBCpBBCIBm61BeBHFB",!1)),Lepcha:()=>new g(m("ggH3BEOEC",!0)),Limbu:()=>new g(m("goGeBCLBFLBFEEBKB",!1)),Linear_A:()=>new g(m("gwhC2JKVLH",!0)),Linear_B:()=>new g(m("gggCLCZCSCBCODNjB6D",!0)),Lisu:()=>new g(m("wmpBvBx1eA",!0)),Lycian:()=>new g(m("g0gCc",!0)),Lydian:()=>new g(m("gpiCZGA",!0)),Mahajani:()=>new g(m("wqkCmB",!0)),Makasar:()=>new g(m("g3nCY",!0)),Malayalam:()=>new g(m("goDMCCCyBCCCFFPDZ",!0)),Mandaic:()=>new g(m("giCbDA",!0)),Manichaean:()=>new g(m("g2iCmBFL",!0)),Marchen:()=>new g(m("wjnCfDVCN",!0)),Masaram_Gondi:()=>new g(m("gonCGBCBBCrBBECCBCCBHBJJB",!1)),Medefaidrin:()=>new g(m("gy7C6C",!0)),Meetei_Mayek:()=>new g(m("g3qBWqGtBDJ",!0)),Mende_Kikakui:()=>new g(m("gg6DkGDP",!0)),Meroitic_Cursive:()=>new g(m("gtiCXFTDtB",!0)),Meroitic_Hieroglyphs:()=>new g(m("gsiCf",!0)),Miao:()=>new g(m("g47CqCF4BIQ",!0)),Modi:()=>new g(m("gwlCkCMJ",!0)),Mongolian:()=>new g(m("ggGBBDCCBSBH4CBIqBB2t-BMB",!1)),Mro:()=>new g(m("gy6CeCJFB",!0)),Multani:()=>new g(m("g0kCGBCCCBCBCOBCKB",!1)),Myanmar:()=>new g(m("ggE-EhqmBeiDfxibT",!0)),Nabataean:()=>new g(m("gkiCeJI",!0)),Nag_Mundari:()=>new g(m("wm5DpB",!0)),Nandinagari:()=>new g(m("gtmCHDtBDK",!0)),New_Tai_Lue:()=>new g(m("gsGrBFZHKEB",!0)),Newa:()=>new g(m("gglC7CCE",!0)),Nko:()=>new g(m("g+B6BDC",!0)),Nushu:()=>new g(m("h-7CvsQvsQBqMB",!1)),Nyiakeng_Puachue_Hmong:()=>new g(m("go4DsBENDJFB",!0)),Ogham:()=>new g(m("g0Fc",!0)),Ol_Chiki:()=>new g(m("wiHvB",!0)),Ol_Onal:()=>new g(m("wu5DqBFA",!0)),Old_Hungarian:()=>new g(m("gkjCyBOyBIF",!0)),Old_Italic:()=>new g(m("g4gCjBKC",!0)),Old_North_Arabian:()=>new g(m("g0iCf",!0)),Old_Permic:()=>new g(m("w6gCqB",!0)),Old_Persian:()=>new g(m("g9gCjBFN",!0)),Old_Sogdian:()=>new g(m("g4jCnB",!0)),Old_South_Arabian:()=>new g(m("gziCf",!0)),Old_Turkic:()=>new g(m("ggjCoC",!0)),Old_Uyghur:()=>new g(m("w7jCZ",!0)),Oriya:()=>new g(m("h4CCCHDBDVCGCBCEDIDBDCICFBCEDR",!0)),Osage:()=>new g(m("wlhCjBFjB",!0)),Osmanya:()=>new g(m("gkhCdDJ",!0)),Pahawh_Hmong:()=>new g(m("g46ClCLJCGCUGS",!0)),Palmyrene:()=>new g(m("gjiCf",!0)),Pau_Cin_Hau:()=>new g(m("g2mC4B",!0)),Phags_Pa:()=>new g(m("giqB3B",!0)),Phoenician:()=>new g(m("goiCbEA",!0)),Psalter_Pahlavi:()=>new g(m("g8iCRIDNG",!0)),Rejang:()=>new g(m("wpqBjBMA",!0)),Runic:()=>new g(m("g1FqCEK",!0)),Samaritan:()=>new g(m("ggCtBDO",!0)),Saurashtra:()=>new g(m("gkqBlCJL",!0)),Sharada:()=>new g(m("gskC-ChsCH",!0)),Shavian:()=>new g(m("wihCvB",!0)),Siddham:()=>new g(m("gslC1BDlB",!0)),Sidetic:()=>new g(m("gqiCZ",!0)),SignWriting:()=>new g(m("gg2DrUQECO",!0)),Sinhala:()=>new g(m("hsDCBCRBEXBCIBCDDBFBEFFBEBCCCBGBHJBDCBt-gCTB",!1)),Sogdian:()=>new g(m("w5jCpB",!0)),Sora_Sompeng:()=>new g(m("wmkCYIJ",!0)),Soyombo:()=>new g(m("wymCyC",!0)),Sundanese:()=>new g(m("g8G-BhIH",!0)),Sunuwar:()=>new g(m("g+mChBPJ",!0)),Syloti_Nagri:()=>new g(m("ggqBsB",!0)),Syriac:()=>new g(m("g4BNC7BDCxIK",!0)),Tagalog:()=>new g(m("g4FVKA",!0)),Tagbanwa:()=>new g(m("g7FMCCCB",!0)),Tai_Le:()=>new g(m("wqGdDE",!0)),Tai_Tham:()=>new g(m("gxG+BCcDKHJHN",!0)),Tai_Viet:()=>new g(m("g0qBiCZE",!0)),Tai_Yo:()=>new g(m("g25DeCVJB",!0)),Takri:()=>new g(m("g0lC5BHJ",!0)),Tamil:()=>new g(m("i8CBBCFBECBCDBEBBCCCBEEBEEBBBELBFEBECBCDBDHHPUBm+kCxBBOAB",!1)),Tangsa:()=>new g(m("wz6CuCCJ",!0)),Tangut:()=>new g(m("g-7CgBgBB+3GBhQeBiDyDB",!1)),Telugu:()=>new g(m("ggDMCCCWCPDICCCDIBCCCBDDDJII",!0)),Thaana:()=>new g(m("g8BxB",!0)),Thai:()=>new g(m("hwD5BGb",!0)),Tibetan:()=>new g(m("g4DnCCjBFmBCjBCOCGFB",!0)),Tifinagh:()=>new g(m("wpL3BIBPA",!0)),Tirhuta:()=>new g(m("gklCnCJJ",!0)),Todhri:()=>new g(m("guhCzB",!0)),Tolong_Siki:()=>new g(m("wtnCrBFJ",!0)),Toto:()=>new g(m("w04De",!0)),Tulu_Tigalari:()=>new g(m("g8kCJBCDDClBBCJBCDDCDBCJBCBBJBB",!1)),Ugaritic:()=>new g(m("g8gCdCA",!0)),Unknown:()=>new g(m("4bBBHDBICCVuMuMnBBBzBBBE4B4BBGBcDBHKBvI9B9BBmDmDBMB8BBByBBBQddBCCMEBjBEBuHJJBDDBXXICCBBBFBBKBBDBBFHBCDBDGGBaaBEEHDBDBBXIIDGDBCCGDBDBBECBCGBFCCBFBSJBEKKEXXIDDGBBLIEBCCBNBFBBNGBIEEJBBDBBXIIDGGBKKBDDBEEBFBEDBDGGBTTBIBDHHBBBEFFBBBDCCDCBDCBECBNDBGCBEFFBCCBEBCNBWEBOEEYRRBKKEFFBFBDEEDBBFBBLGBXEEYLLGBBKEEFGBDEBEFFBLLELBOEE0BEEHDBRBBbEETCBZKKCBBICBCDBHCCJFBLBBELB7BDBekBBDCCGZZCYYBGGCIILBBFfBpClBlBBCBoBlBlBQOOBjBBnGCCBDBCBB6LFFBIICFFBqBqBFBBiBFFBIICFFBQQ6BFFBkCkCBhBhBBBBbFB3CBBHBB+UCB6CGBXIBZIBVLBOEEDLB-CBBLFBLFBbFB6CGBsBEBnCJBgBNNBCBNDBCCBrBBBGKBtBDBbFBMCB-BBBiCeeBMMBEBLFBPBBvBBBNTBuCnFnFBGB9BCBQCB-BEBsBBBMHBsBEB3QBBHBBnBBBHBBJGCgBBB2BQQPBBHUUBEEKmDmDNBBcOOBBBjBNBiBOBtEDB7UVBMUB14BBB-LEBuBCCBDBCBB5BGBDNBZIBI4BI-DhBBb6C6CBKB3GZBxC3C3CBoDoDBDBsB-C-C3CIBxBuzcuzcBBB4BIB9KTB5FHB+GTB9BCBLFB5BHBnCHBNFB1DKBfCBvCMMBCBiB4B4BBHBPBBLBBoDXBdJBHBBHBBHIBIII9BDB-DBBLFBl9KLBYDByBjoIBvLBBrDlBBILBGEBbGGCGDrUfBrBFB0BUUFDBGoEoEBCC-FCBHBBHBBHBBECBIIIBIBGBBNbbUDDQBBPhBB8DEBEDBuBCB5COOBBBCuBBvBhEBeCByBOBdDBlBIBfEBsBEBfmBmBBCBPpBB-EBBLFBlBDBlBDBpBHB1BKBNQQIDDMQQIDDBBB1BLB4JIBXJBJXBHrBrBKkCBHBBCtBtBDCBCBBYpCpCBGBKvBBUDDBDBiBCBcEBclBB5BDBVBBzBDDBDBJEEeBBEDBLGBKGBhCfBoBDBNIB3BCBeBBcEBbGBFLBIvCBqC2BB0BMB0BGBvBHBLFBnBCBeHBDvGBgBrBrBEBBDPBHHBKgBBvBHBrBVBblBBdTBYIBvCDBlBIBlCJBCBBaGBLFB2BTTBGBoBIBhDVVBJBTwBwBB8BBICCFQQMFB8BEBLFBFJJBDDBXXIDDGLLBDDBEEBCCBEBCEBIBBICBGKBLCCBCCnBLLCBBCFFLDDBGBDcB9CGGBcBpCHBLlFB3BBBnBhBBmCKBLFBOSB7BFBLFBVbBcBBQDBY4FB9BjDB0CLBJBBCBBJDDfDDBNNBHBLlCBJBBvBBBMaBpCHB0CMBqCGBL1CBJ3CBjBNBLFBKuBuBPJBeCBhBBBXPPBnCBIDDtBCBCDDKHBLFBHDDmBDDHGBLFBtBDBL1HBaGBSqBqBBBBe0CBCOBzBMB8clDBwDGGBJBlGryCBkDMB3iBJB88DEBoS41GB7Bl2BB6RGBgBLLBCByCLLBEBfBBHJBnCJBLIIWEBUvNB7BlGB8CEBaBBarBBsCDB6BGBS-BBGKBIIB3mHoBBhBgDB0D8vIBFIIDkJkJBNBCcBEBBCNBFHBtMjoCBsDEBOCBKGBLBBJ76DB+HCB1NFBYOBSOBvBBBYIB1D7BB3HJBoBBBjGUBnC5DBVLBVLB4CIBamEB2CoCoCDBBCBBDBBFNNCIIiCFFBJJIddFGGCCBI1K1KBlJlJB-V-VBNBGQQBuiBBgBFBH0GBISSBIIDGGBDB-BgBBCvDBuBCBPBBLDBD-JBgBQB7BEBCvOBrB1GBsBDBC-FBgBXXBGBD-GBIFFDQQmGBBRoBBtCDBLDBDwYBlCrCB+BhGBFccDCCBCCLFFCCCBEBCDBCECEDDCBBCICDCCBFFIKFCLLSEBEGGSzBBDtIBtBDBlDLBQBBQQQmBJBvF3BBeMBtBDBKGBDNBH5EB6eCBSCBOCB7GFBNDBCOBNDB5BHBLFBpBHBfBBNDBDNBKmBB5KHBPBBOCBMCB6BCCBCBRBBNDBLGB0EoDoDBjgBBh3pBfB-oEBBv0FBBypHOBvThtCB-QhvBBs6EEBrpIm8yVBCdBhD-DBxHvw-FB",!1)),Vai:()=>new g(m("gopBrJ",!0)),Vithkuqi:()=>new g(m("wrhCKCOCGCBCKCOCGCB",!0)),Wancho:()=>new g(m("g24D5BGA",!0)),Warang_Citi:()=>new g(m("glmCyCNA",!0)),Yezidi:()=>new g(m("g0jCpBCCDB",!0)),Yi:()=>new g(m("ggoBskBE2B",!0)),Zanabazar_Square:()=>new g(m("gwmCnC",!0))})),M(In,"FOLD_CATEGORIES",new fo({L:()=>new g(m("laA",!0)),LC:()=>new g(m("laA",!0)),Ll:()=>new g(m("hCZBmDWBCGBiBuBCEECDOCDuBCBECEBBCCCBCCBBBDDBCBBCCBEBBCBBCECBCCDCCBCCBBBCCCBEEIBBCBBCBBCOCDQCDBBCCCBBBC4BCIBBCBBDCCBCBCGC3HrBrBCEEJHHCCBCCCBCCBPBCIBkBJJCUCGDDCBBDyBBxBgBCK2BCBMCD+CCDlBBq6ClBBCGGzW1CB0kCHHBpBBDCBhK0ECKgDCKHBJFBLHBJHBJFBMGCJHBZHBJHBJHBJEBMEBMDBNEBMEBqJEEBHHxC9zC9zCBuBBxBCCBBBDGCBCBCDDJCBCgDCJCCFuqeuqeCqBCUaCoEMCE8BCLECBICFCCDCCEUCBDBCEBCOCBCBCCCBQCZs5Vs5VBYBmmBnBBpEjBB9EKBCOBCGBCBBr3ByBB+EVB75CfBhsVfBhCYBoyehBB",!1)),Lt:()=>new g(m("kOCCBCCBCClBCCtsHHBJHBJHBMQQwBAB",!1)),Lu:()=>new g(m("hDZB7BqBqBBWBCHBCuBCEECDOCDsBCDECBBBDCCDEEGDDECBDDDCCCDFFDEECDDECCGBBCBBCBBCOCBSCDBBCEECkBCEQCJDDBCCFICBEBCBBCCCBEEBCCBCBCEBDCCBDDIDDCBBEFBGLLBnFnFsBCCEEEBBBvBDBCdBCBBECBCWCBDBCGD1BvBBCgBCK0BCDMCBgDCyBlBBq6CqBBDCB5XFBjkCIBCvHvHERRzD0ECGGGC8CCBHBJFBLHBJHBJFBMGCJHBJNBzBBBNSSBPPBEEpL2B2Bs1CvBBCEEBGCHDDLiDCJCCFNNBkBBCGG0oesBCUaCoEMCE8BCLCCDICFFFCBBDSCMOCFCCDOCb9a9advCBi8UZBumBnBBpEjBB8EKBCOBCGBCBBk4ByBB+DVB75CfBhsVfB8BYBvyehBB",!1)),M:()=>new g(m("5cgBgBlgHAB",!1)),Mn:()=>new g(m("5cgBgBlgHAB",!1)),Emoji:()=>new g(m("8mJA",!0)),Extended_Pictographic:()=>new g(m("8mJA",!0)),Lowercase:()=>new g(m("hCZBmDWBCGBiBuBCEECDOCDuBCBECEBBCCCBCCBBBDDBCBBCCBEBBCBBCECBCCDCCBCCBBBCCCBEEIBBCBBCBBCOCDQCDBBCCCBBBC4BCIBBCBBDCCBCBCGCiJCCEJJHCCBBBCCCBCCBPBCIBkBJJCUCGDDCBBDyBBxBgBCK2BCBMCD+CCDlBBq6ClBBCGGzW1CB0kCHHBpBBDCBhK0ECKgDCKHBJFBLHBJHBJFBMGCJHBZHBJHBJHBJEBMEBMDBNEBMEBqJEEBHHuBPBUzZzZBYBx5BvBBxBCCBBBDGCBCBCDDJCBCgDCJCCFuqeuqeCqBCUaCoEMCE8BCLECBICFCCDCCEUCBDBCEBCOCBCBCCCBQCZs5Vs5VBYBmmBnBBpEjBB9EKBCOBCGBCBBr3ByBB+EVB75CfBhsVfBhCYBoyehBB",!1)),Math:()=>new g(m("ycGDCHHFMMDDDCHHFAB",!1)),Uppercase:()=>new g(m("hDZB7BqBqBBWBCHBCuBCEECDOCDsBCDECBBBDCCDEEGDDECBDDDCCCDFFDEECDDECCGBBCBBCBBCOCBSCDBBCEECkBCEQCJDDBCCFICBEBCBBCCCBEEBCCBCBCEBDCCBDDIDDCBBEFBGLLBnFnFsBCCEEEBBBvBDBCdBCBBECBCWCBDBCGD1BvBBCgBCK0BCDMCBgDCyBlBBq6CqBBDCB5XFBjkCIBCvHvHERRzD0ECGGGC8CCBHBJFBLHBJHBJFBMGCJHBJNBzBBBNSSBPPBEEpLiBiBBOBFsasaBYBn6BvBBCEEBGCHDDLiDCJCCFNNBkBBCGG0oesBCUaCoEMCE8BCLCCDICFFFCBBDSCMOCFCCDOCb9a9advCBi8UZBumBnBBpEjBB8EKBCOBCGBCBBk4ByBB+DVB75CfBhsVfB8BYBvyehBB",!1))})),M(In,"FOLD_SCRIPT",new fo({Common:()=>new g(m("8cgBgB",!1)),Greek:()=>new g(m("1FwUwU",!1)),Inherited:()=>new g(m("5cgBgBlgHAB",!1))})),In),pt,z=(pt=class{static isUnsearchable(t){return t===pt.RUNE_ERROR||t>=pt.MIN_HIGH_SURROGATE&&t<=pt.MAX_LOW_SURROGATE}static is32(t,e){let n=0,s=t.length;for(;n<s;){let i=n+Math.floor((s-n)/2),o=t.getLo(i),u=t.getHi(i);if(o<=e&&e<=u){let B=t.getStride(i);return(e-o)%B===0}e<o?s=i:n=i+1}return!1}static is(t,e){if(e<=pt.MAX_LATIN1){for(let n=0;n<t.length;n++){if(e>t.getHi(n))continue;let s=t.getLo(n);if(e<s)return!1;let i=t.getStride(n);return(e-s)%i===0}return!1}return t.length>0&&e>=t.getLo(0)&&pt.is32(t,e)}static isPrint(t){return t<=pt.MAX_LATIN1?t>=32&&t<pt.MAX_ASCII||t>=161&&t!==173:pt.is(pe.Print,t)}static simpleFold(t){if(pe.CASE_ORBIT.has(t))return pe.CASE_ORBIT.get(t);if(t<=pt.MAX_ASCII){let e=L.toLowerCase(t);return e!==t?e:L.toUpperCase(t)}return t}static equalsIgnoreCase(t,e){if(t===e)return!0;if(t<0||e<0)return!1;if(t<=pt.MAX_ASCII&&e<=pt.MAX_ASCII)return 65<=t&&t<=90&&(t|=32),65<=e&&e<=90&&(e|=32),t===e;for(let n=pt.simpleFold(t);n!==t;n=pt.simpleFold(n))if(n===e)return!0;return!1}},M(pt,"MAX_RUNE",1114111),M(pt,"RUNE_ERROR",65533),M(pt,"MAX_ASCII",127),M(pt,"MAX_LATIN1",255),M(pt,"MAX_BMP",65535),M(pt,"MIN_FOLD",65),M(pt,"MAX_FOLD",125251),M(pt,"MIN_HIGH_SURROGATE",55296),M(pt,"MAX_HIGH_SURROGATE",56319),M(pt,"MIN_LOW_SURROGATE",56320),M(pt,"MAX_LOW_SURROGATE",57343),M(pt,"MIN_SUPPLEMENTARY_CODE_POINT",65536),pt),Zs=class extends Error{constructor(r){super(r),this.name="RE2JSException"}},mt=class extends Zs{constructor(r,t=null){let e=`error parsing regexp: ${r}`;t&&(e+=`: \`${t}\``),super(e),this.name="RE2JSSyntaxException",this.message=e,this.error=r,this.input=t}getDescription(){return this.error}getPattern(){return this.input}},Ys=class extends Zs{constructor(r){super(r),this.name="RE2JSCompileException"}},ue=class extends Zs{constructor(r){super(r),this.name="RE2JSGroupException"}},Kd=class extends Zs{constructor(r){super(r),this.name="RE2JSFlagsException"}},Do=class extends Zs{constructor(r){super(r),this.name="RE2JSInternalException"}},$u=256,zd=new Uint8Array($u);for(let r=0;r<$u;r++)zd[r]=97<=r&&r<=122||65<=r&&r<=90||48<=r&&r<=57||r===95?1:0;var Hu=null,Uu=null,Ct,q=(Ct=class{static emptyInts(){return[]}static isString(t){return typeof t=="string"||Object.prototype.toString.call(t)==="[object String]"}static typeName(t){return t===null||typeof t!="object"&&typeof t!="function"?t===null?"null":typeof t:Object.prototype.toString.call(t).slice(8,-1)}static checkPattern(t){if(!Ct.isString(t))throw new TypeError(`The pattern must be a string, not ${Ct.typeName(t)} (RE2JS.translateRegExp() converts a RegExp)`)}static checkInput(t){if(!Ct.isString(t)&&!Ct.isByteArray(t))throw new TypeError(`The input must be a string or a byte array (Uint8Array or number[]), not ${Ct.typeName(t)}`)}static checkFlags(t){let e=$t.MULTILINE|$t.DOTALL|$t.CASE_INSENSITIVE|$t.DISABLE_UNICODE_GROUPS|$t.LONGEST_MATCH|$t.LOOKBEHINDS;if(!Number.isInteger(t)||(t&~e)!==0)throw new Kd("Flags should only be a combination of MULTILINE, DOTALL, CASE_INSENSITIVE, DISABLE_UNICODE_GROUPS, LONGEST_MATCH, LOOKBEHINDS")}static isByteArray(t){return Array.isArray(t)||Object.prototype.toString.call(t)==="[object Uint8Array]"}static isalnum(t){return L.CODES[0]<=t&&t<=L.CODES[9]||L.CODES.a<=t&&t<=L.CODES.z||L.CODES.A<=t&&t<=L.CODES.Z}static unhex(t){return L.CODES[0]<=t&&t<=L.CODES[9]?t-L.CODES[0]:L.CODES.a<=t&&t<=L.CODES.f?t-L.CODES.a+10:L.CODES.A<=t&&t<=L.CODES.F?t-L.CODES.A+10:-1}static escapeRune(t){let e="";if(z.isPrint(t))Ct.METACHARACTERS.indexOf(String.fromCodePoint(t))>=0&&(e+="\\"),e+=String.fromCodePoint(t);else switch(t){case L.CODES['"']:e+='\\"';break;case L.CODES["\\"]:e+="\\\\";break;case L.CODES["	"]:e+="\\t";break;case L.CODES[`
`]:e+="\\n";break;case L.CODES["\r"]:e+="\\r";break;case L.CODES["\b"]:e+="\\b";break;case L.CODES["\f"]:e+="\\f";break;default:{let n=t.toString(16);t<256?(e+="\\x",n.length===1&&(e+="0"),e+=n):e+=`\\x{${n}}`;break}}return e}static stringToRunes(t){let e=String(t),n=[],s=0;for(;s<e.length;){let i=e.codePointAt(s);n.push(i),s+=i>z.MAX_BMP?2:1}return new Int32Array(n)}static runeToString(t){return String.fromCodePoint(t)}static isWordRune(t){return t<$u?zd[t]===1:!1}static emptyOpContext(t,e){let n=0;return t<0&&(n|=Ct.EMPTY_BEGIN_TEXT|Ct.EMPTY_BEGIN_LINE),t===10&&(n|=Ct.EMPTY_BEGIN_LINE),e<0&&(n|=Ct.EMPTY_END_TEXT|Ct.EMPTY_END_LINE),e===10&&(n|=Ct.EMPTY_END_LINE),Ct.isWordRune(t)!==Ct.isWordRune(e)?n|=Ct.EMPTY_WORD_BOUNDARY:n|=Ct.EMPTY_NO_WORD_BOUNDARY,n}static quoteMeta(t){return t.split("").map(e=>Ct.METACHARACTERS.indexOf(e)>=0?`\\${e}`:e).join("")}static charCount(t){return t>z.MAX_BMP?2:1}static toArray(t){let e=t.length,n=new Array(e);for(let s=0;s<e;s++)n[s]=t[s];return n}static stringToUtf8ByteArray(t){if(globalThis.TextEncoder)return Hu||(Hu=new TextEncoder),Hu.encode(t);{let e=[],n=0;for(let s=0;s<t.length;s++){let i=t.charCodeAt(s);i<128?e[n++]=i:i<2048?(e[n++]=i>>6|192,e[n++]=i&63|128):(i&64512)===z.MIN_HIGH_SURROGATE&&s+1<t.length&&(t.charCodeAt(s+1)&64512)===z.MIN_LOW_SURROGATE?(i=z.MIN_SUPPLEMENTARY_CODE_POINT+((i&1023)<<10)+(t.charCodeAt(++s)&1023),e[n++]=i>>18|240,e[n++]=i>>12&63|128,e[n++]=i>>6&63|128,e[n++]=i&63|128):(e[n++]=i>>12|224,e[n++]=i>>6&63|128,e[n++]=i&63|128)}return e}}static utf8ByteArrayToString(t){if(globalThis.TextDecoder){Uu||(Uu=new TextDecoder("utf-8"));let e=t instanceof Uint8Array?t:new Uint8Array(t);return Uu.decode(e)}else{let e=[],n=0,s=0;for(;n<t.length;){let i=t[n++];if(i<128)e[s++]=String.fromCharCode(i);else if(i>191&&i<224){let o=t[n++];e[s++]=String.fromCharCode((i&31)<<6|o&63)}else if(i>239&&i<365){let o=t[n++],u=t[n++],B=t[n++],l=((i&7)<<18|(o&63)<<12|(u&63)<<6|B&63)-z.MIN_SUPPLEMENTARY_CODE_POINT;e[s++]=String.fromCharCode(z.MIN_HIGH_SURROGATE+(l>>10)),e[s++]=String.fromCharCode(z.MIN_LOW_SURROGATE+(l&1023))}else{let o=t[n++],u=t[n++];e[s++]=String.fromCharCode((i&15)<<12|(o&63)<<6|u&63)}}return e.join("")}}},M(Ct,"METACHARACTERS","\\.+*?()|[]{}^$"),M(Ct,"EMPTY_BEGIN_LINE",1),M(Ct,"EMPTY_END_LINE",2),M(Ct,"EMPTY_BEGIN_TEXT",4),M(Ct,"EMPTY_END_TEXT",8),M(Ct,"EMPTY_WORD_BOUNDARY",16),M(Ct,"EMPTY_NO_WORD_BOUNDARY",32),M(Ct,"EMPTY_ALL",-1),Ct),Qd=(r=[],t=0)=>{let e=Object.create(null);for(let n=0;n<r.length;n++){let s=r[n],i=t+n;e[s]=i,e[i]=s}return Object.freeze(e)},Tn,nr=(Tn=class{getEncoding(){throw Error("not implemented")}asCharSequence(){throw Error("not implemented")}asBytes(){throw Error("not implemented")}length(){throw Error("not implemented")}isUTF8Encoding(){return this.getEncoding()===Tn.Encoding.UTF_8}isUTF16Encoding(){return this.getEncoding()===Tn.Encoding.UTF_16}},M(Tn,"Encoding",Qd(["UTF_16","UTF_8"])),Tn),fd=class extends nr{constructor(r=null){super(),this.bytes=r}getEncoding(){return nr.Encoding.UTF_8}asCharSequence(){return q.utf8ByteArrayToString(this.bytes)}asBytes(){return this.bytes}length(){return this.bytes.length}},ME=class extends nr{constructor(r=null){super(),this.charSequence=r}getEncoding(){return nr.Encoding.UTF_16}asCharSequence(){return this.charSequence}asBytes(){return q.stringToUtf8ByteArray(this.charSequence.toString())}length(){return this.charSequence.length}},Zn=class{static utf16(r){return q.checkInput(r),new ME(r)}static utf8(r){return q.isByteArray(r)?new fd(r):new fd(q.stringToUtf8ByteArray(r))}},re=class{static EOF(){return-8}constructor(){this.start=0,this.end=0}canCheckPrefix(){return!0}endPos(){return this.end-this.start}hasString(){return!1}hasAnyString(){return!1}prefixLength(){return 0}},Re,GE=(Re=class extends re{constructor(t,e=0,n=t.length){super(),this.bytes=t,this.start=e,this.end=n}hasString(t,e){let n=t.bytes;if(n.length===0)return!0;let s=this.indexOf(this.bytes,n,this.start+e);return s!==-1&&s<=this.end-n.length}hasAnyString(t,e){return t.automaton8().searchUTF8(this.bytes,this.start+e,this.end)}step(t){if(t+=this.start,t>=this.end)return re.EOF();let e=this.bytes[t]&255;if(e<128)return e<<3|1;let n,s,i=128,o=191;if(e>=194&&e<=223)n=2,s=e&31;else if(e>=224&&e<=239)n=3,s=e&15,e===224?i=160:e===237&&(o=159);else if(e>=240&&e<=244)n=4,s=e&7,e===240?i=144:e===244&&(o=143);else return Re.RUNE_ERROR_STEP;if(t+n>this.end)return Re.RUNE_ERROR_STEP;let u=this.bytes[t+1]&255;if(u<i||u>o)return Re.RUNE_ERROR_STEP;if(s=s<<6|u&63,n>2){let B=this.bytes[t+2]&255;if((B&192)!==128)return Re.RUNE_ERROR_STEP;if(s=s<<6|B&63,n>3){let l=this.bytes[t+3]&255;if((l&192)!==128)return Re.RUNE_ERROR_STEP;s=s<<6|l&63}}return s<<3|n}index(t,e){e+=this.start;let n=this.indexOf(this.bytes,t.prefixUTF8,e);return n<0?n:n-e}context(t){t+=this.start;let e=-1;if(t>this.start&&t<=this.end){let s=t-1;if(e=this.bytes[s--],e>=128){let i=t-4;for(i<this.start&&(i=this.start);s>=i&&(this.bytes[s]&192)===128;)s--;s<this.start&&(s=this.start);let o=this.step(s-this.start);e=s+(o&7)===t?o>>3:z.RUNE_ERROR}}let n=t<this.end?this.step(t-this.start)>>3:-1;return q.emptyOpContext(e,n)}indexOf(t,e,n=0){let s=e.length;if(s===0)return n<=this.end?n:-1;let i=e[0],o=this.end-s,u=typeof t.indexOf=="function",B=n;for(;B<=o;){if(u){if(B=t.indexOf(i,B),B===-1||B>o)return-1}else{for(;B<=o&&t[B]!==i;)B++;if(B>o)return-1}let l=!0;for(let f=1;f<s;f++)if(t[B+f]!==e[f]){l=!1;break}if(l)return B;B++}return-1}prefixLength(t){return t.prefixUTF8.length}},M(Re,"RUNE_ERROR_STEP",z.RUNE_ERROR<<3|1),Re),HE=class extends re{constructor(r,t=0,e=r.length){super(),this.charSequence=r,this.start=t,this.end=e}hasString(r,t){let e=this.charSequence.indexOf(r.str,this.start+t);return e!==-1&&e<=this.end-r.str.length}hasAnyString(r,t){return r.automaton16().searchUTF16(this.charSequence,this.start+t,this.end)}step(r){if(r+=this.start,r>=this.end)return re.EOF();let t=this.charSequence.charCodeAt(r);if(t<z.MIN_HIGH_SURROGATE||t>z.MAX_HIGH_SURROGATE||r+1>=this.end)return t<<3|1;let e=this.charSequence.charCodeAt(r+1);return e>=z.MIN_LOW_SURROGATE&&e<=z.MAX_LOW_SURROGATE?(t-z.MIN_HIGH_SURROGATE)*1024+(e-z.MIN_LOW_SURROGATE)+z.MIN_SUPPLEMENTARY_CODE_POINT<<3|2:t<<3|1}index(r,t){t+=this.start;let e=this.charSequence.indexOf(r.prefix,t);return e<0||e>this.end-r.prefix.length?-1:e-t}context(r){r+=this.start;let t=r>this.start&&r<=this.end?this.charSequence.charCodeAt(r-1):-1,e=r<this.end?this.charSequence.charCodeAt(r):-1;return q.emptyOpContext(t,e)}prefixLength(r){return r.prefix.length}},yt=class{static fromUTF8(r,t=0,e=r.length){return new GE(r,t,e)}static fromUTF16(r,t=0,e=void 0){return q.checkInput(r),new HE(r,t,e??r.length)}},tr,dd=(tr=class{static quoteReplacement(t,e=!1){return e?t.indexOf("\\")<0&&t.indexOf("$")<0?t:t.split("").map(n=>{let s=n.codePointAt(0);return s===L.CODES["\\"]||s===L.CODES.$?`\\${n}`:n}).join(""):t.indexOf("$")<0?t:t.split("").map(n=>n.codePointAt(0)===L.CODES.$?"$$":n).join("")}constructor(t,e){if(t===null)throw new Error("pattern is null");this.patternInput=t;let n=this.patternInput.re2();this.patternGroupCount=n.numberOfCapturingGroups(),this.groups=[],this.namedGroups=n.namedGroups,this.hasNamedGroups=Object.keys(this.namedGroups).length>0,this.numberOfInstructions=n.numberOfInstructions(),this.lookbehindState=null,e instanceof nr?this.resetMatcherInput(e):q.isByteArray(e)?this.resetMatcherInput(Zn.utf8(e)):this.resetMatcherInput(Zn.utf16(e))}pattern(){return this.patternInput}reset(){return this.matcherInputLength=this.matcherInput.length(),this.appendPos=0,this.hasMatch=!1,this.hasGroups=!1,this.anchorFlag=0,this}resetMatcherInput(t){if(t===null)throw new Error("input is null");return t instanceof nr||(q.isByteArray(t)?t=Zn.utf8(t):t=Zn.utf16(t)),this.matcherInput=t,this.lookbehindState!==null?this.lookbehindState.reset():this.lookbehindState=this.patternInput.re2().createLookbehindState(),this.reset(),this}start(t=0){if(typeof t=="string"){let e=this.namedGroups[t];if(!Number.isFinite(e))throw new ue(`group '${t}' not found`);t=e}return this.loadGroup(t),this.groups[2*t]}end(t=0){if(typeof t=="string"){let e=this.namedGroups[t];if(!Number.isFinite(e))throw new ue(`group '${t}' not found`);t=e}return this.loadGroup(t),this.groups[2*t+1]}programSize(){return this.numberOfInstructions}group(t=0){if(typeof t=="string"){let s=this.namedGroups[t];if(!Number.isFinite(s))throw new ue(`group '${t}' not found`);t=s}let e=this.start(t),n=this.end(t);return e<0&&n<0?null:this.substring(e,n)}getNamedGroups(){if(!this.hasMatch)throw new ue("perhaps no match attempted");let t=Object.create(null);for(let e of Object.keys(this.namedGroups))t[e]=this.group(e);return t}groupCount(){return this.patternGroupCount}loadGroup(t){if(!Number.isInteger(t)||t<0||t>this.patternGroupCount)throw new ue(`Group index out of bounds: ${t}`);if(!this.hasMatch)throw new ue("perhaps no match attempted");if(t===0||this.hasGroups)return;let e=this.matcherInputLength,n=this.patternInput.re2().matchMachineInput(this.matcherInput,this.groups[0],e,this.anchorFlag,1+this.patternGroupCount,this.lookbehindState);if(!n[0])throw new ue("inconsistency in matching group data");this.groups=n[1],this.hasGroups=!0}matches(){return this.genMatch(0,P.ANCHOR_BOTH)}lookingAt(){return this.genMatch(0,P.ANCHOR_START)}find(t=null){if(t!==null){if(!Number.isInteger(t)||t<0||t>this.matcherInputLength)throw new ue(`start index out of bounds: ${t}`);return this.reset(),this.genMatch(t,0)}if(t=0,this.hasMatch&&(t=this.groups[1],this.groups[0]===this.groups[1])){let e=(this.matcherInput.isUTF16Encoding()?yt.fromUTF16(this.matcherInput.asCharSequence(),0,this.matcherInputLength):yt.fromUTF8(this.matcherInput.asBytes(),0,this.matcherInputLength)).step(t);e<0?t++:t+=e&7}return this.genMatch(t,P.UNANCHORED)}genMatch(t,e){let n=this.patternInput.re2().matchMachineInput(this.matcherInput,t,this.matcherInputLength,e,1,this.lookbehindState);return n[0]?(this.groups=n[1],this.hasMatch=!0,this.hasGroups=this.patternGroupCount===0,this.anchorFlag=e,!0):(this.hasMatch=!1,!1)}substring(t,e){return this.matcherInput.isUTF8Encoding()?q.utf8ByteArrayToString(this.matcherInput.asBytes().slice(t,e)):this.matcherInput.asCharSequence().substring(t,e).toString()}inputLength(){return this.matcherInputLength}appendReplacement(t,e=!1){let n="",s=this.start(),i=this.end();return this.appendPos<s&&(n+=this.substring(this.appendPos,s)),this.appendPos=i,n+=e?this.appendReplacementInternalJava(t):this.appendReplacementInternalJs(t),n}appendReplacementInternalJava(t){let e="",n=0,s=t.length,i=0;for(;i<s;){let o=t.codePointAt(i);if(o===L.CODES["\\"]){if(n<i&&(e+=t.substring(n,i)),i++,i>=s)throw new ue("character to be escaped is missing");n=i,i++;continue}if(o===L.CODES.$){if(n<i&&(e+=t.substring(n,i)),i+1>=s)throw new ue("Illegal group reference: group index is missing");let u=t.codePointAt(i+1);if(L.CODES[0]<=u&&u<=L.CODES[9]){let B=u-L.CODES[0],l=i+2;for(;l<s;l++){let d=t.codePointAt(l);if(d<L.CODES[0]||d>L.CODES[9]||B*10+d-L.CODES[0]>this.patternGroupCount)break;B=B*10+d-L.CODES[0]}if(B>this.patternGroupCount)throw new ue(`n > number of groups: ${B}`);let f=this.group(B);f!==null&&(e+=f),i=l,n=i}else if(u===L.CODES["{"]){let B=i+2;for(;B<s&&t.codePointAt(B)!==L.CODES["}"];)B++;if(B>=s)throw new ue("named capture group is missing trailing '}'");let l=t.substring(i+2,B),f=this.group(l);f!==null&&(e+=f),i=B+1,n=i}else throw new ue("Illegal group reference");continue}i++}return n<s&&(e+=t.substring(n,s)),e}appendReplacementInternalJs(t){let e=o=>o>=48&&o<=57,n=this.patternGroupCount,s="",i=0;for(;i<t.length;){let o=t.indexOf("$",i);if(o<0)break;s+=t.substring(i,o),i=o;let u=t.charCodeAt(i+1);if(u===L.CODES.$)s+="$",i+=2;else if(u===L.CODES["&"])s+=this.group(0),i+=2;else if(u===L.CODES["`"])s+=this.substring(0,this.start(0)),i+=2;else if(u===L.CODES["'"])s+=this.substring(this.end(0),this.matcherInputLength),i+=2;else if(e(u)){let B=1,l=u-48,f=t.charCodeAt(i+2);if(e(f)&&l*10+f-48<=n&&(B=2,l=l*10+f-48),l>=1&&l<=n){let d=this.group(l);d!==null&&(s+=d)}else s+=t.substring(i,i+1+B);i+=1+B}else if(u===L.CODES["<"]&&this.hasNamedGroups){let B=t.indexOf(">",i+2);if(B<0)s+="$<",i+=2;else{let l=t.substring(i+2,B);if(Object.hasOwn(this.namedGroups,l)){let f=this.group(l);f!==null&&(s+=f)}i=B+1}}else s+="$",i+=1}return s+t.substring(i)}appendTail(){return this.substring(this.appendPos,this.matcherInputLength)}replaceAll(t,e=!1){return this.replace(t,!0,e)}replaceFirst(t,e=!1){return this.replace(t,!1,e)}replace(t,e=!0,n=!1){let s="";this.reset();let i=typeof t=="function",o=null;if(i){if(this.groupCount()>=tr.MAX_REPLACER_ARGS)throw new ue("Too many capture groups to safely invoke replacer function");o=this.matcherInput.isUTF8Encoding()?this.matcherInput.asBytes():this.matcherInput.asCharSequence()}for(;this.find()&&(s+=i?this.appendReplacementFunc(t,o):this.appendReplacement(t,n),!!e););return s+=this.appendTail(),s}appendReplacementFunc(t,e){let n="",s=this.start(),i=this.end();this.appendPos<s&&(n+=this.substring(this.appendPos,s)),this.appendPos=i;let o=this.matchArray();return o.push(s,e),this.hasNamedGroups&&o.push(this.namedGroupsObject()),n+=String(t(...o)),n}matchArray(){let t=[this.group(0)];for(let e=1;e<=this.patternGroupCount;e++){let n=this.group(e);t.push(n===null?void 0:n)}return t}namedGroupsObject(){if(!this.hasNamedGroups)return;let t=this.getNamedGroups();for(let e in t)t[e]===null&&(t[e]=void 0);return t}},M(tr,"MAX_REPLACER_ARGS",65535),tr),lt,N=(lt=class{static isRuneOp(t){return lt.RUNE<=t&&t<=lt.RUNE_ANY_NOT_NL}static escapeRunes(t){let e='"';for(let n of t)e+=q.escapeRune(n);return e+='"',e}constructor(t){this.op=t,this.out=0,this.arg=0,this.runes=new Int32Array(0),this.next=null}matchRune(t){if(this.runes.length===1){let o=this.runes[0];return(this.arg&P.FOLD_CASE)!==0?z.equalsIgnoreCase(o,t):t===o}let e=this.runes.length;if(e===0)return!1;if(e===2||e===4||e===6||e===8){for(let o=0;o<e;o+=2){if(t<this.runes[o])return!1;if(t<=this.runes[o+1])return!0}return!1}let n=0,s=e>>1;for(;s>1;){let o=s>>1;n+=this.runes[n+o<<1]<=t?o:0,s-=o}n+=this.runes[n<<1]<=t?1:0;let i=n-1;return i>=0&&t<=this.runes[i<<1|1]}matchRunePos(t){if(this.runes.length===1){let o=this.runes[0];return(this.arg&P.FOLD_CASE)!==0?z.equalsIgnoreCase(o,t)?0:-1:t===o?0:-1}let e=this.runes.length;if(e===0)return-1;if(e===2||e===4||e===6||e===8){for(let o=0;o<e;o+=2){if(t<this.runes[o])return-1;if(t<=this.runes[o+1])return Math.floor(o/2)}return-1}let n=0,s=e>>1;for(;s>1;){let o=s>>1;n+=this.runes[n+o<<1]<=t?o:0,s-=o}n+=this.runes[n<<1]<=t?1:0;let i=n-1;return i>=0&&t<=this.runes[i<<1|1]?i:-1}toString(){switch(this.op){case lt.ALT:return`alt -> ${this.out}, ${this.arg}`;case lt.ALT_MATCH:return`altmatch -> ${this.out}, ${this.arg}`;case lt.CAPTURE:return`cap ${this.arg} -> ${this.out}`;case lt.EMPTY_WIDTH:return`empty ${this.arg} -> ${this.out}`;case lt.MATCH:return`match${this.arg!==0?` ${this.arg}`:""}`;case lt.FAIL:return"fail";case lt.NOP:return`nop -> ${this.out}`;case lt.LB_WRITE:return`lbwrite ${this.arg} -> ${this.out}`;case lt.LB_CHECK:return`lbcheck ${this.arg} -> ${this.out}`;case lt.RUNE:return this.runes===null?"rune <null>":["rune ",lt.escapeRunes(this.runes),(this.arg&P.FOLD_CASE)!==0?"/i":""," -> ",this.out].join("");case lt.RUNE1:return`rune1 ${lt.escapeRunes(this.runes)} -> ${this.out}`;case lt.RUNE_ANY:return`any -> ${this.out}`;case lt.RUNE_ANY_NOT_NL:return`anynotnl -> ${this.out}`;default:throw new Error("unhandled case in Inst.toString")}}},M(lt,"ALT",1),M(lt,"ALT_MATCH",2),M(lt,"CAPTURE",3),M(lt,"EMPTY_WIDTH",4),M(lt,"FAIL",5),M(lt,"MATCH",6),M(lt,"NOP",7),M(lt,"RUNE",8),M(lt,"RUNE1",9),M(lt,"RUNE_ANY",10),M(lt,"RUNE_ANY_NOT_NL",11),M(lt,"LB_WRITE",12),M(lt,"LB_CHECK",13),lt),er,Cd=(er=class{constructor(t){this.sparse=new Int32Array(t),this.densePcs=new Int32Array(t),this.denseCaps=null,this.size=0,this.ncap=0,this.mainThreads=0}init(t){this.ncap=t;let e=Math.min(this.densePcs.length,er.INITIAL_THREADS)*t;(!this.denseCaps||this.denseCaps.length<e)&&(this.denseCaps=new Int32Array(e))}growCaps(t){let e=this.densePcs.length*this.ncap,n=new Int32Array(Math.min(e,Math.max(t,2*this.denseCaps.length)));n.set(this.denseCaps),this.denseCaps=n}contains(t){let e=this.sparse[t];return e<this.size&&this.densePcs[e]===t}isEmpty(){return this.size===0}add(t){let e=this.size++;return this.sparse[t]=e,this.densePcs[e]=t,e}clear(){this.size=0,this.mainThreads=0}toString(){let t="{";for(let e=0;e<this.size;e++)e!==0&&(t+=", "),t+=this.densePcs[e];return t+="}",t}},M(er,"INITIAL_THREADS",32),er),UE=class{constructor(r){this.pos=-1,this.pcs=new Int32Array(r.numInst()),this.size=0,this.lbTable=new Int32Array(r.numLb+1)}reset(){this.pos=-1,this.size=0}},$d=class Wd{static fromRE2(t){let e=new Wd;return e.prog=t.prog,e.re2=t,e.q0=new Cd(e.prog.numInst()),e.q1=new Cd(e.prog.numInst()),e.addStack=new Int32Array(2*(e.prog.numInst()+1)),e.matched=!1,e.matchcap=new Int32Array(e.prog.numCap<2?2:e.prog.numCap),e.ncap=0,e}constructor(){this.prog=null,this.re2=null,this.q0=null,this.q1=null,this.addStack=null,this.matched=!1,this.matchcap=null,this.ncap=0,this.lbTable=null}init(t){this.ncap=t,t>this.matchcap.length?this.matchcap=new Int32Array(t).fill(-1):this.matchcap.fill(-1),this.q0.init(t),this.q1.init(t),this.prog.numLb>0&&((!this.lbTable||this.lbTable.length<this.prog.numLb+1)&&(this.lbTable=new Int32Array(this.prog.numLb+1)),this.lbTable.fill(-1))}submatches(){return this.ncap===0?q.emptyInts():q.toArray(this.matchcap.subarray(0,this.ncap))}match(t,e,n,s=null){let i=this.re2.cond;if(i===q.EMPTY_ALL||(n===P.ANCHOR_START||n===P.ANCHOR_BOTH)&&e!==0)return!1;this.matched=!1,this.matchcap.fill(-1);let o=this.prog.numLb>0,u=e,B=e,l=!1;o&&(s!==null&&s.pos>=0&&s.pos<=e?(B=s.pos,l=!0):B=0);let f=o&&s!==null,d=this.q0,_=this.q1,b=t.step(B),p=b>>3,O=b&7,V=-1,J=0;b!==re.EOF()&&(b=t.step(B+O),V=b>>3,J=b&7);let W;for(B===0?W=q.emptyOpContext(-1,p):W=t.context(B),o&&(l?this.restoreLookbehinds(s,d,W):this.spawnLookbehinds(d,B,W));;){if(d.mainThreads===0){if((i&q.EMPTY_BEGIN_TEXT)!==0&&B!==0||(n===P.ANCHOR_START||n===P.ANCHOR_BOTH)&&B!==0||this.matched)break;if(this.prog.numLb===0&&d.isEmpty()&&this.re2.prefix.length!==0&&V!==this.re2.prefixRune&&t.canCheckPrefix()){let St=t.index(this.re2,B);if(St<0)break;B+=St,b=t.step(B),p=b>>3,O=b&7,b=t.step(B+O),V=b>>3,J=b&7,W=t.context(B)}}B>=u&&(f&&(this.saveLookbehinds(s,d,B),f=!1),!this.matched&&(B===0||n===P.UNANCHORED)&&(this.ncap>0&&(this.matchcap[0]=B),this.add(d,this.prog.start,B,this.matchcap,0,W)));let $=B+O;if(W=t.context($),this.step(d,_,B,$,p,W,n,B===t.endPos()),O===0||this.ncap===0&&this.matched)break;B+=O,p=V,O=J,p!==-1&&(b=t.step(B+O),V=b>>3,J=b&7);let st=d;d=_,_=st}return d.clear(),_.clear(),this.matched}matchSet(t,e,n){let s=this.re2.cond;if(s===q.EMPTY_ALL)return[];if((n===P.ANCHOR_START||n===P.ANCHOR_BOTH)&&e!==0)return[];let i=this.prog.numLb>0?0:e,o=e,u=this.q0,B=this.q1,l=t.step(i),f=l>>3,d=l&7,_=-1,b=0;l!==re.EOF()&&(l=t.step(i+d),_=l>>3,b=l&7);let p=i===0?q.emptyOpContext(-1,f):t.context(i),O=new Set;for(this.prog.numLb>0&&this.spawnLookbehinds(u,i,p);!(u.mainThreads===0&&((s&q.EMPTY_BEGIN_TEXT)!==0&&i!==0||(n===P.ANCHOR_START||n===P.ANCHOR_BOTH)&&i!==0));){(i===0||n===P.UNANCHORED)&&i>=o&&this.add(u,this.prog.start,i,this.matchcap,0,p);let V=i+d;p=t.context(V);for(let W=0;W<u.size;W++){let $=u.densePcs[W],st=this.prog.inst[$],St=W*this.ncap,gt=!1;switch(st.op){case N.MATCH:if(n===P.ANCHOR_BOTH&&i!==t.endPos())break;O.add(st.arg);break;case N.RUNE:gt=st.matchRune(f);break;case N.RUNE1:gt=f===st.runes[0];break;case N.RUNE_ANY:gt=!0;break;case N.RUNE_ANY_NOT_NL:gt=f!==10;break;default:continue}gt&&this.add(B,st.out,V,u.denseCaps,St,p)}if(u.clear(),d===0)break;i+=d,f=_,d=b,f!==-1&&(l=t.step(i+d),_=l>>3,b=l&7);let J=u;u=B,B=J}return B.clear(),Array.from(O).sort((V,J)=>V-J)}step(t,e,n,s,i,o,u,B){let l=this.re2.longest;for(let f=0;f<t.size;f++){let d=t.densePcs[f],_=f*this.ncap;if(l&&this.matched&&this.ncap>0&&this.matchcap[0]<t.denseCaps[_])continue;let b=this.prog.inst[d],p=!1;switch(b.op){case N.MATCH:if(u===P.ANCHOR_BOTH&&!B)break;if(this.ncap>0&&(!l||!this.matched||this.matchcap[1]<n)){t.denseCaps[_+1]=n;for(let O=0;O<this.ncap;O++)this.matchcap[O]=t.denseCaps[_+O]}l||(t.size=0),this.matched=!0;break;case N.RUNE:p=b.matchRune(i);break;case N.RUNE1:p=i===b.runes[0];break;case N.RUNE_ANY:p=!0;break;case N.RUNE_ANY_NOT_NL:p=i!==10;break;default:continue}p&&this.add(e,b.out,s,t.denseCaps,_,o)}t.clear()}spawnLookbehinds(t,e,n){for(let s=0;s<this.prog.lbStarts.length;s++)this.add(t,this.prog.lbStarts[s],e,this.matchcap,0,n)}restoreLookbehinds(t,e,n){this.lbTable.set(t.lbTable);for(let s=0;s<t.size;s++)this.add(e,t.pcs[s],t.pos,this.matchcap,0,n)}saveLookbehinds(t,e,n){let s=0;for(let i=0;i<e.size;i++){let o=e.densePcs[i];this.prog.lbInst[o]===1&&N.isRuneOp(this.prog.inst[o].op)&&(t.pcs[s++]=o)}t.size=s,t.pos=n,t.lbTable.set(this.lbTable)}add(t,e,n,s,i,o){let u=this.addStack,B=0;for(;;){for(;e!==0&&!t.contains(e);){let f=t.add(e),d=this.prog.inst[e];switch(d.op){case N.FAIL:e=0;break;case N.ALT:case N.ALT_MATCH:u[B++]=d.arg,u[B++]=0,e=d.out;break;case N.EMPTY_WIDTH:e=(d.arg&~o)===0?d.out:0;break;case N.NOP:e=d.out;break;case N.CAPTURE:d.arg<this.ncap&&(u[B++]=-d.arg-1,u[B++]=s[i+d.arg],s[i+d.arg]=n),e=d.out;break;case N.LB_WRITE:this.lbTable[Math.abs(d.arg)]=n,e=d.out;break;case N.LB_CHECK:d.arg>0?e=this.lbTable[d.arg]===n?d.out:0:e=this.lbTable[-d.arg]!==n?d.out:0;break;case N.MATCH:case N.RUNE:case N.RUNE1:case N.RUNE_ANY:case N.RUNE_ANY_NOT_NL:if(this.prog.lbInst[e]===0&&t.mainThreads++,this.ncap>0){let _=f*this.ncap;_+this.ncap>t.denseCaps.length&&t.growCaps(_+this.ncap);for(let b=0;b<this.ncap;b++)t.denseCaps[_+b]=s[i+b]}e=0;break;default:throw new Do("unhandled")}}if(B===0)return;B-=2;let l=u[B];l<0?(s[i-l-1]=u[B+1],e=0):e=l}}},qE=(r,t,e)=>{let n=-2128831035;for(let s=0;s<r.length;s++)n^=r[s],n=Math.imul(n,16777619);n^=t,n=Math.imul(n,16777619);for(let s=0;s<e.length;s++)n^=e[s],n=Math.imul(n,16777619);return n},pd=(r,t)=>{if(r.length!==t.length)return!1;for(let e=0;e<r.length;e++)if(r[e]!==t[e])return!1;return!0},gd=(r,t,e,n)=>r.flag===e&&pd(r.nfaStates,t)&&pd(r.matchIDs,n),qu=[],$s=-1,Co=class{constructor(r,t,e){this.nfaStates=r,this.flag=t,this.isMatch=(t&Wu.FLAG_MATCH)!==0,this.matchIDs=e,this.next=null,this.nextAnchored=null}},dt,Wu=(dt=class{constructor(t,e=8388608){this.prog=t,this.maxMem=e,this.stateCache=new Map,this.stateCount=0,this.startStates=new Map,this.failed=!1;for(let n=0;n<t.numInst();n++){let s=t.getInst(n).op;if(s===N.LB_WRITE||s===N.LB_CHECK){this.failed=!0;break}}this.computeRuneClasses(),this.stateBudget=e,this.memBudget=e}computeRuneClasses(){let t=new Set,e=(s,i)=>{t.add(s),t.add(i+1)};for(let s=0;s<this.prog.numInst();s++){let i=this.prog.getInst(s);switch(i.op){case N.RUNE:case N.RUNE1:if(i.runes.length===1){if(e(i.runes[0],i.runes[0]),(i.arg&P.FOLD_CASE)!==0)for(let o=z.simpleFold(i.runes[0]);o!==i.runes[0];o=z.simpleFold(o))e(o,o)}else for(let o=0;o<i.runes.length;o+=2)e(i.runes[o],i.runes[o+1]);break;case N.RUNE_ANY_NOT_NL:e(10,10);break;case N.EMPTY_WIDTH:(i.arg&(q.EMPTY_BEGIN_LINE|q.EMPTY_END_LINE))!==0&&e(10,10),(i.arg&(q.EMPTY_WORD_BOUNDARY|q.EMPTY_NO_WORD_BOUNDARY))!==0&&(e(48,57),e(65,90),e(95,95),e(97,122))}}t.delete(0),this.classBounds=Int32Array.from(t).sort(),this.numClasses=this.classBounds.length+1;let n=new Int32Array(z.MAX_LATIN1+1);for(let s=0;s<=z.MAX_LATIN1;s++)n[s]=this.searchClass(s);this.latin1Class=n}runeClass(t){return t<=z.MAX_LATIN1?this.latin1Class[t]:this.searchClass(t)}searchClass(t){let e=this.classBounds,n=0,s=e.length;for(;n<s;){let i=n+s>>1;e[i]<=t?n=i+1:s=i}return n}closure(t,e){let n=new Set,s=Array.from(t),i=0;for(;s.length>0;){let o=s.pop();if(o===0||n.has(o))continue;n.add(o);let u=this.prog.getInst(o);switch(u.op){case N.ALT:case N.ALT_MATCH:s.push(u.out),s.push(u.arg);break;case N.NOP:case N.CAPTURE:s.push(u.out);break;case N.EMPTY_WIDTH:i|=u.arg,(u.arg&~e)===0&&s.push(u.out)}}return{pcs:Array.from(n).sort((o,u)=>o-u),needflags:i}}getState(t,e,n){let s=qE(t,e,n),i=this.stateCache.get(s);if(i instanceof Co){if(gd(i,t,e,n))return i}else if(i!==void 0){for(let B=0;B<i.length;B++)if(gd(i[B],t,e,n))return i[B]}let o=dt.stateCost(t,n);if(this.memBudget<o)return null;this.memBudget-=o;let u=new Co(t,e,n);return i===void 0?this.stateCache.set(s,u):i instanceof Co?this.stateCache.set(s,[i,u]):i.push(u),this.stateCount++,u}static stateCost(t,e){let n=e.length===0?0:dt.ARRAY_OVERHEAD+dt.ELEMENT_SIZE*e.length;return dt.STATE_OVERHEAD+dt.ELEMENT_SIZE*t.length+n}*cachedStates(){for(let t of this.stateCache.values())t instanceof Co?yield t:yield*t}makeState(t,e,n){let s=this.closure(t,e&dt.FLAG_EMPTY_MASK),i=e;return s.needflags===0&&(i&=dt.FLAG_MATCH),i|=s.needflags<<dt.FLAG_NEED_SHIFT,this.getState(s.pcs,i,n)}allocTable(t,e){let n=this.numClasses+1,s=dt.TABLE_OVERHEAD+dt.ELEMENT_SIZE*n;if(this.memBudget<s)return null;this.memBudget-=s;let i=new Array(n).fill(null);return e===P.UNANCHORED?t.next=i:t.nextAnchored=i,i}clearCache(){this.stateCache.clear(),this.stateCount=0,this.startStates.clear(),this.memBudget=this.stateBudget}resetCache(t){return this.clearCache(),this.getState(t.nfaStates,t.flag,t.matchIDs)}step(t,e,n,s){let i=s===P.UNANCHORED?t.next:t.nextAnchored;if(i!==null){let W=i[e];if(W!==null)return W}else if(i=this.allocTable(t,s),i===null)return null;let o=t.flag>>>dt.FLAG_NEED_SHIFT,u=t.flag&dt.FLAG_EMPTY_MASK,B=u,l=0;n===10&&(B|=q.EMPTY_END_LINE,l|=q.EMPTY_BEGIN_LINE),n===$s&&(B|=q.EMPTY_END_LINE|q.EMPTY_END_TEXT);let f=(t.flag&dt.FLAG_LAST_WORD)!==0,d=n!==$s&&q.isWordRune(n);B|=d===f?q.EMPTY_NO_WORD_BOUNDARY:q.EMPTY_WORD_BOUNDARY;let _=t.nfaStates;(B&~u&o)!==0&&(_=this.closure(_,B).pcs);let b=[],p=!1,O=qu;for(let W=0;W<_.length;W++){let $=this.prog.getInst(_[W]);$.op===N.MATCH?(p||(p=!0,O=[]),O.push($.arg)):n!==$s&&N.isRuneOp($.op)&&$.matchRune(n)&&b.push($.out)}O.length>1&&O.sort((W,$)=>W-$),s===P.UNANCHORED&&n!==$s&&b.push(this.prog.start);let V=l;p&&(V|=dt.FLAG_MATCH),d&&(V|=dt.FLAG_LAST_WORD);let J=this.makeState(b,V,O);return J===null?null:(i[e]=J,J)}start(t,e){let n=t.context(e),s;if((n&q.EMPTY_BEGIN_TEXT)!==0)s=q.EMPTY_BEGIN_TEXT|q.EMPTY_BEGIN_LINE;else if((n&q.EMPTY_BEGIN_LINE)!==0)s=q.EMPTY_BEGIN_LINE;else{let o=t.step(e),u=o>=0&&q.isWordRune(o>>3);s=(n&q.EMPTY_WORD_BOUNDARY)!==0!==u?dt.FLAG_LAST_WORD:0}let i=this.startStates.get(s);if(i===void 0){if(i=this.makeState([this.prog.start],s,qu),i===null&&(this.clearCache(),i=this.makeState([this.prog.start],s,qu),i===null))return null;this.startStates.set(s,i)}return i}stepOrReset(t,e,n,s,i,o){let u=this.step(t,e,n,s);if(u!==null)return u;if(o.resetPos>=0&&i-o.resetPos<dt.PROGRESS_PER_STATE*this.stateCount)return null;o.resetPos=i;let B=this.resetCache(t);return B===null?null:(u=this.step(B,e,n,s),u)}run(t,e,n,s,i){let o=t.endPos(),u=this.latin1Class,B=n===P.UNANCHORED,l={resetPos:-1},f=e;for(;f<o;){let d=t.step(f),_=d>>3,b=d&7;if(b===0)break;let p=_<=z.MAX_LATIN1?u[_]:this.runeClass(_),O=B&&s.next!==null?s.next[p]:null;if(O===null&&(O=this.stepOrReset(s,p,_,n,f,l),O===null))return null;if(s=O,s.isMatch&&i(s,!1))return!0;if(!B&&s.nfaStates.length===0)return!1;f+=b}return s=this.stepOrReset(s,this.numClasses,$s,n,f,l),s===null?null:s.isMatch&&i(s,!0)}match(t,e,n){if(this.failed)return null;if((n===P.ANCHOR_START||n===P.ANCHOR_BOTH)&&e!==0)return!1;let s=this.start(t,e);return s===null?null:this.run(t,e,n,s,(i,o)=>n!==P.ANCHOR_BOTH||o)}matchSet(t,e,n){if(this.failed)return null;if((n===P.ANCHOR_START||n===P.ANCHOR_BOTH)&&e!==0)return[];let s=this.start(t,e);if(s===null)return null;let i=new Set,o=(u,B)=>{if(n!==P.ANCHOR_BOTH||B)for(let l=0;l<u.matchIDs.length;l++)i.add(u.matchIDs[l]);return!1};return this.run(t,e,n,s,o)===null?null:Array.from(i).sort((u,B)=>u-B)}},M(dt,"FLAG_EMPTY_MASK",255),M(dt,"FLAG_MATCH",256),M(dt,"FLAG_LAST_WORD",512),M(dt,"FLAG_NEED_SHIFT",16),M(dt,"STATE_OVERHEAD",150),M(dt,"ARRAY_OVERHEAD",40),M(dt,"ELEMENT_SIZE",8),M(dt,"TABLE_OVERHEAD",48),M(dt,"PROGRESS_PER_STATE",10),dt),jE=32,JE=500,ju=256,KE=262144,zE=class{constructor(){this.end=0,this.cap=new Int32Array(0),this.matchcap=new Int32Array(0),this.ncap=0,this.jobPc=new Int32Array(ju),this.jobArg=new Uint8Array(ju),this.jobPos=new Int32Array(ju),this.jobLen=0,this.visited=new Uint32Array(0)}reset(r,t,e){this.end=t,this.jobLen=0,this.ncap=e;let n=r.numInst()*(t+1)+jE-1>>>5;this.visited.length<n?this.visited=new Uint32Array(n):this.visited.fill(0,0,n),this.cap.length<e?this.cap=new Int32Array(e).fill(-1):this.cap.fill(-1,0,e),this.matchcap.length<e?this.matchcap=new Int32Array(e).fill(-1):this.matchcap.fill(-1,0,e)}shouldVisit(r,t){let e=r*(this.end+1)+t,n=e>>>5,s=1<<(e&31);return(this.visited[n]&s)!==0?!1:(this.visited[n]|=s,!0)}push(r,t,e,n){if(r.prog.getInst(t).op!==N.FAIL&&(n||this.shouldVisit(t,e))){if(this.jobLen>=this.jobPc.length){let s=this.jobPc.length*2,i=new Int32Array(s);i.set(this.jobPc),this.jobPc=i;let o=new Uint8Array(s);o.set(this.jobArg),this.jobArg=o;let u=new Int32Array(s);u.set(this.jobPos),this.jobPos=u}this.jobPc[this.jobLen]=t,this.jobArg[this.jobLen]=n?1:0,this.jobPos[this.jobLen]=e,this.jobLen++}}tryBacktrack(r,t,e,n,s){let i=r.longest;for(this.push(r,e,n,!1);this.jobLen>0;){this.jobLen--;let o=this.jobPc[this.jobLen],u=this.jobArg[this.jobLen]===1,B=this.jobPos[this.jobLen],l=!0;for(;!(!l&&!this.shouldVisit(o,B));){l=!1;let f=r.prog.getInst(o);switch(f.op){case N.FAIL:break;case N.ALT:if(u){u=!1,o=f.arg;continue}else{this.push(r,o,B,!0),o=f.out;continue}case N.ALT_MATCH:{let d=r.prog.getInst(f.out);if(N.isRuneOp(d.op)){this.push(r,f.arg,B,!1),o=f.arg,B=this.end;continue}this.push(r,f.out,this.end,!1),o=f.out;continue}case N.RUNE:{let d=t.step(B);if(d===re.EOF()||!f.matchRune(d>>3))break;B+=d&7,o=f.out;continue}case N.RUNE1:{let d=t.step(B);if(d===re.EOF()||d>>3!==f.runes[0])break;B+=d&7,o=f.out;continue}case N.RUNE_ANY_NOT_NL:{let d=t.step(B);if(d===re.EOF()||d>>3===10)break;B+=d&7,o=f.out;continue}case N.RUNE_ANY:{let d=t.step(B);if(d===re.EOF())break;B+=d&7,o=f.out;continue}case N.CAPTURE:if(u){this.cap[f.arg]=B;break}else{f.arg<this.ncap&&(this.push(r,o,this.cap[f.arg],!0),this.cap[f.arg]=B),o=f.out;continue}case N.EMPTY_WIDTH:{let d=t.context(B);if((f.arg&~d)!==0)break;o=f.out;continue}case N.NOP:o=f.out;continue;case N.MATCH:{if(s===P.ANCHOR_BOTH&&B!==this.end)break;if(this.ncap===0)return!0;this.ncap>1&&(this.cap[1]=B);let d=this.matchcap[1];if((d===-1||i&&B>0&&B>d)&&this.matchcap.set(this.cap),!i||B===this.end)return!0;break}case N.LB_WRITE:case N.LB_CHECK:throw new Do("Backtracker cannot evaluate Lookbehind instructions");default:throw new Do("bad inst")}break}}return i&&this.matchcap.length>1&&this.matchcap[1]>=0}},po=[],go=class Yd{static shouldBacktrack(t){return t.numInst()<=JE}static maxBitStateLen(t){return Yd.shouldBacktrack(t)?Math.floor(KE/t.numInst()):0}static execute(t,e,n,s,i){let o=t.cond;if(o===q.EMPTY_ALL||(s===P.ANCHOR_START||s===P.ANCHOR_BOTH)&&n!==0||(o&q.EMPTY_BEGIN_TEXT)!==0&&n!==0)return null;let u=po.length>0?po.pop():new zE,B=e.endPos();u.reset(t.prog,B,i);let l=!1;if((o&q.EMPTY_BEGIN_TEXT)!==0||s===P.ANCHOR_START||s===P.ANCHOR_BOTH)u.ncap>0&&(u.cap[0]=n),u.tryBacktrack(t,e,t.prog.start,n,s)&&(l=!0);else{let d=-1;for(;n<=B&&d!==0;n+=d){if(t.prefix.length>0){let b=e.index(t,n);if(b<0)break;n+=b}if(u.ncap>0&&(u.cap[0]=n),u.tryBacktrack(t,e,t.prog.start,n,s)){l=!0;break}let _=e.step(n);d=_===re.EOF()?0:_&7}}if(!l)return po.push(u),null;let f=i===0?[]:q.toArray(u.matchcap.subarray(0,i));return po.push(u),f}},md=class{constructor(r){this.sparse=new Uint32Array(r),this.dense=new Uint32Array(r),this.size=0,this.nextIndex=0}empty(){return this.nextIndex>=this.size}next(){return this.dense[this.nextIndex++]}clear(){this.size=0,this.nextIndex=0}contains(r){return r<this.sparse.length&&this.sparse[r]<this.size&&this.dense[this.sparse[r]]===r}insert(r){this.contains(r)||this.insertNew(r)}insertNew(r){r>=this.sparse.length||(this.sparse[r]=this.size,this.dense[this.size]=r,this.size++)}},QE=(r,t,e,n)=>{let s=r.length,i=t.length,o=0,u=0,B=[],l=[],f=!0,d=-1,_=b=>{let p=b?r:t,O=b?o:u,V=b?e:n;return d>0&&p[O]<=B[d]?!1:(B.push(p[O],p[O+1]),b?o+=2:u+=2,d+=2,l.push(V),!0)};for(;o<s||u<i;)if(u>=i?f=_(!0):o>=s||t[u]<r[o]?f=_(!1):f=_(!0),!f)return null;return{merged:B,next:l}},$E=class{constructor(r){this.start=r.start,this.numCap=r.numCap,this.inst=new Array(r.inst.length);for(let t=0;t<r.inst.length;t++){let e=r.inst[t],n=new N(e.op);n.out=e.out,n.arg=e.arg,n.runes=e.runes?new Int32Array(e.runes):new Int32Array(0),n.next=null,this.inst[t]=n}}},WE=r=>{let t=new $E(r);for(let e=0;e<t.inst.length;e++){let n=t.inst[e];if(n.op!==N.ALT&&n.op!==N.ALT_MATCH)continue;let s="out",i="arg",o=t.inst[n[i]];if(o.op!==N.ALT&&o.op!==N.ALT_MATCH&&(s="arg",i="out",o=t.inst[n[i]],o.op!==N.ALT&&o.op!==N.ALT_MATCH))continue;let u=t.inst[n[s]];if(u.op===N.ALT||u.op===N.ALT_MATCH)continue;let B="out",l="arg",f=!1;o.out===e?f=!0:o.arg===e&&(f=!0,B="arg",l="out"),f&&(o[B]=n[s]),n[s]===o[B]&&(n[i]=o[l])}return t},YE=r=>{if(r.inst.length>=1e3)return null;let t=new md(r.inst.length),e=new md(r.inst.length),n=new Array(r.inst.length),s=new Array(r.inst.length).fill(!1),i=o=>{let u=!0,B=r.inst[o];if(e.contains(o))return!0;switch(e.insert(o),B.op){case N.ALT:case N.ALT_MATCH:{u=i(B.out)&&i(B.arg);let l=s[B.out],f=s[B.arg];if(l&&f)return!1;if(f){let p=B.out;B.out=B.arg,B.arg=p;let O=l;l=f,f=O}l&&(s[o]=!0,B.op=N.ALT_MATCH);let d=n[B.out]||[],_=n[B.arg]||[],b=QE(d,_,B.out,B.arg);if(!b)return!1;n[o]=new Int32Array(b.merged),B.next=new Uint32Array(b.next);break}case N.CAPTURE:case N.EMPTY_WIDTH:case N.NOP:u=i(B.out),s[o]=s[B.out],n[o]=n[B.out]?new Int32Array(n[B.out]):new Int32Array(0),B.next=new Uint32Array(Math.floor(n[o].length/2)+1).fill(B.out);break;case N.MATCH:case N.FAIL:s[o]=B.op===N.MATCH;break;case N.RUNE:{if(s[o]=!1,B.next&&B.next.length>0)break;if(t.insert(B.out),!B.runes||B.runes.length===0){n[o]=new Int32Array(0),B.next=new Uint32Array([B.out]);break}let l=[];if(B.runes.length===1&&(B.arg&P.FOLD_CASE)!==0){let f=B.runes[0];l.push(f,f);for(let d=z.simpleFold(f);d!==f;d=z.simpleFold(d))l.push(d,d);l.sort((d,_)=>d-_)}else for(let f=0;f<B.runes.length;f++)l.push(B.runes[f]);n[o]=new Int32Array(l),B.next=new Uint32Array(Math.floor(l.length/2)+1).fill(B.out),B.op=N.RUNE;break}case N.RUNE1:{if(s[o]=!1,B.next&&B.next.length>0)break;t.insert(B.out);let l=[];if((B.arg&P.FOLD_CASE)!==0){let f=B.runes[0];l.push(f,f);for(let d=z.simpleFold(f);d!==f;d=z.simpleFold(d))l.push(d,d);l.sort((d,_)=>d-_)}else l.push(B.runes[0],B.runes[0]);n[o]=new Int32Array(l),B.next=new Uint32Array(Math.floor(l.length/2)+1).fill(B.out),B.op=N.RUNE;break}case N.RUNE_ANY:if(s[o]=!1,B.next&&B.next.length>0)break;t.insert(B.out),n[o]=new Int32Array([0,z.MAX_RUNE]),B.next=new Uint32Array([B.out]);break;case N.RUNE_ANY_NOT_NL:if(s[o]=!1,B.next&&B.next.length>0)break;t.insert(B.out),n[o]=new Int32Array([0,9,11,z.MAX_RUNE]),B.next=new Uint32Array(Math.floor(n[o].length/2)+1).fill(B.out)}return u};for(t.clear(),t.insert(r.start);!t.empty();)if(e.clear(),!i(t.next()))return null;for(let o=0;o<r.inst.length;o++)n[o]&&(r.inst[o].runes=n[o]);return r},XE=(r,t)=>{for(let e=0;e<t.inst.length;e++){let n=t.inst[e];switch(n.op){case N.ALT:case N.ALT_MATCH:case N.RUNE:break;case N.CAPTURE:case N.EMPTY_WIDTH:case N.NOP:case N.MATCH:case N.FAIL:r.inst[e].next=null;break;case N.RUNE1:case N.RUNE_ANY:case N.RUNE_ANY_NOT_NL:r.inst[e].next=null,r.inst[e].op=n.op,r.inst[e].runes=n.runes?new Int32Array(n.runes):new Int32Array(0)}}},Ed=class Xd{static compile(t){if(t.start===0||t.numLb>0)return null;let e=t.inst[t.start];if(e.op!==N.EMPTY_WIDTH||(e.arg&q.EMPTY_BEGIN_TEXT)===0)return null;let n=!1;for(let i=0;i<t.inst.length;i++)if(t.inst[i].op===N.ALT||t.inst[i].op===N.ALT_MATCH){n=!0;break}for(let i=0;i<t.inst.length;i++){let o=t.inst[i],u=t.inst[o.out].op;switch(o.op){case N.ALT:case N.ALT_MATCH:if(u===N.MATCH||t.inst[o.arg].op===N.MATCH)return null;break;case N.EMPTY_WIDTH:if(u===N.MATCH){if((o.arg&q.EMPTY_END_TEXT)===q.EMPTY_END_TEXT)continue;return null}break;default:if(u===N.MATCH&&n)return null}}let s=WE(t);return s=YE(s),s!==null&&XE(s,t),s}static next(t,e){let n=t.matchRunePos(e);return n>=0?t.next[n]:t.op===N.ALT_MATCH?t.out:0}static execute(t,e,n,s,i){let o=t.onepass;if(!o)return null;let u=new Int32Array(i).fill(-1),B=!1,l=e.step(n),f=l>>3,d=l&7,_=re.EOF(),b=-1,p=0;l!==re.EOF()&&(_=e.step(n+d),_!==re.EOF()&&(b=_>>3,p=_&7));let O=n===0?q.emptyOpContext(-1,f):e.context(n),V=o.start,J;for(;;){switch(J=o.inst[V],V=J.out,J.op){case N.MATCH:return s===P.ANCHOR_BOTH&&n!==e.endPos()?null:(B=!0,u.length>0&&(u[0]=0,u[1]=n),i===0?[]:q.toArray(u));case N.RUNE:if(!J.matchRune(f))return null;break;case N.RUNE1:if(f!==J.runes[0])return null;break;case N.RUNE_ANY:break;case N.RUNE_ANY_NOT_NL:if(f===10)return null;break;case N.ALT:case N.ALT_MATCH:V=Xd.next(J,f);continue;case N.FAIL:return null;case N.NOP:continue;case N.EMPTY_WIDTH:if((J.arg&~O)!==0)return null;continue;case N.CAPTURE:J.arg<u.length&&(u[J.arg]=n);continue;default:throw new Do("bad inst")}if(d===0)break;O=q.emptyOpContext(f,b),n+=d,f=b,d=p,f!==-1&&(_=e.step(n+d),_!==re.EOF()?(b=_>>3,p=_&7):(b=-1,p=0))}return B?i===0?[]:q.toArray(u):null}},X,w=(X=class{static isPseudoOp(t){return t>=X.Op.LEFT_PAREN}static emptySubs(){return[]}static quoteIfHyphen(t){return t===L.CODES["-"]?"\\":""}static fromRegexp(t){let e=new X(t.op);return e.flags=t.flags,e.subs=t.subs,e.runes=t.runes,e.cap=t.cap,e.min=t.min,e.max=t.max,e.name=t.name,e.namedGroups=t.namedGroups,e.lb=t.lb,e}constructor(t){this.op=t,this.flags=0,this.subs=X.emptySubs(),this.runes=new Int32Array(0),this.min=0,this.max=0,this.cap=0,this.name=null,this.namedGroups=Object.create(null),this.lb=0}reinit(){this.flags=0,this.subs=X.emptySubs(),this.runes=new Int32Array(0),this.cap=0,this.min=0,this.max=0,this.name=null,this.namedGroups=Object.create(null),this.lb=0}toString(){return this.appendTo()}appendTo(){let t="";switch(this.op){case X.Op.NO_MATCH:t+="[^\\x00-\\x{10FFFF}]";break;case X.Op.EMPTY_MATCH:t+="(?:)";break;case X.Op.STAR:case X.Op.PLUS:case X.Op.QUEST:case X.Op.REPEAT:{let e=this.subs[0];switch(e.op>X.Op.CAPTURE||e.op===X.Op.LITERAL&&e.runes.length>1?t+=`(?:${e.appendTo()})`:t+=e.appendTo(),this.op){case X.Op.STAR:t+="*";break;case X.Op.PLUS:t+="+";break;case X.Op.QUEST:t+="?";break;case X.Op.REPEAT:t+=`{${this.min}`,this.min!==this.max&&(t+=",",this.max>=0&&(t+=this.max)),t+="}"}(this.flags&P.NON_GREEDY)!==0&&(t+="?");break}case X.Op.CONCAT:for(let e of this.subs)e.op===X.Op.ALTERNATE?t+=`(?:${e.appendTo()})`:t+=e.appendTo();break;case X.Op.ALTERNATE:{let e="";for(let n of this.subs)t+=e,e="|",t+=n.appendTo();break}case X.Op.LITERAL:(this.flags&P.FOLD_CASE)!==0&&(t+="(?i:");for(let e of this.runes)t+=q.escapeRune(e);(this.flags&P.FOLD_CASE)!==0&&(t+=")");break;case X.Op.ANY_CHAR_NOT_NL:t+="(?-s:.)";break;case X.Op.ANY_CHAR:t+="(?s:.)";break;case X.Op.PLB:t+=`(?<=${this.subs[0].appendTo()})`;break;case X.Op.NLB:t+=`(?<!${this.subs[0].appendTo()})`;break;case X.Op.CAPTURE:this.name===null||this.name.length===0?t+="(":t+=`(?P<${this.name}>`,this.subs[0].op!==X.Op.EMPTY_MATCH&&(t+=this.subs[0].appendTo()),t+=")";break;case X.Op.BEGIN_TEXT:t+="\\A";break;case X.Op.END_TEXT:(this.flags&P.WAS_DOLLAR)!==0?t+="(?-m:$)":t+="\\z";break;case X.Op.BEGIN_LINE:t+="^";break;case X.Op.END_LINE:t+="$";break;case X.Op.WORD_BOUNDARY:t+="\\b";break;case X.Op.NO_WORD_BOUNDARY:t+="\\B";break;case X.Op.CHAR_CLASS:if(this.runes.length%2!==0){t+="[invalid char class]";break}if(t+="[",this.runes.length===0)t+="^\\x00-\\x{10FFFF}";else if(this.runes[0]===0&&this.runes[this.runes.length-1]===z.MAX_RUNE){t+="^";for(let e=1;e<this.runes.length-1;e+=2){let n=this.runes[e]+1,s=this.runes[e+1]-1;t+=X.quoteIfHyphen(n),t+=q.escapeRune(n),n!==s&&(t+="-",t+=X.quoteIfHyphen(s),t+=q.escapeRune(s))}}else for(let e=0;e<this.runes.length;e+=2){let n=this.runes[e],s=this.runes[e+1];t+=X.quoteIfHyphen(n),t+=q.escapeRune(n),n!==s&&(t+="-",t+=X.quoteIfHyphen(s),t+=q.escapeRune(s))}t+="]";break;default:t+=this.op}return t}maxCap(){let t=0;if(this.op===X.Op.CAPTURE&&(t=this.cap),this.subs!==null)for(let e of this.subs){let n=e.maxCap();t<n&&(t=n)}return t}equals(t){if(!(t!==null&&t instanceof X)||this.op!==t.op)return!1;switch(this.op){case X.Op.END_TEXT:if((this.flags&P.WAS_DOLLAR)!==(t.flags&P.WAS_DOLLAR))return!1;break;case X.Op.LITERAL:case X.Op.CHAR_CLASS:if((this.flags&P.FOLD_CASE)!==(t.flags&P.FOLD_CASE))return!1;if(this.runes===null&&t.runes===null)break;if(this.runes===null||t.runes===null||this.runes.length!==t.runes.length)return!1;for(let e=0;e<this.runes.length;e++)if(this.runes[e]!==t.runes[e])return!1;break;case X.Op.ALTERNATE:case X.Op.CONCAT:if(this.subs.length!==t.subs.length)return!1;for(let e=0;e<this.subs.length;++e)if(!this.subs[e].equals(t.subs[e]))return!1;break;case X.Op.STAR:case X.Op.PLUS:case X.Op.QUEST:if((this.flags&P.NON_GREEDY)!==(t.flags&P.NON_GREEDY)||!this.subs[0].equals(t.subs[0]))return!1;break;case X.Op.REPEAT:if((this.flags&P.NON_GREEDY)!==(t.flags&P.NON_GREEDY)||this.min!==t.min||this.max!==t.max||!this.subs[0].equals(t.subs[0]))return!1;break;case X.Op.CAPTURE:if(this.cap!==t.cap||(this.name===null?t.name!==null:this.name!==t.name)||!this.subs[0].equals(t.subs[0]))return!1;break;case X.Op.PLB:case X.Op.NLB:if(this.lb!==t.lb||!this.subs[0].equals(t.subs[0]))return!1}return!0}},M(X,"Op",Qd(["NO_MATCH","EMPTY_MATCH","LITERAL","CHAR_CLASS","ANY_CHAR_NOT_NL","ANY_CHAR","BEGIN_LINE","END_LINE","BEGIN_TEXT","END_TEXT","WORD_BOUNDARY","NO_WORD_BOUNDARY","CAPTURE","STAR","PLUS","QUEST","REPEAT","CONCAT","ALTERNATE","PLB","NLB","LEFT_PAREN","VERTICAL_BAR"])),X),Yu=class{static walk(r,t){let e=[],n=r,s;for(;;){if(n.subs.length===0)s=t.leaf(n);else{let i=t.enter(n);if(i.result===void 0){e.push({re:n,state:i,i:0}),n=n.subs[0];continue}s=i.result}for(;;){if(e.length===0)return s;let i=e[e.length-1];if(t.child(i.re,i.state,s,i.i),i.i++,i.state.result===void 0&&i.i<i.re.subs.length){n=i.re.subs[i.i];break}e.pop(),s=i.state.result!==void 0?i.state.result:t.leave(i.re,i.state)}}}},_d=class{constructor(r,t){let e=new Map,n=[0],s=[0],i=[0],o=[0];for(let p of r){let O=0;for(let V=0;V<p.length;V++){let J=O*t+p[V],W=e.get(J);W===void 0&&(W=n.length,e.set(J,W),n.push(O),s.push(p[V]),i.push(i[O]+1),o.push(0)),O=W}o[O]=1}let u=n.length,B=new Int32Array(u-1);for(let p=1;p<u;p++)B[p-1]=p;B.sort((p,O)=>n[p]-n[O]||s[p]-s[O]);let l=new Int32Array(u+1);for(let p=1;p<u;p++)l[n[p]+1]++;for(let p=0;p<u;p++)l[p+1]+=l[p];let f=new Int32Array(u-1);for(let p=0;p<B.length;p++)f[p]=s[B[p]];this.childStart=l,this.childUnit=f,this.childNode=B;let d=new Int32Array(u);for(let p=0;p<u;p++)d[p]=p;d.sort((p,O)=>i[p]-i[O]);let _=new Int32Array(u),b=Uint8Array.from(o);for(let p=1;p<u;p++){let O=d[p],V=n[O];if(V!==0){let J=_[V],W=this.next(J,s[O]);for(;W<0&&J!==0;)J=_[J],W=this.next(J,s[O]);_[O]=W>=0?W:0}b[O]|=b[_[O]]}this.fail=_,this.match=b}next(r,t){let e=this.childStart[r],n=this.childStart[r+1],s=this.childUnit;for(;e<n;){let i=e+n>>1,o=s[i];if(o===t)return this.childNode[i];o<t?e=i+1:n=i}return-1}advance(r,t){for(;;){let e=this.next(r,t);if(e>=0)return e;if(r===0)return 0;r=this.fail[r]}}searchUTF16(r,t,e){let n=0;for(let s=t;s<e;s++)if(n=this.advance(n,r.charCodeAt(s)),this.match[n]===1)return!0;return!1}searchUTF8(r,t,e){let n=0;for(let s=t;s<e;s++)if(n=this.advance(n,r[s]),this.match[n]===1)return!0;return!1}},ge,ot=(ge=class{constructor(t){this.type=t,this.subs=[],this.str="",this.bytes=null,this.cost=t===ge.Type.EXACT?1:0,this.allExact=!1,this.ac16=null,this.ac8=null}automaton16(){if(this.ac16===null){let t=this.subs.map(e=>{let n=new Array(e.str.length);for(let s=0;s<e.str.length;s++)n[s]=e.str.charCodeAt(s);return n});this.ac16=new _d(t,65536)}return this.ac16}automaton8(){return this.ac8===null&&(this.ac8=new _d(this.subs.map(t=>t.bytes),256)),this.ac8}eval(t,e){switch(this.type){case ge.Type.NONE:return!0;case ge.Type.EXACT:return t.hasString(this,e);case ge.Type.AND:for(let n=0;n<this.subs.length;n++)if(!this.subs[n].eval(t,e))return!1;return!0;case ge.Type.OR:if(this.allExact)return t.hasAnyString(this,e);for(let n=0;n<this.subs.length;n++)if(this.subs[n].eval(t,e))return!0;return!1;default:return!0}}},M(ge,"Type",{NONE:0,EXACT:1,AND:2,OR:3}),M(ge,"MAX_SCANS",32),M(ge,"MAX_AC_UNITS",1<<18),ge),xe,ZE=(xe=class{static build(t){return t?Yu.walk(t,xe.WALKER):new ot(ot.Type.NONE)}static leaf(t){if(t.op!==w.Op.LITERAL)return new ot(ot.Type.NONE);if(t.runes.length===0||(t.flags&P.FOLD_CASE)!==0)return new ot(ot.Type.NONE);let e="";for(let s=0;s<t.runes.length;s++){if(z.isUnsearchable(t.runes[s]))return new ot(ot.Type.NONE);e+=String.fromCodePoint(t.runes[s])}let n=new ot(ot.Type.EXACT);return n.str=e,n.bytes=q.stringToUtf8ByteArray(n.str),n}static enter(t){switch(t.op){case w.Op.CAPTURE:case w.Op.PLUS:return{sub:null};case w.Op.REPEAT:return t.min>=1?{sub:null}:{result:new ot(ot.Type.NONE)};case w.Op.CONCAT:return{pf:new ot(ot.Type.AND),subs:[]};case w.Op.ALTERNATE:return{pf:new ot(ot.Type.OR),subs:[]};default:return{result:new ot(ot.Type.NONE)}}}static child(t,e,n){if(e.subs===void 0){e.sub=n;return}if(e.pf.type===ot.Type.AND){if(n.type===ot.Type.NONE)return;if(n.type===ot.Type.AND){for(let s=0;s<n.subs.length;s++)e.subs.push(n.subs[s]);return}e.subs.push(n);return}if(n.type===ot.Type.NONE){e.result=new ot(ot.Type.NONE);return}if(n.type===ot.Type.OR){for(let s=0;s<n.subs.length;s++)e.subs.push(n.subs[s]);return}e.subs.push(n)}static leave(t,e){if(e.subs===void 0)return e.sub;let n=e.pf,s=new Set,i=[];for(let l of e.subs){if(l.type===ot.Type.EXACT){if(s.has(l.str))continue;s.add(l.str)}i.push(l)}if(n.type===ot.Type.AND){let l=[],f=0;for(let d of i)f+d.cost>ot.MAX_SCANS||(l.push(d),f+=d.cost);return l.length===0?new ot(ot.Type.NONE):l.length===1?l[0]:(n.subs=l,n.cost=f,n)}if(i.length===0)return new ot(ot.Type.NONE);if(i.length===1)return i[0];n.subs=i;let o=!0,u=0,B=0;for(let l of i)l.type!==ot.Type.EXACT?o=!1:B+=l.bytes.length,u+=l.cost;return o?B>ot.MAX_AC_UNITS?new ot(ot.Type.NONE):(n.allExact=!0,n.cost=1,n):u>ot.MAX_SCANS?new ot(ot.Type.NONE):(n.cost=u,n)}},M(xe,"WALKER",{leaf:t=>xe.leaf(t),enter:t=>xe.enter(t),child:(t,e,n)=>xe.child(t,e,n),leave:(t,e)=>xe.leave(t,e)}),xe),ye=class{constructor(r=0,t=0){this.head=r,this.tail=t}},t_=class{constructor(){this.inst=[],this.start=0,this.numCap=2,this.lbStarts=[],this.numLb=0,this.lbInst=null}getInst(r){return this.inst[r]}numInst(){return this.inst.length}addInst(r){this.inst.push(new N(r))}markLookbehindInsts(){let r=new Uint8Array(this.inst.length),t=this.lbStarts.slice();for(;t.length>0;){let e=t.pop();if(e===0||r[e]===1)continue;r[e]=1;let n=this.inst[e];switch(n.op){case N.ALT:case N.ALT_MATCH:t.push(n.out,n.arg);break;case N.MATCH:case N.FAIL:break;default:t.push(n.out)}}this.lbInst=r}skipNop(r){let t=this.inst[r];for(;t.op===N.NOP||t.op===N.CAPTURE;)t=this.inst[r],r=t.out;return t}prefix(){let r="",t=this.skipNop(this.start);if(!N.isRuneOp(t.op)||t.runes.length!==1)return[t.op===N.MATCH,r];for(;N.isRuneOp(t.op)&&t.runes.length===1&&(t.arg&P.FOLD_CASE)===0&&!z.isUnsearchable(t.runes[0]);)r+=String.fromCodePoint(t.runes[0]),t=this.skipNop(t.out);return[t.op===N.MATCH,r]}startCond(){let r=0,t=this.start;t:for(;;){let e=this.inst[t];switch(e.op){case N.EMPTY_WIDTH:r|=e.arg;break;case N.FAIL:return-1;case N.CAPTURE:case N.NOP:break;default:break t}t=e.out}return r}patch(r,t){let e=r.head;for(;e!==0;){let n=this.inst[e>>1];(e&1)===0?(e=n.out,n.out=t):(e=n.arg,n.arg=t)}}append(r,t){if(r.head===0)return t;if(t.head===0)return r;let e=this.inst[r.tail>>1];return(r.tail&1)===0?e.out=t.head:e.arg=t.head,new ye(r.head,t.tail)}toString(){let r="";for(let t=0;t<this.inst.length;t++){let e=r.length;r+=t,t===this.start&&(r+="*"),r+="        ".substring(r.length-e),r+=this.inst[t],r+=`
`}return r}},e_=new Int32Array([0,L.CODES[`
`]-1,L.CODES[`
`]+1,z.MAX_RUNE]),Dd=new Int32Array([0,z.MAX_RUNE]),mo=class{constructor(r=0,t=new ye,e=!1){this.i=r,this.out=t,this.nullable=e}},Zd=class Qu{static compileRegexp(t){let e=new Qu,n=e.compile(t);return e.prog.patch(n.out,e.newInst(N.MATCH).i),e.prog.start=n.i,e.prog.markLookbehindInsts(),e.prog}static compileSet(t){let e=new Qu;if(t.length===0)return e.prog.start=e.newInst(N.FAIL).i,e.prog.markLookbehindInsts(),e.prog;let n=[];for(let i=0;i<t.length;i++){e.lbOffset=e.prog.numLb;let o=e.compile(t[i]),u=e.newInst(N.MATCH);e.prog.getInst(u.i).arg=i,e.prog.patch(o.out,u.i),n.push(o.i)}let s=n[0];for(let i=1;i<n.length;i++){let o=e.newInst(N.ALT),u=e.prog.getInst(o.i);u.out=s,u.arg=n[i],s=o.i}return e.prog.start=s,e.prog.markLookbehindInsts(),e.prog}constructor(){this.prog=new t_,this.newInst(N.FAIL),this.lbOffset=0,this.runeCache=new Map,this.walker={leaf:t=>this.leaf(t),enter:t=>this.enter(t),child:(t,e,n)=>this.child(t,e,n),leave:(t,e)=>this.leave(t,e)}}newInst(t){return this.prog.addInst(t),new mo(this.prog.numInst()-1,new ye,!0)}nop(){let t=this.newInst(N.NOP);return t.out=new ye(t.i<<1,t.i<<1),t}fail(){return new mo}cap(t){let e=this.newInst(N.CAPTURE);return e.out=new ye(e.i<<1,e.i<<1),this.prog.getInst(e.i).arg=t,this.prog.numCap<t+1&&(this.prog.numCap=t+1),e}cat(t,e){return t.i===0||e.i===0?(this.prog.patch(t.out,0),this.prog.patch(e.out,0),this.fail()):(this.prog.patch(t.out,e.i),new mo(t.i,e.out,t.nullable&&e.nullable))}alt(t,e){if(t.i===0)return e;if(e.i===0)return t;let n=this.newInst(N.ALT),s=this.prog.getInst(n.i);return s.out=t.i,s.arg=e.i,n.out=this.prog.append(t.out,e.out),n.nullable=t.nullable||e.nullable,n}loop(t,e){let n=this.newInst(N.ALT),s=this.prog.getInst(n.i);return e?(s.arg=t.i,n.out=new ye(n.i<<1,n.i<<1)):(s.out=t.i,n.out=new ye(n.i<<1|1,n.i<<1|1)),this.prog.patch(t.out,n.i),n}quest(t,e){if(t.i===0)return this.nop();let n=this.newInst(N.ALT),s=this.prog.getInst(n.i);return e?(s.arg=t.i,n.out=new ye(n.i<<1,n.i<<1)):(s.out=t.i,n.out=new ye(n.i<<1|1,n.i<<1|1)),n.out=this.prog.append(n.out,t.out),n}star(t,e){return t.i===0?this.nop():t.nullable?this.quest(this.plus(t,e),e):this.loop(t,e)}plus(t,e){return t.i===0?this.fail():new mo(t.i,this.loop(t,e).out,t.nullable)}empty(t){let e=this.newInst(N.EMPTY_WIDTH);return this.prog.getInst(e.i).arg=t,e.out=new ye(e.i<<1,e.i<<1),e}rune(t,e){let n=this.newInst(N.RUNE);n.nullable=!1;let s=this.prog.getInst(n.i);return s.runes=t,e&=P.FOLD_CASE,(t.length!==1||z.simpleFold(t[0])===t[0])&&(e&=~P.FOLD_CASE),s.arg=e,n.out=new ye(n.i<<1,n.i<<1),(e&P.FOLD_CASE)===0&&t.length===1||t.length===2&&t[0]===t[1]?s.op=N.RUNE1:t.length===2&&t[0]===0&&t[1]===z.MAX_RUNE?s.op=N.RUNE_ANY:t.length===4&&t[0]===0&&t[1]===L.CODES[`
`]-1&&t[2]===L.CODES[`
`]+1&&t[3]===z.MAX_RUNE&&(s.op=N.RUNE_ANY_NOT_NL),n}lookBehind(t,e){let n=Math.sign(e)*(Math.abs(e)+this.lbOffset),s=this.newInst(N.LB_WRITE);this.prog.getInst(s.i).arg=n;let i=this.rune(Dd,0),o=this.star(i,!0),u=this.cat(o,t);this.prog.patch(u.out,s.i);let B=this.newInst(N.LB_CHECK);return this.prog.getInst(B.i).arg=n,this.prog.lbStarts.push(u.i),Math.abs(n)>this.prog.numLb&&(this.prog.numLb=Math.abs(n)),B.out=new ye(B.i<<1,B.i<<1),B}compile(t){return Yu.walk(t,this.walker)}leaf(t){switch(t.op){case w.Op.NO_MATCH:return this.fail();case w.Op.EMPTY_MATCH:return this.nop();case w.Op.LITERAL:{if(t.runes.length===0)return this.nop();let e=null;for(let n of t.runes){let s=this.runeCache.get(n);s===void 0&&(s=new Int32Array([n]),this.runeCache.set(n,s));let i=this.rune(s,t.flags);e=e===null?i:this.cat(e,i)}return e}case w.Op.CHAR_CLASS:return this.rune(t.runes,t.flags);case w.Op.ANY_CHAR_NOT_NL:return this.rune(e_,0);case w.Op.ANY_CHAR:return this.rune(Dd,0);case w.Op.BEGIN_LINE:return this.empty(q.EMPTY_BEGIN_LINE);case w.Op.END_LINE:return this.empty(q.EMPTY_END_LINE);case w.Op.BEGIN_TEXT:return this.empty(q.EMPTY_BEGIN_TEXT);case w.Op.END_TEXT:return this.empty(q.EMPTY_END_TEXT);case w.Op.WORD_BOUNDARY:return this.empty(q.EMPTY_WORD_BOUNDARY);case w.Op.NO_WORD_BOUNDARY:return this.empty(q.EMPTY_NO_WORD_BOUNDARY);case w.Op.CONCAT:case w.Op.ALTERNATE:return this.nop();default:throw new Ys("regexp: unhandled case in compile")}}enter(t){switch(t.op){case w.Op.PLB:case w.Op.NLB:case w.Op.STAR:case w.Op.PLUS:case w.Op.QUEST:return{sub:null};case w.Op.CAPTURE:return{bra:this.cap(t.cap<<1),sub:null};case w.Op.CONCAT:case w.Op.ALTERNATE:return{f:null};default:throw new Ys("regexp: unhandled case in compile")}}child(t,e,n){t.op===w.Op.CONCAT?e.f=e.f===null?n:this.cat(e.f,n):t.op===w.Op.ALTERNATE?e.f=e.f===null?n:this.alt(e.f,n):e.sub=n}leave(t,e){switch(t.op){case w.Op.PLB:case w.Op.NLB:return this.lookBehind(e.sub,t.lb);case w.Op.CAPTURE:{let n=this.cap(t.cap<<1|1);return this.cat(this.cat(e.bra,e.sub),n)}case w.Op.STAR:return this.star(e.sub,(t.flags&P.NON_GREEDY)!==0);case w.Op.PLUS:return this.plus(e.sub,(t.flags&P.NON_GREEDY)!==0);case w.Op.QUEST:return this.quest(e.sub,(t.flags&P.NON_GREEDY)!==0);case w.Op.CONCAT:case w.Op.ALTERNATE:return e.f;default:throw new Ys("regexp: unhandled case in compile")}}},xt,tC=(xt=class{static simplify(t){return t===null?null:Yu.walk(t,xt.WALKER)}static leaf(t){if(t.op===w.Op.CHAR_CLASS){if(t.runes===null)return t;if(t.runes.length===0)return new w(w.Op.NO_MATCH);if(t.runes.length===2&&t.runes[0]===0&&t.runes[1]===z.MAX_RUNE)return new w(w.Op.ANY_CHAR);if(t.runes.length===4&&t.runes[0]===0&&t.runes[1]===L.CODES[`
`]-1&&t.runes[2]===L.CODES[`
`]+1&&t.runes[3]===z.MAX_RUNE)return new w(w.Op.ANY_CHAR_NOT_NL)}return t}static enter(t){switch(t.op){case w.Op.PLB:case w.Op.NLB:case w.Op.CAPTURE:case w.Op.STAR:case w.Op.PLUS:case w.Op.QUEST:return{sub:null};case w.Op.CONCAT:case w.Op.ALTERNATE:return{subs:[],changed:!1};case w.Op.REPEAT:return t.min===0&&t.max===0?{result:new w(w.Op.EMPTY_MATCH)}:{sub:null};default:return{result:t}}}static child(t,e,n,s){if(e.subs===void 0){e.sub=n;return}if(n!==t.subs[s]&&(e.changed=!0),t.op===w.Op.CONCAT){if(n.op===w.Op.NO_MATCH){e.result=new w(w.Op.NO_MATCH);return}if(n.op===w.Op.EMPTY_MATCH){e.changed=!0;return}if(n.op===w.Op.CONCAT){e.changed=!0;for(let i=0;i<n.subs.length;i++)e.subs.push(n.subs[i]);return}}else{if(n.op===w.Op.NO_MATCH){e.changed=!0;return}if(n.op===w.Op.ALTERNATE){e.changed=!0;for(let i=0;i<n.subs.length;i++)e.subs.push(n.subs[i]);return}}e.subs.push(n)}static leave(t,e){switch(t.op){case w.Op.PLB:case w.Op.NLB:case w.Op.CAPTURE:{let n=e.sub;if(n!==t.subs[0]){let s=w.fromRegexp(t);return s.runes=new Int32Array(0),s.subs=[n],s}return t}case w.Op.CONCAT:case w.Op.ALTERNATE:if(e.changed){let n=e.subs;if(n.length===0)return new w(t.op===w.Op.CONCAT?w.Op.EMPTY_MATCH:w.Op.NO_MATCH);if(n.length===1)return n[0];let s=w.fromRegexp(t);return s.runes=new Int32Array(0),s.subs=n,s}return t;case w.Op.STAR:case w.Op.PLUS:case w.Op.QUEST:return xt.simplify1(t.op,t.flags,e.sub,t);case w.Op.REPEAT:return xt.simplifyRepeat(t,e.sub);default:return t}}static simplifyRepeat(t,e){if(t.max===-1){if(t.min===0)return xt.simplify1(w.Op.STAR,t.flags,e,null);if(t.min===1)return xt.simplify1(w.Op.PLUS,t.flags,e,null);let s=[];for(let i=0;i<t.min-1;i++)s.push(e);return s.push(xt.simplify1(w.Op.PLUS,t.flags,e,null)),xt.concat(s)}if(t.min===1&&t.max===1)return e;let n=null;if(t.min>0){n=[];for(let s=0;s<t.min;s++)n.push(e)}if(t.max>t.min){let s=xt.simplify1(w.Op.QUEST,t.flags,e,null);for(let i=t.min+1;i<t.max;i++)s=xt.simplify1(w.Op.QUEST,t.flags,xt.concat([e,s]),null);if(n===null)return s;n.push(s)}return n!==null?xt.concat(n):new w(w.Op.NO_MATCH)}static concat(t){let e=[];for(let s=0;s<t.length;s++){let i=t[s];if(i.op===w.Op.NO_MATCH)return new w(w.Op.NO_MATCH);if(i.op!==w.Op.EMPTY_MATCH){if(i.op===w.Op.CONCAT){for(let o=0;o<i.subs.length;o++)e.push(i.subs[o]);continue}e.push(i)}}if(e.length===0)return new w(w.Op.EMPTY_MATCH);if(e.length===1)return e[0];let n=new w(w.Op.CONCAT);return n.subs=e,n}static simplify1(t,e,n,s){if(n.op===w.Op.EMPTY_MATCH)return n;if(n.op===w.Op.NO_MATCH)return t===w.Op.PLUS?n:new w(w.Op.EMPTY_MATCH);if(t===n.op&&(e&P.NON_GREEDY)===(n.flags&P.NON_GREEDY))return n;if(s!==null&&s.op===t&&(s.flags&P.NON_GREEDY)===(e&P.NON_GREEDY)&&n===s.subs[0])return s;let i=new w(t);return i.flags=e,i.subs=[n],i}},M(xt,"WALKER",{leaf:t=>xt.leaf(t),enter:t=>xt.enter(t),child:(t,e,n,s)=>xt.child(t,e,n,s),leave:(t,e)=>xt.leave(t,e)}),xt),ht=class{constructor(r,t){this.sign=r,this.cls=t}},yd=[48,57],wd=[9,10,12,13,32,32],Id=[48,57,65,90,95,95,97,122],Td=new Map([["\\d",new ht(1,yd)],["\\D",new ht(-1,yd)],["\\s",new ht(1,wd)],["\\S",new ht(-1,wd)],["\\w",new ht(1,Id)],["\\W",new ht(-1,Id)]]),bd=[48,57,65,90,97,122],Ad=[65,90,97,122],vd=[0,127],Sd=[9,9,32,32],Rd=[0,31,127,127],xd=[48,57],Nd=[33,126],Od=[97,122],Fd=[32,126],Pd=[33,47,58,64,91,96,123,126],Ld=[9,13,32,32],Vd=[65,90],kd=[48,57,65,90,95,95,97,122],Md=[48,57,65,70,97,102],Gd=new Map([["[:alnum:]",new ht(1,bd)],["[:^alnum:]",new ht(-1,bd)],["[:alpha:]",new ht(1,Ad)],["[:^alpha:]",new ht(-1,Ad)],["[:ascii:]",new ht(1,vd)],["[:^ascii:]",new ht(-1,vd)],["[:blank:]",new ht(1,Sd)],["[:^blank:]",new ht(-1,Sd)],["[:cntrl:]",new ht(1,Rd)],["[:^cntrl:]",new ht(-1,Rd)],["[:digit:]",new ht(1,xd)],["[:^digit:]",new ht(-1,xd)],["[:graph:]",new ht(1,Nd)],["[:^graph:]",new ht(-1,Nd)],["[:lower:]",new ht(1,Od)],["[:^lower:]",new ht(-1,Od)],["[:print:]",new ht(1,Fd)],["[:^print:]",new ht(-1,Fd)],["[:punct:]",new ht(1,Pd)],["[:^punct:]",new ht(-1,Pd)],["[:space:]",new ht(1,Ld)],["[:^space:]",new ht(-1,Ld)],["[:upper:]",new ht(1,Vd)],["[:^upper:]",new ht(-1,Vd)],["[:word:]",new ht(1,kd)],["[:^word:]",new ht(-1,kd)],["[:xdigit:]",new ht(1,Md)],["[:^xdigit:]",new ht(-1,Md)]]),Yn=class Eo{static charClassToString(t,e){let n="[";for(let s=0;s<e;s+=2){s>0&&(n+=" ");let i=t[s],o=t[s+1];i===o?n+=`0x${i.toString(16)}`:n+=`0x${i.toString(16)}-0x${o.toString(16)}`}return n+="]",n}static sortRanges(t,e){let n=e>>1,s=new Array(n);for(let o=0;o<n;o++)s[o]=o;s.sort((o,u)=>t[2*o]-t[2*u]||t[2*u+1]-t[2*o+1]);let i=t.slice(0,e);for(let o=0;o<n;o++)t[2*o]=i[2*s[o]],t[2*o+1]=i[2*s[o]+1]}constructor(t=q.emptyInts()){this.r=t,this.len=t.length}toArray(){return this.r instanceof Int32Array?this.len===this.r.length?this.r:this.r.subarray(0,this.len):new Int32Array(this.len===this.r.length?this.r:this.r.slice(0,this.len))}toGrowableArray(){return Array.isArray(this.r)?(this.r.length=this.len,this.r):Array.from(this.r.subarray(0,this.len))}cleanClass(){if(this.len<4)return this;Eo.sortRanges(this.r,this.len);let t=2;for(let e=2;e<this.len;e+=2){let n=this.r[e],s=this.r[e+1];if(n<=this.r[t-1]+1){s>this.r[t-1]&&(this.r[t-1]=s);continue}this.r[t]=n,this.r[t+1]=s,t+=2}return this.len=t,this}appendLiteral(t,e){return(e&P.FOLD_CASE)!==0?this.appendFoldedRange(t,t):this.appendRange(t,t)}appendRange(t,e){if(this.len>0){for(let n=2;n<=4;n+=2)if(this.len>=n){let s=this.r[this.len-n],i=this.r[this.len-n+1];if(t<=i+1&&s<=e+1)return t<s&&(this.r[this.len-n]=t),e>i&&(this.r[this.len-n+1]=e),this}}return this.r[this.len++]=t,this.r[this.len++]=e,this}appendFoldedRange(t,e){if(t<=z.MIN_FOLD&&e>=z.MAX_FOLD)return this.appendRange(t,e);if(e<z.MIN_FOLD||t>z.MAX_FOLD)return this.appendRange(t,e);t<z.MIN_FOLD&&(this.appendRange(t,z.MIN_FOLD-1),t=z.MIN_FOLD),e>z.MAX_FOLD&&(this.appendRange(z.MAX_FOLD+1,e),e=z.MAX_FOLD);for(let n=t;n<=e;n++){this.appendRange(n,n);for(let s=z.simpleFold(n);s!==n;s=z.simpleFold(s))this.appendRange(s,s)}return this}appendClass(t){for(let e=0;e<t.length;e+=2)this.appendRange(t[e],t[e+1]);return this}appendFoldedClass(t){for(let e=0;e<t.length;e+=2)this.appendFoldedRange(t[e],t[e+1]);return this}appendNegatedClass(t){let e=0;for(let n=0;n<t.length;n+=2){let s=t[n],i=t[n+1];e<=s-1&&this.appendRange(e,s-1),e=i+1}return e<=z.MAX_RUNE&&this.appendRange(e,z.MAX_RUNE),this}appendTable(t){for(let e=0;e<t.length;++e){let n=t.getLo(e),s=t.getHi(e),i=t.getStride(e);if(i===1){this.appendRange(n,s);continue}for(let o=n;o<=s;o+=i)this.appendRange(o,o)}return this}appendNegatedTable(t){let e=0;for(let n=0;n<t.length;++n){let s=t.getLo(n),i=t.getHi(n),o=t.getStride(n);if(o===1){e<=s-1&&this.appendRange(e,s-1),e=i+1;continue}for(let u=s;u<=i;u+=o)e<=u-1&&this.appendRange(e,u-1),e=u+1}return e<=z.MAX_RUNE&&this.appendRange(e,z.MAX_RUNE),this}appendTableWithSign(t,e){return e<0?this.appendNegatedTable(t):this.appendTable(t)}negateClass(){let t=0,e=0;for(let n=0;n<this.len;n+=2){let s=this.r[n],i=this.r[n+1];t<=s-1&&(this.r[e]=t,this.r[e+1]=s-1,e+=2),t=i+1}return this.len=e,t<=z.MAX_RUNE&&(this.r[this.len++]=t,this.r[this.len++]=z.MAX_RUNE),this}appendClassWithSign(t,e){return e<0?this.appendNegatedClass(t):this.appendClass(t)}appendGroup(t,e){let n=t.cls;return e&&(n=new Eo().appendFoldedClass(n).cleanClass().toArray()),this.appendClassWithSign(n,t.sign)}toString(){return Eo.charClassToString(this.r,this.len)}},n_=class{constructor(r){this.str=r,this.position=0}pos(){return this.position}rewindTo(r){this.position=r}more(){return this.position<this.str.length}peek(){return this.str.codePointAt(this.position)}skip(r){this.position+=r}skipString(r){this.position+=r.length}pop(){let r=this.str.codePointAt(this.position);return this.position+=q.charCount(r),r}lookingAt(r){return this.str.startsWith(r,this.position)}rest(){return this.str.substring(this.position)}from(r){return this.str.substring(r,this.position)}toString(){return this.rest()}},H,Ws=(H=class{static unicodeTable(t){return t==="Any"?{tab:H.ANY_TABLE,fold:H.ANY_TABLE,sign:1}:t==="Ascii"?{tab:H.ASCII_TABLE,fold:H.ASCII_FOLD_TABLE,sign:1}:t==="Assigned"?{tab:pe.CATEGORIES.get("Cn"),fold:pe.CATEGORIES.get("Cn"),sign:-1}:t==="Lc"?{tab:pe.CATEGORIES.get("LC"),fold:pe.FOLD_CATEGORIES.get("LC"),sign:1}:pe.CATEGORIES.has(t)?{tab:pe.CATEGORIES.get(t),fold:pe.FOLD_CATEGORIES.get(t),sign:1}:pe.SCRIPTS.has(t)?{tab:pe.SCRIPTS.get(t),fold:pe.FOLD_SCRIPT.get(t),sign:1}:null}static minFoldRune(t){if(t<z.MIN_FOLD||t>z.MAX_FOLD)return t;let e=t,n=t;for(t=z.simpleFold(t);t!==n;t=z.simpleFold(t))e>t&&(e=t);return e}static leadingRegexp(t){if(t.op===w.Op.EMPTY_MATCH)return null;if(t.op===w.Op.CONCAT&&t.subs.length>0){let e=t.subs[0];return e.op===w.Op.EMPTY_MATCH?null:e}return t}static literalRegexp(t,e){let n=new w(w.Op.LITERAL);return n.flags=e,n.runes=q.stringToRunes(t),n}static parse(t,e){return new H(t,e).parseInternal()}static parseRepeat(t){let e=t.pos();if(!t.more()||!t.lookingAt("{"))return-1;t.skip(1);let n=H.parseInt(t);if(n===-1||!t.more())return-1;let s;if(!t.lookingAt(","))s=n;else{if(t.skip(1),!t.more())return-1;if(t.lookingAt("}"))s=-1;else if((s=H.parseInt(t))===-1)return-1}if(!t.more()||!t.lookingAt("}"))return-1;if(t.skip(1),n<0||n>1e3||s===-2||s>1e3||s>=0&&n>s)throw new mt(H.ERR_INVALID_REPEAT_SIZE,t.from(e));return n<<16|s&z.MAX_BMP}static isValidCaptureName(t){if(t.length===0)return!1;for(let e=0;e<t.length;e++){let n=t.codePointAt(e);if(n!==L.CODES._&&!q.isalnum(n))return!1}return!0}static parseInt(t){let e=t.pos();for(;t.more()&&t.peek()>=L.CODES[0]&&t.peek()<=L.CODES[9];)t.skip(1);let n=t.from(e);return n.length===0||n.length>1&&n.codePointAt(0)===L.CODES[0]?-1:n.length>8?-2:parseInt(n,10)}static isCharClass(t){return t.op===w.Op.LITERAL&&t.runes.length===1||t.op===w.Op.CHAR_CLASS||t.op===w.Op.ANY_CHAR_NOT_NL||t.op===w.Op.ANY_CHAR}static matchRune(t,e){switch(t.op){case w.Op.LITERAL:return t.runes.length===1&&t.runes[0]===e;case w.Op.CHAR_CLASS:for(let n=0;n<t.runes.length;n+=2)if(t.runes[n]<=e&&e<=t.runes[n+1])return!0;return!1;case w.Op.ANY_CHAR_NOT_NL:return e!==L.CODES[`
`];case w.Op.ANY_CHAR:return!0}return!1}static mergeCharClass(t,e){switch(t.op){case w.Op.ANY_CHAR:break;case w.Op.ANY_CHAR_NOT_NL:H.matchRune(e,L.CODES[`
`])&&(t.op=w.Op.ANY_CHAR);break;case w.Op.CHAR_CLASS:{let n=new Yn(Array.isArray(t.runes)?t.runes:Array.from(t.runes));e.op===w.Op.LITERAL?n.appendLiteral(e.runes[0],e.flags):n.appendClass(e.runes),t.runes=n.toGrowableArray();break}case w.Op.LITERAL:if(e.runes[0]===t.runes[0]&&e.flags===t.flags)break;t.op=w.Op.CHAR_CLASS,t.runes=new Yn().appendLiteral(t.runes[0],t.flags).appendLiteral(e.runes[0],e.flags).toGrowableArray()}}static parseEscape(t){let e=t.pos();if(t.skip(1),!t.more())throw new mt(H.ERR_TRAILING_BACKSLASH);let n=t.pop();t:switch(n){case L.CODES[1]:case L.CODES[2]:case L.CODES[3]:case L.CODES[4]:case L.CODES[5]:case L.CODES[6]:case L.CODES[7]:if(!t.more()||t.peek()<L.CODES[0]||t.peek()>L.CODES[7])break;case L.CODES[0]:{let s=n-L.CODES[0];for(let i=1;i<3&&!(!t.more()||t.peek()<L.CODES[0]||t.peek()>L.CODES[7]);i++)s=s*8+t.peek()-L.CODES[0],t.skip(1);return s}case L.CODES.x:{if(!t.more())break;if(n=t.pop(),n===L.CODES["{"]){let o=0,u=0;for(;;){if(!t.more())break t;if(n=t.pop(),n===L.CODES["}"])break;let B=q.unhex(n);if(B<0||(u=u*16+B,u>z.MAX_RUNE))break t;o++}if(o===0)break t;return u}let s=q.unhex(n);if(!t.more())break;n=t.pop();let i=q.unhex(n);if(s<0||i<0)break;return s*16+i}case L.CODES.a:return L.CODES["\x07"];case L.CODES.f:return L.CODES["\f"];case L.CODES.n:return L.CODES[`
`];case L.CODES.r:return L.CODES["\r"];case L.CODES.t:return L.CODES["	"];case L.CODES.v:return L.CODES["\v"];default:if(n<=z.MAX_ASCII&&!q.isalnum(n))return n}throw new mt(H.ERR_INVALID_ESCAPE,t.from(e))}static parseClassChar(t,e){if(!t.more())throw new mt(H.ERR_MISSING_BRACKET,t.from(e));return t.lookingAt("\\")?H.parseEscape(t):t.pop()}static hasCapture(t){if(t===null)return!1;if(t.op===w.Op.CAPTURE)return!0;if(t.subs){for(let e of t.subs)if(H.hasCapture(e))return!0}return!1}constructor(t,e=0){this.wholeRegexp=t,this.flags=e,this.numCap=0,this.namedGroups=Object.create(null),this.stack=[],this.free=null,this.numRegexp=0,this.numRunes=0,this.repeats=0,this.height=null,this.size=null,this.nlb=0}newRegexp(t){let e=this.free;return e!==null&&e.subs!==null&&e.subs.length>0?(this.free=e.subs[0],e.reinit(),e.op=t):(e=new w(t),this.numRegexp+=1),e}reuse(t){this.height!==null&&this.height.has(t)&&this.height.delete(t),t.subs!==null&&t.subs.length>0&&(t.subs[0]=this.free),this.free=t}checkLimits(t){if(this.numRunes>H.MAX_RUNES)throw new mt(H.ERR_LARGE);this.checkSize(t),this.checkHeight(t)}checkSize(t){if(this.size===null){if(this.repeats===0&&(this.repeats=1),t.op===w.Op.REPEAT){let e=t.max;e===-1&&(e=t.min),e<=0&&(e=1),e>Math.floor(H.MAX_SIZE/this.repeats)?this.repeats=H.MAX_SIZE:this.repeats*=e}if(this.numRegexp<Math.floor(H.MAX_SIZE/this.repeats))return;this.size=new Map;for(let e of this.stack)this.checkSize(e)}if(this.calcSize(t,!0)>H.MAX_SIZE)throw new mt(H.ERR_LARGE)}calcSize(t,e=!1){if(!e&&this.size!==null&&this.size.has(t))return this.size.get(t);let n=0;switch(t.op){case w.Op.LITERAL:n=t.runes.length;break;case w.Op.PLB:case w.Op.NLB:case w.Op.CAPTURE:case w.Op.STAR:n=2+this.calcSize(t.subs[0]);break;case w.Op.PLUS:case w.Op.QUEST:n=1+this.calcSize(t.subs[0]);break;case w.Op.CONCAT:for(let s of t.subs)n=n+this.calcSize(s);break;case w.Op.ALTERNATE:for(let s of t.subs)n=n+this.calcSize(s);t.subs.length>1&&(n=n+t.subs.length-1);break;case w.Op.REPEAT:{let s=this.calcSize(t.subs[0]);if(t.max===-1){t.min===0?n=2+s:n=1+t.min*s;break}n=t.max*s+(t.max-t.min);break}}return n=Math.max(1,n),this.size===null&&(this.size=new Map),this.size.set(t,n),n}checkHeight(t){if(!(this.numRegexp<H.MAX_HEIGHT)){if(this.height===null){this.height=new Map;for(let e of this.stack)this.checkHeight(e)}if(this.calcHeight(t,!0)>H.MAX_HEIGHT)throw new mt(H.ERR_NESTING_DEPTH)}}calcHeight(t,e=!1){if(!e&&this.height!==null&&this.height.has(t))return this.height.get(t);let n=1;for(let s of t.subs){let i=this.calcHeight(s);n<1+i&&(n=1+i)}return this.height===null&&(this.height=new Map),this.height.set(t,n),n}pop(){return this.stack.pop()}popToPseudo(){let t=this.stack.length,e=t;for(;e>0&&!w.isPseudoOp(this.stack[e-1].op);)e--;return this.stack.splice(e,t-e)}push(t){if(this.numRunes+=t.runes.length,t.op===w.Op.CHAR_CLASS&&t.runes.length===2&&t.runes[0]===t.runes[1]){if(this.maybeConcat(t.runes[0],this.flags&~P.FOLD_CASE))return null;t.op=w.Op.LITERAL,t.runes=[t.runes[0]],t.flags=this.flags&~P.FOLD_CASE}else if(t.op===w.Op.CHAR_CLASS&&t.runes.length===4&&t.runes[0]===t.runes[1]&&t.runes[2]===t.runes[3]&&z.simpleFold(t.runes[0])===t.runes[2]&&z.simpleFold(t.runes[2])===t.runes[0]||t.op===w.Op.CHAR_CLASS&&t.runes.length===2&&t.runes[0]+1===t.runes[1]&&z.simpleFold(t.runes[0])===t.runes[1]&&z.simpleFold(t.runes[1])===t.runes[0]){if(this.maybeConcat(t.runes[0],this.flags|P.FOLD_CASE))return null;t.op=w.Op.LITERAL,t.runes=[t.runes[0]],t.flags=this.flags|P.FOLD_CASE}else this.maybeConcat(-1,0);return this.stack.push(t),this.checkLimits(t),t}maybeConcat(t,e){let n=this.stack.length;if(n<2)return!1;let s=this.stack[n-1],i=this.stack[n-2];if(s.op!==w.Op.LITERAL||i.op!==w.Op.LITERAL||(s.flags&P.FOLD_CASE)!==(i.flags&P.FOLD_CASE))return!1;Array.isArray(i.runes)||(i.runes=Array.from(i.runes));for(let o=0;o<s.runes.length;o++)i.runes.push(s.runes[o]);return t>=0?(s.runes=[t],s.flags=e,!0):(this.pop(),this.reuse(s),!1)}newLiteral(t,e){let n=this.newRegexp(w.Op.LITERAL);return n.flags=e,(e&P.FOLD_CASE)!==0&&(t=H.minFoldRune(t)),n.runes=[t],n}literal(t){this.push(this.newLiteral(t,this.flags))}op(t){let e=this.newRegexp(t);return e.flags=this.flags,this.push(e)}repeat(t,e,n,s,i,o){let u=this.flags;if((u&P.PERL_X)!==0&&(i.more()&&i.lookingAt("?")&&(i.skip(1),u^=P.NON_GREEDY),o!==-1))throw new mt(H.ERR_INVALID_REPEAT_OP,i.from(o));let B=this.stack.length;if(B===0)throw new mt(H.ERR_MISSING_REPEAT_ARGUMENT,i.from(s));let l=this.stack[B-1];if(w.isPseudoOp(l.op))throw new mt(H.ERR_MISSING_REPEAT_ARGUMENT,i.from(s));let f=this.newRegexp(t);if(f.min=e,f.max=n,f.flags=u,f.subs=[l],this.stack[B-1]=f,this.checkLimits(f),t===w.Op.REPEAT&&(e>=2||n>=2)&&!this.repeatIsValid(f,1e3))throw new mt(H.ERR_INVALID_REPEAT_SIZE,i.from(s))}repeatIsValid(t,e){if(t.op===w.Op.REPEAT){let n=t.max;if(n===0)return!0;if(n<0&&(n=t.min),n>e)return!1;n>0&&(e=Math.trunc(e/n))}for(let n of t.subs)if(!this.repeatIsValid(n,e))return!1;return!0}concat(){this.maybeConcat(-1,0);let t=this.popToPseudo();return t.length===0?this.push(this.newRegexp(w.Op.EMPTY_MATCH)):this.push(this.collapse(t,w.Op.CONCAT))}alternate(){let t=this.popToPseudo();return t.length>0&&this.cleanAlt(t[t.length-1]),t.length===0?this.push(this.newRegexp(w.Op.NO_MATCH)):this.push(this.collapse(t,w.Op.ALTERNATE))}cleanAlt(t){t.op===w.Op.CHAR_CLASS&&(t.runes=new Yn(Array.from(t.runes)).cleanClass().toArray(),t.runes.length===2&&t.runes[0]===0&&t.runes[1]===z.MAX_RUNE?(t.runes=new Int32Array(0),t.op=w.Op.ANY_CHAR):t.runes.length===4&&t.runes[0]===0&&t.runes[1]===L.CODES[`
`]-1&&t.runes[2]===L.CODES[`
`]+1&&t.runes[3]===z.MAX_RUNE&&(t.runes=new Int32Array(0),t.op=w.Op.ANY_CHAR_NOT_NL))}collapse(t,e){if(t.length===1)return t[0];let n=0;for(let u of t)n+=u.op===e?u.subs.length:1;let s=new Array(n).fill(null),i=0;for(let u of t)if(u.op===e){for(let B=0;B<u.subs.length;B++)s[i++]=u.subs[B];this.reuse(u)}else s[i++]=u;let o=this.newRegexp(e);if(o.subs=s,e===w.Op.ALTERNATE&&(o.subs=this.factor(o.subs),o.subs.length===1)){let u=o;o=o.subs[0],this.reuse(u)}return o}factor(t){if(t.length<2)return t;let e=0,n=t.length,s=0,i=null,o=0,u=0,B=0;for(let f=0;f<=n;f++){let d=null,_=0,b=0;if(f<n){let p=t[e+f];if(p.op===w.Op.CONCAT&&p.subs.length>0&&(p=p.subs[0]),p.op===w.Op.LITERAL&&(d=p.runes,_=p.runes.length,b=p.flags&P.FOLD_CASE),b===u){let O=0;for(;O<o&&O<_&&i[O]===d[O];)O++;if(O>0){o=O;continue}}}if(f!==B)if(f===B+1)t[s++]=t[e+B];else{let p=this.newRegexp(w.Op.LITERAL);p.flags=u,p.runes=i.slice(0,o);for(let J=B;J<f;J++)t[e+J]=this.removeLeadingString(t[e+J],o),this.checkLimits(t[e+J]);let O=this.collapse(t.slice(e+B,e+f),w.Op.ALTERNATE),V=this.newRegexp(w.Op.CONCAT);V.subs=[p,O],t[s++]=V}B=f,i=d,o=_,u=b}n=s,e=0,B=0,s=0;let l=null;for(let f=0;f<=n;f++){let d=null;if(!(f<n&&(d=H.leadingRegexp(t[e+f]),l!==null&&l.equals(d)&&(H.isCharClass(l)||l.op===w.Op.REPEAT&&l.min===l.max&&H.isCharClass(l.subs[0]))))){if(f!==B)if(f===B+1)t[s++]=t[e+B];else{let _=l;for(let O=B;O<f;O++){let V=O!==B;t[e+O]=this.removeLeadingRegexp(t[e+O],V),this.checkLimits(t[e+O])}let b=this.collapse(t.slice(e+B,e+f),w.Op.ALTERNATE),p=this.newRegexp(w.Op.CONCAT);p.subs=[_,b],t[s++]=p}B=f,l=d}}n=s,e=0,B=0,s=0;for(let f=0;f<=n;f++)if(!(f<n&&H.isCharClass(t[e+f]))){if(f!==B)if(f===B+1)t[s++]=t[e+B];else{let d=B;for(let b=B+1;b<f;b++){let p=t[e+d],O=t[e+b];(p.op<O.op||p.op===O.op&&(p.runes!==null?p.runes.length:0)<(O.runes!==null?O.runes.length:0))&&(d=b)}let _=t[e+B];t[e+B]=t[e+d],t[e+d]=_;for(let b=B+1;b<f;b++)H.mergeCharClass(t[e+B],t[e+b]),this.reuse(t[e+b]);this.cleanAlt(t[e+B]),t[s++]=t[e+B]}f<n&&(t[s++]=t[e+f]),B=f+1}n=s,e=0,B=0,s=0;for(let f=0;f<n;++f)f+1<n&&t[e+f].op===w.Op.EMPTY_MATCH&&t[e+f+1].op===w.Op.EMPTY_MATCH||(t[s++]=t[e+f]);return n=s,e=0,t.slice(e,n)}removeLeadingString(t,e){if(t.op===w.Op.CONCAT&&t.subs.length>0){let n=this.removeLeadingString(t.subs[0],e);if(t.subs[0]=n,n.op===w.Op.EMPTY_MATCH)switch(this.reuse(n),t.subs.length){case 0:case 1:t.op=w.Op.EMPTY_MATCH,t.subs=w.emptySubs();break;case 2:{let s=t;t=t.subs[1],this.reuse(s);break}default:t.subs=t.subs.slice(1,t.subs.length)}return t}return t.op===w.Op.LITERAL&&(t.runes=t.runes.slice(e,t.runes.length),t.runes.length===0&&(t.op=w.Op.EMPTY_MATCH)),t}removeLeadingRegexp(t,e){if(t.op===w.Op.CONCAT&&t.subs.length>0){switch(e&&this.reuse(t.subs[0]),t.subs=t.subs.slice(1,t.subs.length),t.subs.length){case 0:t.op=w.Op.EMPTY_MATCH,t.subs=w.emptySubs();break;case 1:{let n=t;t=t.subs[0],this.reuse(n);break}}return t}return e&&this.reuse(t),this.newRegexp(w.Op.EMPTY_MATCH)}parseInternal(){if((this.flags&P.LITERAL)!==0)return H.literalRegexp(this.wholeRegexp,this.flags);let t=-1,e=-1,n=-1,s=new n_(this.wholeRegexp);for(;s.more();){let i=-1;t:switch(s.peek()){case L.CODES["("]:if((this.flags&P.LOOKBEHIND)!==0){if(s.lookingAt("(?<=")){this.parsePosLookBehind(),s.skip(4);break}if(s.lookingAt("(?<!")){this.parseNegLookBehind(),s.skip(4);break}}if((this.flags&P.PERL_X)!==0&&s.lookingAt("(?")){this.parsePerlFlags(s);break}this.op(w.Op.LEFT_PAREN).cap=++this.numCap,s.skip(1);break;case L.CODES["|"]:this.parseVerticalBar(),s.skip(1);break;case L.CODES[")"]:this.parseRightParen(),s.skip(1);break;case L.CODES["^"]:(this.flags&P.ONE_LINE)!==0?this.op(w.Op.BEGIN_TEXT):this.op(w.Op.BEGIN_LINE),s.skip(1);break;case L.CODES.$:(this.flags&P.ONE_LINE)!==0?this.op(w.Op.END_TEXT).flags|=P.WAS_DOLLAR:this.op(w.Op.END_LINE),s.skip(1);break;case L.CODES["."]:(this.flags&P.DOT_NL)!==0?this.op(w.Op.ANY_CHAR):this.op(w.Op.ANY_CHAR_NOT_NL),s.skip(1);break;case L.CODES["["]:this.parseClass(s);break;case L.CODES["*"]:case L.CODES["+"]:case L.CODES["?"]:{i=s.pos();let o=null;switch(s.pop()){case L.CODES["*"]:o=w.Op.STAR;break;case L.CODES["+"]:o=w.Op.PLUS;break;case L.CODES["?"]:o=w.Op.QUEST}this.repeat(o,e,n,i,s,t);break}case L.CODES["{"]:{let o=s.pos(),u=H.parseRepeat(s);if(u<0){s.rewindTo(o),this.literal(s.pop());break}i=o,e=u>>16,n=(u&z.MAX_BMP)<<16>>16,this.repeat(w.Op.REPEAT,e,n,i,s,t);break}case L.CODES["\\"]:{let o=s.pos();if(s.skip(1),(this.flags&P.PERL_X)!==0&&s.more())switch(s.pop()){case L.CODES.A:this.op(w.Op.BEGIN_TEXT);break t;case L.CODES.b:this.op(w.Op.WORD_BOUNDARY);break t;case L.CODES.B:this.op(w.Op.NO_WORD_BOUNDARY);break t;case L.CODES.C:throw new mt(H.ERR_INVALID_ESCAPE,"\\C");case L.CODES.Q:{let l=s.rest(),f=l.indexOf("\\E");f>=0?(l=l.substring(0,f),s.skipString(l),s.skipString("\\E")):s.skipString(l);let d=0;for(;d<l.length;){let _=l.codePointAt(d);this.literal(_),d+=q.charCount(_)}break t}case L.CODES.z:this.op(w.Op.END_TEXT);break t;default:s.rewindTo(o)}else s.rewindTo(o);let u=this.newRegexp(w.Op.CHAR_CLASS);if(u.flags=this.flags,s.lookingAt("\\p")||s.lookingAt("\\P")){let l=new Yn;if(this.parseUnicodeClass(s,l)){u.runes=l.toArray(),this.push(u);break t}}let B=new Yn;if(this.parsePerlClassEscape(s,B)){u.runes=B.toArray(),this.push(u);break t}s.rewindTo(o),this.reuse(u),this.literal(H.parseEscape(s));break}default:this.literal(s.pop())}t=i}if(this.concat(),this.swapVerticalBar()&&this.pop(),this.alternate(),this.stack.length!==1)throw new mt(H.ERR_MISSING_PAREN,this.wholeRegexp);return this.stack[0].namedGroups=this.namedGroups,this.stack[0]}parsePerlFlags(t){let e=t.pos(),n=t.rest();if(n.startsWith("(?P<")||n.startsWith("(?<")){let u=n.charAt(2)==="P"?4:3,B=n.indexOf(">");if(B<0)throw new mt(H.ERR_INVALID_NAMED_CAPTURE,n);let l=n.substring(u,B);if(t.skipString(l),t.skip(u+1),!H.isValidCaptureName(l))throw new mt(H.ERR_INVALID_NAMED_CAPTURE,n.substring(0,B+1));let f=this.op(w.Op.LEFT_PAREN);if(f.cap=++this.numCap,this.namedGroups[l])throw new mt(H.ERR_DUPLICATE_NAMED_CAPTURE,l);this.namedGroups[l]=this.numCap,f.name=l;return}t.skip(2);let s=this.flags,i=1,o=!1;t:for(;t.more();){let u=t.pop();switch(u){case L.CODES.i:s|=P.FOLD_CASE,o=!0;break;case L.CODES.m:s&=~P.ONE_LINE,o=!0;break;case L.CODES.s:s|=P.DOT_NL,o=!0;break;case L.CODES.U:s|=P.NON_GREEDY,o=!0;break;case L.CODES["-"]:if(i<0)break t;i=-1,s=~s,o=!1;break;case L.CODES[":"]:case L.CODES[")"]:if(i<0){if(!o)break t;s=~s}u===L.CODES[":"]&&this.op(w.Op.LEFT_PAREN),this.flags=s;return;default:break t}}throw new mt(H.ERR_INVALID_PERL_OP,t.from(e))}parsePosLookBehind(){let t=this.newRegexp(w.Op.LEFT_PAREN);return t.flags=this.flags,t.lb=++this.nlb,this.push(t)}parseNegLookBehind(){let t=this.newRegexp(w.Op.LEFT_PAREN);return t.flags=this.flags,t.lb=-++this.nlb,this.push(t)}parseVerticalBar(){this.concat(),this.swapVerticalBar()||this.op(w.Op.VERTICAL_BAR)}swapVerticalBar(){let t=this.stack.length;if(t>=3&&this.stack[t-2].op===w.Op.VERTICAL_BAR&&H.isCharClass(this.stack[t-1])&&H.isCharClass(this.stack[t-3])){let e=this.stack[t-1],n=this.stack[t-3];if(e.op>n.op){let s=n;n=e,e=s,this.stack[t-3]=n}return H.mergeCharClass(n,e),this.reuse(e),this.pop(),!0}if(t>=2){let e=this.stack[t-1],n=this.stack[t-2];if(n.op===w.Op.VERTICAL_BAR)return t>=3&&this.cleanAlt(this.stack[t-3]),this.stack[t-2]=e,this.stack[t-1]=n,!0}return!1}parseRightParen(){if(this.concat(),this.swapVerticalBar()&&this.pop(),this.alternate(),this.stack.length<2)throw new mt(H.ERR_UNEXPECTED_PAREN,this.wholeRegexp);let t=this.pop(),e=this.pop();if(e.op!==w.Op.LEFT_PAREN)throw new mt(H.ERR_UNEXPECTED_PAREN,this.wholeRegexp);if(this.flags=e.flags,e.lb!==0){if(H.hasCapture(t))throw new mt(H.ERR_INVALID_CAPTURE_IN_LOOKBEHIND,this.wholeRegexp);e.lb>0?e.op=w.Op.PLB:e.op=w.Op.NLB,e.subs=[t],this.push(e);return}e.cap===0?this.push(t):(e.op=w.Op.CAPTURE,e.subs=[t],this.push(e))}parsePerlClassEscape(t,e){let n=t.pos();if((this.flags&P.PERL_X)===0||!t.more()||t.pop()!==L.CODES["\\"]||!t.more())return!1;t.pop();let s=t.from(n),i=Td.has(s)?Td.get(s):null;return i===null?!1:(e.appendGroup(i,(this.flags&P.FOLD_CASE)!==0),!0)}parseNamedClass(t,e){let n=t.rest(),s=n.indexOf(":]");if(s<0)return!1;let i=n.substring(0,s+2);t.skipString(i);let o=Gd.has(i)?Gd.get(i):null;if(o===null)throw new mt(H.ERR_INVALID_CHAR_RANGE,i);return e.appendGroup(o,(this.flags&P.FOLD_CASE)!==0),!0}parseUnicodeClass(t,e){let n=t.pos();if((this.flags&P.UNICODE_GROUPS)===0||!t.lookingAt("\\p")&&!t.lookingAt("\\P"))return!1;t.skip(1);let s=1,i=t.pop();if(i===L.CODES.P&&(s=-1),!t.more())throw t.rewindTo(n),new mt(H.ERR_INVALID_CHAR_RANGE,t.rest());i=t.pop();let o;if(i!==L.CODES["{"])o=q.runeToString(i);else{let f=t.rest(),d=f.indexOf("}");if(d<0)throw t.rewindTo(n),new mt(H.ERR_INVALID_CHAR_RANGE,t.rest());o=f.substring(0,d),t.skipString(o),t.skip(1)}o.length!==0&&o.codePointAt(0)===L.CODES["^"]&&(s=0-s,o=o.substring(1));let u=H.unicodeTable(o);if(u===null)throw new mt(H.ERR_INVALID_CHAR_RANGE,t.from(n));u.sign<0&&(s=0-s);let B=u.tab,l=u.fold;if((this.flags&P.FOLD_CASE)===0||l===null)e.appendTableWithSign(B,s);else{let f=new Yn().appendTable(B).appendTable(l).cleanClass().toArray();e.appendClassWithSign(Array.from(f),s)}return!0}parseClass(t){let e=t.pos();t.skip(1);let n=this.newRegexp(w.Op.CHAR_CLASS);n.flags=this.flags;let s=new Yn,i=1;t.more()&&t.lookingAt("^")&&(i=-1,t.skip(1),(this.flags&P.CLASS_NL)===0&&s.appendRange(L.CODES[`
`],L.CODES[`
`]));let o=!0;for(;!t.more()||t.peek()!==L.CODES["]"]||o;){if(t.more()&&t.lookingAt("-")&&(this.flags&P.PERL_X)===0&&!o){let f=t.rest();if(f==="-"||!f.startsWith("-]"))throw t.rewindTo(e),new mt(H.ERR_INVALID_CHAR_RANGE,t.rest())}o=!1;let u=t.pos();if(t.lookingAt("[:")){if(this.parseNamedClass(t,s))continue;t.rewindTo(u)}if(this.parseUnicodeClass(t,s)||this.parsePerlClassEscape(t,s))continue;t.rewindTo(u);let B=H.parseClassChar(t,e),l=B;if(t.more()&&t.lookingAt("-")){if(t.skip(1),t.more()&&t.lookingAt("]"))t.skip(-1);else if(l=H.parseClassChar(t,e),l<B)throw new mt(H.ERR_INVALID_CHAR_RANGE,t.from(u))}(this.flags&P.FOLD_CASE)===0?s.appendRange(B,l):s.appendFoldedRange(B,l)}t.skip(1),s.cleanClass(),i<0&&s.negateClass(),n.runes=s.toArray(),this.push(n)}},M(H,"ERR_INTERNAL_ERROR","regexp/syntax: internal error"),M(H,"ERR_INVALID_CHAR_RANGE","invalid character class range"),M(H,"ERR_INVALID_ESCAPE","invalid escape sequence"),M(H,"ERR_INVALID_NAMED_CAPTURE","invalid named capture"),M(H,"ERR_INVALID_PERL_OP","invalid or unsupported Perl syntax"),M(H,"ERR_INVALID_REPEAT_OP","invalid nested repetition operator"),M(H,"ERR_INVALID_REPEAT_SIZE","invalid repeat count"),M(H,"ERR_MISSING_BRACKET","missing closing ]"),M(H,"ERR_MISSING_PAREN","missing closing )"),M(H,"ERR_MISSING_REPEAT_ARGUMENT","missing argument to repetition operator"),M(H,"ERR_TRAILING_BACKSLASH","trailing backslash at end of expression"),M(H,"ERR_DUPLICATE_NAMED_CAPTURE","duplicate capture group name"),M(H,"ERR_UNEXPECTED_PAREN","unexpected )"),M(H,"ERR_NESTING_DEPTH","expression nests too deeply"),M(H,"ERR_LARGE","expression too large"),M(H,"ERR_INVALID_CAPTURE_IN_LOOKBEHIND","invalid capture in lookbehind"),M(H,"MAX_HEIGHT",1e3),M(H,"MAX_SIZE",1398101),M(H,"MAX_RUNES",33554432),M(H,"ANY_TABLE",new g(new Uint32Array([0,z.MAX_RUNE,1]))),M(H,"ASCII_TABLE",new g(new Uint32Array([0,127,1]))),M(H,"ASCII_FOLD_TABLE",new g(new Uint32Array([0,127,1,383,383,1,8490,8490,1]))),H),r_=class Xn{static initTest(t){let e=Xn.compile(t),n=new Xn(e.expr,e.prog,e.numSubexp,e.longest);return n.cond=e.cond,n.prefix=e.prefix,n.prefixUTF8=e.prefixUTF8,n.prefixComplete=e.prefixComplete,n.prefixRune=e.prefixRune,n.prefilter=e.prefilter,n.namedGroups=e.namedGroups,n}static compile(t){return Xn.compileImpl(t,P.PERL,!1)}static compilePOSIX(t){return Xn.compileImpl(t,P.POSIX,!0)}static compileImpl(t,e,n){let s=Ws.parse(t,e),i=s.maxCap(),o=s.namedGroups;s=tC.simplify(s);let u=ZE.build(s),B=Zd.compileRegexp(s),l=new Xn(t,B,i,n);l.prefilter=u.type===ot.Type.NONE?null:u;let[f,d]=B.prefix();return l.prefixComplete=f,l.prefix=d,l.prefixUTF8=q.stringToUtf8ByteArray(l.prefix),l.prefix.length>0&&(l.prefixRune=l.prefix.codePointAt(0)),l.namedGroups=o,l}static match(t,e){return Xn.compile(t).match(e)}constructor(t,e,n=0,s=0){this.expr=t,this.prog=e,this.numSubexp=n,this.longest=s,this.cond=e.startCond(),this.prefix=null,this.prefixUTF8=null,this.prefixComplete=!1,this.prefixRune=0,this.namedGroups=Object.create(null),this.machinePool=[],this.lazyDFA=null,this.onepass=Ed.compile(this.prog),this.prefilter=null}get dfa(){return this.lazyDFA===null&&(this.lazyDFA=new Wu(this.prog)),this.lazyDFA}matchPrefixComplete(t,e,n,s){if((n===P.ANCHOR_START||n===P.ANCHOR_BOTH)&&e!==0)return null;let i=-1,o=-1,u=t.prefixLength(this);if(n===P.UNANCHORED){let B=t.index(this,e);if(B<0)return null;i=e+B,o=i+u}else if(n===P.ANCHOR_BOTH){if(t.endPos()!==u||t.index(this,0)!==0)return null;i=0,o=u}else if(n===P.ANCHOR_START){if(t.index(this,0)!==0)return null;i=0,o=u}if(i<0)return null;if(s>0){let B=new Int32Array(s).fill(-1);return B[0]=i,B[1]=o,Array.from(B)}return[]}createLookbehindState(){return this.prog.numLb>0?new UE(this.prog):null}executeEngine(t,e,n,s,i=null){if(this.prefixComplete&&(s===0||this.numSubexp===0))return this.matchPrefixComplete(t,e,n,s);if(this.prefilter!==null&&n===P.UNANCHORED&&!this.prefilter.eval(t,e))return null;if(this.onepass!==null)return Ed.execute(this,t,e,n,s);if(s>0)return this.prog.numLb===0&&t.endPos()<=go.maxBitStateLen(this.prog)?go.execute(this,t,e,n,s):this.doExecuteNFA(t,e,n,s,i);if(this.prog.numLb===0){let o=this.dfa.match(t,e,n);if(o!==null)return o?[]:null;if(t.endPos()<=go.maxBitStateLen(this.prog))return go.execute(this,t,e,n,s)}return this.doExecuteNFA(t,e,n,s,i)}numberOfCapturingGroups(){return this.numSubexp}numberOfInstructions(){return this.prog.numInst()}get(){return this.machinePool.length>0?this.machinePool.pop():null}reset(){this.machinePool.length=0}put(t){this.machinePool.push(t)}toString(){return this.expr}doExecuteNFA(t,e,n,s,i=null){let o=this.get();o||(o=$d.fromRE2(this)),o.init(s);let u=o.match(t,e,n,i)?o.submatches():null;return this.put(o),u}match(t){return this.executeEngine(yt.fromUTF16(t),0,P.UNANCHORED,0)!==null}matchWithGroup(t,e,n,s,i,o=null){return t instanceof nr||(q.isByteArray(t)?t=Zn.utf8(t):t=Zn.utf16(t)),this.matchMachineInput(t,e,n,s,i,o)}matchMachineInput(t,e,n,s,i,o=null){if(e>n)return[!1,null];let u=t.isUTF16Encoding()?yt.fromUTF16(t.asCharSequence(),0,n):yt.fromUTF8(t.asBytes(),0,n),B=this.executeEngine(u,e,s,2*i,o);return B===null?[!1,null]:[!0,B]}matchUTF8(t){return this.executeEngine(yt.fromUTF8(t),0,P.UNANCHORED,0)!==null}replaceAll(t,e){return this.replaceAllFunc(t,()=>e,2*t.length+1)}replaceFirst(t,e){return this.replaceAllFunc(t,()=>e,1)}replaceAllFunc(t,e,n){let s=0,i=0,o="",u=yt.fromUTF16(t),B=this.createLookbehindState(),l=0;for(;i<=t.length;){let f=this.executeEngine(u,i,P.UNANCHORED,2,B);if(f===null||f.length===0)break;o+=t.substring(s,f[0]),(f[1]>s||f[0]===0)&&(o+=e(t.substring(f[0],f[1])),l++),s=f[1];let d=u.step(i)&7;if(i+d>f[1]?i+=d:i+1>f[1]?i++:i=f[1],l>=n)break}return o+=t.substring(s),o}pad(t){if(t===null)return null;let e=(1+this.numSubexp)*2;if(t.length<e){let n=new Array(e).fill(-1);for(let s=0;s<t.length;s++)n[s]=t[s];t=n}return t}allMatches(t,e,n=s=>s){let s=[],i=t.endPos();e<0&&(e=i+1);let o=0,u=0,B=-1,l=this.createLookbehindState();for(;u<e&&o<=i;){let f=this.executeEngine(t,o,P.UNANCHORED,this.prog.numCap,l);if(f===null||f.length===0)break;let d=!0;if(f[1]===o){f[0]===B&&(d=!1);let _=t.step(o);_<0?o=i+1:o+=_&7}else o=f[1];B=f[1],d&&(s.push(n(this.pad(f))),u++)}return s}findUTF8(t){let e=this.executeEngine(yt.fromUTF8(t),0,P.UNANCHORED,2);return e===null?null:t.slice(e[0],e[1])}findUTF8Index(t){let e=this.executeEngine(yt.fromUTF8(t),0,P.UNANCHORED,2);return e===null?null:e.slice(0,2)}find(t){let e=this.executeEngine(yt.fromUTF16(t),0,P.UNANCHORED,2);return e===null?"":t.substring(e[0],e[1])}findIndex(t){return this.executeEngine(yt.fromUTF16(t),0,P.UNANCHORED,2)}findUTF8Submatch(t){let e=this.executeEngine(yt.fromUTF8(t),0,P.UNANCHORED,this.prog.numCap);if(e===null)return null;let n=new Array(1+this.numSubexp).fill(null);for(let s=0;s<n.length;s++)2*s<e.length&&e[2*s]>=0&&(n[s]=t.slice(e[2*s],e[2*s+1]));return n}findUTF8SubmatchIndex(t){return this.pad(this.executeEngine(yt.fromUTF8(t),0,P.UNANCHORED,this.prog.numCap))}findSubmatch(t){let e=this.executeEngine(yt.fromUTF16(t),0,P.UNANCHORED,this.prog.numCap);if(e===null)return null;let n=new Array(1+this.numSubexp).fill(null);for(let s=0;s<n.length;s++)2*s<e.length&&e[2*s]>=0&&(n[s]=t.substring(e[2*s],e[2*s+1]));return n}findSubmatchIndex(t){return this.pad(this.executeEngine(yt.fromUTF16(t),0,P.UNANCHORED,this.prog.numCap))}findAllUTF8(t,e){let n=this.allMatches(yt.fromUTF8(t),e,s=>t.slice(s[0],s[1]));return n.length===0?null:n}findAllUTF8Index(t,e){let n=this.allMatches(yt.fromUTF8(t),e,s=>s.slice(0,2));return n.length===0?null:n}findAll(t,e){let n=this.allMatches(yt.fromUTF16(t),e,s=>t.substring(s[0],s[1]));return n.length===0?null:n}findAllIndex(t,e){let n=this.allMatches(yt.fromUTF16(t),e,s=>s.slice(0,2));return n.length===0?null:n}findAllUTF8Submatch(t,e){let n=this.allMatches(yt.fromUTF8(t),e,s=>{let i=new Array(s.length/2|0).fill(null);for(let o=0;o<i.length;o++)s[2*o]>=0&&(i[o]=t.slice(s[2*o],s[2*o+1]));return i});return n.length===0?null:n}findAllUTF8SubmatchIndex(t,e){let n=this.allMatches(yt.fromUTF8(t),e);return n.length===0?null:n}findAllSubmatch(t,e){let n=this.allMatches(yt.fromUTF16(t),e,s=>{let i=new Array(s.length/2|0).fill(null);for(let o=0;o<i.length;o++)s[2*o]>=0&&(i[o]=t.substring(s[2*o],s[2*o+1]));return i});return n.length===0?null:n}findAllSubmatchIndex(t,e){let n=this.allMatches(yt.fromUTF16(t),e);return n.length===0?null:n}},Be,yw=(Be=class{constructor(t=Be.UNANCHORED,e=0,n=8388608){if(![Be.UNANCHORED,Be.ANCHOR_START,Be.ANCHOR_BOTH].includes(t))throw new Kd("The anchor should be RE2Set.UNANCHORED, RE2Set.ANCHOR_START or RE2Set.ANCHOR_BOTH");q.checkFlags(e),this.anchor=t,this.jsFlags=e,this.maxMem=n;let s=P.PERL;(e&$t.DISABLE_UNICODE_GROUPS)!==0&&(s&=~P.UNICODE_GROUPS),(e&$t.LOOKBEHINDS)!==0&&(s|=P.LOOKBEHIND),this.re2Flags=s,this.regexps=[],this.prog=null,this.dfa=null,this.dummyRe2=null}add(t){if(this.prog)throw new Ys("Cannot add patterns after compile");q.checkPattern(t);let e=t;(this.jsFlags&$t.CASE_INSENSITIVE)!==0&&(e=`(?i)${e}`),(this.jsFlags&$t.DOTALL)!==0&&(e=`(?s)${e}`),(this.jsFlags&$t.MULTILINE)!==0&&(e=`(?m)${e}`);let n=Ws.parse(e,this.re2Flags);return this.regexps.push(tC.simplify(n)),this.regexps.length-1}compile(){if(this.prog)return;let t=Zd.compileSet(this.regexps);if(t.numInst()>Ws.MAX_SIZE)throw new Ys(`${Ws.ERR_LARGE}: the set compiles to ${t.numInst()} instructions, more than ${Ws.MAX_SIZE}`);this.prog=t,this.dfa=new Wu(this.prog,this.maxMem),this.dummyRe2={prog:this.prog,cond:this.prog.startCond(),prefix:"",prefixRune:0,longest:!1}}match(t){this.prog||this.compile();let e=q.isByteArray(t)?yt.fromUTF8(t):yt.fromUTF16(t),n=P.UNANCHORED;this.anchor===Be.ANCHOR_START?n=P.ANCHOR_START:this.anchor===Be.ANCHOR_BOTH&&(n=P.ANCHOR_BOTH);let s=this.dfa.matchSet(e,0,n);if(s!==null)return s;let i=$d.fromRE2(this.dummyRe2);return i.init(0),i.matchSet(e,0,n)}},M(Be,"UNANCHORED",P.UNANCHORED),M(Be,"ANCHOR_START",P.ANCHOR_START),M(Be,"ANCHOR_BOTH",P.ANCHOR_BOTH),Be),eC=[[9,13],[32,32],[160,160],[5760,5760],[8192,8202],[8232,8233],[8239,8239],[8287,8287],[12288,12288],[65279,65279]],s_=r=>{let t=[],e=0;for(let[n,s]of r)n>e&&t.push([e,n-1]),e=s+1;return e<=z.MAX_RUNE&&t.push([e,z.MAX_RUNE]),t},_o=r=>`\\x{${r.toString(16).toUpperCase()}}`,nC=r=>r.map(([t,e])=>t===e?_o(t):`${_o(t)}-${_o(e)}`).join(""),Hd=nC(eC),i_=nC(s_(eC)),o_="[^\\n\\r\\x{2028}\\x{2029}]",a_="unsupported named backreference",Ud="unsupported class set syntax of the v flag",u_=class sn{static isHexadecimal(t){return"0"<=t&&t<="9"||"A"<=t&&t<="F"||"a"<=t&&t<="f"}static unicodeEscapeAt(t,e){if(t[e]!=="\\"||t[e+1]!=="u"||e+5>=t.length)return-1;for(let n=e+2;n<e+6;n++)if(!sn.isHexadecimal(t[n]))return-1;return parseInt(t.substring(e+2,e+6),16)}static dotAllInGroup(t,e,n){let s=n,i=!0;for(let o=e;o<t.length;o++){let u=t[o];if(u===":")return s;if(u==="-"&&i)i=!1;else if(u==="s")s=i;else if(u!=="i"&&u!=="m")break}return n}static translate(t){let e="",n=!1,s=!1,i=!1;if(Object.prototype.toString.call(t)==="[object RegExp]"&&(t.ignoreCase&&(e+="i"),t.multiline&&(e+="m"),t.dotAll&&(e+="s"),n=!0,s=t.dotAll===!0,i=t.unicodeSets===!0,t=t.source),typeof t!="string")return t;let o="",u=!1,B=t.length;B===0&&(o="(?:)",u=!0);let l=!1,f=0,d=[],_=!1,b=null,p=0;for(;p<B;){let V=t[p];if(V==="\\"){if(p+1<B)switch(V=t[p+1],V){case"\\":o+="\\\\",p+=2;continue;case"c":if(p+2<B){let $=t[p+2].charCodeAt(0);if($>=65&&$<=90||$>=97&&$<=122){let st=$%32;o+="\\x",o+=(st>>4).toString(16).toUpperCase(),o+=(st&15).toString(16).toUpperCase(),p+=3,u=!0;continue}}o+="c",p+=2,u=!0;continue;case"u":if(p+2<B)if(t[p+2]==="{"){let $=p+3,st=!1,St=!1;for(;$<B;){let gt=t[$];if(gt==="}"){St=!0;break}if(!sn.isHexadecimal(gt))break;st=!0,$++}if(St&&st){o+="\\x",p+=2,u=!0;continue}}else{let $=sn.unicodeEscapeAt(t,p);if($>=0){let st=$>=55296&&$<=56319?sn.unicodeEscapeAt(t,p+6):-1;st>=56320&&st<=57343?(o+=_o(($-55296<<10)+(st-56320)+65536),p+=12):(o+="\\x{"+t.substring(p+2,p+6)+"}",p+=6),u=!0;continue}}o+="u",p+=2,u=!0;continue;case"x":{let $=!1;if(p+2<B&&t[p+2]==="{"){let st=p+3,St=!1,gt=!1;for(;st<B;){let T=t[st];if(T==="}"){gt=!0;break}if(!sn.isHexadecimal(T))break;St=!0,st++}gt&&St&&($=!0)}else p+3<B&&sn.isHexadecimal(t[p+2])&&sn.isHexadecimal(t[p+3])&&($=!0);$?(o+="\\x",p+=2):(o+="x",p+=2,u=!0);continue}case"s":case"S":{l?(o+=V==="s"?Hd:i_,p+=2,t[p]==="-"&&!i&&(o+="\\-",p+=1)):(o+=(V==="s"?"[":"[^")+Hd+"]",p+=2),u=!0;continue}case"k":if(!l&&b===null){let $=t[p+2]==="<"?t.indexOf(">",p+3):-1;b=$<0?"\\k":t.substring(p,$+1)}o+="k",p+=2,u=!0;continue;case"n":case"r":case"t":case"a":case"f":case"v":case"d":case"D":case"w":case"W":case"b":case"B":case"p":case"P":case"A":case"z":case"Q":case"E":case"0":case"1":case"2":case"3":case"4":case"5":case"6":case"7":o+="\\"+V,p+=2;continue;default:{if(V==="q"&&l&&i)throw new mt(Ud,t.substring(f));let $=t.codePointAt(p+1);if($>=48&&$<=57||$>=65&&$<=90||$>=97&&$<=122){let st=q.charCount($);o+=t.substring(p+1,p+1+st),p+=st+1,u=!0}else{o+="\\";let st=q.charCount($);o+=t.substring(p+1,p+1+st),p+=st+1}continue}}}else if(V==="/"){o+="\\/",p+=1,u=!0;continue}else if(V==="."&&!l&&n&&!s){o+=o_,p+=1,u=!0;continue}else{if(l&&i&&(V==="["||(V==="-"||V==="&")&&t[p+1]===V))throw new mt(Ud,t.substring(f));if(l&&V==="-"&&t[p+1]==="\\"&&(t[p+2]==="s"||t[p+2]==="S")){o+="\\-",p+=1,u=!0;continue}else if(V==="["){if(!l&&t[p+1]==="]"){o+="[^\\x00-\\x{10FFFF}]",p+=2,u=!0;continue}if(!l&&t[p+1]==="^"&&t[p+2]==="]"){o+="[\\x00-\\x{10FFFF}]",p+=3,u=!0;continue}l||(f=p),l=!0}else if(V==="]")l=!1;else if(!l&&V==="("){if(d.push(s),t[p+1]==="?"){if(t[p+2]==="<"&&p+3<B&&!"=!>)".includes(t[p+3])){_=!0,o+="(?P<",p+=3,u=!0;continue}s=sn.dotAllInGroup(t,p+2,s)}}else!l&&V===")"&&d.length>0&&(s=d.pop())}let J=t.codePointAt(p),W=q.charCount(J);o+=t.substring(p,p+W),p+=W}if(_&&b!==null)throw new mt(a_,b);let O=u?o:t;return e.length>0?`(?${e})${O}`:O}},qd=(r,t)=>{let e=r.matchArray();return e.index=r.start(0),e.input=t,e.groups=r.namedGroupsObject(),e},Ft,yo=(Ft=class{static quote(t){return q.quoteMeta(t)}static quoteReplacement(t,e=!1){return dd.quoteReplacement(t,e)}static translateRegExp(t){return u_.translate(t)}static compile(t,e=0){q.checkPattern(t),q.checkFlags(e);let n=t;(e&Ft.CASE_INSENSITIVE)!==0&&(n=`(?i)${n}`),(e&Ft.DOTALL)!==0&&(n=`(?s)${n}`),(e&Ft.MULTILINE)!==0&&(n=`(?m)${n}`);let s=P.PERL;(e&Ft.DISABLE_UNICODE_GROUPS)!==0&&(s&=~P.UNICODE_GROUPS),(e&Ft.LOOKBEHINDS)!==0&&(s|=P.LOOKBEHIND);let i=new Ft(t,e);return i.re2Input=r_.compileImpl(n,s,(e&Ft.LONGEST_MATCH)!==0),i}static matches(t,e){return Ft.compile(t).testExact(e)}static initTest(t,e,n){if(t==null)throw new Error("pattern is null");if(n==null)throw new Error("re2 is null");let s=new Ft(t,e);return s.re2Input=n,s}constructor(t,e){this.patternInput=t,this.flagsInput=e,this.re2Input=null}reset(){this.re2Input.reset()}flags(){return this.flagsInput}pattern(){return this.patternInput}re2(){return this.re2Input}matches(t){return this.testExact(t)}matcher(t){return q.isByteArray(t)&&(t=Zn.utf8(t)),new dd(this,t)}test(t){return q.isByteArray(t)?this.re2Input.matchUTF8(t):this.re2Input.match(t)}testExact(t){let e=q.isByteArray(t)?yt.fromUTF8(t):yt.fromUTF16(t);return this.re2Input.executeEngine(e,0,P.ANCHOR_BOTH,0)!==null}exec(t){let e=this.matcher(t);return e.find()?qd(e,t):null}split(t,e=0){let n=this.matcher(t),s=[],i=0,o=0;for(;n.find();){if(o===0&&n.end()===0){o=n.end();continue}if(e>0&&s.length===e-1)break;if(o===n.start()){if(e===0){i+=1,o=n.end();continue}}else for(;i>0;)s.push(""),i-=1;s.push(n.substring(o,n.start())),o=n.end()}if(e===0&&o!==n.inputLength()){for(;i>0;)s.push(""),i-=1;s.push(n.substring(o,n.inputLength()))}return(e!==0||s.length===0&&!(o===n.inputLength()&&o>0))&&s.push(n.substring(o,n.inputLength())),s}*matchAll(t){let e=this.matcher(t);for(;e.find();)yield qd(e,t)}toString(){return this.patternInput}programSize(){return this.re2Input.numberOfInstructions()}groupCount(){return this.re2Input.numberOfCapturingGroups()}namedGroups(){return this.re2Input.namedGroups}equals(t){return this===t?!0:t===null||this.constructor!==t.constructor?!1:this.flagsInput===t.flagsInput&&this.patternInput===t.patternInput}},M(Ft,"CASE_INSENSITIVE",$t.CASE_INSENSITIVE),M(Ft,"DOTALL",$t.DOTALL),M(Ft,"MULTILINE",$t.MULTILINE),M(Ft,"DISABLE_UNICODE_GROUPS",$t.DISABLE_UNICODE_GROUPS),M(Ft,"LONGEST_MATCH",$t.LONGEST_MATCH),M(Ft,"LOOKBEHINDS",$t.LOOKBEHINDS),Ft);/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ys="13.5.0";function UC(r){ys=r}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ur=new Or("@firebase/firestore");function Pr(){return ur.logLevel}function Q(r,...t){if(ur.logLevel<=ct.DEBUG){let e=t.map(Xl);ur.debug(`Firestore (${ys}): ${r}`,...e)}}function cn(r,...t){if(ur.logLevel<=ct.ERROR){let e=t.map(Xl);ur.error(`Firestore (${ys}): ${r}`,...e)}}function be(r,...t){if(ur.logLevel<=ct.WARN){let e=t.map(Xl);ur.warn(`Firestore (${ys}): ${r}`,...e)}}function Xl(r){if(typeof r=="string")return r;try{return(function(e){return JSON.stringify(e)})(r)}catch{return r}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Z(r,t,e){let n="Unexpected state";typeof t=="string"?n=t:e=t,qC(r,n,e)}function qC(r,t,e){let n=`FIRESTORE (${ys}) INTERNAL ASSERTION FAILED: ${t} (ID: ${r.toString(16)})`;if(e!==void 0)try{n+=" CONTEXT: "+JSON.stringify(e)}catch{n+=" CONTEXT: "+e}throw cn(n),new Error(n)}function Y(r,t,e,n){let s="Unexpected state";typeof e=="string"?s=e:n=e,r||qC(t,s,n)}function rt(r,t){return r}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function B_(r){let t=typeof self<"u"&&(self.crypto||self.msCrypto),e=new Uint8Array(r);if(t&&typeof t.getRandomValues=="function")t.getRandomValues(e);else for(let n=0;n<r;n++)e[n]=Math.floor(256*Math.random());return e}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Jr=class{static newId(){let t="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",e=62*Math.floor(4.129032258064516),n="";for(;n.length<20;){let s=B_(40);for(let i=0;i<s.length;++i)n.length<20&&s[i]<e&&(n+=t.charAt(s[i]%62))}return n}};function at(r,t){return r<t?-1:r>t?1:0}function Bi(r,t){let e=Math.min(r.length,t.length);for(let n=0;n<e;n++){let s=r.charAt(n),i=t.charAt(n);if(s!==i)return Xu(s)===Xu(i)?at(s,i):Xu(s)?1:-1}return at(r.length,t.length)}var c_=55296,l_=57343;function Xu(r){let t=r.charCodeAt(0);return t>=c_&&t<=l_}function Kr(r,t,e){return r.length===t.length&&r.every((n,s)=>e(n,t[s]))}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var vt=class r{constructor(t,e){this.comparator=t,this.root=e||Je.EMPTY}insert(t,e){return new r(this.comparator,this.root.insert(t,e,this.comparator).copy(null,null,Je.BLACK,null,null))}remove(t){return new r(this.comparator,this.root.remove(t,this.comparator).copy(null,null,Je.BLACK,null,null))}get(t){let e=this.root;for(;!e.isEmpty();){let n=this.comparator(t,e.key);if(n===0)return e.value;n<0?e=e.left:n>0&&(e=e.right)}return null}indexOf(t){let e=0,n=this.root;for(;!n.isEmpty();){let s=this.comparator(t,n.key);if(s===0)return e+n.left.size;s<0?n=n.left:(e+=n.left.size+1,n=n.right)}return-1}isEmpty(){return this.root.isEmpty()}get size(){return this.root.size}minKey(){return this.root.minKey()}maxKey(){return this.root.maxKey()}inorderTraversal(t){return this.root.inorderTraversal(t)}forEach(t){this.inorderTraversal((e,n)=>(t(e,n),!1))}toString(){let t=[];return this.inorderTraversal((e,n)=>(t.push(`${e}:${n}`),!1)),`{${t.join(", ")}}`}reverseTraversal(t){return this.root.reverseTraversal(t)}getIterator(){return new Gr(this.root,null,this.comparator,!1)}getIteratorFrom(t){return new Gr(this.root,t,this.comparator,!1)}getReverseIterator(){return new Gr(this.root,null,this.comparator,!0)}getReverseIteratorFrom(t){return new Gr(this.root,t,this.comparator,!0)}},Gr=class{constructor(t,e,n,s){this.isReverse=s,this.nodeStack=[];let i=1;for(;!t.isEmpty();)if(i=e?n(t.key,e):1,e&&s&&(i*=-1),i<0)t=this.isReverse?t.left:t.right;else{if(i===0){this.nodeStack.push(t);break}this.nodeStack.push(t),t=this.isReverse?t.right:t.left}}getNext(){let t=this.nodeStack.pop(),e={key:t.key,value:t.value};if(this.isReverse)for(t=t.left;!t.isEmpty();)this.nodeStack.push(t),t=t.right;else for(t=t.right;!t.isEmpty();)this.nodeStack.push(t),t=t.left;return e}hasNext(){return this.nodeStack.length>0}peek(){if(this.nodeStack.length===0)return null;let t=this.nodeStack[this.nodeStack.length-1];return{key:t.key,value:t.value}}},Je=class r{constructor(t,e,n,s,i){this.key=t,this.value=e,this.color=n??r.RED,this.left=s??r.EMPTY,this.right=i??r.EMPTY,this.size=this.left.size+1+this.right.size}copy(t,e,n,s,i){return new r(t??this.key,e??this.value,n??this.color,s??this.left,i??this.right)}isEmpty(){return!1}inorderTraversal(t){return this.left.inorderTraversal(t)||t(this.key,this.value)||this.right.inorderTraversal(t)}reverseTraversal(t){return this.right.reverseTraversal(t)||t(this.key,this.value)||this.left.reverseTraversal(t)}min(){return this.left.isEmpty()?this:this.left.min()}minKey(){return this.min().key}maxKey(){return this.right.isEmpty()?this.key:this.right.maxKey()}insert(t,e,n){let s=this,i=n(t,s.key);return s=i<0?s.copy(null,null,null,s.left.insert(t,e,n),null):i===0?s.copy(null,e,null,null,null):s.copy(null,null,null,null,s.right.insert(t,e,n)),s.fixUp()}removeMin(){if(this.left.isEmpty())return r.EMPTY;let t=this;return t.left.isRed()||t.left.left.isRed()||(t=t.moveRedLeft()),t=t.copy(null,null,null,t.left.removeMin(),null),t.fixUp()}remove(t,e){let n,s=this;if(e(t,s.key)<0)s.left.isEmpty()||s.left.isRed()||s.left.left.isRed()||(s=s.moveRedLeft()),s=s.copy(null,null,null,s.left.remove(t,e),null);else{if(s.left.isRed()&&(s=s.rotateRight()),s.right.isEmpty()||s.right.isRed()||s.right.left.isRed()||(s=s.moveRedRight()),e(t,s.key)===0){if(s.right.isEmpty())return r.EMPTY;n=s.right.min(),s=s.copy(n.key,n.value,null,null,s.right.removeMin())}s=s.copy(null,null,null,null,s.right.remove(t,e))}return s.fixUp()}isRed(){return this.color}fixUp(){let t=this;return t.right.isRed()&&!t.left.isRed()&&(t=t.rotateLeft()),t.left.isRed()&&t.left.left.isRed()&&(t=t.rotateRight()),t.left.isRed()&&t.right.isRed()&&(t=t.colorFlip()),t}moveRedLeft(){let t=this.colorFlip();return t.right.left.isRed()&&(t=t.copy(null,null,null,null,t.right.rotateRight()),t=t.rotateLeft(),t=t.colorFlip()),t}moveRedRight(){let t=this.colorFlip();return t.left.left.isRed()&&(t=t.rotateRight(),t=t.colorFlip()),t}rotateLeft(){let t=this.copy(null,null,r.RED,null,this.right.left);return this.right.copy(null,null,this.color,t,null)}rotateRight(){let t=this.copy(null,null,r.RED,this.left.right,null);return this.left.copy(null,null,this.color,null,t)}colorFlip(){let t=this.left.copy(null,null,!this.left.color,null,null),e=this.right.copy(null,null,!this.right.color,null,null);return this.copy(null,null,!this.color,t,e)}checkMaxDepth(){let t=this.check();return Math.pow(2,t)<=this.size+1}check(){if(this.isRed()&&this.left.isRed())throw Z(43730,{key:this.key,value:this.value});if(this.right.isRed())throw Z(14113,{key:this.key,value:this.value});let t=this.left.check();if(t!==this.right.check())throw Z(27949);return t+(this.isRed()?0:1)}};Je.EMPTY=null,Je.RED=!0,Je.BLACK=!1;Je.EMPTY=new class{constructor(){this.size=0}get key(){throw Z(57766)}get value(){throw Z(16141)}get color(){throw Z(16727)}get left(){throw Z(29726)}get right(){throw Z(36894)}copy(t,e,n,s,i){return this}insert(t,e,n){return new Je(t,e)}remove(t,e){return this}isEmpty(){return!0}inorderTraversal(t){return!1}reverseTraversal(t){return!1}minKey(){return null}maxKey(){return null}isRed(){return!1}checkMaxDepth(){return!0}check(){return 0}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ut=class r{constructor(t){this.comparator=t,this.data=new vt(this.comparator)}has(t){return this.data.get(t)!==null}first(){return this.data.minKey()}last(){return this.data.maxKey()}get size(){return this.data.size}indexOf(t){return this.data.indexOf(t)}forEach(t){this.data.inorderTraversal((e,n)=>(t(e),!1))}forEachInRange(t,e){let n=this.data.getIteratorFrom(t[0]);for(;n.hasNext();){let s=n.getNext();if(this.comparator(s.key,t[1])>=0)return;e(s.key)}}forEachWhile(t,e){let n;for(n=e!==void 0?this.data.getIteratorFrom(e):this.data.getIterator();n.hasNext();)if(!t(n.getNext().key))return}firstAfterOrEqual(t){let e=this.data.getIteratorFrom(t);return e.hasNext()?e.getNext().key:null}getIterator(){return new No(this.data.getIterator())}getIteratorFrom(t){return new No(this.data.getIteratorFrom(t))}add(t){return this.copy(this.data.remove(t).insert(t,!0))}delete(t){return this.has(t)?this.copy(this.data.remove(t)):this}isEmpty(){return this.data.isEmpty()}unionWith(t){let e=this;return e.size<t.size&&(e=t,t=this),t.forEach(n=>{e=e.add(n)}),e}isEqual(t){if(!(t instanceof r)||this.size!==t.size)return!1;let e=this.data.getIterator(),n=t.data.getIterator();for(;e.hasNext();){let s=e.getNext().key,i=n.getNext().key;if(this.comparator(s,i)!==0)return!1}return!0}toArray(){let t=[];return this.forEach(e=>{t.push(e)}),t}toString(){let t=[];return this.forEach(e=>t.push(e)),"SortedSet("+t.toString()+")"}copy(t){let e=new r(this.comparator);return e.data=t,e}},No=class{constructor(t){this.iter=t}getNext(){return this.iter.getNext().key}hasNext(){return this.iter.hasNext()}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var k={OK:"ok",CANCELLED:"cancelled",UNKNOWN:"unknown",INVALID_ARGUMENT:"invalid-argument",DEADLINE_EXCEEDED:"deadline-exceeded",NOT_FOUND:"not-found",ALREADY_EXISTS:"already-exists",PERMISSION_DENIED:"permission-denied",UNAUTHENTICATED:"unauthenticated",RESOURCE_EXHAUSTED:"resource-exhausted",FAILED_PRECONDITION:"failed-precondition",ABORTED:"aborted",OUT_OF_RANGE:"out-of-range",UNIMPLEMENTED:"unimplemented",INTERNAL:"internal",UNAVAILABLE:"unavailable",DATA_LOSS:"data-loss"},K=class extends Ze{constructor(t,e){super(t,e),this.code=t,this.message=e,this.toString=()=>`${this.name}: [code=${this.code}]: ${this.message}`}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var He="__name__",Oo=class r{constructor(t,e,n){e===void 0?e=0:e>t.length&&Z(637,{offset:e,range:t.length}),n===void 0?n=t.length-e:n>t.length-e&&Z(1746,{length:n,range:t.length-e}),this.segments=t,this.offset=e,this.len=n}get length(){return this.len}isEqual(t){return r.comparator(this,t)===0}child(t){let e=this.segments.slice(this.offset,this.limit());return t instanceof r?t.forEach(n=>{e.push(n)}):e.push(t),this.construct(e)}limit(){return this.offset+this.length}popFirst(t){return t=t===void 0?1:t,this.construct(this.segments,this.offset+t,this.length-t)}popLast(){return this.construct(this.segments,this.offset,this.length-1)}firstSegment(){return this.segments[this.offset]}lastSegment(){return this.get(this.length-1)}get(t){return this.segments[this.offset+t]}isEmpty(){return this.length===0}isPrefixOf(t){if(t.length<this.length)return!1;for(let e=0;e<this.length;e++)if(this.get(e)!==t.get(e))return!1;return!0}isImmediateParentOf(t){if(this.length+1!==t.length)return!1;for(let e=0;e<this.length;e++)if(this.get(e)!==t.get(e))return!1;return!0}forEach(t){for(let e=this.offset,n=this.limit();e<n;e++)t(this.segments[e])}toArray(){return this.segments.slice(this.offset,this.limit())}static comparator(t,e){let n=Math.min(t.length,e.length);for(let s=0;s<n;s++){let i=r.compareSegments(t.get(s),e.get(s));if(i!==0)return i}return at(t.length,e.length)}static compareSegments(t,e){let n=r.isNumericId(t),s=r.isNumericId(e);return n&&!s?-1:!n&&s?1:n&&s?r.extractNumericId(t).compare(r.extractNumericId(e)):Bi(t,e)}static isNumericId(t){return t.startsWith("__id")&&t.endsWith("__")}static extractNumericId(t){return nn.fromString(t.substring(4,t.length-2))}},Et=class r extends Oo{construct(t,e,n){return new r(t,e,n)}canonicalString(){return this.toArray().join("/")}toString(){return this.canonicalString()}toStringWithLeadingSlash(){return`/${this.canonicalString()}`}toUriEncodedString(){return this.toArray().map(encodeURIComponent).join("/")}static fromString(...t){let e=[];for(let n of t){if(n.indexOf("//")>=0)throw new K(k.INVALID_ARGUMENT,`Invalid segment (${n}). Paths must not contain // in them.`);e.push(...n.split("/").filter(s=>s.length>0))}return new r(e)}static emptyPath(){return new r([])}},h_=/^[_a-zA-Z][_a-zA-Z0-9]*$/,le=class Lr extends Oo{construct(t,e,n){return new Lr(t,e,n)}static isValidIdentifier(t){return h_.test(t)}canonicalString(){return this.toArray().map(t=>(t=t.replace(/\\/g,"\\\\").replace(/`/g,"\\`"),Lr.isValidIdentifier(t)||(t="`"+t+"`"),t)).join(".")}toString(){return this.canonicalString()}isKeyField(){return this.length===1&&this.get(0)===He}static keyField(){return new Lr([He])}static fromServerFormat(t){let e=[],n="",s=0,i=()=>{if(n.length===0)throw new K(k.INVALID_ARGUMENT,`Invalid field path (${t}). Paths must not be empty, begin with '.', end with '.', or contain '..'`);e.push(n),n=""},o=!1;for(;s<t.length;){let u=t[s];if(u==="\\"){if(s+1===t.length)throw new K(k.INVALID_ARGUMENT,"Path has trailing escape character: "+t);let B=t[s+1];if(B!=="\\"&&B!=="."&&B!=="`")throw new K(k.INVALID_ARGUMENT,"Path has invalid escape sequence: "+t);n+=B,s+=2}else u==="`"?(o=!o,s++):u!=="."||o?(n+=u,s++):(i(),s++)}if(i(),o)throw new K(k.INVALID_ARGUMENT,"Unterminated ` in path: "+t);return new Lr(e)}static emptyPath(){return new Lr([])}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Te=class r{constructor(t){this.fields=t,t.sort(le.comparator)}static empty(){return new r([])}unionWith(t){let e=new Ut(le.comparator);for(let n of this.fields)e=e.add(n);for(let n of t)e=e.add(n);return new r(e.toArray())}covers(t){for(let e of this.fields)if(e.isPrefixOf(t))return!0;return!1}isEqual(t){return Kr(this.fields,t.fields,(e,n)=>e.isEqual(n))}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Br(r){let t=0;for(let e in r)Object.prototype.hasOwnProperty.call(r,e)&&t++;return t}function Hn(r,t){for(let e in r)Object.prototype.hasOwnProperty.call(r,e)&&t(e,r[e])}function jC(r,t){let e=[];for(let n in r)Object.prototype.hasOwnProperty.call(r,n)&&e.push(t(r[n],n,r));return e}function JC(r){for(let t in r)if(Object.prototype.hasOwnProperty.call(r,t))return!1;return!0}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var tt=class r{constructor(t){this.path=t}static fromPath(t){return new r(Et.fromString(t))}static fromName(t){return new r(Et.fromString(t).popFirst(5))}static empty(){return new r(Et.emptyPath())}get collectionGroup(){return this.path.popLast().lastSegment()}hasCollectionId(t){return this.path.length>=2&&this.path.get(this.path.length-2)===t}getCollectionGroup(){return this.path.get(this.path.length-2)}getCollectionPath(){return this.path.popLast()}isEqual(t){return t!==null&&Et.comparator(this.path,t.path)===0}toString(){return this.path.toString()}static comparator(t,e){return Et.comparator(t.path,e.path)}static isDocumentKey(t){return t.length%2==0}static fromSegments(t){return new r(new Et(t.slice()))}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function KC(r,t,e){if(!e)throw new K(k.INVALID_ARGUMENT,`Function ${r}() cannot be called with an empty ${t}.`)}function zC(r,t,e,n){if(t===!0&&n===!0)throw new K(k.INVALID_ARGUMENT,`${r} and ${e} cannot be used together.`)}function rC(r){if(!tt.isDocumentKey(r))throw new K(k.INVALID_ARGUMENT,`Invalid document reference. Document references must have an even number of segments, but ${r} has ${r.length}.`)}function sC(r){if(tt.isDocumentKey(r))throw new K(k.INVALID_ARGUMENT,`Invalid collection reference. Collection references must have an odd number of segments, but ${r} has ${r.length}.`)}function Pi(r){return typeof r=="object"&&r!==null&&(Object.getPrototypeOf(r)===Object.prototype||Object.getPrototypeOf(r)===null)}function ba(r){if(r===void 0)return"undefined";if(r===null)return"null";if(typeof r=="string")return r.length>20&&(r=`${r.substring(0,20)}...`),JSON.stringify(r);if(typeof r=="number"||typeof r=="boolean")return""+r;if(typeof r=="object"){if(r instanceof Array)return"an array";{let t=(function(n){return n.constructor?n.constructor.name:null})(r);return t?`a custom ${t} object`:"an object"}}return typeof r=="function"?"a function":Z(12329,{type:typeof r})}function oe(r,t){if("_delegate"in r&&(r=r._delegate),!(r instanceof t)){if(t.name===r.constructor.name)throw new K(k.INVALID_ARGUMENT,"Type does not match the expected instance. Did you pass a reference from a different Firestore SDK?");{let e=ba(r);throw new K(k.INVALID_ARGUMENT,`Expected type '${t.name}', but it was: ${e}`)}}return r}/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Ot(r,t){let e={typeString:r};return t&&(e.value=t),e}function Li(r,t){if(!Pi(r))throw new K(k.INVALID_ARGUMENT,"JSON must be an object");let e;for(let n in t)if(t[n]){let s=t[n].typeString,i="value"in t[n]?{value:t[n].value}:void 0,o=t[n].optional;if(!(n in r)){if(o)continue;e=`JSON missing required field: '${n}'`;break}let u=r[n];if(s&&typeof u!==s){e=`JSON field '${n}' must be a ${s}.`;break}if(i!==void 0&&u!==i.value){e=`Expected '${n}' field to equal '${i.value}'`;break}}if(e)throw new K(k.INVALID_ARGUMENT,e);return!0}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var iC=-62135596800,oC=1e6,At=class r{static now(){return r.fromMillis(Date.now())}static fromDate(t){return r.fromMillis(t.getTime())}static fromMillis(t){let e=Math.floor(t/1e3),n=Math.floor((t-1e3*e)*oC);return new r(e,n)}static fromInstant(t){if(!t||typeof t.i!="bigint")throw new K(k.INVALID_ARGUMENT,"Invalid Temporal.Instant object provided.");return r._fromEpochNanoseconds(t.i)}static _fromEpochNanoseconds(t){let e,n;if(t>=0n)e=Number(t/1000000000n),n=Number(t%1000000000n);else{let s=t%1000000000n;s===0n?(e=Number(t/1000000000n),n=0):(e=Number(t/1000000000n-1n),n=Number(s+1000000000n))}return new r(e,n)}constructor(t,e){if(this.seconds=t,this.nanoseconds=e,e<0)throw new K(k.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+e);if(e>=1e9)throw new K(k.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+e);if(t<iC)throw new K(k.INVALID_ARGUMENT,"Timestamp seconds out of range: "+t);if(t>=253402300800)throw new K(k.INVALID_ARGUMENT,"Timestamp seconds out of range: "+t)}toDate(){return new Date(this.toMillis())}toMillis(){return 1e3*this.seconds+this.nanoseconds/oC}toInstant(){if(typeof Temporal>"u"||!Temporal.Instant)throw new K(k.FAILED_PRECONDITION,"The Temporal object is not available in the current environment.");let t=1000000000n*BigInt(this.seconds)+BigInt(this.nanoseconds);return Temporal.Instant.__PRIVATE_fromEpochNanoseconds(t)}_compareTo(t){return this.seconds===t.seconds?at(this.nanoseconds,t.nanoseconds):at(this.seconds,t.seconds)}isEqual(t){return t.seconds===this.seconds&&t.nanoseconds===this.nanoseconds}toString(){return"Timestamp(seconds="+this.seconds+", nanoseconds="+this.nanoseconds+")"}toJSON(){return{type:r._jsonSchemaVersion,seconds:this.seconds,nanoseconds:this.nanoseconds}}static fromJSON(t){if(Li(t,r._jsonSchema))return new r(t.seconds,t.nanoseconds)}valueOf(){let t=this.seconds-iC;return String(t).padStart(12,"0")+"."+String(this.nanoseconds).padStart(9,"0")}};At._jsonSchemaVersion="firestore/timestamp/1.0",At._jsonSchema={type:Ot("string",At._jsonSchemaVersion),seconds:Ot("number"),nanoseconds:Ot("number")};/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Fo=class extends Error{constructor(){super(...arguments),this.name="Base64DecodeError"}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var bt=class r{constructor(t){this.binaryString=t}static fromBase64String(t){let e=(function(s){try{return atob(s)}catch(i){throw typeof DOMException<"u"&&i instanceof DOMException?new Fo("Invalid base64 string: "+i):i}})(t);return new r(e)}static fromUint8Array(t){let e=(function(s){let i="";for(let o=0;o<s.length;++o)i+=String.fromCharCode(s[o]);return i})(t);return new r(e)}[Symbol.iterator](){let t=0;return{next:()=>t<this.binaryString.length?{value:this.binaryString.charCodeAt(t++),done:!1}:{value:void 0,done:!0}}}toBase64(){return(function(e){return btoa(e)})(this.binaryString)}toUint8Array(){return(function(e){let n=new Uint8Array(e.length);for(let s=0;s<e.length;s++)n[s]=e.charCodeAt(s);return n})(this.binaryString)}approximateByteSize(){return 2*this.binaryString.length}compareTo(t){return at(this.binaryString,t.binaryString)}isEqual(t){return this.binaryString===t.binaryString}};bt.EMPTY_BYTE_STRING=new bt("");var f_=new RegExp(/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.(\d+))?Z$/);function ln(r){if(Y(!!r,39018),typeof r=="string"){let t=0,e=f_.exec(r);if(Y(!!e,46558,{timestamp:r}),e[1]){let s=e[1];s=(s+"000000000").substr(0,9),t=Number(s)}let n=new Date(r);return{seconds:Math.floor(n.getTime()/1e3),nanos:t}}return{seconds:It(r.seconds),nanos:It(r.nanos)}}function It(r){return typeof r=="number"?r:typeof r=="string"?Number(r):0}function Ne(r){return typeof r=="string"?bt.fromBase64String(r):bt.fromUint8Array(r)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var QC="server_timestamp",$C="__type__",WC="__previous_value__",YC="__local_write_time__";function Aa(r){return(r?.mapValue?.fields||{})[$C]?.stringValue===QC}function Vi(r){let t=r.mapValue.fields[WC];return Aa(t)?Vi(t):t}function zr(r){let t=ln(r.mapValue.fields[YC].timestampValue);return new At(t.seconds,t.nanos)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var oB=class{constructor(t,e,n,s,i,o,u,B,l,f,d,_,b){this.databaseId=t,this.appId=e,this.persistenceKey=n,this.host=s,this.ssl=i,this.forceLongPolling=o,this.autoDetectLongPolling=u,this.longPollingOptions=B,this.useFetchStreams=l,this.isUsingEmulator=f,this.apiKey=d,this._customHeaders=_,this.grpcFlowControlWindow=b}},Po="(default)",ci=class r{constructor(t,e){this.projectId=t,this.database=e||Po}static empty(){return new r("","")}get isDefaultDatabase(){return this.database===Po}isEqual(t){return t instanceof r&&t.projectId===this.projectId&&t.database===this.database}};function XC(r,t){if(!Object.prototype.hasOwnProperty.apply(r.options,["projectId"]))throw new K(k.INVALID_ARGUMENT,'"projectId" not provided in firebase.initializeApp.');return new ci(r.options.projectId,t)}/**
 * Copyright 2021 M.Vokhmentsev
 *
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Nt=class r{constructor(){this.exponent=0,this.u=0n,this.l=0n,this.h=new Array(4).fill(0n),this.T=new Array(6).fill(0n),this.P=new Array(6).fill(0n),this.I=new Array(6).fill(0n),this.R=new Array(12).fill(0n)}static A(t,e){let n=new r;return n.parse(t,e),n}parse(t,e){e+=t.length-1,this.exponent=0,this.u=0n,this.l=0n;let n=this.I,s=this.V(t,n);if(s==0&&this.isEmpty(n)||(e+=s)<r.m)return;if(e>r.p)return void(this.exponent=Number(r.S));let i=this.v(e,n);this.D(e,i,n)}V(t,e){for(let i=0;i<6;i++)e[i]=0n;let n=0;for(;n<t.length&&t[n]==0;)n+=1;if(n==t.length)return 0;let s=-n;if(t.length-n>r.C){let i=t[r.C]>=5,o=new Array(r.C).fill(0);for(let u=0;u<r.C;u++)o[u]=t[u+n];i&&(s+=this.F(o)),t=o,n=0}for(let i=t.length-1;i>=n;i--)e[0]|=BigInt(t[i])<<32n,this.O(e);return s}O(t){let e=t.length;for(let n=0;n<e;n++){let s=t[n]%10n;t[n]=t[n]/10n,n+1<e&&(t[n+1]+=s<<32n)}}isEmpty(t){for(let e=0;e<t.length;e++)if(t[e]!=0n)return!1;return!0}F(t){for(let e=t.length-1;e>=0;e--){if(t[e]!=9)return t[e]=t[e]+1,0;t[e]=0}return t[0]=1,1}v(t,e){let n=e[0]<<31n|e[1]>>1n,s=Number(n)/r.M;return Math.floor(Number(t)*r.N+this.log2(s))}log2(t){return r.B*Math.log(t)}D(t,e,n){let s=this.h;this.L(-e,s);let i=this.R;this.$(n,s,i),this.U(i),BigInt(s[0])!=BigInt(-t)&&this.U(i),e+=this.k(i),(e+=r.q)<=0||(e+=this.K(i),BigInt(e)>=r.S?this.exponent=Number(r.S):(this.exponent=Number(e),this.u=(i[0]<<32n)+i[1]&0xffffffffffffffffn,this.l=(i[2]<<32n)+i[3]&0xffffffffffffffffn))}L(t,e){if(t==0)return void this.W(r.G[0],e);let n=r.G;t<0&&(t=-t,n=r.j);let s=r.H,i=32,o=!0;for(;t>0;)t>=s&&(o?(this.W(n[i],e),o=!1):this.J(e,n[i],e),t-=s),i-=1,s*=.5}W(t,e){for(let n=0;n<e.length;n++)e[n]=t[n]}J(t,e,n){this.Y(t,e,this.R);let s=this.Z(this.R);this.X(this.R,n),n[0]=t[0]+e[0]+BigInt(s)}Y(t,e,n){for(let s=0;s<n.length;s++)n[s]=0n;this.ee(t,this.T),this.ee(e,this.P);for(let s=5;s>=0;s--)for(let i=5;i>=0;i--){let o=this.T[s]*this.P[i];n[i+s+1]=n[i+s+1]+(o&r.te)&0xffffffffffffffffn,n[i+s]=n[i+s]+(o>>32n)&0xffffffffffffffffn}for(let s=11;s>=1;s--)n[s-1]=n[s-1]+(n[s]>>32n)&0xffffffffffffffffn,n[s]&=r.te}Z(t){let e=0;for(;this.ne(t);)this.U(t),e-=1;return e}ne(t){if(t[0]<0x19999999n)return!0;if(t[0]>0x19999999n)return!1;for(let e=1;e<t.length;e++){if(t[e]<0x99999999n)return!0;if(t[e]>0x99999999n)return!1}return!1}$(t,e,n){for(let o=0;o<n.length;o++)n[o]=0n;let s=this.P;this.ee(e,s);let i=t.length;for(let o=i-1;o>=0;o--)for(let u=i-1;u>=0;u--){let B=t[o]*s[u];n[u+o+1]=n[u+o+1]+(B&r.te)&0xffffffffffffffffn,n[u+o]=n[u+o]+(B>>32n)&0xffffffffffffffffn}for(let o=11;o>=1;o--)n[o-1]=n[o-1]+(n[o]>>32n)&0xffffffffffffffffn,n[o]&=r.te}U(t){let e=t.length-1;t[0]&=r.te,t[e]*=10n;for(let n=e-1;n>=0;n--)t[n]=10n*t[n]+(t[n+1]>>32n)&0xffffffffffffffffn,t[n+1]&=r.te}k(t){let e=31-r.re(t[0]);return e!=0&&this.ie(t,e),e}K(t){return this.se(t,5,100n),this.se(t,4,0x80000000n),(t[0]&r._e<<1n)!=0n?(this.ie(t,1),1):0}X(t,e){e[1]=(t[0]<<32n)+t[1],e[2]=(t[2]<<32n)+t[3],e[3]=(t[4]<<32n)+t[5]}ee(t,e){e[0]=t[1]>>32n,e[1]=t[1]&r.te,e[2]=t[2]>>32n,e[3]=t[2]&r.te,e[4]=t[3]>>32n,e[5]=t[3]&r.te}ie(t,e){let n=t.length-1,s=BigInt(32-Math.abs(e));if(e>0){let i=BigInt(e);for(let o=n+1-1;o>=1;o--)t[o]=t[o]>>i|t[o-1]<<s&r.te;t[0]=t[0]>>i}else if(e<0){let i=BigInt(-e);t[0]=0xffffffffffffffffn&(t[0]<<i|t[1]>>s);for(let o=1;o<n;o++)t[o]=0xffffffffffffffffn&(t[o]<<i&r.te|t[o+1]>>s);t[n]=t[n]<<i&r.te}}se(t,e,n){let s=e;t[s]=t[s]+n&0xffffffffffffffffn;for(let i=s+1-1;i>=1&&(t[i]&r._e)!=0n;i--)t[i]&=r.te,t[i-1]+=1n}static re(t){let e=Number(t>>32n);return e==0?32+Math.clz32(Number(BigInt.asUintN(32,t))):Math.clz32(e)}};/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Jt,Hr,aB,Ao,vo,ni;Nt.C=59,Nt.p=646456993,Nt.m=-646457032,Nt.M=0xccccccccccccd00,Nt.oe=0x8000000000000000n,Nt.H=2147483648,Nt.te=0x00000000ffffffffn,Nt._e=0xffffffff00000000n,Nt.N=Math.log(10)/Math.log(2),Nt.B=1/Math.log(2),Nt.q=2147483647,Nt.S=0xffffffffn,Nt.G=[[1n,0x1999999999999999n,0x9999999999999999n,0x999999999999999an],[1n,0x3333333333333333n,0x3333333333333333n,0x3333333333333334n],[1n,0x6666666666666666n,0x6666666666666666n,0x6666666666666667n],[2n,0x28f5c28f5c28f5c2n,0x8f5c28f5c28f5c28n,0xf5c28f5c28f5c290n],[3n,0x4189374bc6a7ef9dn,0xb22d0e5604189374n,0xbc6a7ef9db22d0e6n],[5n,0xa7c5ac471b478423n,0x0fcf80dc33721d53n,0xcddd6e04c0592104n],[10n,0x6df37f675ef6eadfn,0x5ab9a2072d44268dn,0x97df837e6748956en],[20n,0x2f394219248446ban,0xa23d2ec729af3d61n,0x0607aa0167dd94cbn],[39n,0x571cbec554b60dbbn,0xd5f64baf0506840dn,0x451db70d5904029bn],[78n,0x1da48ce468e7c702n,0x6520247d3556476dn,0x1469caf6db224cfan],[155n,0x2252f0e5b39769dcn,0x9ae2eea30ca3ade0n,0xeeaa3c08dfe84e30n],[309n,0x2e055c9a3f6ba793n,0x16583a816eb60a59n,0x22c4b0826cf1ebf7n],[617n,0x52bb45e9cf23f17fn,0x7688c07606e50364n,0xb34479aa9d449a57n],[1234n,0x1abc81c8ff5f846cn,0x8f5e3c9853e38c97n,0x45060097f3bf9296n],[2467n,0x1bec53b510daa7b4n,0x48369ed77dbb0eb1n,0x3b05587b2187b41en],[4933n,0x1e75063a5ba91326n,0x8abfb8e460016ae3n,0x28008702d29e8a3cn],[9865n,0x243c5d8bb5c5fa55n,0x40c6d248c5881915n,0x4c0fd99fd5befc22n],[19729n,0x334a5570c3f4ef3cn,0xa13c36c43f979c90n,0xda7ac473555fb7a8n],[39457n,0x66c304445dd98f3bn,0xa8c293a20e47a41bn,0x4c5b03dc12604964n],[78914n,0x293ffbf5fb028cc4n,0x89d3e5ff44238406n,0x369a339e1bfe8c9bn],[157827n,0x427792fbb68e5d20n,0x7b297cd9fc154b62n,0xf09142114aa9a20cn],[315653n,0xac92bc65ad5c08fcn,0x00beeb115a566c19n,0x4ba882d8a4622437n],[631306n,0x745581440f92e80en,0x4da822cf7f896f41n,0x509d598678164ecdn],[1262612n,0x34dd99b4c69523a5n,0x64bc2e8f0d8b1044n,0xb03b1c96da5dd349n],[2525223n,0x6d2bbea9d6d25a08n,0xa0a4606a88e96b70n,0x182063bbc2fe8520n],[5050446n,0x2e8e47d63bfdd6e3n,0x2b55fa8976eaa3e9n,0x1a6b9d3086412a73n],[10100891n,0x54aa68efa1d719dfn,0xd8505806612c5c8fn,0xad068837fee8b43an],[20201782n,0x1c00464ccb7bae77n,0x9e3877784c77982cn,0xd94af3b61717404fn],[40403563n,0x1ea099c8be2b6cd0n,0x8bfb6d539fa50466n,0x6d3bc37e69a84218n],[80807125n,0x24a457f466ce8d18n,0xf2c8f3b81bc6bb59n,0xa78c757692e02d49n],[161614249n,0x347256677aba6b53n,0x3fbf90d30611a67cn,0x1e039d87e0bdb32bn],[323228497n,0x6b727daf0fd3432an,0x71f71121f9e4200fn,0x8fcd9942d486c10cn],[646456994n,0x2d18e84484d91f78n,0x4079bfe7829dec6fn,0x21551643e365abc6n]],Nt.j=[[1n,0x1999999999999999n,0x9999999999999999n,0x999999999999999an],[0n,0x8000000000000000n,0x0000000000000000n,0x0000000000000000n],[0n,0x4000000000000000n,0x0000000000000000n,0x0000000000000001n],[-1n,0xa000000000000000n,0x0000000000000000n,0x0000000000000000n],[-2n,0x6400000000000000n,0x0000000000000000n,0x0000000000000000n],[-4n,0x2710000000000000n,0x0000000000000000n,0x0000000000000001n],[-9n,0x3b9aca0000000000n,0x0000000000000000n,0x0000000000000001n],[-19n,0x8ac7230489e80000n,0x0000000000000000n,0x0000000000000000n],[-38n,0x4b3b4ca85a86c47an,0x098a224000000000n,0x0000000000000001n],[-77n,0xdd15fe86affad912n,0x49ef0eb713f39eben,0xaa987b6e6fd2a002n],[-154n,0xbeeefb584aff8603n,0xaafb550ffacfd8fan,0x5ca47e4f88d45371n],[-308n,0x8e679c2f5e44ff8fn,0x570f09eaa7ea7648n,0x5961db50c6d2b888n],[-616n,0x4f371b3399fc2ab0n,0x8170041c9feb05aan,0xc7c343447c75bcf6n],[-1233n,0xf51e928179013fd3n,0xde4bd12cde4d985cn,0x4a573ca6f94bff14n],[-2466n,0xeab388127bccaff7n,0x1667639142b9fbaen,0x775ec9995e1039fbn],[-4932n,0xd72cb2a95c7ef6ccn,0xe81bf1e825ba7515n,0xc2feb521d6cb5dcdn],[-9864n,0xb4dc1be6604502dcn,0xd491079b8eef6535n,0x578d3965d24de84dn],[-19728n,0x7fc6447bee60ea43n,0x2548da5c8b125b27n,0x5f42d1142f41d349n],[-39456n,0x3fc65180f88af8fbn,0x6a6915f383349413n,0x063c3708b6ceb291n],[-78913n,0x9ee0197c8dcd55bfn,0x2b2b9b942c38f4a2n,0x0f8ba634e9c706aen],[-157826n,0x629963a25b8b2d79n,0xd00b9d2286f70876n,0xe97004700c3644fcn],[-315652n,0x25f9cc308ceef4f3n,0x40f19543911a4546n,0xa2cd389452cfc366n],[-631305n,0x385597b0d47e76b8n,0x1b9f67e103bf2329n,0xc3119848595985f7n],[-1262611n,0x7bf795d276c12f66n,0x66a61d62a446659an,0xa1a4d73bebf093d5n],[-2525222n,0x3c07d96ab1ed7799n,0xcb7355c22cc05ac0n,0x4ffc0ab73b1f6a49n],[-5050445n,0x8cc4cd8c3edefb9an,0x6c8ff86a90a97e0cn,0x166cfddbf98b71bfn],[-10100890n,0x4d67d81cc88e1228n,0x1d7cfb06666b79b3n,0x7b916728aaa4e70dn],[-20201781n,0xea0c55494e7a552dn,0xb88cb9484bb86c61n,0x8d44893c610bb7dfn],[-40403562n,0xd5fa8c821ec0c24an,0xa80e46e764e0f8b0n,0xa7276bfa432fac7en],[-80807124n,0xb2dae307426f6791n,0xc970b82f58b12918n,0x0472592f7f39190en],[-161614248n,0x7cf51edd8a15f1c9n,0x656dab3498f8e697n,0x12daa2a80e53c807n],[-323228496n,0x3cfe609ab5883c50n,0xbec8b5d22b198871n,0xe18477703b4622b4n],[-646456993n,0x9152447b9d7cda9an,0x3b4d3f6110d77aadn,0xfa81bad1c394adb4n]];var _t=class r{constructor(t,e,n,s){this.negative=t,this.ae=e,this.u=n,this.l=s}exponent(){return this.ae-Nt.q}ue(){return this.ae===0&&this.u===0n&&this.l===0n}ce(){return this.ae===jt(r,Jt,"f",Hr)&&this.u===0n&&this.l===0n}isNaN(){return this.ae===jt(r,Jt,"f",Hr)&&!(this.u===0n&&this.l===0n)}compareTo(t){if(this.isNaN())return t.isNaN()?0:1;if(t.isNaN())return-1;let e,n;if(this.negative){if(!t.negative)return-1;e=1,n=-1}else{if(t.negative)return 1;e=-1,n=1}return this.ae<t.ae?e:this.ae>t.ae?n:this.u<t.u?e:this.u>t.u?n:this.l<t.l?e:this.l>t.l?n:0}debug(){return(this.negative?"+":"-")+jt(r,Jt,"m",aB).call(r,this.u)+jt(r,Jt,"m",aB).call(r,this.l)+"*2^"+this.exponent()}static fromNumber(t){if(isNaN(t))return r.NaN;if(!isFinite(t))return t<0?r.le:r.Ee;if(t===0)return Math.sign(1/t)>0?r.he:r.Te;let e=new DataView(new ArrayBuffer(8));e.setFloat64(0,t);let n=e.getBigUint64(0),s=BigInt.asUintN(64,n<<12n),i=2047&Number(n>>52n);if(i===0){let o=Nt.re(s);s=o<63?s<<BigInt(o+1):0n,i=-o}return new r(t<0,jt(r,Jt,"m",ni).call(r,i-1023),s,0n)}static fromString(t){if(t==="NaN")return r.NaN;if(t==="-Infinity")return r.le;if(t==="Infinity"||t==="+Infinity")return r.Ee;let e=new Array(t.length).fill(0),n=0,s=0,i=0,o=!1;for(t[n]==="-"?(o=!0,n++):t[n]==="+"&&n++;jt(r,Jt,"m",Ao).call(r,t,n);)e[s++]=jt(r,Jt,"m",vo).call(r,t,n++);if(t[n]==="."){let B=++n;for(;jt(r,Jt,"m",Ao).call(r,t,n);)e[s++]=jt(r,Jt,"m",vo).call(r,t,n++);i=B-n}if(t[n]==="e"||t[n]==="E"){let B=0;n++;let l=1;t[n]==="-"?(l=-1,n++):t[n]==="+"&&n++;let f=n;for(;jt(r,Jt,"m",Ao).call(r,t,n);)if(B=10*B+jt(r,Jt,"m",vo).call(r,t,n++),n-f>9)throw new Error("Exponent too large "+t);if(n===f)throw new Error("Invalid number "+t);i+=B*l}if(s===0||n!==t.length)throw new Error("Invalid number "+t);let u=Nt.A(e.slice(0,s),i);return new r(o,u.exponent,u.u,u.l)}};Jt=_t,aB=function(t){return t.toString(16).padStart(16,"0")},Ao=function(t,e){let n=t.codePointAt(e);return n!==void 0&&n>=48&&n<=57},vo=function(t,e){return t.codePointAt(e)-48},ni=function(t){return t+Nt.q},Hr={value:Number(Nt.S)},_t.he=new _t(!1,0,0n,0n),_t.Te=new _t(!0,0,0n,0n),_t.NaN=new _t(!1,jt(_t,Jt,"f",Hr),1n<<63n,0n),_t.le=new _t(!0,jt(_t,Jt,"f",Hr),0n,0n),_t.Ee=new _t(!1,jt(_t,Jt,"f",Hr),0n,0n),new _t(!0,jt(_t,Jt,"m",ni).call(_t,63),0n,0n),new _t(!1,jt(_t,Jt,"m",ni).call(_t,0),0n,0n),new _t(!0,jt(_t,Jt,"m",ni).call(_t,0),0n,0n);/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Zl=-1;function va(r){return r==null}function Qr(r){return r===0&&1/r==-1/0}function d_(r){return typeof r=="number"&&Number.isInteger(r)&&!Qr(r)&&r<=Number.MAX_SAFE_INTEGER&&r>=Number.MIN_SAFE_INTEGER}function ZC(r){return typeof r=="string"}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Sa="__type__",Ra="__vector__",cr="value",C_="server_timestamp",th="__min__",ki="__max__",Ue="__regex__",$r="pattern",Wr="options",lr="__oid__",Un="__int__",hn="__decimal128__",on="__request_timestamp__",li="seconds",hi="increment",Yr="__binary__",Xr={nullValue:"NULL_VALUE"},wo={mapValue:{fields:{__type__:{stringValue:ki}}}},B0={mapValue:{fields:{[Sa]:{stringValue:Ra},[cr]:{arrayValue:{}}}}},c0={mapValue:{fields:{[th]:{nullValue:"NULL_VALUE"}}}},l0={mapValue:{fields:{[ki]:{nullValue:"NULL_VALUE"}}}},h0={mapValue:{fields:{[lr]:{stringValue:""}}}},f0={mapValue:{fields:{[on]:{mapValue:{fields:{[li]:{integerValue:0},[hi]:{integerValue:0}}}}}}},d0={mapValue:{fields:{[Ue]:{mapValue:{fields:{[$r]:{stringValue:""},[Wr]:{stringValue:""}}}}}}},Bt,we;(we=Bt||(Bt={})).Pe="regexValue",we.Ie="bsonObjectIdValue",we.Re="int32Value",we.Ae="decimal128Value",we.Ve="bsonTimestampValue",we.de="bsonBinaryValue",we.fe="minKeyValue",we.me="maxKeyValue",we.pe="maxValue",we.ge="vectorValue",we.ye="serverTimestampValue",we.we="regularMapValue";var aC={[Ra]:Bt.ge,[ki]:Bt.pe,[C_]:Bt.ye},tp={[Ue]:Bt.Pe,[lr]:Bt.Ie,[Un]:Bt.Re,[hn]:Bt.Ae,[on]:Bt.Ve,[Yr]:Bt.de,[th]:Bt.fe,[ki]:Bt.me},p_=new Set(Object.values(tp)),he={booleanValue:!0},zt={booleanValue:!1};function Mt(r){if("nullValue"in r)return 0;if("booleanValue"in r)return 2;if("integerValue"in r||"doubleValue"in r)return 3;if("timestampValue"in r)return 4;if("stringValue"in r)return 7;if("bytesValue"in r)return 8;if("referenceValue"in r)return 9;if("geoPointValue"in r)return 11;if("arrayValue"in r)return 13;if(!("mapValue"in r))return Z(28295,{value:r});switch(eh(r)){case Bt.ye:return 6;case Bt.pe:return 9007199254740991;case Bt.ge:return 14;case Bt.Pe:return 12;case Bt.Ie:return 10;case Bt.Re:case Bt.Ae:return 3;case Bt.Ve:return 5;case Bt.de:return 8;case Bt.fe:return 1;case Bt.me:return 16;default:return 15}}function Ae(r,t,e){if(r===t)return!0;let n=Mt(r);if(n!==Mt(t))return!1;switch(n){case 0:case 9007199254740991:case 16:case 1:return!0;case 2:return r.booleanValue===t.booleanValue;case 6:return zr(r).isEqual(zr(t));case 4:return(function(i,o){if(typeof i.timestampValue=="string"&&typeof o.timestampValue=="string"&&i.timestampValue.length===o.timestampValue.length)return i.timestampValue===o.timestampValue;let u=ln(i.timestampValue),B=ln(o.timestampValue);return u.seconds===B.seconds&&u.nanos===B.nanos})(r,t);case 7:return r.stringValue===t.stringValue;case 8:return(function(i,o){return sp(i,o)===0})(r,t);case 9:return r.referenceValue===t.referenceValue;case 11:return(function(i,o){return It(i.geoPointValue.latitude)===It(o.geoPointValue.latitude)&&It(i.geoPointValue.longitude)===It(o.geoPointValue.longitude)})(r,t);case 3:return(function(i,o,u){if(ve(i)&&ve(o))return np(i,o)===0;if("integerValue"in i&&"integerValue"in o||Nn(i)&&Nn(o))return di(i)===di(o);let B,l;if("doubleValue"in i&&"doubleValue"in o)B=It(i.doubleValue),l=It(o.doubleValue);else{if(!u?.be)return!1;B=It(i.integerValue??i.doubleValue),l=It(o.integerValue??o.doubleValue)}return B===l?!!u?.Se||Qr(B)===Qr(l):!!(u===void 0||u.xe)&&isNaN(B)&&isNaN(l)})(r,t,e);case 13:return Kr(r.arrayValue.values||[],t.arrayValue.values||[],(s,i)=>Ae(s,i,e));case 14:case 15:return(function(i,o,u){let B=i.mapValue.fields||{},l=o.mapValue.fields||{};if(Br(B)!==Br(l))return!1;for(let f in B)if(B.hasOwnProperty(f)&&(l[f]===void 0||!Ae(B[f],l[f],u)))return!1;return!0})(r,t,e);case 5:return rp(r,t)===0;case 12:return ip(r,t)===0;case 10:return op(r,t)===0;default:return Z(52216,{left:r})}}function fi(r,t){return(r.values||[]).find(e=>Ae(e,t))!==void 0}function fe(r,t){if(r===t)return 0;let e=Mt(r),n=Mt(t);if(e!==n)return at(e,n);switch(e){case 0:case 1:case 16:case 9007199254740991:return 0;case 2:return at(r.booleanValue,t.booleanValue);case 3:return Ci(r,t);case 4:return BC(r.timestampValue,t.timestampValue);case 6:return BC(zr(r),zr(t));case 7:return Bi(r.stringValue,t.stringValue);case 8:return sp(r,t);case 9:return(function(i,o){let u=i.split("/"),B=o.split("/");for(let l=0;l<u.length&&l<B.length;l++){let f=at(u[l],B[l]);if(f!==0)return f}return at(u.length,B.length)})(r.referenceValue,t.referenceValue);case 11:return(function(i,o){let u=at(It(i.latitude),It(o.latitude));return u!==0?u:at(It(i.longitude),It(o.longitude))})(r.geoPointValue,t.geoPointValue);case 13:return cC(r.arrayValue,t.arrayValue);case 14:return(function(i,o){let u=i.fields||{},B=o.fields||{},l=u[cr]?.arrayValue,f=B[cr]?.arrayValue,d=at(l?.values?.length||0,f?.values?.length||0);return d!==0?d:cC(l,f)})(r.mapValue,t.mapValue);case 15:return(function(i,o){if(i===wo.mapValue&&o===wo.mapValue)return 0;if(i===wo.mapValue)return 1;if(o===wo.mapValue)return-1;let u=i.fields||{},B=Object.keys(u),l=o.fields||{},f=Object.keys(l);B.sort(),f.sort();for(let d=0;d<B.length&&d<f.length;++d){let _=Bi(B[d],f[d]);if(_!==0)return _;let b=fe(u[B[d]],l[f[d]]);if(b!==0)return b}return at(B.length,f.length)})(r.mapValue,t.mapValue);case 5:return rp(r,t);case 12:return ip(r,t);case 10:return op(r,t);default:throw Z(23264,{ve:e})}}function di(r){let t;return t=Nn(r)?r.mapValue.fields[Un].integerValue:r.integerValue||r.doubleValue,It(t)}function ep(r){return r.mapValue.fields[hn].stringValue}function Ci(r,t){if(ve(r)||ve(t))return np(r,t);let e=di(r),n=di(t);return isNaN(e)?isNaN(n)?0:-1:isNaN(n)?1:at(e,n)}function np(r,t){let e=uC(r),n=uC(t);return e.ue()&&n.ue()?0:e.isNaN()?n.isNaN()?0:-1:n.isNaN()?1:e.compareTo(n)}function uC(r){return ve(r)?_t.fromString(ep(r)):_t.fromNumber(di(r))}function BC(r,t){if(typeof r=="string"&&typeof t=="string"&&r.length===t.length)return at(r,t);let e=ln(r),n=ln(t),s=at(e.seconds,n.seconds);return s!==0?s:at(e.nanos,n.nanos)}function cC(r,t){let e=r.values||[],n=t.values||[];for(let s=0;s<e.length&&s<n.length;++s){let i=fe(e[s],n[s]);if(i!==void 0&&i!==0)return i}return at(e.length,n.length)}function rp(r,t){let e=r.mapValue.fields?.[on].mapValue?.fields?.[li],n=t.mapValue.fields?.[on].mapValue?.fields?.[li],s=r.mapValue.fields?.[on].mapValue?.fields?.[hi],i=t.mapValue.fields?.[on].mapValue?.fields?.[hi],o=Ci(e,n);return o!==0?o:Ci(s,i)}function lC(r){if("bytesValue"in r)return{subtype:0,bytes:Ne(r.bytesValue)};let t=r.mapValue?.fields,e=t?.[Yr],n=e?.bytesValue;if(!n)throw new Error("Received incorrect value for BsonBinaryData");let s=Ne(n).toUint8Array();if(s.length===0)throw new Error("Received empty bytesValue for BsonBinaryData");let i=s[0],o=s.slice(1);return{subtype:i,bytes:bt.fromUint8Array(o)}}function sp(r,t){let e=lC(r),n=lC(t);return e.subtype!==n.subtype?e.subtype<n.subtype?-1:1:e.bytes.compareTo(n.bytes)}function ip(r,t){let e=r.mapValue.fields,n=e?.[Ue]?.mapValue?.fields?.[$r]?.stringValue??"",s=e?.[Ue]?.mapValue?.fields?.[Wr]?.stringValue??"",i=t.mapValue.fields,o=i?.[Ue]?.mapValue?.fields?.[$r]?.stringValue??"",u=i?.[Ue]?.mapValue?.fields?.[Wr]?.stringValue??"",B=Bi(n,o);return B!==0?B:at(s,u)}function op(r,t){return Bi(r.mapValue.fields?.[lr]?.stringValue??"",t.mapValue.fields?.[lr]?.stringValue??"")}function Zr(r){return uB(r)}function uB(r){return"nullValue"in r?"null":"booleanValue"in r?""+r.booleanValue:"integerValue"in r?""+r.integerValue:"doubleValue"in r?""+r.doubleValue:"timestampValue"in r?(function(e){let n=ln(e);return`time(${n.seconds},${n.nanos})`})(r.timestampValue):"stringValue"in r?r.stringValue:"bytesValue"in r?(function(e){return Ne(e).toBase64()})(r.bytesValue):"referenceValue"in r?(function(e){return tt.fromName(e).toString()})(r.referenceValue):"geoPointValue"in r?(function(e){return`geo(${e.latitude},${e.longitude})`})(r.geoPointValue):"arrayValue"in r?(function(e){let n="[",s=!0;for(let i of e.values||[])s?s=!1:n+=",",n+=uB(i);return n+"]"})(r.arrayValue):"mapValue"in r?(function(e){let n=Object.keys(e.fields||{}).sort(),s="{",i=!0;for(let o of n)i?i=!1:s+=",",s+=`${o}:${uB(e.fields[o])}`;return s+"}"})(r.mapValue):Z(61005,{value:r})}function Lo(r){switch(Mt(r)){case 0:case 2:return 4;case 3:return ve(r)?16:8;case 4:case 11:return 16;case 6:let t=Vi(r);return t?16+Lo(t):16;case 7:return 2*r.stringValue.length;case 8:return"bytesValue"in r?Ne(r.bytesValue).approximateByteSize():hC(r.mapValue);case 9:return r.referenceValue.length;case 13:return(function(n){return(n.values||[]).reduce((s,i)=>s+Lo(i),0)})(r.arrayValue);case 14:case 15:case 12:case 10:case 5:case 1:case 16:return hC(r.mapValue);default:throw Z(13486,{value:r})}}function hC(r){let t=0;return Hn(r.fields,(e,n)=>{t+=e.length+Lo(n)}),t}function qe(r){return!!r&&"integerValue"in r}function je(r){return!!r&&"doubleValue"in r}function ve(r){if(!r.mapValue?.fields)return!1;let t=r.mapValue.fields;return Br(t)===1&&t[hn]&&!!t[hn].stringValue}function Nn(r){if(!r.mapValue?.fields)return!1;let t=r.mapValue.fields;return Br(t)===1&&t[Un]?.integerValue!==void 0}function fn(r){return qe(r)||je(r)||!!r&&Nn(r)||!!r&&ve(r)}function ts(r){return!!r&&"arrayValue"in r}function Ee(r){return!!r&&"nullValue"in r}function Qt(r){return!(!je(r)||!isNaN(Number(r.doubleValue)))||!(!ve(r)||ep(r)!=="NaN")}function or(r){return!!r&&"mapValue"in r}function eh(r){if(!r.mapValue?.fields)return Bt.we;let t=r.mapValue.fields,e=t[Sa]?.stringValue;if(e&&aC[e])return aC[e];if(Br(t)===1){let n=Object.keys(t);return tp[n[0]]??Bt.we}return Bt.we}function BB(r){return(r?.mapValue?.fields||{})[Sa]?.stringValue===Ra}function cB(r){return(r?.mapValue?.fields||{})[cr]?.arrayValue}function ri(r){if(r.geoPointValue)return{geoPointValue:{...r.geoPointValue}};if(r.timestampValue&&typeof r.timestampValue=="object")return{timestampValue:{...r.timestampValue}};if(r.mapValue){let t={mapValue:{fields:{}}};return Hn(r.mapValue.fields,(e,n)=>t.mapValue.fields[e]=ri(n)),t}if(r.arrayValue){let t={arrayValue:{values:[]}};for(let e=0;e<(r.arrayValue.values||[]).length;++e)t.arrayValue.values[e]=ri(r.arrayValue.values[e]);return t}return{...r}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var se=class r{constructor(t){this.value=t}static empty(){return new r({mapValue:{}})}field(t){if(t.isEmpty())return this.value;{let e=this.value;for(let n=0;n<t.length-1;++n)if(e=(e.mapValue.fields||{})[t.get(n)],!or(e))return null;return e=(e.mapValue.fields||{})[t.lastSegment()],e||null}}set(t,e){this.getFieldsMap(t.popLast())[t.lastSegment()]=ri(e)}setAll(t){let e=le.emptyPath(),n={},s=[];t.forEach((o,u)=>{if(!e.isImmediateParentOf(u)){let B=this.getFieldsMap(e);this.applyChanges(B,n,s),n={},s=[],e=u.popLast()}o?n[u.lastSegment()]=ri(o):s.push(u.lastSegment())});let i=this.getFieldsMap(e);this.applyChanges(i,n,s)}delete(t){let e=this.field(t.popLast());or(e)&&e.mapValue.fields&&delete e.mapValue.fields[t.lastSegment()]}isEqual(t){return Ae(this.value,t.value)}getFieldsMap(t){let e=this.value;e.mapValue.fields||(e.mapValue={fields:{}});for(let n=0;n<t.length;++n){let s=e.mapValue.fields[t.get(n)];or(s)&&s.mapValue.fields||(s={mapValue:{fields:{}}},e.mapValue.fields[t.get(n)]=s),e=s}return e.mapValue.fields}applyChanges(t,e,n){Hn(e,(s,i)=>t[s]=i);for(let s of n)delete t[s]}clone(){return new r(ri(this.value))}};function ap(r){let t=[];return Hn(r.fields,(e,n)=>{let s=new le([e]);if(or(n)&&!(function(o){return p_.has(eh(o))})(n)){let i=ap(n.mapValue).fields;if(i.length===0)t.push(s);else for(let o of i)t.push(s.child(o))}else t.push(s)}),new Te(t)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function nh(r,t){if(r.useProto3Json){if(isNaN(t))return{doubleValue:"NaN"};if(t===1/0)return{doubleValue:"Infinity"};if(t===-1/0)return{doubleValue:"-Infinity"}}return{doubleValue:Qr(t)?"-0":t}}function Ur(r){return{integerValue:""+r}}function xa(r,t,e){return d_(t)?Ur(t):nh(r,t)}/**
 * @license
 * Copyright 2018 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var es=class{constructor(){this._=void 0}};function g_(r,t,e){return r instanceof hr?(function(s,i){let o={fields:{[$C]:{stringValue:QC},[YC]:{timestampValue:{seconds:s.seconds,nanos:s.nanoseconds}}}};return i&&Aa(i)&&(i=Vi(i)),i&&(o.fields[WC]=i),{mapValue:o}})(e,t):r instanceof fr?Bp(r,t):r instanceof dr?cp(r,t):r instanceof Cr?(function(s,i){let o=up(s,i),u=fC(o)+fC(s.De);return ve(o)||ve(s.De)?{mapValue:{fields:{[hn]:{stringValue:u.toString()}}}}:Nn(o)?je(s.De)?{doubleValue:u}:qe(s.De)?{integerValue:u.toString()}:{mapValue:{fields:{[Un]:Ur(u)}}}:qe(o)&&(qe(s.De)||Nn(s.De))?Ur(u):nh(s.serializer,u)})(r,t):r instanceof ns?(function(s,i){return!fn(i)||Qt(s.De)?s.De:Qt(i)?i:Ci(s.De,i)<0?s.De:i})(r,t):r instanceof rs?(function(s,i){return!fn(i)||Qt(s.De)?s.De:Qt(i)?i:Ci(s.De,i)>0?s.De:i})(r,t):void 0}function m_(r,t,e){return r instanceof fr?Bp(r,t):r instanceof dr?cp(r,t):e}function up(r,t){return r instanceof Cr?fn(t)?t:{integerValue:0}:null}var hr=class extends es{},fr=class extends es{constructor(t){super(),this.elements=t}};function Bp(r,t){let e=lp(t);for(let n of r.elements)e.some(s=>Ae(s,n))||e.push(n);return{arrayValue:{values:e}}}var dr=class extends es{constructor(t){super(),this.elements=t}};function cp(r,t){let e=lp(t);for(let n of r.elements)e=e.filter(s=>!Ae(s,n));return{arrayValue:{values:e}}}var pi=class extends es{constructor(t,e){super(),this.serializer=t,this.De=e}},Cr=class extends pi{},ns=class extends pi{},rs=class extends pi{};function fC(r){return qe(r)?It(r.integerValue):je(r)?It(r.doubleValue):Nn(r)?It(r.mapValue.fields[Un].integerValue):ve(r)?parseFloat(r.mapValue.fields[hn].stringValue):0}function lp(r){return ts(r)&&r.arrayValue.values?r.arrayValue.values.slice():[]}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var lB=class{constructor(t,e){this.field=t,this.transform=e}};function E_(r,t){return r.field.isEqual(t.field)&&(function(n,s){return n instanceof fr&&s instanceof fr||n instanceof dr&&s instanceof dr?Kr(n.elements,s.elements,Ae):n instanceof Cr&&s instanceof Cr||n instanceof ns&&s instanceof ns||n instanceof rs&&s instanceof rs?Ae(n.De,s.De):n instanceof hr&&s instanceof hr})(r.transform,t.transform)}var hB=class{constructor(t,e){this.version=t,this.transformResults=e}},_e=class r{constructor(t,e){this.updateTime=t,this.exists=e}static none(){return new r}static exists(t){return new r(void 0,t)}static updateTime(t){return new r(t)}get isNone(){return this.updateTime===void 0&&this.exists===void 0}isEqual(t){return this.exists===t.exists&&(this.updateTime?!!t.updateTime&&this.updateTime.isEqual(t.updateTime):!t.updateTime)}};function So(r,t){return r.updateTime!==void 0?t.isFoundDocument()&&t.version.isEqual(r.updateTime):r.exists===void 0||r.exists===t.isFoundDocument()}var ss=class{};function hp(r,t){if(!r.hasLocalMutations||t&&t.fields.length===0)return null;if(t===null)return r.isNoDocument()?new gr(r.key,_e.none()):new pr(r.key,r.data,_e.none());{let e=r.data,n=se.empty(),s=new Ut(le.comparator);for(let i of t.fields)if(!s.has(i)){let o=e.field(i);o===null&&i.length>1&&(i=i.popLast(),o=e.field(i)),o===null?n.delete(i):n.set(i,o),s=s.add(i)}return new $e(r.key,n,new Te(s.toArray()),_e.none())}}function __(r,t,e){r instanceof pr?(function(s,i,o){let u=s.value.clone(),B=CC(s.fieldTransforms,i,o.transformResults);u.setAll(B),i.convertToFoundDocument(o.version,u).setHasCommittedMutations()})(r,t,e):r instanceof $e?(function(s,i,o){if(!So(s.precondition,i))return void i.convertToUnknownDocument(o.version);let u=CC(s.fieldTransforms,i,o.transformResults),B=i.data;B.setAll(fp(s)),B.setAll(u),i.convertToFoundDocument(o.version,B).setHasCommittedMutations()})(r,t,e):(function(s,i,o){i.convertToNoDocument(o.version).setHasCommittedMutations()})(0,t,e)}function si(r,t,e,n){return r instanceof pr?(function(i,o,u,B){if(!So(i.precondition,o))return u;let l=i.value.clone(),f=pC(i.fieldTransforms,B,o);return l.setAll(f),o.convertToFoundDocument(o.version,l).setHasLocalMutations(),null})(r,t,e,n):r instanceof $e?(function(i,o,u,B){if(!So(i.precondition,o))return u;let l=pC(i.fieldTransforms,B,o),f=o.data;return f.setAll(fp(i)),f.setAll(l),o.convertToFoundDocument(o.version,f).setHasLocalMutations(),u===null?null:u.unionWith(i.fieldMask.fields).unionWith(i.fieldTransforms.map(d=>d.field))})(r,t,e,n):(function(i,o,u){return So(i.precondition,o)?(o.convertToNoDocument(o.version).setHasLocalMutations(),null):u})(r,t,e)}function D_(r,t){let e=null;for(let n of r.fieldTransforms){let s=t.data.field(n.field),i=up(n.transform,s||null);i!=null&&(e===null&&(e=se.empty()),e.set(n.field,i))}return e||null}function dC(r,t){return r.type===t.type&&!!r.key.isEqual(t.key)&&!!r.precondition.isEqual(t.precondition)&&!!(function(n,s){return n===void 0&&s===void 0||!(!n||!s)&&Kr(n,s,(i,o)=>E_(i,o))})(r.fieldTransforms,t.fieldTransforms)&&(r.type===0?r.value.isEqual(t.value):r.type!==1||r.data.isEqual(t.data)&&r.fieldMask.isEqual(t.fieldMask))}var pr=class extends ss{constructor(t,e,n,s=[]){super(),this.key=t,this.value=e,this.precondition=n,this.fieldTransforms=s,this.type=0}getFieldMask(){return null}},$e=class extends ss{constructor(t,e,n,s,i=[]){super(),this.key=t,this.data=e,this.fieldMask=n,this.precondition=s,this.fieldTransforms=i,this.type=1}getFieldMask(){return this.fieldMask}};function fp(r){let t=new Map;return r.fieldMask.fields.forEach(e=>{if(!e.isEmpty()){let n=r.data.field(e);t.set(e,n)}}),t}function CC(r,t,e){let n=new Map;Y(r.length===e.length,32656,{Ce:e.length,Fe:r.length});for(let s=0;s<e.length;s++){let i=r[s],o=i.transform,u=t.data.field(i.field);n.set(i.field,m_(o,u,e[s]))}return n}function pC(r,t,e){let n=new Map;for(let s of r){let i=s.transform,o=e.data.field(s.field);n.set(s.field,g_(i,o,t))}return n}var gr=class extends ss{constructor(t,e){super(),this.key=t,this.precondition=e,this.type=2,this.fieldTransforms=[]}getFieldMask(){return null}},fB=class extends ss{constructor(t,e){super(),this.key=t,this.precondition=e,this.type=3,this.fieldTransforms=[]}getFieldMask(){return null}};/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var mr=class{constructor(t,e){this.position=t,this.inclusive=e}};function gC(r,t,e){let n=0;for(let s=0;s<r.position.length;s++){let i=t[s],o=r.position[s];if(i.field.isKeyField()?n=tt.comparator(tt.fromName(o.referenceValue),e.key):n=fe(o,e.data.field(i.field)),i.dir==="desc"&&(n*=-1),n!==0)break}return n}function mC(r,t){if(r===null)return t===null;if(t===null||r.inclusive!==t.inclusive||r.position.length!==t.position.length)return!1;for(let e=0;e<r.position.length;e++)if(!Ae(r.position[e],t.position[e]))return!1;return!0}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Vo=class{},Vt=class r extends Vo{constructor(t,e,n){super(),this.field=t,this.op=e,this.value=n}static create(t,e,n){return t.isKeyField()?e==="in"||e==="not-in"?this.createKeyFieldInFilter(t,e,n):new CB(t,e,n):e==="array-contains"?new mB(t,n):e==="in"?new EB(t,n):e==="not-in"?new _B(t,n):e==="array-contains-any"?new DB(t,n):new r(t,e,n)}static createKeyFieldInFilter(t,e,n){return e==="in"?new pB(t,n):new gB(t,n)}matches(t){let e=t.data.field(this.field);return this.op==="!="?e!==null&&e.nullValue===void 0&&this.matchesComparison(fe(e,this.value)):e!==null&&Mt(this.value)===Mt(e)&&this.matchesComparison(fe(e,this.value))}matchesComparison(t){switch(this.op){case"<":return t<0;case"<=":return t<=0;case"==":return t===0;case"!=":return t!==0;case">":return t>0;case">=":return t>=0;default:return Z(47266,{operator:this.op})}}isInequality(){return["<","<=",">",">=","!=","not-in"].indexOf(this.op)>=0}getFlattenedFilters(){return[this]}getFilters(){return[this]}},Pe=class r extends Vo{constructor(t,e){super(),this.filters=t,this.op=e,this.Oe=null}static create(t,e){return new r(t,e)}matches(t){return dp(this)?this.filters.find(e=>!e.matches(t))===void 0:this.filters.find(e=>e.matches(t))!==void 0}getFlattenedFilters(){return this.Oe!==null||(this.Oe=this.filters.reduce((t,e)=>t.concat(e.getFlattenedFilters()),[])),this.Oe}getFilters(){return Object.assign([],this.filters)}};function dp(r){return r.op==="and"}function Cp(r){return y_(r)&&dp(r)}function y_(r){for(let t of r.filters)if(t instanceof Pe)return!1;return!0}function dB(r){if(r instanceof Vt)return r.field.canonicalString()+r.op.toString()+Zr(r.value);if(Cp(r))return r.filters.map(t=>dB(t)).join(",");{let t=r.filters.map(e=>dB(e)).join(",");return`${r.op}(${t})`}}function pp(r,t){return r instanceof Vt?(function(n,s){return s instanceof Vt&&n.op===s.op&&n.field.isEqual(s.field)&&Ae(n.value,s.value)})(r,t):r instanceof Pe?(function(n,s){return s instanceof Pe&&n.op===s.op&&n.filters.length===s.filters.length?n.filters.reduce((i,o,u)=>i&&pp(o,s.filters[u]),!0):!1})(r,t):void Z(19439)}function gp(r){return r instanceof Vt?(function(e){return`${e.field.canonicalString()} ${e.op} ${Zr(e.value)}`})(r):r instanceof Pe?(function(e){return e.op.toString()+" {"+e.getFilters().map(gp).join(" ,")+"}"})(r):"Filter"}var CB=class extends Vt{constructor(t,e,n){super(t,e,n),this.key=tt.fromName(n.referenceValue)}matches(t){let e=tt.comparator(t.key,this.key);return this.matchesComparison(e)}},pB=class extends Vt{constructor(t,e){super(t,"in",e),this.keys=mp("in",e)}matches(t){return this.keys.some(e=>e.isEqual(t.key))}},gB=class extends Vt{constructor(t,e){super(t,"not-in",e),this.keys=mp("not-in",e)}matches(t){return!this.keys.some(e=>e.isEqual(t.key))}};function mp(r,t){return(t.arrayValue?.values||[]).map(e=>tt.fromName(e.referenceValue))}var mB=class extends Vt{constructor(t,e){super(t,"array-contains",e)}matches(t){let e=t.data.field(this.field);return ts(e)&&fi(e.arrayValue,this.value)}},EB=class extends Vt{constructor(t,e){super(t,"in",e)}matches(t){let e=t.data.field(this.field);return e!==null&&fi(this.value.arrayValue,e)}},_B=class extends Vt{constructor(t,e){super(t,"not-in",e)}matches(t){if(fi(this.value.arrayValue,{nullValue:"NULL_VALUE"}))return!1;let e=t.data.field(this.field);return e!==null&&e.nullValue===void 0&&!fi(this.value.arrayValue,e)}},DB=class extends Vt{constructor(t,e){super(t,"array-contains-any",e)}matches(t){let e=t.data.field(this.field);return!(!ts(e)||!e.arrayValue.values)&&e.arrayValue.values.some(n=>fi(this.value.arrayValue,n))}};/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Er=class{constructor(t,e="asc"){this.field=t,this.dir=e}};function w_(r,t){return r.dir===t.dir&&r.field.isEqual(t.field)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var nt=class r{static fromTimestamp(t){return new r(t)}static min(){return new r(new At(0,0))}static max(){return new r(new At(253402300799,999999999))}constructor(t){this.timestamp=t}compareTo(t){return this.timestamp._compareTo(t.timestamp)}isEqual(t){return this.timestamp.isEqual(t.timestamp)}toMicroseconds(){return 1e6*this.timestamp.seconds+this.timestamp.nanoseconds/1e3}toString(){return"SnapshotVersion("+this.timestamp.toString()+")"}toTimestamp(){return this.timestamp}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Le=class r{constructor(t,e,n,s,i,o,u){this.key=t,this.documentType=e,this.version=n,this.readTime=s,this.createTime=i,this.data=o,this.documentState=u}static newInvalidDocument(t){return new r(t,0,nt.min(),nt.min(),nt.min(),se.empty(),0)}static newFoundDocument(t,e,n,s){return new r(t,1,e,nt.min(),n,s,0)}static newNoDocument(t,e){return new r(t,2,e,nt.min(),nt.min(),se.empty(),0)}static newUnknownDocument(t,e){return new r(t,3,e,nt.min(),nt.min(),se.empty(),2)}convertToFoundDocument(t,e){return!this.createTime.isEqual(nt.min())||this.documentType!==2&&this.documentType!==0||(this.createTime=t),this.version=t,this.documentType=1,this.data=e,this.documentState=0,this}convertToNoDocument(t){return this.version=t,this.documentType=2,this.data=se.empty(),this.documentState=0,this}convertToUnknownDocument(t){return this.version=t,this.documentType=3,this.data=se.empty(),this.documentState=2,this}setHasCommittedMutations(){return this.documentState=2,this}setHasLocalMutations(){return this.documentState=1,this.version=nt.min(),this}setReadTime(t){return this.readTime=t,this}get hasLocalMutations(){return this.documentState===1}get hasCommittedMutations(){return this.documentState===2}get hasPendingWrites(){return this.hasLocalMutations||this.hasCommittedMutations}isValidDocument(){return this.documentType!==0}isFoundDocument(){return this.documentType===1}isNoDocument(){return this.documentType===2}isUnknownDocument(){return this.documentType===3}isEqual(t){return t instanceof r&&this.key.isEqual(t.key)&&this.version.isEqual(t.version)&&this.documentType===t.documentType&&this.documentState===t.documentState&&this.data.isEqual(t.data)}mutableCopy(){return new r(this.key,this.documentType,this.version,this.readTime,this.createTime,this.data.clone(),this.documentState)}toString(){return`Document(${this.key}, ${this.version}, ${JSON.stringify(this.data.value)}, {createTime: ${this.createTime}}), {documentType: ${this.documentType}}), {documentState: ${this.documentState}})`}};/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var gi=-1,ko=class{constructor(t,e,n,s){this.indexId=t,this.collectionGroup=e,this.fields=n,this.indexState=s}};ko.UNKNOWN_ID=-1;function I_(r,t){let e=r.toTimestamp().seconds,n=r.toTimestamp().nanoseconds+1,s=nt.fromTimestamp(n===1e9?new At(e+1,0):new At(e,n));return new _r(s,tt.empty(),t)}function T_(r){return new _r(r.readTime,r.key,gi)}var _r=class r{constructor(t,e,n){this.readTime=t,this.documentKey=e,this.largestBatchId=n}static min(){return new r(nt.min(),tt.empty(),gi)}static max(){return new r(nt.max(),tt.empty(),gi)}};function b_(r,t){let e=r.readTime.compareTo(t.readTime);return e!==0?e:(e=tt.comparator(r.documentKey,t.documentKey),e!==0?e:at(r.largestBatchId,t.largestBatchId))}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var yB=class{constructor(t,e=null,n=[],s=[],i=null,o=null,u=null){this.path=t,this.collectionGroup=e,this.orderBy=n,this.filters=s,this.limit=i,this.startAt=o,this.endAt=u,this.Me=null}};function EC(r,t=null,e=[],n=[],s=null,i=null,o=null){return new yB(r,t,e,n,s,i,o)}function Ep(r){let t=rt(r);if(t.Me===null){let e=t.path.canonicalString();t.collectionGroup!==null&&(e+="|cg:"+t.collectionGroup),e+="|f:",e+=t.filters.map(n=>dB(n)).join(","),e+="|ob:",e+=t.orderBy.map(n=>(function(i){return i.field.canonicalString()+i.dir})(n)).join(","),va(t.limit)||(e+="|l:",e+=t.limit),t.startAt&&(e+="|lb:",e+=t.startAt.inclusive?"b:":"a:",e+=t.startAt.position.map(n=>Zr(n)).join(",")),t.endAt&&(e+="|ub:",e+=t.endAt.inclusive?"a:":"b:",e+=t.endAt.position.map(n=>Zr(n)).join(",")),t.Me=e}return t.Me}function _p(r,t){if(r.limit!==t.limit||r.orderBy.length!==t.orderBy.length)return!1;for(let e=0;e<r.orderBy.length;e++)if(!w_(r.orderBy[e],t.orderBy[e]))return!1;if(r.filters.length!==t.filters.length)return!1;for(let e=0;e<r.filters.length;e++)if(!pp(r.filters[e],t.filters[e]))return!1;return r.collectionGroup===t.collectionGroup&&!!r.path.isEqual(t.path)&&!!mC(r.startAt,t.startAt)&&mC(r.endAt,t.endAt)}function rr(r){return!!r.isCorePipeline}function Dp(r){return!!r.path&&tt.isDocumentKey(r.path)&&r.collectionGroup===null&&r.filters.length===0}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var is=class{constructor(t,e=null,n=[],s=[],i=null,o="F",u=null,B=null){this.path=t,this.collectionGroup=e,this.explicitOrderBy=n,this.filters=s,this.limit=i,this.limitType=o,this.startAt=u,this.endAt=B,this.Ne=null,this.Be=null,this.Le=null,this.startAt,this.endAt}};function A_(r,t,e,n,s,i,o,u){return new is(r,t,e,n,s,i,o,u)}function Mi(r){return new is(r)}function _C(r){return r.filters.length===0&&r.limit===null&&r.startAt==null&&r.endAt==null&&(r.explicitOrderBy.length===0||r.explicitOrderBy.length===1&&r.explicitOrderBy[0].field.isKeyField())}function v_(r){return tt.isDocumentKey(r.path)&&r.collectionGroup===null&&r.filters.length===0}function yp(r){return r.collectionGroup!==null}function qr(r){let t=rt(r);if(t.Ne===null){t.Ne=[];let e=new Set;for(let i of t.explicitOrderBy)t.Ne.push(i),e.add(i.field.canonicalString());let n=t.explicitOrderBy.length>0?t.explicitOrderBy[t.explicitOrderBy.length-1].dir:"asc";(function(o){let u=new Ut(le.comparator);return o.filters.forEach(B=>{B.getFlattenedFilters().forEach(l=>{l.isInequality()&&(u=u.add(l.field))})}),u})(t).forEach(i=>{e.has(i.canonicalString())||i.isKeyField()||t.Ne.push(new Er(i,n))}),e.has(le.keyField().canonicalString())||t.Ne.push(new Er(le.keyField(),n))}return t.Ne}function Ke(r){let t=rt(r);return t.Be||(t.Be=S_(t,qr(r))),t.Be}function S_(r,t){if(r.limitType==="F")return EC(r.path,r.collectionGroup,t,r.filters,r.limit,r.startAt,r.endAt);{t=t.map(s=>{let i=s.dir==="desc"?"asc":"desc";return new Er(s.field,i)});let e=r.endAt?new mr(r.endAt.position,r.endAt.inclusive):null,n=r.startAt?new mr(r.startAt.position,r.startAt.inclusive):null;return EC(r.path,r.collectionGroup,t,r.filters,r.limit,e,n)}}function Mo(r,t,e){return new is(r.path,r.collectionGroup,r.explicitOrderBy.slice(),r.filters.slice(),t,e,r.startAt,r.endAt)}function R_(r,t){return _p(Ke(r),Ke(t))&&r.limitType===t.limitType}function ii(r){return`Query(target=${(function(e){let n=e.path.canonicalString();return e.collectionGroup!==null&&(n+=" collectionGroup="+e.collectionGroup),e.filters.length>0&&(n+=`, filters: [${e.filters.map(s=>gp(s)).join(", ")}]`),va(e.limit)||(n+=", limit: "+e.limit),e.orderBy.length>0&&(n+=`, orderBy: [${e.orderBy.map(s=>(function(o){return`${o.field.canonicalString()} (${o.dir})`})(s)).join(", ")}]`),e.startAt&&(n+=", startAt: ",n+=e.startAt.inclusive?"b:":"a:",n+=e.startAt.position.map(s=>Zr(s)).join(",")),e.endAt&&(n+=", endAt: ",n+=e.endAt.inclusive?"a:":"b:",n+=e.endAt.position.map(s=>Zr(s)).join(",")),`Target(${n})`})(Ke(r))}; limitType=${r.limitType})`}function Na(r,t){return t.isFoundDocument()&&(function(n,s){let i=s.key.path;return n.collectionGroup!==null?s.key.hasCollectionId(n.collectionGroup)&&n.path.isPrefixOf(i):tt.isDocumentKey(n.path)?n.path.isEqual(i):n.path.isImmediateParentOf(i)})(r,t)&&(function(n,s){for(let i of qr(n))if(!i.field.isKeyField()&&s.data.field(i.field)===null)return!1;return!0})(r,t)&&(function(n,s){for(let i of n.filters)if(!i.matches(s))return!1;return!0})(r,t)&&(function(n,s){return!(n.startAt&&!(function(o,u,B){let l=gC(o,u,B);return o.inclusive?l<=0:l<0})(n.startAt,qr(n),s)||n.endAt&&!(function(o,u,B){let l=gC(o,u,B);return o.inclusive?l>=0:l>0})(n.endAt,qr(n),s))})(r,t)}function rh(r){return(t,e)=>{let n=!1;for(let s of qr(r)){let i=x_(s,t,e);if(i!==0)return i;n=n||s.field.isKeyField()}return 0}}function x_(r,t,e){let n=r.field.isKeyField()?tt.comparator(t.key,e.key):(function(i,o,u){let B=o.data.field(i),l=u.data.field(i);return B!==null&&l!==null?fe(B,l):Z(42886)})(r.field,t,e);switch(r.dir){case"asc":return n;case"desc":return-1*n;default:return Z(19790,{direction:r.dir})}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var wB=class{constructor(t,e){this.count=t,this.unchangedNames=e}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Pt,ft;function N_(r){switch(r){case k.OK:return Z(64938);case k.CANCELLED:case k.UNKNOWN:case k.DEADLINE_EXCEEDED:case k.RESOURCE_EXHAUSTED:case k.INTERNAL:case k.UNAVAILABLE:case k.UNAUTHENTICATED:return!1;case k.INVALID_ARGUMENT:case k.NOT_FOUND:case k.ALREADY_EXISTS:case k.PERMISSION_DENIED:case k.FAILED_PRECONDITION:case k.ABORTED:case k.OUT_OF_RANGE:case k.UNIMPLEMENTED:case k.DATA_LOSS:return!0;default:return Z(15467,{code:r})}}function wp(r){if(r===void 0)return cn("GRPC error has no .code"),k.UNKNOWN;switch(r){case Pt.OK:return k.OK;case Pt.CANCELLED:return k.CANCELLED;case Pt.UNKNOWN:return k.UNKNOWN;case Pt.DEADLINE_EXCEEDED:return k.DEADLINE_EXCEEDED;case Pt.RESOURCE_EXHAUSTED:return k.RESOURCE_EXHAUSTED;case Pt.INTERNAL:return k.INTERNAL;case Pt.UNAVAILABLE:return k.UNAVAILABLE;case Pt.UNAUTHENTICATED:return k.UNAUTHENTICATED;case Pt.INVALID_ARGUMENT:return k.INVALID_ARGUMENT;case Pt.NOT_FOUND:return k.NOT_FOUND;case Pt.ALREADY_EXISTS:return k.ALREADY_EXISTS;case Pt.PERMISSION_DENIED:return k.PERMISSION_DENIED;case Pt.FAILED_PRECONDITION:return k.FAILED_PRECONDITION;case Pt.ABORTED:return k.ABORTED;case Pt.OUT_OF_RANGE:return k.OUT_OF_RANGE;case Pt.UNIMPLEMENTED:return k.UNIMPLEMENTED;case Pt.DATA_LOSS:return k.DATA_LOSS;default:return Z(39323,{code:r})}}(ft=Pt||(Pt={}))[ft.OK=0]="OK",ft[ft.CANCELLED=1]="CANCELLED",ft[ft.UNKNOWN=2]="UNKNOWN",ft[ft.INVALID_ARGUMENT=3]="INVALID_ARGUMENT",ft[ft.DEADLINE_EXCEEDED=4]="DEADLINE_EXCEEDED",ft[ft.NOT_FOUND=5]="NOT_FOUND",ft[ft.ALREADY_EXISTS=6]="ALREADY_EXISTS",ft[ft.PERMISSION_DENIED=7]="PERMISSION_DENIED",ft[ft.UNAUTHENTICATED=16]="UNAUTHENTICATED",ft[ft.RESOURCE_EXHAUSTED=8]="RESOURCE_EXHAUSTED",ft[ft.FAILED_PRECONDITION=9]="FAILED_PRECONDITION",ft[ft.ABORTED=10]="ABORTED",ft[ft.OUT_OF_RANGE=11]="OUT_OF_RANGE",ft[ft.UNIMPLEMENTED=12]="UNIMPLEMENTED",ft[ft.INTERNAL=13]="INTERNAL",ft[ft.UNAVAILABLE=14]="UNAVAILABLE",ft[ft.DATA_LOSS=15]="DATA_LOSS";/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var dn=class{constructor(t,e){this.mapKeyFn=t,this.equalsFn=e,this.inner={},this.innerSize=0}get(t){let e=this.mapKeyFn(t),n=this.inner[e];if(n!==void 0){for(let[s,i]of n)if(this.equalsFn(s,t))return i}}has(t){return this.get(t)!==void 0}set(t,e){let n=this.mapKeyFn(t),s=this.inner[n];if(s===void 0)return this.inner[n]=[[t,e]],void this.innerSize++;for(let i=0;i<s.length;i++)if(this.equalsFn(s[i][0],t))return void(s[i]=[t,e]);s.push([t,e]),this.innerSize++}delete(t){let e=this.mapKeyFn(t),n=this.inner[e];if(n===void 0)return!1;for(let s=0;s<n.length;s++)if(this.equalsFn(n[s][0],t))return n.length===1?delete this.inner[e]:n.splice(s,1),this.innerSize--,!0;return!1}forEach(t){Hn(this.inner,(e,n)=>{for(let[s,i]of n)t(s,i)})}isEmpty(){return JC(this.inner)}size(){return this.innerSize}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var O_=new vt(tt.comparator);function ce(){return O_}var Ip=new vt(tt.comparator);function Vr(...r){let t=Ip;for(let e of r)t=t.insert(e.key,e);return t}function Tp(r){let t=Ip;return r.forEach((e,n)=>t=t.insert(e,n.overlayedDocument)),t}function bn(){return oi()}function bp(){return oi()}function oi(){return new dn(r=>r.toString(),(r,t)=>r.isEqual(t))}var F_=new vt(tt.comparator),P_=new Ut(tt.comparator);function ut(...r){let t=P_;for(let e of r)t=t.add(e);return t}var L_=new Ut(at);function V_(){return L_}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var k_=null;/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function M_(){return new TextEncoder}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var G_=new nn([4294967295,4294967295],0);function DC(r){let t=M_().encode(r),e=new Pu;return e.update(t),new Uint8Array(e.digest())}function yC(r){let t=new DataView(r.buffer),e=t.getUint32(0,!0),n=t.getUint32(4,!0),s=t.getUint32(8,!0),i=t.getUint32(12,!0);return[new nn([e,n],0),new nn([s,i],0)]}var IB=class r{constructor(t,e,n){if(this.bitmap=t,this.padding=e,this.hashCount=n,e<0||e>=8)throw new sr(`Invalid padding: ${e}`);if(n<0)throw new sr(`Invalid hash count: ${n}`);if(t.length>0&&this.hashCount===0)throw new sr(`Invalid hash count: ${n}`);if(t.length===0&&e!==0)throw new sr(`Invalid padding when bitmap length is 0: ${e}`);this.$e=8*t.length-e,this.Ue=nn.fromNumber(this.$e)}ke(t,e,n){let s=t.add(e.multiply(nn.fromNumber(n)));return s.compare(G_)===1&&(s=new nn([s.getBits(0),s.getBits(1)],0)),s.modulo(this.Ue).toNumber()}Qe(t){return!!(this.bitmap[Math.floor(t/8)]&1<<t%8)}mightContain(t){if(this.$e===0)return!1;let e=DC(t),[n,s]=yC(e);for(let i=0;i<this.hashCount;i++){let o=this.ke(n,s,i);if(!this.Qe(o))return!1}return!0}static create(t,e,n){let s=t%8==0?0:8-t%8,i=new Uint8Array(Math.ceil(t/8)),o=new r(i,s,e);return n.forEach(u=>o.insert(u)),o}insert(t){if(this.$e===0)return;let e=DC(t),[n,s]=yC(e);for(let i=0;i<this.hashCount;i++){let o=this.ke(n,s,i);this.qe(o)}}qe(t){let e=Math.floor(t/8),n=t%8;this.bitmap[e]|=1<<n}},sr=class extends Error{constructor(){super(...arguments),this.name="BloomFilterError"}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var mi=class r{constructor(t,e,n,s,i,o){this.snapshotVersion=t,this.targetChanges=e,this.targetMismatches=n,this.documentUpdates=s,this.augmentedDocumentUpdates=i,this.resolvedLimboDocuments=o}static createSynthesizedRemoteEventForCurrentChange(t,e,n){let s=new Map;return s.set(t,Ei.createSynthesizedTargetChangeForCurrentChange(t,e,n)),new r(nt.min(),s,new vt(at),ce(),ce(),ut())}},Ei=class r{constructor(t,e,n,s,i){this.resumeToken=t,this.current=e,this.addedDocuments=n,this.modifiedDocuments=s,this.removedDocuments=i}static createSynthesizedTargetChangeForCurrentChange(t,e,n){return new r(n,e,ut(),ut(),ut())}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var jr=class{constructor(t,e,n,s){this.Ke=t,this.removedTargetIds=e,this.key=n,this.We=s}},Go=class{constructor(t,e){this.targetId=t,this.Ge=e}},Ho=class{constructor(t,e,n=bt.EMPTY_BYTE_STRING,s=null){this.state=t,this.targetIds=e,this.resumeToken=n,this.cause=s}},Uo=class{constructor(t){this.targetId=t,this.je=0,this.ze=wC(),this.He=bt.EMPTY_BYTE_STRING,this.Je=!1,this.Ye=!0}get current(){return this.Je}get resumeToken(){return this.He}get Ze(){return this.je!==0}get Xe(){return this.Ye}et(t){t.approximateByteSize()>0&&(this.Ye=!0,this.He=t)}tt(){let t=ut(),e=ut(),n=ut();return this.ze.forEach((s,i)=>{switch(i){case 0:t=t.add(s);break;case 2:e=e.add(s);break;case 1:n=n.add(s);break;default:Z(38017,{changeType:i})}}),new Ei(this.He,this.Je,t,e,n)}nt(){this.Ye=!1,this.ze=wC()}rt(t,e){this.Ye=!0,this.ze=this.ze.insert(t,e)}it(t){this.Ye=!0,this.ze=this.ze.remove(t)}st(){this.je+=1}_t(){this.je-=1,Y(this.je>=0,3241,{je:this.je,targetId:this.targetId})}ot(){this.Ye=!0,this.Je=!0}},ti="WatchChangeAggregator",TB=class{constructor(t){this.ut=t,this.ct=new Map,this.lt=ce(),this.Et=Io(),this.ht=ce(),this.Tt=Io(),this.Pt=new vt(at)}It(t){for(let e of t.Ke)t.We&&t.We.isFoundDocument()?this.Rt(e,t.We):this.At(e,t.key,t.We);for(let e of t.removedTargetIds)this.At(e,t.key,t.We)}Vt(t){this.forEachTarget(t,e=>{let n=this.ct.get(e);if(n)switch(t.state){case 0:this.dt(e)&&n.et(t.resumeToken);break;case 1:n._t(),n.Ze||n.nt(),n.et(t.resumeToken);break;case 2:n._t(),n.Ze||this.removeTarget(e);break;case 3:this.dt(e)&&(n.ot(),n.et(t.resumeToken));break;case 4:this.dt(e)&&(this.ft(e),n.et(t.resumeToken));break;default:Z(56790,{state:t.state})}else Q(ti,`handleTargetChange received targetChange for untracked target ID (${e}) with state (${t.state})`)})}forEachTarget(t,e){t.targetIds.length>0?t.targetIds.forEach(e):this.ct.forEach((n,s)=>{this.dt(s)&&e(s)})}gt(t){return rr(t)?t.getPipelineSourceType()==="documents"&&t.getPipelineDocuments()?.length===1:Dp(t)}yt(t){let e=t.targetId,n=t.Ge.count,s=this.wt(e);if(s){let i=s.target;if(this.gt(i))if(n===0){let o=new tt(rr(i)?Et.fromString(i.getPipelineDocuments()[0]):i.path);this.At(e,o,Le.newNoDocument(o,nt.min()))}else Y(n===1,20013,"Single document existence filter with count: "+n);else{let o=this.bt(e);if(o!==n){let u=this.St(t),B=u?this.xt(u,t,o):1;if(B!==0){this.ft(e);let l=B===2?"TargetPurposeExistenceFilterMismatchBloom":"TargetPurposeExistenceFilterMismatch";this.Pt=this.Pt.insert(e,l)}k_?.o((function(f,d,_,b,p){let O={localCacheCount:f,existenceFilterCount:d.count,databaseId:_.database,projectId:_.projectId},V=d.unchangedNames;return V&&(O.bloomFilter={applied:p===0,hashCount:V?.hashCount??0,bitmapLength:V?.bits?.bitmap?.length??0,padding:V?.bits?.padding??0,mightContain:J=>b?.mightContain(J)??!1}),O})(o,t.Ge,this.ut.vt(),u,B))}}}}St(t){let e=t.Ge.unchangedNames;if(!e||!e.bits)return null;let{bits:{bitmap:n="",padding:s=0},hashCount:i=0}=e,o,u;try{o=Ne(n).toUint8Array()}catch(B){if(B instanceof Fo)return be("Decoding the base64 bloom filter in existence filter failed ("+B.message+"); ignoring the bloom filter and falling back to full re-query."),null;throw B}try{u=new IB(o,s,i)}catch(B){return be(B instanceof sr?"BloomFilter error: ":"Applying bloom filter failed: ",B),null}return u.$e===0?null:u}xt(t,e,n){return e.Ge.count===n-this.Dt(t,e.targetId)?0:2}Dt(t,e){let n=this.ut.getRemoteKeysForTarget(e),s=0;return n.forEach(i=>{let o=this.ut.vt(),u=`projects/${o.projectId}/databases/${o.database}/documents/${i.path.canonicalString()}`;t.mightContain(u)||(this.At(e,i,null),s++)}),s}Ct(t){let e=new Map;this.ct.forEach((i,o)=>{let u=this.wt(o);if(u){if(i.current&&this.gt(u.target)){let B=rr(u.target)?Et.fromString(u.target.getPipelineDocuments()[0]):u.target.path,l=new tt(B);this.Ft(l).has(o)||this.Ot(o,l)||this.At(o,l,Le.newNoDocument(l,t))}i.Xe&&(e.set(o,i.tt()),i.nt())}});let n=ut();this.Tt.forEach((i,o)=>{let u=!0;o.forEachWhile(B=>{let l=this.wt(B);return!l||l.purpose==="TargetPurposeLimboResolution"||(u=!1,!1)}),u&&(n=n.add(i))}),this.lt.forEach((i,o)=>o.setReadTime(t)),this.ht.forEach((i,o)=>o.setReadTime(t));let s=new mi(t,e,this.Pt,this.lt,this.ht,n);return this.lt=ce(),this.Et=Io(),this.ht=ce(),this.Tt=Io(),this.Pt=new vt(at),s}Rt(t,e){let n=this.ct.get(t);if(!n||!this.dt(t))return void Q(ti,`addDocumentToTarget received document for unknown inactive target (${t})`);let s=this.Ot(t,e.key)?2:0;n.rt(e.key,s),rr(this.wt(t).target)&&this.wt(t).target.getPipelineFlavor()!=="exact"?this.ht=this.ht.insert(e.key,e):this.lt=this.lt.insert(e.key,e),this.Et=this.Et.insert(e.key,this.Ft(e.key).add(t)),this.Tt=this.Tt.insert(e.key,this.Mt(e.key).add(t))}At(t,e,n){let s=this.ct.get(t);s&&this.dt(t)?(this.Ot(t,e)?s.rt(e,1):s.it(e),this.Tt=this.Tt.insert(e,this.Mt(e).delete(t)),this.Tt=this.Tt.insert(e,this.Mt(e).add(t)),n&&(rr(this.wt(t).target)&&this.wt(t).target.getPipelineFlavor()!=="exact"?this.ht=this.ht.insert(e,n):this.lt=this.lt.insert(e,n))):Q(ti,`removeDocumentFromTarget received document for unknown or inactive target (${t})`)}removeTarget(t){this.ct.delete(t)}bt(t){let e=this.ct.get(t);if(!e)return 0;let n=e.tt();return this.ut.getRemoteKeysForTarget(t).size+n.addedDocuments.size-n.removedDocuments.size}st(t){let e=this.ct.get(t);e||(Q(ti,`recordPendingTargetRequest set up tracking for target ID ${t}`),e=new Uo(t),this.ct.set(t,e)),e.st()}Mt(t){let e=this.Tt.get(t);return e||(e=new Ut(at),this.Tt=this.Tt.insert(t,e)),e}Ft(t){let e=this.Et.get(t);return e||(e=new Ut(at),this.Et=this.Et.insert(t,e)),e}dt(t){let e=this.wt(t)!==null;return e||Q(ti,"Detected inactive target",t),e}wt(t){let e=this.ct.get(t);return e===void 0||e.Ze?null:this.ut.Nt(t)}ft(t){this.ct.set(t,new Uo(t)),this.ut.getRemoteKeysForTarget(t).forEach(e=>{this.At(t,e,null)})}Ot(t,e){return this.ut.getRemoteKeysForTarget(t).has(e)}};function Io(){return new vt(tt.comparator)}function wC(){return new vt(tt.comparator)}var H_={asc:"ASCENDING",desc:"DESCENDING"},U_={"<":"LESS_THAN","<=":"LESS_THAN_OR_EQUAL",">":"GREATER_THAN",">=":"GREATER_THAN_OR_EQUAL","==":"EQUAL","!=":"NOT_EQUAL","array-contains":"ARRAY_CONTAINS",in:"IN","not-in":"NOT_IN","array-contains-any":"ARRAY_CONTAINS_ANY"},q_={and:"AND",or:"OR"},bB=class{constructor(t,e){this.databaseId=t,this.useProto3Json=e}};function AB(r,t){return r.useProto3Json||va(t)?t:{value:t}}function ai(r,t){return r.useProto3Json?`${new Date(1e3*t.seconds).toISOString().replace(/\.\d*/,"").replace("Z","")}.${("000000000"+t.nanoseconds).slice(-9)}Z`:{seconds:""+t.seconds,nanos:t.nanoseconds}}function sh(r){let t=ln(r);return new At(t.seconds,t.nanos)}function vB(r,t){return r.useProto3Json?t.toBase64():t.toUint8Array()}function Ro(r,t){return ai(r,t.toTimestamp())}function ze(r){return Y(!!r,49232),nt.fromTimestamp(sh(r))}function ih(r,t){return SB(r,t).canonicalString()}function SB(r,t){let e=(function(s){return new Et(["projects",s.projectId,"databases",s.database])})(r).child("documents");return t===void 0?e:e.child(t)}function Ap(r){let t=Et.fromString(r);return Y(Np(t),10190,{key:t.toString()}),t}function qo(r,t){return ih(r.databaseId,t.path)}function Zu(r,t){let e=Ap(t);if(e.get(1)!==r.databaseId.projectId)throw new K(k.INVALID_ARGUMENT,"Tried to deserialize key from different project: "+e.get(1)+" vs "+r.databaseId.projectId);if(e.get(3)!==r.databaseId.database)throw new K(k.INVALID_ARGUMENT,"Tried to deserialize key from different database: "+e.get(3)+" vs "+r.databaseId.database);return new tt(Sp(e))}function vp(r,t){return ih(r.databaseId,t)}function j_(r){let t=Ap(r);return t.length===4?Et.emptyPath():Sp(t)}function RB(r){return new Et(["projects",r.databaseId.projectId,"databases",r.databaseId.database]).canonicalString()}function Sp(r){return Y(r.length>4&&r.get(4)==="documents",29091,{key:r.toString()}),r.popFirst(5)}function IC(r,t,e){return{name:qo(r,t),fields:e.value.mapValue.fields}}function J_(r,t){let e;if("targetChange"in t){t.targetChange;let n=(function(l){return l==="NO_CHANGE"?0:l==="ADD"?1:l==="REMOVE"?2:l==="CURRENT"?3:l==="RESET"?4:Z(39313,{state:l})})(t.targetChange.targetChangeType||"NO_CHANGE"),s=t.targetChange.targetIds||[],i=(function(l,f){return l.useProto3Json?(Y(f===void 0||typeof f=="string",58123),bt.fromBase64String(f||"")):(Y(f===void 0||f instanceof Buffer||f instanceof Uint8Array,16193),bt.fromUint8Array(f||new Uint8Array))})(r,t.targetChange.resumeToken),o=t.targetChange.cause,u=o&&(function(l){let f=l.code===void 0?k.UNKNOWN:wp(l.code);return new K(f,l.message||"")})(o);e=new Ho(n,s,i,u||null)}else if("documentChange"in t){t.documentChange;let n=t.documentChange;n.document,n.document.name,n.document.updateTime;let s=Zu(r,n.document.name),i=ze(n.document.updateTime),o=n.document.createTime?ze(n.document.createTime):nt.min(),u=new se({mapValue:{fields:n.document.fields}}),B=Le.newFoundDocument(s,i,o,u),l=n.targetIds||[],f=n.removedTargetIds||[];e=new jr(l,f,B.key,B)}else if("documentDelete"in t){t.documentDelete;let n=t.documentDelete;n.document;let s=Zu(r,n.document),i=n.readTime?ze(n.readTime):nt.min(),o=Le.newNoDocument(s,i),u=n.removedTargetIds||[];e=new jr([],u,o.key,o)}else if("documentRemove"in t){t.documentRemove;let n=t.documentRemove;n.document;let s=Zu(r,n.document),i=n.removedTargetIds||[];e=new jr([],i,s,null)}else{if(!("filter"in t))return Z(11601,{Bt:t});{t.filter;let n=t.filter;n.targetId;let{count:s=0,unchangedNames:i}=n,o=new wB(s,i),u=n.targetId;e=new Go(u,o)}}return e}function K_(r,t){let e;if(t instanceof pr)e={update:IC(r,t.key,t.value)};else if(t instanceof gr)e={delete:qo(r,t.key)};else if(t instanceof $e)e={update:IC(r,t.key,t.data),updateMask:nD(t.fieldMask)};else{if(!(t instanceof fB))return Z(16599,{Lt:t.type});e={verify:qo(r,t.key)}}return t.fieldTransforms.length>0&&(e.updateTransforms=t.fieldTransforms.map(n=>(function(i,o){let u=o.transform;if(u instanceof hr)return{fieldPath:o.field.canonicalString(),setToServerValue:"REQUEST_TIME"};if(u instanceof fr)return{fieldPath:o.field.canonicalString(),appendMissingElements:{values:u.elements}};if(u instanceof dr)return{fieldPath:o.field.canonicalString(),removeAllFromArray:{values:u.elements}};if(u instanceof Cr)return{fieldPath:o.field.canonicalString(),increment:u.De};if(u instanceof ns)return{fieldPath:o.field.canonicalString(),minimum:u.De};if(u instanceof rs)return{fieldPath:o.field.canonicalString(),maximum:u.De};throw Z(20930,{transform:o.transform})})(0,n))),t.precondition.isNone||(e.currentDocument=(function(s,i){return i.updateTime!==void 0?{updateTime:Ro(s,i.updateTime)}:i.exists!==void 0?{exists:i.exists}:Z(27497)})(r,t.precondition)),e}function z_(r,t){return r&&r.length>0?(Y(t!==void 0,14353),r.map(e=>(function(s,i){let o=s.updateTime?ze(s.updateTime):ze(i);return o.isEqual(nt.min())&&(o=ze(i)),new hB(o,s.transformResults||[])})(e,t))):[]}function Q_(r,t){return{documents:[vp(r,t.path)]}}function $_(r,t){let e={structuredQuery:{}},n=t.path,s;t.collectionGroup!==null?(s=n,e.structuredQuery.from=[{collectionId:t.collectionGroup,allDescendants:!0}]):(s=n.popLast(),e.structuredQuery.from=[{collectionId:n.lastSegment()}]),e.parent=vp(r,s);let i=(function(l){if(l.length!==0)return xp(Pe.create(l,"and"))})(t.filters);i&&(e.structuredQuery.where=i);let o=(function(l){if(l.length!==0)return l.map(f=>(function(_){return{field:kr(_.field),direction:Z_(_.dir)}})(f))})(t.orderBy);o&&(e.structuredQuery.orderBy=o);let u=AB(r,t.limit);return u!==null&&(e.structuredQuery.limit=u),t.startAt&&(e.structuredQuery.startAt=(function(l){return{before:l.inclusive,values:l.position}})(t.startAt)),t.endAt&&(e.structuredQuery.endAt=(function(l){return{before:!l.inclusive,values:l.position}})(t.endAt)),{$t:e,parent:s}}function W_(r){let t=j_(r.parent),e=r.structuredQuery,n=e.from?e.from.length:0,s=null;if(n>0){Y(n===1,65062);let f=e.from[0];f.allDescendants?s=f.collectionId:t=t.child(f.collectionId)}let i=[];e.where&&(i=(function(d){let _=Rp(d);return _ instanceof Pe&&Cp(_)?_.getFilters():[_]})(e.where));let o=[];e.orderBy&&(o=(function(d){return d.map(_=>(function(p){return new Er(Mr(p.field),(function(V){switch(V){case"ASCENDING":return"asc";case"DESCENDING":return"desc";default:return}})(p.direction))})(_))})(e.orderBy));let u=null;e.limit&&(u=(function(d){let _;return _=typeof d=="object"?d.value:d,va(_)?null:_})(e.limit));let B=null;e.startAt&&(B=(function(d){let _=!!d.before,b=d.values||[];return new mr(b,_)})(e.startAt));let l=null;return e.endAt&&(l=(function(d){let _=!d.before,b=d.values||[];return new mr(b,_)})(e.endAt)),A_(t,s,o,i,u,"F",B,l)}function Y_(r,t){let e=(function(s){switch(s){case"TargetPurposeListen":return null;case"TargetPurposeExistenceFilterMismatch":return"existence-filter-mismatch";case"TargetPurposeExistenceFilterMismatchBloom":return"existence-filter-mismatch-bloom";case"TargetPurposeLimboResolution":return"limbo-document";default:return Z(28987,{purpose:s})}})(t.purpose);return e==null?null:{"goog-listen-tags":e}}function X_(r,t){return{structuredPipeline:{pipeline:{stages:t.stages.map(e=>e._toProto(r))}}}}function Rp(r){return r.unaryFilter!==void 0?(function(e){switch(e.unaryFilter.op){case"IS_NAN":let n=Mr(e.unaryFilter.field);return Vt.create(n,"==",{doubleValue:NaN});case"IS_NULL":let s=Mr(e.unaryFilter.field);return Vt.create(s,"==",{nullValue:"NULL_VALUE"});case"IS_NOT_NAN":let i=Mr(e.unaryFilter.field);return Vt.create(i,"!=",{doubleValue:NaN});case"IS_NOT_NULL":let o=Mr(e.unaryFilter.field);return Vt.create(o,"!=",{nullValue:"NULL_VALUE"});case"OPERATOR_UNSPECIFIED":return Z(61313);default:return Z(60726)}})(r):r.fieldFilter!==void 0?(function(e){return Vt.create(Mr(e.fieldFilter.field),(function(s){switch(s){case"EQUAL":return"==";case"NOT_EQUAL":return"!=";case"GREATER_THAN":return">";case"GREATER_THAN_OR_EQUAL":return">=";case"LESS_THAN":return"<";case"LESS_THAN_OR_EQUAL":return"<=";case"ARRAY_CONTAINS":return"array-contains";case"IN":return"in";case"NOT_IN":return"not-in";case"ARRAY_CONTAINS_ANY":return"array-contains-any";case"OPERATOR_UNSPECIFIED":return Z(58110);default:return Z(50506)}})(e.fieldFilter.op),e.fieldFilter.value)})(r):r.compositeFilter!==void 0?(function(e){return Pe.create(e.compositeFilter.filters.map(n=>Rp(n)),(function(s){switch(s){case"AND":return"and";case"OR":return"or";default:return Z(1026)}})(e.compositeFilter.op))})(r):Z(30097,{filter:r})}function Z_(r){return H_[r]}function tD(r){return U_[r]}function eD(r){return q_[r]}function kr(r){return{fieldPath:r.canonicalString()}}function Mr(r){return le.fromServerFormat(r.fieldPath)}function xp(r){return r instanceof Vt?(function(e){if(e.op==="=="){if(Qt(e.value))return{unaryFilter:{field:kr(e.field),op:"IS_NAN"}};if(Ee(e.value))return{unaryFilter:{field:kr(e.field),op:"IS_NULL"}}}else if(e.op==="!="){if(Qt(e.value))return{unaryFilter:{field:kr(e.field),op:"IS_NOT_NAN"}};if(Ee(e.value))return{unaryFilter:{field:kr(e.field),op:"IS_NOT_NULL"}}}return{fieldFilter:{field:kr(e.field),op:tD(e.op),value:e.value}}})(r):r instanceof Pe?(function(e){let n=e.getFilters().map(s=>xp(s));return n.length===1?n[0]:{compositeFilter:{op:eD(e.op),filters:n}}})(r):Z(54877,{filter:r})}function nD(r){let t=[];return r.fields.forEach(e=>t.push(e.canonicalString())),{fieldPaths:t}}function Np(r){return r.length>=4&&r.get(0)==="projects"&&r.get(2)==="databases"}function Op(r){return!!r&&typeof r._toProto=="function"&&r._protoValueType==="ProtoValue"}function _i(r,t){let e={fields:{}};return t.forEach((n,s)=>{if(typeof s!="string")throw new Error(`Cannot encode map with non-string key: ${s}`);e.fields[s]=n._toProto(r)}),{mapValue:e}}function jo(r){return{stringValue:r}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Oa(r){return new bB(r,!0)}/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var os=class{constructor(t){this.value=t}isEqual(t){return this.value===t.value}};/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var as=class{constructor(t,e){if(this.seconds=t,this.increment=e,!Number.isInteger(t)||t<0||t>4294967295)throw new Error("BsonTimestamp 'seconds' must be in the range of a 32-bit unsigned integer (0-4294967295).");if(!Number.isInteger(e)||e<0||e>4294967295)throw new Error("BsonTimestamp 'increment' must be in the range of a 32-bit unsigned integer (0-4294967295).")}isEqual(t){return this.seconds===t.seconds&&this.increment===t.increment}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Qe=class r{constructor(t,e=0){if(this.subtype=e,!Number.isInteger(e)||e<0||e>255)throw new K(k.INVALID_ARGUMENT,"The subtype for Bytes must be a value in the inclusive [0, 255] range.");this._byteString=t}static fromBase64String(t,e=0){try{return new r(bt.fromBase64String(t),e)}catch(n){throw new K(k.INVALID_ARGUMENT,"Failed to construct data from Base64 string: "+n)}}static fromUint8Array(t,e=0){return new r(bt.fromUint8Array(t),e)}toBase64(){return this._byteString.toBase64()}toUint8Array(){return this._byteString.toUint8Array()}get data(){return this.toUint8Array()}toString(){return"Bytes(base64: "+this.toBase64()+", subtype: "+this.subtype+")"}isEqual(t){return this.subtype===t.subtype&&this._byteString.isEqual(t._byteString)}toJSON(){let t={type:r._jsonSchemaVersion,bytes:this.toBase64()};return this.subtype!==0&&(t.subtype=this.subtype),t}static fromJSON(t){if(Li(t,r._jsonSchema)){let e=t.subtype??0;return r.fromBase64String(t.bytes,e)}}};Qe._jsonSchemaVersion="firestore/bytes/1.0",Qe._jsonSchema={type:Ot("string",Qe._jsonSchemaVersion),bytes:Ot("string"),subtype:{...Ot("number"),optional:!0}};/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var us=class{constructor(t){this.stringValue=t,this.value=_t.fromString(t)}isEqual(t){return!(!this.value.ue()||!t.value.ue())||this.value.compareTo(t.value)===0}toJSON(){return{kt:{stringValue:this.stringValue}}}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var On=class{constructor(...t){for(let e=0;e<t.length;++e)if(t[e].length===0)throw new K(k.INVALID_ARGUMENT,"Invalid field name at argument $(i + 1). Field names must not be empty.");this._internalPath=new le(t)}isEqual(t){return this._internalPath.isEqual(t._internalPath)}};function Fp(){return new On(He)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Dr=class{constructor(t){this._methodName=t}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var an=class r{constructor(t,e){if(!isFinite(t)||t<-90||t>90)throw new K(k.INVALID_ARGUMENT,"Latitude must be a number between -90 and 90, but was: "+t);if(!isFinite(e)||e<-180||e>180)throw new K(k.INVALID_ARGUMENT,"Longitude must be a number between -180 and 180, but was: "+e);this._lat=t,this._long=e}get latitude(){return this._lat}get longitude(){return this._long}isEqual(t){return this._lat===t._lat&&this._long===t._long}_compareTo(t){return at(this._lat,t._lat)||at(this._long,t._long)}toJSON(){return{latitude:this._lat,longitude:this._long,type:r._jsonSchemaVersion}}static fromJSON(t){if(Li(t,r._jsonSchema))return new r(t.latitude,t.longitude)}};an._jsonSchemaVersion="firestore/geoPoint/1.0",an._jsonSchema={type:Ot("string",an._jsonSchemaVersion),latitude:Ot("number"),longitude:Ot("number")};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Bs=class{constructor(t){this.value=t}isEqual(t){return this.value===t.value}};/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var yr=class r{constructor(){this.type="MaxKey"}static instance(){return r.MAX_KEY_VALUE_INSTANCE||(r.MAX_KEY_VALUE_INSTANCE=new r),r.MAX_KEY_VALUE_INSTANCE}};yr.MAX_KEY_VALUE_INSTANCE=null;/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var wr=class r{constructor(){this.type="MinKey"}static instance(){return r.MIN_KEY_VALUE_INSTANCE||(r.MIN_KEY_VALUE_INSTANCE=new r),r.MIN_KEY_VALUE_INSTANCE}};wr.MIN_KEY_VALUE_INSTANCE=null;/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Kt=class{constructor(t){this.uid=t}isAuthenticated(){return this.uid!=null}toKey(){return this.isAuthenticated()?"uid:"+this.uid:"anonymous-user"}isEqual(t){return t.uid===this.uid}};Kt.UNAUTHENTICATED=new Kt(null),Kt.GOOGLE_CREDENTIALS=new Kt("google-credentials-uid"),Kt.FIRST_PARTY=new Kt("first-party-uid"),Kt.MOCK_USER=new Kt("mock-user");/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Fe=class{constructor(){this.promise=new Promise((t,e)=>{this.resolve=t,this.reject=e})}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Jo=class{constructor(t,e){this.user=e,this.type="OAuth",this.headers=new Map,this.headers.set("Authorization",`Bearer ${t}`)}},Ko=class{getToken(){return Promise.resolve(null)}invalidateToken(){}start(t,e){t.enqueueRetryable(()=>e(Kt.UNAUTHENTICATED))}shutdown(){}},xB=class{constructor(t){this.token=t,this.changeListener=null}getToken(){return Promise.resolve(this.token)}invalidateToken(){}start(t,e){this.changeListener=e,t.enqueueRetryable(()=>e(this.token.user))}shutdown(){this.changeListener=null}},zo=class{constructor(t){this.Qt=t,this.currentUser=Kt.UNAUTHENTICATED,this.qt=0,this.forceRefresh=!1,this.auth=null}start(t,e){Y(this.Kt===void 0,42304);let n=this.qt,s=B=>this.qt!==n?(n=this.qt,e(B)):Promise.resolve(),i=new Fe;this.Kt=()=>{this.qt++,this.currentUser=this.Wt(),i.resolve(),i=new Fe,t.enqueueRetryable(()=>s(this.currentUser))};let o=()=>{let B=i;t.enqueueRetryable(async()=>{await B.promise,await s(this.currentUser)})},u=B=>{Q("FirebaseAuthCredentialsProvider","Auth detected"),this.auth=B,this.Kt&&(this.auth.addAuthTokenListener(this.Kt),o())};this.Qt.onInit(B=>u(B)),setTimeout(()=>{if(!this.auth){let B=this.Qt.getImmediate({optional:!0});B?u(B):(Q("FirebaseAuthCredentialsProvider","Auth not yet detected"),i.resolve(),i=new Fe)}},0),o()}getToken(){let t=this.qt,e=this.forceRefresh;return this.forceRefresh=!1,this.auth?this.auth.getToken(e).then(n=>this.qt!==t?(Q("FirebaseAuthCredentialsProvider","getToken aborted due to token change."),this.getToken()):n?(Y(typeof n.accessToken=="string",31837,{Gt:n}),new Jo(n.accessToken,this.currentUser)):null):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.auth&&this.Kt&&this.auth.removeAuthTokenListener(this.Kt),this.Kt=void 0}Wt(){let t=this.auth&&this.auth.getUid();return Y(t===null||typeof t=="string",2055,{jt:t}),new Kt(t)}},NB=class{constructor(t,e,n){this.zt=t,this.Ht=e,this.Jt=n,this.type="FirstParty",this.user=Kt.FIRST_PARTY,this.Yt=new Map}Zt(){return this.Jt?this.Jt():null}get headers(){this.Yt.set("X-Goog-AuthUser",this.zt);let t=this.Zt();return t&&this.Yt.set("Authorization",t),this.Ht&&this.Yt.set("X-Goog-Iam-Authorization-Token",this.Ht),this.Yt}},OB=class{constructor(t,e,n){this.zt=t,this.Ht=e,this.Jt=n}getToken(){return Promise.resolve(new NB(this.zt,this.Ht,this.Jt))}start(t,e){t.enqueueRetryable(()=>e(Kt.FIRST_PARTY))}shutdown(){}invalidateToken(){}},Qo=class{constructor(t){this.value=t,this.type="AppCheck",this.headers=new Map,t&&t.length>0&&this.headers.set("x-firebase-appcheck",this.value)}},$o=class{constructor(t,e){this.Xt=e,this.forceRefresh=!1,this.appCheck=null,this.en=null,this.tn=null,sd(t)&&t.settings.appCheckToken&&(this.tn=t.settings.appCheckToken)}start(t,e){Y(this.Kt===void 0,3512);let n=i=>{if(i.error!=null)return Q("FirebaseAppCheckTokenProvider",`Error getting App Check token; keeping existing streams until App Check provides a valid token. Error: ${i.error.message}`),Promise.resolve();let o=i.token!==this.en;return this.en=i.token,Q("FirebaseAppCheckTokenProvider",`Received ${o?"new":"existing"} token.`),o?e(i.token):Promise.resolve()};this.Kt=i=>{t.enqueueRetryable(()=>n(i))};let s=i=>{Q("FirebaseAppCheckTokenProvider","AppCheck detected"),this.appCheck=i,this.Kt&&this.appCheck.addTokenListener(this.Kt)};this.Xt.onInit(i=>s(i)),setTimeout(()=>{if(!this.appCheck){let i=this.Xt.getImmediate({optional:!0});i?s(i):Q("FirebaseAppCheckTokenProvider","AppCheck not yet detected")}},0)}getToken(){if(this.tn)return Promise.resolve(new Qo(this.tn));let t=this.forceRefresh;return this.forceRefresh=!1,this.appCheck?this.appCheck.getToken(t).then(e=>e?(Y(typeof e.token=="string",44558,{tokenResult:e}),e.error==null&&(this.en=e.token),new Qo(e.token)):null):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.appCheck&&this.Kt&&this.appCheck.removeTokenListener(this.Kt),this.Kt=void 0}};function Pp(r){let t={};return r.timeoutSeconds!==void 0&&(t.timeoutSeconds=r.timeoutSeconds),t}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var FB=class{nn(t){}shutdown(){}};/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var TC="ConnectivityMonitor",Wo=class{constructor(){this.rn=()=>this.sn(),this._n=()=>this.an(),this.un=[],this.cn()}nn(t){this.un.push(t)}shutdown(){window.removeEventListener("online",this.rn),window.removeEventListener("offline",this._n)}cn(){window.addEventListener("online",this.rn),window.addEventListener("offline",this._n)}sn(){Q(TC,"Network connectivity changed: AVAILABLE");for(let t of this.un)t(0)}an(){Q(TC,"Network connectivity changed: UNAVAILABLE");for(let t of this.un)t(1)}static En(){return typeof window<"u"&&window.addEventListener!==void 0&&window.removeEventListener!==void 0}};/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var To=null;function PB(){return To===null?To=(function(){return 268435456+Math.round(2147483648*Math.random())})():To++,"0x"+To.toString(16)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var tB="RestConnection",rD={BatchGetDocuments:"batchGet",Commit:"commit",RunQuery:"runQuery",RunAggregationQuery:"runAggregationQuery",ExecutePipeline:"executePipeline"},LB=class{get hn(){return!1}constructor(t){this.databaseInfo=t,this.databaseId=t.databaseId;let e=t.ssl?"https":"http",n=encodeURIComponent(this.databaseId.projectId),s=encodeURIComponent(this.databaseId.database);this.Tn=e+"://"+t.host,this.Pn=`projects/${n}/databases/${s}`,this.In=this.databaseId.database===Po?`project_id=${n}`:`project_id=${n}&database_id=${s}`}Rn(t,e,n,s,i){let o=PB(),u=this.An(t,e.toUriEncodedString());Q(tB,`Sending RPC '${t}' ${o}:`,u,n);let B={"google-cloud-resource-prefix":this.Pn,"x-goog-request-params":this.In};this.Vn(B,s,i);let{host:l}=new URL(u),f=Eu(l);return this.dn(t,u,B,n,f).then(d=>(Q(tB,`Received RPC '${t}' ${o}: `,d),d),d=>{throw be(tB,`RPC '${t}' ${o} failed with error: `,d,"url: ",u,"request:",n),d})}fn(t,e,n,s,i,o){return this.Rn(t,e,n,s,i)}Vn(t,e,n){if(t["X-Goog-Api-Client"]=(function(){return"gl-js/ fire/"+ys})(),t["Content-Type"]="text/plain",this.databaseInfo.appId&&(t["X-Firebase-GMPID"]=this.databaseInfo.appId),e&&e.headers.forEach((s,i)=>t[i]=s),n&&n.headers.forEach((s,i)=>t[i]=s),this.databaseInfo._customHeaders)for(let s of Object.keys(this.databaseInfo._customHeaders))t[s]=this.databaseInfo._customHeaders[s]}An(t,e){let n=rD[t],s=`${this.Tn}/v1/${e}:${n}`;return this.databaseInfo.apiKey&&(s=`${s}?key=${encodeURIComponent(this.databaseInfo.apiKey)}`),s}terminate(){}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var VB=class{constructor(t){this.mn=t.mn,this.pn=t.pn}gn(t){this.yn=t}wn(t){this.bn=t}Sn(t){this.xn=t}onMessage(t){this.vn=t}close(){this.pn()}send(t){this.mn(t)}Dn(){this.yn()}Cn(){this.bn()}Fn(t){this.xn(t)}On(t){this.vn(t)}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Zt="WebChannelConnection",ei=(r,t,e)=>{r.listen(t,n=>{try{e(n)}catch(s){setTimeout(()=>{throw s},0)}})},Yo=class r extends LB{constructor(t){super(t),this.Mn=[],this.forceLongPolling=t.forceLongPolling,this.autoDetectLongPolling=t.autoDetectLongPolling,this.useFetchStreams=t.useFetchStreams,this.longPollingOptions=t.longPollingOptions}static Nn(){if(!r.Bn){let t=Mu();ei(t,ku.STAT_EVENT,e=>{e.stat===lo.PROXY?Q(Zt,"STAT_EVENT: detected buffering proxy"):e.stat===lo.NOPROXY&&Q(Zt,"STAT_EVENT: detected no buffering proxy")}),r.Bn=!0}}dn(t,e,n,s,i){let o=PB();return new Promise((u,B)=>{let l=new Lu;l.setWithCredentials(!0),l.listenOnce(Vu.COMPLETE,()=>{try{switch(l.getLastErrorCode()){case Qs.NO_ERROR:let d=l.getResponseJson();Q(Zt,`XHR for RPC '${t}' ${o} received:`,JSON.stringify(d)),u(d);break;case Qs.TIMEOUT:Q(Zt,`RPC '${t}' ${o} timed out`),B(new K(k.DEADLINE_EXCEEDED,"Request time out"));break;case Qs.HTTP_ERROR:let _=l.getStatus();if(Q(Zt,`RPC '${t}' ${o} failed with status:`,_,"response text:",l.getResponseText()),_>0){let b=l.getResponseJson();Array.isArray(b)&&(b=b[0]);let p=b?.error;if(p&&p.status&&p.message){let O=(function(J){let W=J.toLowerCase().replace(/_/g,"-");return Object.values(k).indexOf(W)>=0?W:k.UNKNOWN})(p.status);B(new K(O,p.message))}else B(new K(k.UNKNOWN,"Server responded with status "+l.getStatus()))}else B(new K(k.UNAVAILABLE,"Connection failed."));break;default:Z(9055,{Ln:t,streamId:o,$n:l.getLastErrorCode(),Un:l.getLastError()})}}finally{Q(Zt,`RPC '${t}' ${o} completed.`)}});let f=JSON.stringify(s);Q(Zt,`RPC '${t}' ${o} sending request:`,s),l.send(e,"POST",f,n,15)})}kn(t,e,n){let s=PB(),i=[this.Tn,"/","google.firestore.v1.Firestore","/",t,"/channel"],o=this.createWebChannelTransport(),u={httpSessionIdParam:"gsessionid",initMessageHeaders:{},messageUrlParams:{database:`projects/${this.databaseId.projectId}/databases/${this.databaseId.database}`},sendRawJson:!0,supportsCrossDomainXhr:!0,internalChannelParams:{forwardChannelRequestTimeoutMs:6e5},forceLongPolling:this.forceLongPolling,detectBufferingProxy:this.autoDetectLongPolling},B=this.longPollingOptions.timeoutSeconds;B!==void 0&&(u.longPollingTimeout=Math.round(1e3*B)),this.useFetchStreams&&(u.useFetchStreams=!0),this.Vn(u.initMessageHeaders,e,n),u.encodeInitMessageHeaders=!0;let l=i.join("");Q(Zt,`Creating RPC '${t}' stream ${s}: ${l}`,u);let f=o.createWebChannel(l,u);this.Qn(f);let d=!1,_=!1,b=new VB({mn:p=>{_?Q(Zt,`Not sending because RPC '${t}' stream ${s} is closed:`,p):(d||(Q(Zt,`Opening RPC '${t}' stream ${s} transport.`),f.open(),d=!0),Q(Zt,`RPC '${t}' stream ${s} sending:`,p),f.send(p))},pn:()=>f.close()});return ei(f,Fr.EventType.OPEN,()=>{_||(Q(Zt,`RPC '${t}' stream ${s} transport opened.`),b.Dn())}),ei(f,Fr.EventType.CLOSE,()=>{_||(_=!0,Q(Zt,`RPC '${t}' stream ${s} transport closed`),b.Fn(),this.qn(f))}),ei(f,Fr.EventType.ERROR,p=>{_||(_=!0,be(Zt,`RPC '${t}' stream ${s} transport errored. Name:`,p.name,"Message:",p.message),b.Fn(new K(k.UNAVAILABLE,"The operation could not be completed")))}),ei(f,Fr.EventType.MESSAGE,p=>{if(!_){let O=p.data[0];Y(!!O,16349);let V=O,J=V?.error||V[0]?.error;if(J){Q(Zt,`RPC '${t}' stream ${s} received error:`,J);let W=J.status,$=(function(gt){let T=Pt[gt];if(T!==void 0)return wp(T)})(W),st=J.message;W==="NOT_FOUND"&&st.includes("database")&&st.includes("does not exist")&&st.includes(this.databaseId.database)&&be(`Database '${this.databaseId.database}' not found. Please check your project configuration.`),$===void 0&&($=k.INTERNAL,st="Unknown error status: "+W+" with message "+J.message),_=!0,b.Fn(new K($,st)),f.close()}else Q(Zt,`RPC '${t}' stream ${s} received:`,O),b.On(O)}}),r.Nn(),setTimeout(()=>{b.Cn()},0),b}terminate(){this.Mn.forEach(t=>t.close()),this.Mn=[]}Qn(t){this.Mn.push(t)}qn(t){this.Mn=this.Mn.filter(e=>e===t)}Vn(t,e,n){super.Vn(t,e,n),this.databaseInfo.apiKey&&(t["x-goog-api-key"]=this.databaseInfo.apiKey)}createWebChannelTransport(){return Gu()}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function sD(r){return new Yo(r)}Yo.Bn=!1;var Xo=class{constructor(t,e,n=1e3,s=1.5,i=6e4){this.Kn=t,this.timerId=e,this.Wn=n,this.Gn=s,this.jn=i,this.zn=0,this.Hn=null,this.Jn=Date.now(),this.reset()}reset(){this.zn=0}Yn(){this.zn=this.jn}Zn(t){this.cancel();let e=Math.floor(this.zn+this.Xn()),n=Math.max(0,Date.now()-this.Jn),s=Math.max(0,e-n);s>0&&Q("ExponentialBackoff",`Backing off for ${s} ms (base delay: ${this.zn} ms, delay with jitter: ${e} ms, last attempt: ${n} ms ago)`),this.Hn=this.Kn.enqueueAfterDelay(this.timerId,s,()=>(this.Jn=Date.now(),t())),this.zn*=this.Gn,this.zn<this.Wn&&(this.zn=this.Wn),this.zn>this.jn&&(this.zn=this.jn)}er(){this.Hn!==null&&(this.Hn.skipDelay(),this.Hn=null)}cancel(){this.Hn!==null&&(this.Hn.cancel(),this.Hn=null)}Xn(){return(Math.random()-.5)*this.zn}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var bC="PersistentStream",Zo=class{constructor(t,e,n,s,i,o,u,B){this.Kn=t,this.tr=n,this.nr=s,this.connection=i,this.authCredentialsProvider=o,this.appCheckCredentialsProvider=u,this.listener=B,this.state=0,this.rr=0,this.ir=null,this.sr=null,this.stream=null,this._r=0,this.ar=new Xo(t,e)}ur(){return this.state===1||this.state===5||this.cr()}cr(){return this.state===2||this.state===3}start(){this._r=0,this.state!==4?this.auth():this.lr()}async stop(){this.ur()&&await this.close(0)}Er(){this.state=0,this.ar.reset()}hr(){this.cr()&&this.ir===null&&(this.ir=this.Kn.enqueueAfterDelay(this.tr,6e4,()=>this.Tr()))}Pr(t){this.Ir(),this.stream.send(t)}async Tr(){if(this.cr())return this.close(0)}Ir(){this.ir&&(this.ir.cancel(),this.ir=null)}Rr(){this.sr&&(this.sr.cancel(),this.sr=null)}async close(t,e){this.Ir(),this.Rr(),this.ar.cancel(),this.rr++,t!==4?this.ar.reset():e&&e.code===k.RESOURCE_EXHAUSTED?(cn(e.toString()),cn("Using maximum backoff delay to prevent overloading the backend."),this.ar.Yn()):e&&e.code===k.UNAUTHENTICATED&&this.state!==3&&(this.authCredentialsProvider.invalidateToken(),this.appCheckCredentialsProvider.invalidateToken()),this.stream!==null&&(this.Ar(),this.stream.close(),this.stream=null),this.state=t,await this.listener.Sn(e)}Ar(){}auth(){this.state=1;let t=this.Vr(this.rr),e=this.rr;Promise.all([this.authCredentialsProvider.getToken(),this.appCheckCredentialsProvider.getToken()]).then(([n,s])=>{this.rr===e&&this.dr(n,s)},n=>{t(()=>{let s=new K(k.UNKNOWN,"Fetching auth token failed: "+n.message);return this.mr(s)})})}dr(t,e){let n=this.Vr(this.rr);this.stream=this.pr(t,e),this.stream.gn(()=>{n(()=>this.listener.gn())}),this.stream.wn(()=>{n(()=>(this.state=2,this.sr=this.Kn.enqueueAfterDelay(this.nr,1e4,()=>(this.cr()&&(this.state=3),Promise.resolve())),this.listener.wn()))}),this.stream.Sn(s=>{n(()=>this.mr(s))}),this.stream.onMessage(s=>{n(()=>++this._r===1?this.gr(s):this.onNext(s))})}lr(){this.state=5,this.ar.Zn(async()=>{this.state=0,this.start()})}mr(t){return Q(bC,`close with error: ${t}`),this.stream=null,this.close(4,t)}Vr(t){return e=>{this.Kn.enqueueAndForget(()=>this.rr===t?e():(Q(bC,"stream callback skipped by getCloseGuardedDispatcher."),Promise.resolve()))}}},kB=class extends Zo{constructor(t,e,n,s,i,o){super(t,"listen_stream_connection_backoff","listen_stream_idle","health_check_timeout",e,n,s,o),this.serializer=i}pr(t,e){return this.connection.kn("Listen",t,e)}gr(t){return this.onNext(t)}onNext(t){this.ar.reset();let e=J_(this.serializer,t),n=(function(i){if(!("targetChange"in i))return nt.min();let o=i.targetChange;return o.targetIds&&o.targetIds.length?nt.min():o.readTime?ze(o.readTime):nt.min()})(t);return this.listener.yr(e,n)}wr(t){let e={};e.database=RB(this.serializer),e.addTarget=(function(i,o){let u,B=o.target;if(u=rr(B)?{pipelineQuery:X_(i,B)}:Dp(B)?{documents:Q_(i,B)}:{query:$_(i,B).$t},u.targetId=o.targetId,o.resumeToken.approximateByteSize()>0){u.resumeToken=vB(i,o.resumeToken);let l=AB(i,o.expectedCount);l!==null&&(u.expectedCount=l)}else if(o.snapshotVersion.compareTo(nt.min())>0){u.readTime=ai(i,o.snapshotVersion.toTimestamp());let l=AB(i,o.expectedCount);l!==null&&(u.expectedCount=l)}return u})(this.serializer,t);let n=Y_(this.serializer,t);n&&(e.labels=n),this.Pr(e)}br(t){let e={};e.database=RB(this.serializer),e.removeTarget=t,this.Pr(e)}},MB=class extends Zo{constructor(t,e,n,s,i,o){super(t,"write_stream_connection_backoff","write_stream_idle","health_check_timeout",e,n,s,o),this.serializer=i}get Sr(){return this._r>0}start(){this.lastStreamToken=void 0,super.start()}Ar(){this.Sr&&this.vr([])}pr(t,e){return this.connection.kn("Write",t,e)}gr(t){return Y(!!t.streamToken,31322),this.lastStreamToken=t.streamToken,Y(!t.writeResults||t.writeResults.length===0,55816),this.listener.Dr()}onNext(t){Y(!!t.streamToken,12678),this.lastStreamToken=t.streamToken,this.ar.reset();let e=z_(t.writeResults,t.commitTime),n=ze(t.commitTime);return this.listener.Cr(n,e)}Fr(){let t={};t.database=RB(this.serializer),this.Pr(t)}vr(t){let e={streamToken:this.lastStreamToken,writes:t.map(n=>K_(this.serializer,n))};this.Pr(e)}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var GB=class{},HB=class extends GB{constructor(t,e,n,s){super(),this.authCredentials=t,this.appCheckCredentials=e,this.connection=n,this.serializer=s,this.Or=!1}Mr(){if(this.Or)throw new K(k.FAILED_PRECONDITION,"The client has already been terminated.")}Rn(t,e,n,s){return this.Mr(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then(([i,o])=>this.connection.Rn(t,SB(e,n),s,i,o)).catch(i=>{throw i.name==="FirebaseError"?(i.code===k.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),i):new K(k.UNKNOWN,i.toString())})}fn(t,e,n,s,i){return this.Mr(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then(([o,u])=>this.connection.fn(t,SB(e,n),s,o,u,i)).catch(o=>{throw o.name==="FirebaseError"?(o.code===k.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),o):new K(k.UNKNOWN,o.toString())})}terminate(){this.Or=!0,this.connection.terminate()}};function iD(r,t,e,n){return new HB(r,t,e,n)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var oD="ComponentProvider",AC=new Map;function aD(r,t,e,n,s){return new oB(r,t,e,s.host,s.ssl,s.experimentalForceLongPolling,s.experimentalAutoDetectLongPolling,Pp(s.experimentalLongPollingOptions),s.useFetchStreams,s.isUsingEmulator,n,s._customHeaders,s.grpcFlowControlWindow)}/**
 * @license
 * Copyright 2018 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var vC={didRun:!1,sequenceNumbersCollected:0,targetsRemoved:0,documentsRemoved:0},Lp=41943040,Ie=class r{static withCacheSize(t){return new r(t,r.DEFAULT_COLLECTION_PERCENTILE,r.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT)}constructor(t,e,n){this.cacheSizeCollectionThreshold=t,this.percentileToCollect=e,this.maximumSequenceNumbersToCollect=n}};Ie.DEFAULT_COLLECTION_PERCENTILE=10,Ie.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT=1e3,Ie.DEFAULT=new Ie(Lp,Ie.DEFAULT_COLLECTION_PERCENTILE,Ie.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT),Ie.DISABLED=new Ie(-1,0,0);/**
 * @license
 * Copyright 2018 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var cs=class{constructor(t,e){this.previousValue=t,e&&(e.sequenceNumberHandler=n=>this.Nr(n),this.Br=n=>e.writeSequenceNumber(n))}Nr(t){return this.previousValue=Math.max(t,this.previousValue),this.previousValue}next(){let t=++this.previousValue;return this.Br&&this.Br(t),t}};cs.Lr=-1;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var uD="The current tab is not in the required state to perform this operation. It might be necessary to refresh the browser tab.",UB=class{constructor(){this.onCommittedListeners=[]}addOnCommittedListener(t){this.onCommittedListeners.push(t)}raiseOnCommittedEvent(){this.onCommittedListeners.forEach(t=>t())}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function ws(r){if(r.code!==k.FAILED_PRECONDITION||r.message!==uD)throw r;Q("LocalStore","Unexpectedly lost primary lease")}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var G=class r{constructor(t){this.nextCallback=null,this.catchCallback=null,this.result=void 0,this.error=void 0,this.isDone=!1,this.callbackAttached=!1,t(e=>{this.isDone=!0,this.result=e,this.nextCallback&&this.nextCallback(e)},e=>{this.isDone=!0,this.error=e,this.catchCallback&&this.catchCallback(e)})}catch(t){return this.next(void 0,t)}next(t,e){return this.callbackAttached&&Z(59440),this.callbackAttached=!0,this.isDone?this.error?this.wrapFailure(e,this.error):this.wrapSuccess(t,this.result):new r((n,s)=>{this.nextCallback=i=>{this.wrapSuccess(t,i).next(n,s)},this.catchCallback=i=>{this.wrapFailure(e,i).next(n,s)}})}toPromise(){return new Promise((t,e)=>{this.next(t,e)})}wrapUserFunction(t){try{let e=t();return e instanceof r?e:r.resolve(e)}catch(e){return r.reject(e)}}wrapSuccess(t,e){return t?this.wrapUserFunction(()=>t(e)):r.resolve(e)}wrapFailure(t,e){return t?this.wrapUserFunction(()=>t(e)):r.reject(e)}static resolve(t){return new r((e,n)=>{e(t)})}static reject(t){return new r((e,n)=>{n(t)})}static waitFor(t){return new r((e,n)=>{let s=0,i=0,o=!1;t.forEach(u=>{++s,u.next(()=>{++i,o&&i===s&&e()},B=>n(B))}),o=!0,i===s&&e()})}static or(t){let e=r.resolve(!1);for(let n of t)e=e.next(s=>s?r.resolve(s):n());return e}static forEach(t,e){let n=[];return t.forEach((s,i)=>{n.push(e.call(this,s,i))}),this.waitFor(n)}static mapArray(t,e){return new r((n,s)=>{let i=t.length,o=new Array(i),u=0;for(let B=0;B<i;B++){let l=B;e(t[l]).next(f=>{o[l]=f,++u,u===i&&n(o)},f=>s(f))}})}static doWhile(t,e){return new r((n,s)=>{let i=()=>{t()===!0?e().next(()=>{i()},s):n()};i()})}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function BD(r){let t=r.match(/Android ([\d.]+)/i),e=t?t[1].split(".").slice(0,2).join("."):"-1";return Number(e)}function Is(r){return r.name==="IndexedDbTransactionError"}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var SC="LruGarbageCollector",cD=1048576;function RC([r,t],[e,n]){let s=at(r,e);return s===0?at(t,n):s}var qB=class{constructor(t){this.ui=t,this.buffer=new Ut(RC),this.ci=0}li(){return++this.ci}Ei(t){let e=[t,this.li()];if(this.buffer.size<this.ui)this.buffer=this.buffer.add(e);else{let n=this.buffer.last();RC(e,n)<0&&(this.buffer=this.buffer.delete(n).add(e))}}get maxValue(){return this.buffer.last()[0]}},jB=class{constructor(t,e,n){this.garbageCollector=t,this.asyncQueue=e,this.localStore=n,this.hi=null}start(){this.garbageCollector.params.cacheSizeCollectionThreshold!==-1&&this.Ti(6e4)}stop(){this.hi&&(this.hi.cancel(),this.hi=null)}get started(){return this.hi!==null}Ti(t){Q(SC,`Garbage collection scheduled in ${t}ms`),this.hi=this.asyncQueue.enqueueAfterDelay("lru_garbage_collection",t,async()=>{this.hi=null;try{await this.localStore.collectGarbage(this.garbageCollector)}catch(e){Is(e)?Q(SC,"Ignoring IndexedDB error during garbage collection: ",e):await ws(e)}await this.Ti(3e5)})}},JB=class{constructor(t,e){this.Pi=t,this.params=e}calculateTargetCount(t,e){return this.Pi.Ii(t).next(n=>Math.floor(e/100*n))}nthSequenceNumber(t,e){if(e===0)return G.resolve(cs.Lr);let n=new qB(e);return this.Pi.forEachTarget(t,s=>n.Ei(s.sequenceNumber)).next(()=>this.Pi.Ri(t,s=>n.Ei(s))).next(()=>n.maxValue)}removeTargets(t,e,n){return this.Pi.removeTargets(t,e,n)}removeOrphanedDocuments(t,e){return this.Pi.removeOrphanedDocuments(t,e)}collect(t,e){return this.params.cacheSizeCollectionThreshold===-1?(Q("LruGarbageCollector","Garbage collection skipped; disabled"),G.resolve(vC)):this.getCacheSize(t).next(n=>n<this.params.cacheSizeCollectionThreshold?(Q("LruGarbageCollector",`Garbage collection skipped; Cache size ${n} is lower than threshold ${this.params.cacheSizeCollectionThreshold}`),vC):this.Ai(t,e))}getCacheSize(t){return this.Pi.getCacheSize(t)}Ai(t,e){let n,s,i,o,u,B,l,f=Date.now();return this.calculateTargetCount(t,this.params.percentileToCollect).next(d=>(d>this.params.maximumSequenceNumbersToCollect?(Q("LruGarbageCollector",`Capping sequence numbers to collect down to the maximum of ${this.params.maximumSequenceNumbersToCollect} from ${d}`),s=this.params.maximumSequenceNumbersToCollect):s=d,o=Date.now(),this.nthSequenceNumber(t,s))).next(d=>(n=d,u=Date.now(),this.removeTargets(t,n,e))).next(d=>(i=d,B=Date.now(),this.removeOrphanedDocuments(t,n))).next(d=>(l=Date.now(),Pr()<=ct.DEBUG&&Q("LruGarbageCollector",`LRU Garbage Collection
	Counted targets in ${o-f}ms
	Determined least recently used ${s} in `+(u-o)+`ms
	Removed ${i} targets in `+(B-u)+`ms
	Removed ${d} documents in `+(l-B)+`ms
Total Duration: ${l-f}ms`),G.resolve({didRun:!0,sequenceNumbersCollected:s,targetsRemoved:i,documentsRemoved:d})))}};function lD(r,t){return new JB(r,t)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Vp="firestore.googleapis.com",xC=!0,ta=class{constructor(t){if(t.host===void 0){if(t.ssl!==void 0)throw new K(k.INVALID_ARGUMENT,"Can't provide ssl option if host option is not set");this.host=Vp,this.ssl=xC}else this.host=t.host,this.ssl=t.ssl??xC;if(this.isUsingEmulator=t.emulatorOptions!==void 0,this.credentials=t.credentials,this.ignoreUndefinedProperties=!!t.ignoreUndefinedProperties,this.localCache=t.localCache,t._customHeaders&&(this._customHeaders={...t._customHeaders}),t.cacheSizeBytes===void 0)this.cacheSizeBytes=Lp;else{if(t.cacheSizeBytes!==-1&&t.cacheSizeBytes<cD)throw new K(k.INVALID_ARGUMENT,"cacheSizeBytes must be at least 1048576");this.cacheSizeBytes=t.cacheSizeBytes}if(zC("experimentalForceLongPolling",t.experimentalForceLongPolling,"experimentalAutoDetectLongPolling",t.experimentalAutoDetectLongPolling),this.experimentalForceLongPolling=!!t.experimentalForceLongPolling,this.experimentalForceLongPolling?this.experimentalAutoDetectLongPolling=!1:t.experimentalAutoDetectLongPolling===void 0?this.experimentalAutoDetectLongPolling=!0:this.experimentalAutoDetectLongPolling=!!t.experimentalAutoDetectLongPolling,this.experimentalLongPollingOptions=Pp(t.experimentalLongPollingOptions??{}),(function(n){if(n.timeoutSeconds!==void 0){if(isNaN(n.timeoutSeconds))throw new K(k.INVALID_ARGUMENT,`invalid long polling timeout: ${n.timeoutSeconds} (must not be NaN)`);if(n.timeoutSeconds<5)throw new K(k.INVALID_ARGUMENT,`invalid long polling timeout: ${n.timeoutSeconds} (minimum allowed value is 5)`);if(n.timeoutSeconds>30)throw new K(k.INVALID_ARGUMENT,`invalid long polling timeout: ${n.timeoutSeconds} (maximum allowed value is 30)`)}})(this.experimentalLongPollingOptions),this.useFetchStreams=!!t.useFetchStreams,t.grpcFlowControlWindow!==void 0){if(typeof t.grpcFlowControlWindow!="number"||t.grpcFlowControlWindow<=0||t.grpcFlowControlWindow>2147483647||!Number.isInteger(t.grpcFlowControlWindow))throw new K(k.INVALID_ARGUMENT,"grpcFlowControlWindow must be a positive integer and cannot exceed 2147483647");this.grpcFlowControlWindow=t.grpcFlowControlWindow}}isEqual(t){return this.host===t.host&&this.ssl===t.ssl&&this.credentials===t.credentials&&this.cacheSizeBytes===t.cacheSizeBytes&&this.experimentalForceLongPolling===t.experimentalForceLongPolling&&this.experimentalAutoDetectLongPolling===t.experimentalAutoDetectLongPolling&&(function(n,s){return n.timeoutSeconds===s.timeoutSeconds})(this.experimentalLongPollingOptions,t.experimentalLongPollingOptions)&&this.ignoreUndefinedProperties===t.ignoreUndefinedProperties&&this.useFetchStreams===t.useFetchStreams&&this.grpcFlowControlWindow===t.grpcFlowControlWindow&&(function(n,s){if(n===s)return!0;if(!n||!s)return!1;let i=Object.keys(n),o=Object.keys(s);if(i.length!==o.length)return!1;for(let u of i)if(n[u]!==s[u])return!1;return!0})(this._customHeaders,t._customHeaders)}},Fa=class{constructor(t,e,n,s){this._authCredentials=t,this._appCheckCredentials=e,this._databaseId=n,this._app=s,this.type="firestore-lite",this._persistenceKey="(lite)",this._settings=new ta({}),this._settingsFrozen=!1,this._emulatorOptions={},this._terminateTask="notTerminated"}get app(){if(!this._app)throw new K(k.FAILED_PRECONDITION,"Firestore was not initialized using the Firebase SDK. 'app' is not available");return this._app}get _initialized(){return this._settingsFrozen}get _terminated(){return this._terminateTask!=="notTerminated"}_setSettings(t){if(this._settingsFrozen)throw new K(k.FAILED_PRECONDITION,"Firestore has already been started and its settings can no longer be changed. You can only modify settings before calling any other methods on a Firestore object.");this._settings=new ta(t),this._emulatorOptions=t.emulatorOptions||{},t.credentials!==void 0&&(this._authCredentials=(function(n){if(!n)return new Ko;switch(n.type){case"firstParty":return new OB(n.sessionIndex||"0",n.iamToken||null,n.authTokenFactory||null);case"provider":return n.client;default:throw new K(k.INVALID_ARGUMENT,"makeAuthCredentialsProvider failed due to invalid credential type")}})(t.credentials))}_getSettings(){return this._settings}_getEmulatorOptions(){return this._emulatorOptions}_freezeSettings(){return this._settingsFrozen=!0,this._settings}_delete(){return this._terminateTask==="notTerminated"&&(this._terminateTask=this._terminate()),this._terminateTask}async _restart(){this._terminateTask==="notTerminated"?await this._terminate():this._terminateTask="notTerminated"}toJSON(){return{app:this._app,databaseId:this._databaseId,settings:this._settings}}_terminate(){return(function(e){let n=AC.get(e);n&&(Q(oD,"Removing Datastore"),AC.delete(e),n.terminate())})(this),Promise.resolve()}};function Pa(r,t,e,n={}){r=oe(r,Fa);let s=Eu(t),i=r._getSettings(),o={...i,emulatorOptions:r._getEmulatorOptions()},u=`${t}:${e}`;s&&Uf(`https://${u}`),i.host!==Vp&&i.host!==u&&be("Host has been set in both settings() and connectFirestoreEmulator(), emulator host will be used.");let B={...i,host:u,ssl:s,emulatorOptions:n};if(!$n(B,o)&&(r._setSettings(B),n.mockUserToken)){let l,f;if(typeof n.mockUserToken=="string")l=n.mockUserToken,f=Kt.MOCK_USER;else{l=Mf(n.mockUserToken,r._app?.options.projectId);let d=n.mockUserToken.sub||n.mockUserToken.user_id;if(!d)throw new K(k.INVALID_ARGUMENT,"mockUserToken must contain 'sub' or 'user_id' field!");f=new Kt(d)}r._authCredentials=new xB(new Jo(l,f))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ls=class r{constructor(t,e,n){this.converter=e,this._query=n,this.type="query",this.firestore=t}withConverter(t){return new r(this.firestore,t,this._query)}},kt=class r{constructor(t,e,n){this.converter=e,this._key=n,this.type="document",this.firestore=t}get _path(){return this._key.path}get id(){return this._key.path.lastSegment()}get path(){return this._key.path.canonicalString()}get parent(){return new un(this.firestore,this.converter,this._key.path.popLast())}withConverter(t){return new r(this.firestore,t,this._key)}toJSON(){return{type:r._jsonSchemaVersion,referencePath:this._key.toString()}}static fromJSON(t,e,n){if(Li(e,r._jsonSchema))return new r(t,n||null,new tt(Et.fromString(e.referencePath)))}};kt._jsonSchemaVersion="firestore/documentReference/1.0",kt._jsonSchema={type:Ot("string",kt._jsonSchemaVersion),referencePath:Ot("string")};var un=class r extends ls{constructor(t,e,n){super(t,e,Mi(n)),this._path=n,this.type="collection"}get id(){return this._query.path.lastSegment()}get path(){return this._query.path.canonicalString()}get parent(){let t=this._path.popLast();return t.isEmpty()?null:new kt(this.firestore,null,new tt(t))}withConverter(t){return new r(this.firestore,t,this._path)}};function hD(r,t,...e){if(r=Ce(r),KC("collection","path",t),r instanceof Fa){let n=Et.fromString(t,...e);return sC(n),new un(r,null,n)}{if(!(r instanceof kt||r instanceof un))throw new K(k.INVALID_ARGUMENT,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");let n=r._path.child(Et.fromString(t,...e));return sC(n),new un(r.firestore,null,n)}}function fD(r,t,...e){if(r=Ce(r),arguments.length===1&&(t=Jr.newId()),KC("doc","path",t),r instanceof Fa){let n=Et.fromString(t,...e);return rC(n),new kt(r,null,new tt(n))}{if(!(r instanceof kt||r instanceof un))throw new K(k.INVALID_ARGUMENT,"Expected first argument to doc() to be a CollectionReference, a DocumentReference or FirebaseFirestore");let n=r._path.child(Et.fromString(t,...e));return rC(n),new kt(r.firestore,r instanceof un?r.converter:null,new tt(n))}}/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var hs=class{constructor(t,e){this.pattern=t,this.options=e}isEqual(t){return this.pattern===t.pattern&&this.options===t.options}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var De=class r{constructor(t){this._values=(t||[]).map(e=>e)}toArray(){return this._values.map(t=>t)}isEqual(t){return(function(n,s){if(n.length!==s.length)return!1;for(let i=0;i<n.length;++i)if(n[i]!==s[i])return!1;return!0})(this._values,t._values)}toJSON(){return{type:r._jsonSchemaVersion,vectorValues:this._values}}static fromJSON(t){if(Li(t,r._jsonSchema)){if(Array.isArray(t.vectorValues)&&t.vectorValues.every(e=>typeof e=="number"))return new r(t.vectorValues);throw new K(k.INVALID_ARGUMENT,"Expected 'vectorValues' field to be a number array")}}};De._jsonSchemaVersion="firestore/vectorValue/1.0",De._jsonSchema={type:Ot("string",De._jsonSchemaVersion),vectorValues:Ot("object")};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var dD=/^__.*__$/,KB=class{constructor(t,e,n){this.data=t,this.fieldMask=e,this.fieldTransforms=n}toMutation(t,e){return this.fieldMask!==null?new $e(t,this.data,this.fieldMask,e,this.fieldTransforms):new pr(t,this.data,e,this.fieldTransforms)}},ea=class{constructor(t,e,n){this.data=t,this.fieldMask=e,this.fieldTransforms=n}toMutation(t,e){return new $e(t,this.data,this.fieldMask,e,this.fieldTransforms)}};function kp(r){switch(r){case 0:case 2:case 1:return!0;case 3:case 4:return!1;default:throw Z(40011,{dataSource:r})}}var zB=class r{constructor(t,e,n,s,i,o){this.settings=t,this.databaseId=e,this.serializer=n,this.ignoreUndefinedProperties=s,i===void 0&&this.validatePath(),this.fieldTransforms=i||[],this.fieldMask=o||[]}get path(){return this.settings.path}get dataSource(){return this.settings.dataSource}contextWith(t){return new r({...this.settings,...t},this.databaseId,this.serializer,this.ignoreUndefinedProperties,this.fieldTransforms,this.fieldMask)}childContextForField(t){let e=this.path?.child(t),n=this.contextWith({path:e,arrayElement:!1});return n.validatePathSegment(t),n}childContextForFieldPath(t){let e=this.path?.child(t),n=this.contextWith({path:e,arrayElement:!1});return n.validatePath(),n}childContextForArray(t){return this.contextWith({path:void 0,arrayElement:!0})}createError(t){return ra(t,this.settings.methodName,this.settings.hasConverter||!1,this.path,this.settings.targetDoc)}contains(t){return this.fieldMask.find(e=>t.isPrefixOf(e))!==void 0||this.fieldTransforms.find(e=>t.isPrefixOf(e.field))!==void 0}validatePath(){if(this.path)for(let t=0;t<this.path.length;t++)this.validatePathSegment(this.path.get(t))}validatePathSegment(t){if(t.length===0)throw this.createError("Document fields must not be empty");if(kp(this.dataSource)&&dD.test(t))throw this.createError('Document fields cannot begin and end with "__"')}},QB=class{constructor(t,e,n){this.databaseId=t,this.ignoreUndefinedProperties=e,this.serializer=n||Oa(t)}createContext(t,e,n,s=!1){return new zB({dataSource:t,methodName:e,targetDoc:n,path:le.emptyPath(),arrayElement:!1,hasConverter:s},this.databaseId,this.serializer,this.ignoreUndefinedProperties)}};function La(r){let t=r._freezeSettings(),e=Oa(r._databaseId);return new QB(r._databaseId,!!t.ignoreUndefinedProperties,e)}function oh(r,t,e,n,s,i={}){let o=r.createContext(i.merge||i.mergeFields?2:0,t,e,s);Bh("Data must be an object, but it was:",o,n);let u=Mp(n,o),B,l;if(i.merge)B=new Te(o.fieldMask),l=o.fieldTransforms;else if(i.mergeFields){let f=[];for(let d of i.mergeFields){let _=Tr(t,d,e);if(!o.contains(_))throw new K(k.INVALID_ARGUMENT,`Field '${_}' is specified in your field mask but missing from your input data.`);Up(f,_)||f.push(_)}B=new Te(f),l=o.fieldTransforms.filter(d=>B.covers(d.field))}else B=null,l=o.fieldTransforms;return new KB(new se(u),B,l)}var na=class r extends Dr{_toFieldTransform(t){if(t.dataSource!==2)throw t.dataSource===1?t.createError(`${this._methodName}() can only appear at the top level of your update data`):t.createError(`${this._methodName}() cannot be used with set() unless you pass {merge:true}`);return t.fieldMask.push(t.path),null}isEqual(t){return t instanceof r}};var $B=class r extends Dr{_toFieldTransform(t){return new lB(t.path,new hr)}isEqual(t){return t instanceof r}};function ah(r,t,e,n){let s=r.createContext(1,t,e);Bh("Data must be an object, but it was:",s,n);let i=[],o=se.empty();Hn(n,(B,l)=>{let f=ch(t,B,e);l=Ce(l);let d=s.childContextForFieldPath(f);if(l instanceof na)i.push(f);else{let _=Ir(l,d);_!=null&&(i.push(f),o.set(f,_))}});let u=new Te(i);return new ea(o,u,s.fieldTransforms)}function uh(r,t,e,n,s,i){let o=r.createContext(1,t,e),u=[Tr(t,n,e)],B=[s];if(i.length%2!=0)throw new K(k.INVALID_ARGUMENT,`Function ${t}() needs to be called with an even number of arguments that alternate between field names and values.`);for(let _=0;_<i.length;_+=2)u.push(Tr(t,i[_])),B.push(i[_+1]);let l=[],f=se.empty();for(let _=u.length-1;_>=0;--_)if(!Up(l,u[_])){let b=u[_],p=B[_];p=Ce(p);let O=o.childContextForFieldPath(b);if(p instanceof na)l.push(b);else{let V=Ir(p,O);V!=null&&(l.push(b),f.set(b,V))}}let d=new Te(l);return new ea(f,d,o.fieldTransforms)}function Ir(r,t,e){if(Hp(r=Ce(r)))return Bh("Unsupported field value:",t,r),Mp(r,t);if(r instanceof Dr)return(function(s,i){if(!kp(i.dataSource))throw i.createError(`${s._methodName}() can only be used with update() and set()`);if(!i.path)throw i.createError(`${s._methodName}() is not currently supported inside arrays`);let o=s._toFieldTransform(i);o&&i.fieldTransforms.push(o)})(r,t),null;if(r===void 0&&t.ignoreUndefinedProperties)return null;if(t.path&&t.fieldMask.push(t.path),r instanceof Array){if(t.settings.arrayElement&&t.dataSource!==4)throw t.createError("Nested arrays are not supported");return(function(s,i){let o=[],u=0;for(let B of s){let l=Ir(B,i.childContextForArray(u));l==null&&(l={nullValue:"NULL_VALUE"}),o.push(l),u++}return{arrayValue:{values:o}}})(r,t)}return(function(s,i,o){if((s=Ce(s))===null)return{nullValue:"NULL_VALUE"};if(typeof s=="number")return xa(i.serializer,s);if(typeof s=="boolean")return{booleanValue:s};if(typeof s=="string")return{stringValue:s};if(s instanceof Date){let u=At.fromDate(s);return{timestampValue:ai(i.serializer,u)}}if(s instanceof At){let u=new At(s.seconds,1e3*Math.floor(s.nanoseconds/1e3));return{timestampValue:ai(i.serializer,u)}}if(Gp(s)){let u=At.fromInstant(s),B=new At(u.seconds,1e3*Math.floor(u.nanoseconds/1e3));return{timestampValue:ai(i.serializer,B)}}if(s instanceof an)return{geoPointValue:{latitude:s.latitude,longitude:s.longitude}};if(s instanceof Qe)return s.subtype===0?{bytesValue:vB(i.serializer,s._byteString)}:(function(B,l){let f=l.toUint8Array(),d=new Uint8Array(f.length+1);return d[0]=l.subtype,d.set(f,1),{mapValue:{fields:{[Yr]:{bytesValue:vB(B,bt.fromUint8Array(d))}}}}})(i.serializer,s);if(s instanceof kt){let u=i.databaseId,B=s.firestore._databaseId;if(!B.isEqual(u))throw i.createError(`Document reference is for database ${B.projectId}/${B.database} but should be for database ${u.projectId}/${u.database}`);return{referenceValue:ih(s.firestore._databaseId||i.databaseId,s._key.path)}}if(s instanceof De)return(function(B,l){let f=B instanceof De?B.toArray():B;return{mapValue:{fields:{[Sa]:{stringValue:Ra},[cr]:{arrayValue:{values:f.map(_=>{if(typeof _!="number")throw l.createError("VectorValues must only contain numeric values.");return nh(l.serializer,_)})}}}}}})(s,i);if(s instanceof hs)return(function(B){return{mapValue:{fields:{[Ue]:{mapValue:{fields:{[$r]:{stringValue:B.pattern},[Wr]:{stringValue:B.options}}}}}}}})(s);if(s instanceof os)return(function(B){return{mapValue:{fields:{[lr]:{stringValue:B.value}}}}})(s);if(s instanceof Bs)return(function(B){return{mapValue:{fields:{[Un]:Ur(B.value)}}}})(s);if(s instanceof us)return(function(B){return{mapValue:{fields:{[hn]:{stringValue:B.stringValue}}}}})(s);if(s instanceof as)return(function(B){return{mapValue:{fields:{[on]:{mapValue:{fields:{[li]:Ur(B.seconds),[hi]:Ur(B.increment)}}}}}}})(s);if(s instanceof wr)return(function(){return{mapValue:{fields:{[th]:{nullValue:"NULL_VALUE"}}}}})();if(s instanceof yr)return(function(){return{mapValue:{fields:{[ki]:{nullValue:"NULL_VALUE"}}}}})();if(Op(s))return s._toProto(i.serializer);throw i.createError(`Unsupported field value: ${ba(s)}`)})(r,t)}function Mp(r,t){let e={};return JC(r)?t.path&&t.path.length>0&&t.fieldMask.push(t.path):Hn(r,(n,s)=>{let i=Ir(s,t.childContextForField(n));i!=null&&(e[n]=i)}),{mapValue:{fields:e}}}function Gp(r){if(typeof r!="object"||r===null)return!1;if(typeof Temporal<"u"&&typeof Temporal.Instant=="function"&&r instanceof Temporal.Instant)return!0;let t=r;return t[Symbol.toStringTag]==="Temporal.Instant"&&typeof t.i=="bigint"}function Hp(r){return!(typeof r!="object"||r===null||r instanceof Array||r instanceof Date||r instanceof At||r instanceof an||r instanceof Qe||r instanceof kt||r instanceof Dr||r instanceof De||r instanceof wr||r instanceof yr||r instanceof Bs||r instanceof us||r instanceof hs||r instanceof os||r instanceof as||Gp(r)||Op(r))}function Bh(r,t,e){if(!Hp(e)||!Pi(e)){let n=ba(e);throw n==="an object"?t.createError(r+" a custom object"):t.createError(r+" "+n)}}function Tr(r,t,e){if((t=Ce(t))instanceof On)return t._internalPath;if(typeof t=="string")return ch(r,t);throw ra("Field path arguments must be of type string or ",r,!1,void 0,e)}var CD=new RegExp("[~\\*/\\[\\]]");function ch(r,t,e){if(t.search(CD)>=0)throw ra(`Invalid field path (${t}). Paths must not contain '~', '*', '/', '[', or ']'`,r,!1,void 0,e);try{return new On(...t.split("."))._internalPath}catch{throw ra(`Invalid field path (${t}). Paths must not be empty, begin with '.', end with '.', or contain '..'`,r,!1,void 0,e)}}function ra(r,t,e,n,s){let i=n&&!n.isEmpty(),o=s!==void 0,u=`Function ${t}() called with invalid data`;e&&(u+=" (via `toFirestore()`)"),u+=". ";let B="";return(i||o)&&(B+=" (found",i&&(B+=` in field ${n}`),o&&(B+=` in document ${s}`),B+=")"),new K(k.INVALID_ARGUMENT,u+r+B)}function Up(r,t){return r.some(e=>e.isEqual(t))}function qp(r){return typeof r._readUserData=="function"}/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var te=class r{constructor(t){this.optionDefinitions=t}_getKnownOptions(t,e){let n=se.empty();for(let s in this.optionDefinitions)if(this.optionDefinitions.hasOwnProperty(s)){let i=this.optionDefinitions[s];if(s in t){let o=t[s],u;i.nestedOptions&&Pi(o)?u={mapValue:{fields:new r(i.nestedOptions).getOptionsProto(e,o)}}:o&&(u=Ir(o,e)??void 0),u&&n.set(le.fromServerFormat(i.serverName),u)}}return n}getOptionsProto(t,e,n){let s=this._getKnownOptions(e,t);if(n){let i=new Map(jC(n,(o,u)=>[le.fromServerFormat(u),o!==void 0?Ir(o,t):null]));s.setAll(i)}return s.value.mapValue.fields??{}}};/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function pD(r){return typeof r=="object"&&r!==null&&!!("nullValue"in r&&(r.nullValue===null||r.nullValue==="NULL_VALUE")||"booleanValue"in r&&(r.booleanValue===null||typeof r.booleanValue=="boolean")||"integerValue"in r&&(r.integerValue===null||typeof r.integerValue=="number"||typeof r.integerValue=="string")||"doubleValue"in r&&(r.doubleValue===null||typeof r.doubleValue=="number")||"timestampValue"in r&&(r.timestampValue===null||(function(e){return typeof e=="object"&&e!==null&&"seconds"in e&&(e.seconds===null||typeof e.seconds=="number"||typeof e.seconds=="string")&&"nanos"in e&&(e.nanos===null||typeof e.nanos=="number")})(r.timestampValue))||"stringValue"in r&&(r.stringValue===null||typeof r.stringValue=="string")||"bytesValue"in r&&(r.bytesValue===null||r.bytesValue instanceof Uint8Array)||"referenceValue"in r&&(r.referenceValue===null||typeof r.referenceValue=="string")||"geoPointValue"in r&&(r.geoPointValue===null||(function(e){return typeof e=="object"&&e!==null&&"latitude"in e&&(e.latitude===null||typeof e.latitude=="number")&&"longitude"in e&&(e.longitude===null||typeof e.longitude=="number")})(r.geoPointValue))||"arrayValue"in r&&(r.arrayValue===null||(function(e){return typeof e=="object"&&e!==null&&!(!("values"in e)||e.values!==null&&!Array.isArray(e.values))})(r.arrayValue))||"mapValue"in r&&(r.mapValue===null||(function(e){return typeof e=="object"&&e!==null&&!(!("fields"in e)||e.fields!==null&&!Pi(e.fields))})(r.mapValue))||"fieldReferenceValue"in r&&(r.fieldReferenceValue===null||typeof r.fieldReferenceValue=="string")||"functionValue"in r&&(r.functionValue===null||(function(e){return typeof e=="object"&&e!==null&&!(!("name"in e)||e.name!==null&&typeof e.name!="string"||!("args"in e)||e.args!==null&&!Array.isArray(e.args))})(r.functionValue))||"pipelineValue"in r&&(r.pipelineValue===null||(function(e){return typeof e=="object"&&e!==null&&!(!("stages"in e)||e.stages!==null&&!Array.isArray(e.stages))})(r.pipelineValue)))}function gD(){return new $B("serverTimestamp")}function jp(r){return new De(r)}/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function U(r){let t;return r instanceof We?r:(t=Pi(r)?ED(r):r instanceof Array?_D(r):Jp(r,void 0),t)}function eB(r){if(r instanceof We)return r;if(r instanceof De)return Di(r);if(Array.isArray(r))return Di(jp(r));throw new Error("Unsupported value: "+typeof r)}function Va(r){return ZC(r)?xo(r):U(r)}var We=class{constructor(){this._protoValueType="ProtoValue"}add(t){return new F("add",[this,U(t)],"add")}asBoolean(){if(this instanceof Pn)return this;if(this instanceof fs)return new ia(this);if(this instanceof Fn)return new XB(this);if(this instanceof F)return new sa(this);throw new K("invalid-argument",`Conversion of type ${typeof this} to BooleanExpression not supported.`)}subtract(t){return new F("subtract",[this,U(t)],"subtract")}multiply(t){return new F("multiply",[this,U(t)],"multiply")}divide(t){return new F("divide",[this,U(t)],"divide")}mod(t){return new F("mod",[this,U(t)],"mod")}equal(t){return new F("equal",[this,U(t)],"equal").asBoolean()}notEqual(t){return new F("not_equal",[this,U(t)],"notEqual").asBoolean()}lessThan(t){return new F("less_than",[this,U(t)],"lessThan").asBoolean()}lessThanOrEqual(t){return new F("less_than_or_equal",[this,U(t)],"lessThanOrEqual").asBoolean()}greaterThan(t){return new F("greater_than",[this,U(t)],"greaterThan").asBoolean()}greaterThanOrEqual(t){return new F("greater_than_or_equal",[this,U(t)],"greaterThanOrEqual").asBoolean()}arrayConcat(t,...e){let n=[t,...e].map(s=>U(s));return new F("array_concat",[this,...n],"arrayConcat")}arrayContains(t){return new F("array_contains",[this,U(t)],"arrayContains").asBoolean()}arrayContainsAll(t){let e=Array.isArray(t)?new ir(t.map(U),"arrayContainsAll"):t;return new F("array_contains_all",[this,e],"arrayContainsAll").asBoolean()}arrayContainsAny(t){let e=Array.isArray(t)?new ir(t.map(U),"arrayContainsAny"):t;return new F("array_contains_any",[this,e],"arrayContainsAny").asBoolean()}arrayReverse(){return new F("array_reverse",[this])}arrayLength(){return new F("array_length",[this],"arrayLength")}equalAny(t){let e=Array.isArray(t)?new ir(t.map(U),"equalAny"):t;return new F("equal_any",[this,e],"equalAny").asBoolean()}notEqualAny(t){let e=Array.isArray(t)?new ir(t.map(U),"notEqualAny"):t;return new F("not_equal_any",[this,e],"notEqualAny").asBoolean()}exists(){return new F("exists",[this],"exists").asBoolean()}charLength(){return new F("char_length",[this],"charLength")}like(t){return new F("like",[this,U(t)],"like").asBoolean()}regexContains(t){return new F("regex_contains",[this,U(t)],"regexContains").asBoolean()}regexFind(t){return new F("regex_find",[this,U(t)],"regexFind")}regexFindAll(t){return new F("regex_find_all",[this,U(t)],"regexFindAll")}regexMatch(t){return new F("regex_match",[this,U(t)],"regexMatch").asBoolean()}stringContains(t){return new F("string_contains",[this,U(t)],"stringContains").asBoolean()}startsWith(t){return new F("starts_with",[this,U(t)],"startsWith").asBoolean()}endsWith(t){return new F("ends_with",[this,U(t)],"endsWith").asBoolean()}toLower(){return new F("to_lower",[this],"toLower")}toUpper(){return new F("to_upper",[this],"toUpper")}trim(t){let e=[this];return t&&e.push(U(t)),new F("trim",e,"trim")}ltrim(t){let e=[this];return t&&e.push(U(t)),new F("ltrim",e,"ltrim")}rtrim(t){let e=[this];return t&&e.push(U(t)),new F("rtrim",e,"rtrim")}type(){return new F("type",[this])}isType(t){return new F("is_type",[this,Di(t)],"isType").asBoolean()}stringConcat(t,...e){let n=[t,...e].map(U);return new F("string_concat",[this,...n],"stringConcat")}stringIndexOf(t){return new F("string_index_of",[this,U(t)],"stringIndexOf")}stringRepeat(t){return new F("string_repeat",[this,U(t)],"stringRepeat")}stringReplaceAll(t,e){return new F("string_replace_all",[this,U(t),U(e)],"stringReplaceAll")}stringReplaceOne(t,e){return new F("string_replace_one",[this,U(t),U(e)],"stringReplaceOne")}concat(t,...e){let n=[t,...e].map(U);return new F("concat",[this,...n],"concat")}reverse(){return new F("reverse",[this],"reverse")}arrayFilter(t,e){return new F("array_filter",[this,U(t),e],"arrayFilter")}arrayTransform(t,e){return new F("array_transform",[this,U(t),e],"arrayTransform")}arrayTransformWithIndex(t,e,n){return new F("array_transform",[this,U(t),U(e),n],"arrayTransformWithIndex")}arraySlice(t,e){let n=[this,U(t)];return e!==void 0&&n.push(U(e)),new F("array_slice",n,"arraySlice")}arrayFirst(){return new F("array_first",[this],"arrayFirst")}arrayFirstN(t){return new F("array_first_n",[this,U(t)],"arrayFirstN")}arrayLast(){return new F("array_last",[this],"arrayLast")}arrayLastN(t){return new F("array_last_n",[this,U(t)],"arrayLastN")}arrayMaximum(){return new F("maximum",[this],"arrayMaximum")}arrayMaximumN(t){return new F("maximum_n",[this,U(t)],"arrayMaximumN")}arrayMinimum(){return new F("minimum",[this],"arrayMinimum")}arrayMinimumN(t){return new F("minimum_n",[this,U(t)],"arrayMinimumN")}arrayIndexOf(t){return new F("array_index_of",[this,U(t),U("first")],"arrayIndexOf")}arrayLastIndexOf(t){return new F("array_index_of",[this,U(t),U("last")],"arrayLastIndexOf")}arrayIndexOfAll(t){return new F("array_index_of_all",[this,U(t)],"arrayIndexOfAll")}byteLength(){return new F("byte_length",[this],"byteLength")}ceil(){return new F("ceil",[this])}floor(){return new F("floor",[this])}abs(){return new F("abs",[this])}exp(){return new F("exp",[this])}mapGet(t){return new F("map_get",[this,Di(t)],"mapGet")}mapSet(t,e,...n){let s=[this,U(t),U(e),...n.map(U)];return new F("map_set",s,"mapSet")}mapKeys(){return new F("map_keys",[this],"mapKeys")}mapValues(){return new F("map_values",[this],"mapValues")}mapEntries(){return new F("map_entries",[this],"mapEntries")}getField(t){return new F("get_field",[this,U(t)],"get_field")}count(){return me._create("count",[this],"count")}sum(){return me._create("sum",[this],"sum")}average(){return me._create("average",[this],"average")}minimum(){return me._create("minimum",[this],"minimum")}maximum(){return me._create("maximum",[this],"maximum")}first(){return me._create("first",[this],"first")}last(){return me._create("last",[this],"last")}arrayAgg(){return me._create("array_agg",[this],"arrayAgg")}arrayAggDistinct(){return me._create("array_agg_distinct",[this],"arrayAggDistinct")}countDistinct(){return me._create("count_distinct",[this],"countDistinct")}logicalMaximum(t,...e){let n=[t,...e];return new F("maximum",[this,...n.map(U)],"logicalMaximum")}logicalMinimum(t,...e){let n=[t,...e];return new F("minimum",[this,...n.map(U)],"minimum")}vectorLength(){return new F("vector_length",[this],"vectorLength")}cosineDistance(t){return new F("cosine_distance",[this,eB(t)],"cosineDistance")}dotProduct(t){return new F("dot_product",[this,eB(t)],"dotProduct")}euclideanDistance(t){return new F("euclidean_distance",[this,eB(t)],"euclideanDistance")}unixMicrosToTimestamp(){return new F("unix_micros_to_timestamp",[this],"unixMicrosToTimestamp")}timestampToUnixMicros(){return new F("timestamp_to_unix_micros",[this],"timestampToUnixMicros")}unixMillisToTimestamp(){return new F("unix_millis_to_timestamp",[this],"unixMillisToTimestamp")}timestampToUnixMillis(){return new F("timestamp_to_unix_millis",[this],"timestampToUnixMillis")}unixSecondsToTimestamp(){return new F("unix_seconds_to_timestamp",[this],"unixSecondsToTimestamp")}timestampToUnixSeconds(){return new F("timestamp_to_unix_seconds",[this],"timestampToUnixSeconds")}timestampAdd(t,e){return new F("timestamp_add",[this,U(t),U(e)],"timestampAdd")}timestampSubtract(t,e){return new F("timestamp_subtract",[this,U(t),U(e)],"timestampSubtract")}timestampDiff(t,e){return new F("timestamp_diff",[this,Va(t),U(e)],"timestampDiff")}timestampExtract(t,e){let n=[this,U(t)];return e&&n.push(U(e)),new F("timestamp_extract",n,"timestampExtract")}documentId(){return new F("document_id",[this],"documentId")}parent(){return new F("parent",[this],"parent")}substring(t,e){let n=U(t);return new F("substring",e===void 0?[this,n]:[this,n,U(e)],"substring")}arrayGet(t){return new F("array_get",[this,U(t)],"arrayGet")}isError(){return new F("is_error",[this],"isError").asBoolean()}ifError(t){let e=new F("if_error",[this,U(t)],"ifError");return t instanceof Pn?e.asBoolean():e}isAbsent(){return new F("is_absent",[this],"isAbsent").asBoolean()}mapRemove(t){return new F("map_remove",[this,U(t)],"mapRemove")}mapMerge(t,...e){let n=U(t),s=e.map(U);return new F("map_merge",[this,n,...s],"mapMerge")}pow(t){return new F("pow",[this,U(t)])}trunc(t){return t===void 0?new F("trunc",[this]):new F("trunc",[this,U(t)],"trunc")}round(t){return t===void 0?new F("round",[this]):new F("round",[this,U(t)],"round")}collectionId(){return new F("collection_id",[this])}length(){return new F("length",[this])}ln(){return new F("ln",[this])}sqrt(){return new F("sqrt",[this])}stringReverse(){return new F("string_reverse",[this])}ifAbsent(t){return new F("if_absent",[this,U(t)],"ifAbsent")}ifNull(t){return new F("if_null",[this,U(t)],"ifNull")}coalesce(t,...e){return new F("coalesce",[this,U(t),...e.map(U)],"coalesce")}join(t){return new F("join",[this,U(t)],"join")}log10(){return new F("log10",[this])}arraySum(){return new F("sum",[this])}split(t){return new F("split",[this,U(t)])}timestampTruncate(t,e){let n=[this,U(t)];return e&&n.push(U(e)),new F("timestamp_trunc",n)}ascending(){return DD(this)}descending(){return yD(this)}as(t){return new YB(this,t,"as")}},me=class r{constructor(t,e){this.name=t,this.params=e,this.exprType="AggregateFunction",this._protoValueType="ProtoValue"}static _create(t,e,n){let s=new r(t,e);return s._methodName=n,s}as(t){return new WB(this,t,"as")}over(t){return new tc(this.name,this.params,new ZB(t),"over")}_toProto(t){return{functionValue:{name:this.name,args:this.params.map(e=>e._toProto(t))}}}_readUserData(t){t=this._methodName?t.contextWith({methodName:this._methodName}):t,this.params.forEach(e=>e._readUserData(t))}},WB=class{constructor(t,e,n){this.aggregate=t,this.alias=e,this._methodName=n}_readUserData(t){this.aggregate._readUserData(t)}},YB=class{constructor(t,e,n){this.expr=t,this.alias=e,this._methodName=n,this.exprType="AliasedExpression",this.selectable=!0}_readUserData(t){this.expr._readUserData(t)}},ir=class extends We{constructor(t,e){super(),this.fi=t,this._methodName=e,this.expressionType="ListOfExpressions"}_toProto(t){return{arrayValue:{values:this.fi.map(e=>e._toProto(t))}}}_readUserData(t){this.fi.forEach(e=>e._readUserData(t))}},Fn=class extends We{constructor(t,e){super(),this.fieldPath=t,this._methodName=e,this.expressionType="Field",this.selectable=!0}get _fieldPath(){return this.fieldPath}get fieldName(){return this.fieldPath.canonicalString()}get alias(){return this.fieldName}get expr(){return this}geoDistance(t){return new F("geo_distance",[this,U(t)],"geoDistance")}_toProto(t){return{fieldReferenceValue:this.fieldPath.canonicalString()}}_readUserData(t){}};function xo(r){return mD(r,"field")}function mD(r,t){return new Fn(typeof r=="string"?He===r?Fp()._internalPath:Tr("field",r):r._internalPath,t)}var fs=class r extends We{constructor(t,e){super(),this.value=t,this._methodName=e,this.expressionType="Constant"}static _fromProto(t){let e=new r(t,void 0);return e._protoValue=t,e}_toProto(t){return Y(this._protoValue!==void 0,237),this._protoValue}_getValue(){return this._protoValue}_readUserData(t){t=this._methodName?t.contextWith({methodName:this._methodName}):t,pD(this._protoValue)||(this._protoValue=Ir(this.value,t))}};function Di(r,t){return Jp(r,"constant")}function Jp(r,t){let e=new fs(r,t);return typeof r=="boolean"?new ia(e):e}var F=class extends We{constructor(t,e,n,s){super(),this.name=t,this.params=e,this.expressionType="Function",this._optionsProto=void 0,n!==void 0&&(this._methodName=n),s!==void 0&&(this._options=s)}get _optionsUtil(){return new te({})}_toProto(t){let e={functionValue:{name:this.name,args:this.params.map(n=>n._toProto(t))}};return this._optionsProto&&(e.functionValue.options=this._optionsProto),e}_readUserData(t){t=this._methodName?t.contextWith({methodName:this._methodName}):t,this.params.forEach(e=>e._readUserData(t)),this._options&&(this._optionsProto=this._optionsUtil.getOptionsProto(t,this._options))}},Pn=class r extends We{get _methodName(){return this._expr._methodName}countIf(){return me._create("count_if",[this],"countIf")}not(){return new F("not",[this],"not").asBoolean()}conditional(t,e){return new F("conditional",[this,t,e],"conditional")}ifError(t){let e=U(t),n=new F("if_error",[this,e],"ifError");return e instanceof r?n.asBoolean():n}_toProto(t){return this._expr._toProto(t)}_readUserData(t){this._expr._readUserData(t)}},sa=class extends Pn{constructor(t){super(),this._expr=t,this.expressionType="Function"}},ia=class extends Pn{constructor(t){super(),this._expr=t,this.expressionType="Constant"}_getValue(){return this._expr._getValue()}},XB=class extends Pn{constructor(t){super(),this._expr=t,this.expressionType="Field"}};function ED(r,t){let e=[];for(let n in r)if(Object.prototype.hasOwnProperty.call(r,n)){let s=r[n];e.push(Di(n)),e.push(U(s))}return new F("map",e,"map")}function _D(r){return(function(e,n){return new F("array",e.map(s=>U(s)),n)})(r,"array")}function DD(r){return new oa(Va(r),"ascending","ascending")}function yD(r){return new oa(Va(r),"descending","descending")}var oa=class{constructor(t,e,n){this.expr=t,this.direction=e,this._methodName=n,this._protoValueType="ProtoValue"}_toProto(t){return{mapValue:{fields:{direction:jo(this.direction),expression:this.expr._toProto(t)}}}}_readUserData(t){this.expr._readUserData(t)}};function nB(r){return r instanceof We}var ZB=class{constructor(t){this._protoValueType="ProtoValue";let e=t.sort;this.partition=(t.partition??[]).map(Va),this.sort=e===void 0?[]:Array.isArray(e)?e:[e],this.documents=t.documents,this.range=t.range}_toProto(t){let e={};return this.partition.length>0&&(e.partition={arrayValue:{values:this.partition.map(n=>n._toProto(t))}}),this.sort.length>0&&(e.sort={arrayValue:{values:this.sort.map(n=>n._toProto(t))}}),this.documents!==void 0&&(e.documents=this.frameToProto(t,this.documents)),this.range!==void 0&&(e.range=this.frameToProto(t,this.range)),{mapValue:{fields:e}}}_readUserData(t){this.partition.forEach(e=>e._readUserData(t)),this.sort.forEach(e=>e._readUserData(t));for(let e of[this.documents,this.range])e!==void 0&&(nB(e.preceding)&&e.preceding._readUserData(t),nB(e.following)&&e.following._readUserData(t))}frameToProto(t,e){let n={};e.preceding!==void 0&&(n.preceding=this.frameBoundToProto(t,e.preceding,"preceding")),e.following!==void 0&&(n.following=this.frameBoundToProto(t,e.following,"following"));let s=e.unit;return s!==void 0&&(n.unit=jo(s)),{mapValue:{fields:n}}}frameBoundToProto(t,e,n){if(typeof e=="number")return xa(t,e);if(ZC(e))return jo(e);if(nB(e))return e._toProto(t);throw new K("invalid-argument",`Invalid window frame bound: '${n}'. Expected a number, 'current', 'unbounded', or an Expression.`)}},tc=class{constructor(t,e=[],n,s){this.name=t,this.params=e,this.window=n,this._methodName=s,this.exprType="WindowFunction",this._protoValueType="ProtoValue"}as(t){return new ec(this,t,"as")}_toProto(t){let e={functionValue:{name:this.name,args:this.params.map(n=>n._toProto(t))}};return this.window===void 0?e:{functionValue:{name:"over",args:[e,this.window._toProto(t)]}}}_readUserData(t){t=this._methodName?t.contextWith({methodName:this._methodName}):t,this.params.forEach(e=>e._readUserData(t)),this.window?._readUserData(t)}},ec=class{constructor(t,e,n){this.windowFunction=t,this.alias=e,this._methodName=n}_readUserData(t){this.windowFunction._readUserData(t)}};/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ie=class{constructor(t){this.optionsProto=void 0,{rawOptions:this.rawOptions,...this.knownOptions}=t}_readUserData(t){this.optionsProto=this._optionsUtil.getOptionsProto(t,this.knownOptions,this.rawOptions)}_toProto(t){return{name:this._name,options:this.optionsProto}}},aa=class extends ie{get _name(){return"add_fields"}get _optionsUtil(){return new te({})}constructor(t,e){super(e),this.fields=t}_toProto(t){return{...super._toProto(t),args:[_i(t,this.fields)]}}_readUserData(t){super._readUserData(t),Ln(this.fields,t)}};var ua=class extends ie{get _name(){return"aggregate"}get _optionsUtil(){return new te({})}constructor(t,e,n){super(n),this.groups=t,this.accumulators=e}_toProto(t){return{...super._toProto(t),args:[_i(t,this.accumulators),_i(t,this.groups)]}}_readUserData(t){super._readUserData(t),Ln(this.groups,t),Ln(this.accumulators,t)}},Ba=class extends ie{get _name(){return"distinct"}get _optionsUtil(){return new te({})}constructor(t,e){super(e),this.groups=t}_toProto(t){return{...super._toProto(t),args:[_i(t,this.groups)]}}_readUserData(t){super._readUserData(t),Ln(this.groups,t)}},ds=class extends ie{get _name(){return"collection"}get _optionsUtil(){return new te({forceIndex:{serverName:"force_index"}})}constructor(t,e){super(e),this.gi=wD(t)}_toProto(t){return{...super._toProto(t),args:[{referenceValue:this.gi}]}}_readUserData(t){super._readUserData(t)}},Cs=class extends ie{get _name(){return"collection_group"}get _optionsUtil(){return new te({forceIndex:{serverName:"force_index"}})}constructor(t,e){super(e),this.collectionId=t}_toProto(t){return{...super._toProto(t),args:[{referenceValue:""},{stringValue:this.collectionId}]}}_readUserData(t){super._readUserData(t)}};var yi=class extends ie{get _name(){return"database"}get _optionsUtil(){return new te({})}_toProto(t){return{...super._toProto(t)}}_readUserData(t){super._readUserData(t)}},wi=class extends ie{get _name(){return"documents"}get _optionsUtil(){return new te({})}constructor(t,e){if(super(e),!t||t.length===0)throw new K(k.INVALID_ARGUMENT,"Empty document paths are not allowed in DocumentsSource");let n=t.map(i=>i.startsWith("/")?i:"/"+i),s=new Set(n);if(s.size!==n.length)throw new K(k.INVALID_ARGUMENT,"Duplicate document paths are not allowed in DocumentsSource");this.yi=n,this.wi=s}_toProto(t){return{...super._toProto(t),args:this.yi.map(e=>({referenceValue:e}))}}_readUserData(t){super._readUserData(t)}};var ps=class extends ie{get _name(){return"where"}get _optionsUtil(){return new te({})}constructor(t,e){super(e),this.condition=t}_toProto(t){return{...super._toProto(t),args:[this.condition._toProto(t)]}}_readUserData(t){super._readUserData(t),Ln(this.condition,t)}};var Cn=class extends ie{get _name(){return"limit"}get _optionsUtil(){return new te({})}constructor(t,e){Y(!isNaN(t)&&t!==1/0&&t!==-1/0,34860),super(e),this.limit=t}_toProto(t){return{...super._toProto(t),args:[xa(t,this.limit)]}}},ca=class extends ie{get _name(){return"offset"}get _optionsUtil(){return new te({})}constructor(t,e){super(e),this.offset=t}_toProto(t){return{...super._toProto(t),args:[xa(t,this.offset)]}}},nc=class extends ie{get _name(){return"select"}get _optionsUtil(){return new te({})}constructor(t,e){super(e),this.selections=t}_toProto(t){return{...super._toProto(t),args:[_i(t,this.selections)]}}_readUserData(t){super._readUserData(t),Ln(this.selections,t)}},Oe=class extends ie{get _name(){return"sort"}get _optionsUtil(){return new te({})}constructor(t,e){super(e),this.orderings=t}_toProto(t){return{...super._toProto(t),args:this.orderings.map(e=>e._toProto(t))}}_readUserData(t){super._readUserData(t),Ln(this.orderings,t)}};var rc=class r extends ie{get _name(){return"replace_with"}get _optionsUtil(){return new te({})}constructor(t,e){super(e),this.map=t}_toProto(t){return{...super._toProto(t),args:[this.map._toProto(t),jo(r.Si)]}}_readUserData(t){super._readUserData(t),Ln(this.map,t)}};rc.Si="full_replace";function wD(r){let t=typeof r=="string"?r:r.path;return t.startsWith("/")?t:"/"+t}function Ln(r,t){return qp(r)?r._readUserData(t):Array.isArray(r)?r.forEach(e=>e._readUserData(t)):r instanceof Map?r.forEach(e=>e._readUserData(t)):Object.values(r).forEach(e=>e._readUserData(t)),r}/**
 * @license
 * Copyright 2026 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var sc=class r{constructor(t,e,n,s){this._db=t,this.userDataReader=e,this._userDataWriter=n,this.stages=s}Fi(t,e){let n=this.userDataReader.createContext(3,t);return qp(e)?e._readUserData(n):Array.isArray(e)?e.forEach(s=>s._readUserData(n)):e.forEach(s=>s._readUserData(n)),e}where(t){let e=this.stages.map(n=>n);return this.Fi("where",t),e.push(new ps(t,{})),new r(this._db,this.userDataReader,this._userDataWriter,e)}limit(t){let e=this.stages.map(n=>n);return e.push(new Cn(t,{})),new r(this._db,this.userDataReader,this._userDataWriter,e)}sort(t,...e){let n=this.stages.map(s=>s);return"orderings"in t?n.push(new Oe(this.Fi("sort",t.orderings),{})):n.push(new Oe(this.Fi("sort",[t,...e]),{})),new r(this._db,this.userDataReader,this._userDataWriter,n)}Oi(t){return{pipeline:{stages:this.stages.map(e=>e._toProto(t))}}}};// Copyright 2024 Google LLC* @license
var Wt=class{constructor(t,e,n){this.serializer=t,this.stages=e,this.listenOptions=n,this.isCorePipeline=!0}getPipelineCollection(){return ka(this)}getPipelineCollectionGroup(){return lh(this)}getPipelineCollectionId(){return ID(this)}getPipelineDocuments(){return ic(this)}getPipelineFlavor(){return(function(e){let n="exact";return e.stages.forEach((s,i)=>{s._name!==Ba.name&&s._name!==ua.name||(n="keyless"),s._name===nc.name&&n==="exact"&&(n="augmented"),s._name===aa.name&&i<e.stages.length-1&&n==="exact"&&(n="augmented")}),n})(this)}getPipelineSourceType(){return vn(this)}};function vn(r){let t=r.stages[0];return t instanceof ds||t instanceof Cs||t instanceof yi||t instanceof wi?t._name:"unknown"}function ka(r){if(vn(r)==="collection")return r.stages[0].gi}function lh(r){if(vn(r)==="collection_group")return r.stages[0].collectionId}function ID(r){switch(vn(r)){case"collection":return Et.fromString(ka(r)).lastSegment();case"collection_group":return lh(r);default:return}}function ic(r){if(vn(r)==="documents")return r.stages[0].yi}var A=class r{constructor(t,e){this.type=t,this.value=e}static Mi(){return new r("ERROR",void 0)}static Ni(){return new r("UNSET",void 0)}static Bi(){return new r("NULL",Xr)}static newValue(t){return Ee(t)?new r("NULL",Xr):(function(n){return!!n&&"booleanValue"in n})(t)?new r("BOOLEAN",t):qe(t)?new r("INT",t):je(t)?new r("DOUBLE",t):(function(n){return!!n&&"timestampValue"in n&&!!n.timestampValue})(t)?new r("TIMESTAMP",t):(function(n){return!!n&&"stringValue"in n})(t)?new r("STRING",t):(function(n){return!!n&&"bytesValue"in n})(t)?new r("BYTES",t):t.referenceValue?new r("REFERENCE",t):t.geoPointValue?new r("GEO_POINT",t):ts(t)?new r("ARRAY",t):BB(t)?new r("VECTOR",t):or(t)?new r("MAP",t):new r("ERROR",void 0)}Li(){return this.type==="ERROR"||this.type==="UNSET"}$i(){return this.type==="NULL"}};function ui(r){if(!r.Li())return r.value}function Kp(r){return r instanceof Pn?r._expr:r}function et(r){if((r=Kp(r))instanceof Fn)return new oc(r);if(r instanceof fs)return new ac(r);if(r instanceof ir)return new uc(r);if(r instanceof F){if(r.name==="add")return new Bc(r);if(r.name==="subtract")return new cc(r);if(r.name==="multiply")return new lc(r);if(r.name==="divide")return new hc(r);if(r.name==="mod")return new fc(r);if(r.name==="and")return new dc(r);if(r.name==="equal")return new Ac(r);if(r.name==="not_equal")return new vc(r);if(r.name==="less_than")return new Sc(r);if(r.name==="less_than_or_equal")return new Rc(r);if(r.name==="greater_than")return new xc(r);if(r.name==="greater_than_or_equal")return new Nc(r);if(r.name==="array_concat")return new Oc(r);if(r.name==="array_reverse")return new Fc(r);if(r.name==="array_contains")return new Pc(r);if(r.name==="array_contains_all")return new Lc(r);if(r.name==="array_contains_any")return new Vc(r);if(r.name==="array_length")return new kc(r);if(r.name==="array_element")return new Mc(r);if(r.name==="equal_any")return new la(r);if(r.name==="not_equal_any")return new gc(r);if(r.name==="is_nan")return new mc(r);if(r.name==="is_not_nan")return new Ec(r);if(r.name==="is_null")return new _c(r);if(r.name==="is_not_null")return new Dc(r);if(r.name==="is_error")return new yc(r);if(r.name==="exists")return new wc(r);if(r.name==="not")return new gs(r);if(r.name==="or")return new Cc(r);if(r.name==="xor")return new pc(r);if(r.name==="conditional")return new Ic(r);if(r.name==="maximum")return new Tc(r);if(r.name==="minimum")return new bc(r);if(r.name==="reverse")return new Gc(r);if(r.name==="replace_first")return new Hc(r);if(r.name==="replace_all")return new Uc(r);if(r.name==="char_length")return new qc(r);if(r.name==="byte_length")return new jc(r);if(r.name==="like")return new Jc(r);if(r.name==="regex_contains")return new Kc(r);if(r.name==="regex_match")return new zc(r);if(r.name==="string_contains")return new Qc(r);if(r.name==="starts_with")return new $c(r);if(r.name==="ends_with")return new Wc(r);if(r.name==="to_lower")return new Yc(r);if(r.name==="to_upper")return new Xc(r);if(r.name==="trim")return new Zc(r);if(r.name==="string_concat")return new tl(r);if(r.name==="map_get")return new el(r);if(r.name==="cosine_distance")return new nl(r);if(r.name==="dot_product")return new rl(r);if(r.name==="euclidean_distance")return new sl(r);if(r.name==="vector_length")return new il(r);if(r.name==="unix_micros_to_timestamp")return new ol(r);if(r.name==="timestamp_to_unix_micros")return new Bl(r);if(r.name==="unix_millis_to_timestamp")return new al(r);if(r.name==="timestamp_to_unix_millis")return new cl(r);if(r.name==="unix_seconds_to_timestamp")return new ul(r);if(r.name==="timestamp_to_unix_seconds")return new ll(r);if(r.name==="timestamp_add")return new hl(r);if(r.name==="timestamp_subtract")return new fl(r)}throw new Error(`Unknown Expr : ${r}`)}var oc=class{constructor(t){this.expr=t}evaluate(t,e){if(this.expr.fieldName===He)return A.newValue({referenceValue:qo(t.serializer,e.key)});if(this.expr.fieldName==="__update_time__")return A.newValue({timestampValue:Ro(t.serializer,e.version)});if(this.expr.fieldName==="__create_time__")return A.newValue({timestampValue:Ro(t.serializer,e.createTime)});let n=e.data.field(this.expr._fieldPath);return n?Aa(n)?A.newValue((function(i,o){if(i.serverTimestampBehavior==="estimate")return{timestampValue:Ro(i.serializer,nt.fromTimestamp(zr(o)))};if(i.serverTimestampBehavior==="previous"){let u=Vi(o);if(u)return u}return{nullValue:"NULL_VALUE"}})(t,n)):A.newValue(n):A.Ni()}},ac=class{constructor(t){this.expr=t}evaluate(t,e){return A.newValue(this.expr._getValue())}},uc=class{constructor(t){this.expr=t}evaluate(t,e){let n=this.expr.fi.map(s=>et(s).evaluate(t,e));return n.some(s=>s.Li())?A.Mi():A.newValue({arrayValue:{values:n.map(s=>s.value)}})}};function Yt(r){return je(r)?Number(r.doubleValue):Number(r.integerValue)}function Ye(r){return BigInt(r.integerValue)}var TD=BigInt("0x7fffffffffffffff"),bD=-BigInt("0x8000000000000000"),br=class{constructor(t){this.expr=t}evaluate(t,e){Y(this.expr.params.length>=2,24778);let n=et(this.expr.params[0]).evaluate(t,e),s=et(this.expr.params[1]).evaluate(t,e),i=this.Ui(n,s);for(let o of this.expr.params.slice(2)){let u=et(o).evaluate(t,e);i=this.Ui(i,u)}return i}Ui(t,e){if(t.Li()||e.Li())return A.Mi();if(t.$i()||e.$i())return A.Bi();let n=t.value,s=e.value;if(!je(n)&&!qe(n)||!je(s)&&!qe(s))return A.Mi();if(je(n)||je(s)){let i=this.ki(n,s);return i?A.newValue(i):A.Mi()}if(qe(n)&&qe(s)){let i=this.Qi(n,s);return i===void 0?A.Mi():typeof i=="number"?A.newValue({doubleValue:i}):i<bD||i>TD?A.Mi():A.newValue({integerValue:`${i}`})}return A.Mi()}};function pn(r,t){return Mt(r)!==Mt(t)?"TYPE_MISMATCH":Qt(r)||Qt(t)?"NOT_EQ":Ee(r)&&Ee(t)?"EQ":Ee(r)||Ee(t)?"NULL":ts(r)&&ts(t)?(function(n,s){if(n.values?.length!==s.values?.length)return"NOT_EQ";let i=!1;for(let o=0;o<(n.values?.length??0);o++){let u=n.values[o],B=s.values[o];switch(pn(u,B)){case"EQ":break;case"NOT_EQ":case"TYPE_MISMATCH":return"NOT_EQ";case"NULL":i=!0;break;default:Z(44609,{qi:u,Ki:B})}}return i?"NULL":"EQ"})(r.arrayValue,t.arrayValue):BB(r)&&BB(t)||or(r)&&or(t)?(function(n,s){let i=n.fields||{},o=s.fields||{};if(Br(i)!==Br(o))return"NOT_EQ";let u=!1;for(let B in i)if(i.hasOwnProperty(B)){if(o[B]===void 0)return"NOT_EQ";switch(pn(i[B],o[B])){case"NOT_EQ":case"TYPE_MISMATCH":return"NOT_EQ";case"NULL":u=!0}}return u?"NULL":"EQ"})(r.mapValue,t.mapValue):(function(n,s){return Ae(n,s,{xe:!1,be:!0,Se:!0})})(r,t)?"EQ":"NOT_EQ"}var Bc=class extends br{Qi(t,e){return Ye(t)+Ye(e)}ki(t,e){return{doubleValue:Yt(t)+Yt(e)}}},cc=class extends br{constructor(t){super(t),this.expr=t}Qi(t,e){return Ye(t)-Ye(e)}ki(t,e){return{doubleValue:Yt(t)-Yt(e)}}},lc=class extends br{constructor(t){super(t),this.expr=t}Qi(t,e){return Ye(t)*Ye(e)}ki(t,e){return{doubleValue:Yt(t)*Yt(e)}}},hc=class extends br{constructor(t){super(t),this.expr=t}Qi(t,e){let n=Ye(e);if(n!==BigInt(0))return Ye(t)/n}ki(t,e){let n=Yt(e);return n===0?{doubleValue:Qr(n)?Number.NEGATIVE_INFINITY:Number.POSITIVE_INFINITY}:{doubleValue:Yt(t)/n}}},fc=class extends br{constructor(t){super(t),this.expr=t}Qi(t,e){let n=Ye(e);if(n!==BigInt(0))return Ye(t)%n}ki(t,e){let n=Yt(e);if(n!==0)return{doubleValue:Yt(t)%n}}},dc=class{constructor(t){this.expr=t}evaluate(t,e){let n=!1,s=!1;for(let i of this.expr.params){let o=et(i).evaluate(t,e);switch(o.type){case"BOOLEAN":if(!o.value?.booleanValue)return A.newValue(zt);break;case"NULL":s=!0;break;default:n=!0}}return n?A.Mi():s?A.Bi():A.newValue(he)}},gs=class{constructor(t){this.expr=t}evaluate(t,e){Y(this.expr.params.length===1,9634);let n=et(this.expr.params[0]).evaluate(t,e);switch(n.type){case"BOOLEAN":return A.newValue({booleanValue:!n.value?.booleanValue});case"NULL":return A.Bi();default:return A.Mi()}}},Cc=class{constructor(t){this.expr=t}evaluate(t,e){let n=!1,s=!1;for(let i of this.expr.params){let o=et(i).evaluate(t,e);switch(o.type){case"BOOLEAN":if(o.value?.booleanValue)return A.newValue(he);break;case"NULL":s=!0;break;default:n=!0}}return n?A.Mi():s?A.Bi():A.newValue(zt)}},pc=class r{constructor(t){this.expr=t}evaluate(t,e){let n=!1,s=!1;for(let i of this.expr.params){let o=et(i).evaluate(t,e);switch(o.type){case"BOOLEAN":n=r.xor(n,!!o.value?.booleanValue);break;case"NULL":s=!0;break;default:return A.Mi()}}return s?A.Bi():A.newValue({booleanValue:n})}static xor(t,e){return(t||e)&&!(t&&e)}},la=class{constructor(t){this.expr=t}evaluate(t,e){Y(this.expr.params.length===2,55094);let n=!1,s=et(this.expr.params[0]).evaluate(t,e);switch(s.type){case"NULL":n=!0;break;case"ERROR":case"UNSET":return A.Mi()}let i=et(this.expr.params[1]).evaluate(t,e);switch(i.type){case"ARRAY":break;case"NULL":n=!0;break;default:return A.Mi()}if(n)return A.Bi();for(let o of i.value?.arrayValue?.values??[])switch(Ee(s.value)&&Ee(o)?"EQ":pn(s.value,o)){case"EQ":return A.newValue(he);case"NOT_EQ":case"TYPE_MISMATCH":break;case"NULL":n=!0;break;default:Z(44608,{value:s.value,candidate:o})}return n?A.Bi():A.newValue(zt)}},gc=class{constructor(t){this.expr=t}evaluate(t,e){return new gs(new F("not",[new F("equal_any",this.expr.params)])).evaluate(t,e)}},mc=class{constructor(t){this.expr=t}evaluate(t,e){Y(this.expr.params.length===1,23322);let n=et(this.expr.params[0]).evaluate(t,e);switch(n.type){case"INT":return A.newValue(zt);case"DOUBLE":return A.newValue({booleanValue:isNaN(Yt(n.value))});case"NULL":return A.Bi();default:return A.Mi()}}},Ec=class{constructor(t){this.expr=t}evaluate(t,e){return Y(this.expr.params.length===1,50406),new gs(new F("not",[new F("is_nan",this.expr.params)])).evaluate(t,e)}},_c=class{constructor(t){this.expr=t}evaluate(t,e){switch(Y(this.expr.params.length===1,23123),et(this.expr.params[0]).evaluate(t,e).type){case"NULL":return A.newValue(he);case"UNSET":case"ERROR":return A.Mi();default:return A.newValue(zt)}}},Dc=class{constructor(t){this.expr=t}evaluate(t,e){return Y(this.expr.params.length===1,23167),new gs(new F("not",[new F("is_null",this.expr.params)])).evaluate(t,e)}},yc=class{constructor(t){this.expr=t}evaluate(t,e){return Y(this.expr.params.length===1,5228),et(this.expr.params[0]).evaluate(t,e).type==="ERROR"?A.newValue(he):A.newValue(zt)}},wc=class{constructor(t){this.expr=t}evaluate(t,e){switch(Y(this.expr.params.length===1,6877),et(this.expr.params[0]).evaluate(t,e).type){case"ERROR":return A.Mi();case"UNSET":return A.newValue(zt);default:return A.newValue(he)}}},Ic=class{constructor(t){this.expr=t}evaluate(t,e){Y(this.expr.params.length===3,11706);let n=et(this.expr.params[0]).evaluate(t,e);switch(n.type){case"BOOLEAN":return n.value?.booleanValue?et(this.expr.params[1]).evaluate(t,e):et(this.expr.params[2]).evaluate(t,e);case"NULL":return et(this.expr.params[2]).evaluate(t,e);default:return A.Mi()}}},Tc=class{constructor(t){this.expr=t}evaluate(t,e){let n=this.expr.params.map(i=>et(i).evaluate(t,e)),s;for(let i of n)switch(i.type){case"ERROR":case"UNSET":case"NULL":continue;default:s=s===void 0||fe(i.value,s.value)>0?i:s}return s===void 0?A.Bi():s}},bc=class{constructor(t){this.expr=t}evaluate(t,e){let n=this.expr.params.map(i=>et(i).evaluate(t,e)),s;for(let i of n)switch(i.type){case"ERROR":case"UNSET":case"NULL":continue;default:s=s===void 0||fe(i.value,s.value)<0?i:s}return s===void 0?A.Bi():s}},Vn=class{constructor(t){this.expr=t}evaluate(t,e){Y(this.expr.params.length===2,31033,`${this.expr.name}() function should have exactly 2 params`);let n=et(this.expr.params[0]).evaluate(t,e);switch(n.type){case"ERROR":case"UNSET":return A.Mi()}let s=et(this.expr.params[1]).evaluate(t,e);switch(s.type){case"ERROR":case"UNSET":return A.Mi()}return this.Wi(n,s)}},Ac=class extends Vn{constructor(t){super(t),this.expr=t}Wi(t,e){if(t.$i()&&e.$i())return A.newValue(he);if(t.$i()||e.$i()||Qt(t.value)||Qt(e.value)||Mt(t.value)!==Mt(e.value))return A.newValue(zt);switch(pn(t.value,e.value)){case"EQ":return A.newValue(he);case"NOT_EQ":return A.newValue(zt);case"NULL":return A.Bi();default:Z(44615,{left:t,right:e})}}},vc=class extends Vn{constructor(t){super(t),this.expr=t}Wi(t,e){switch(pn(t.value,e.value)){case"EQ":return A.newValue(zt);case"NOT_EQ":case"TYPE_MISMATCH":return A.newValue(he);case"NULL":return A.Bi();default:Z(44614,{left:t,right:e})}}},Sc=class extends Vn{constructor(t){super(t),this.expr=t}Wi(t,e){return Mt(t.value)!==Mt(e.value)||Qt(t.value)||Qt(e.value)?A.newValue(zt):A.newValue({booleanValue:fe(t.value,e.value)<0})}},Rc=class extends Vn{constructor(t){super(t),this.expr=t}Wi(t,e){return Mt(t.value)!==Mt(e.value)||Qt(t.value)||Qt(e.value)?A.newValue(zt):pn(t.value,e.value)==="EQ"?A.newValue(he):A.newValue({booleanValue:fe(t.value,e.value)<0})}},xc=class extends Vn{constructor(t){super(t),this.expr=t}Wi(t,e){return Mt(t.value)!==Mt(e.value)||Qt(t.value)||Qt(e.value)?A.newValue(zt):A.newValue({booleanValue:fe(t.value,e.value)>0})}},Nc=class extends Vn{constructor(t){super(t),this.expr=t}Wi(t,e){return Mt(t.value)!==Mt(e.value)||Qt(t.value)||Qt(e.value)?A.newValue(zt):pn(t.value,e.value)==="EQ"?A.newValue(he):A.newValue({booleanValue:fe(t.value,e.value)>0})}},Oc=class{constructor(t){this.expr=t}evaluate(t,e){throw new Error("Unimplemented")}},Fc=class{constructor(t){this.expr=t}evaluate(t,e){Y(this.expr.params.length===1,216);let n=et(this.expr.params[0]).evaluate(t,e);switch(n.type){case"NULL":return A.Bi();case"ARRAY":{let s=n.value.arrayValue?.values??[];return A.newValue({arrayValue:{values:[...s].reverse()}})}default:return A.Mi()}}},Pc=class{constructor(t){this.expr=t}evaluate(t,e){return Y(this.expr.params.length===2,52884),new la(new F("eq_any",[this.expr.params[1],this.expr.params[0]])).evaluate(t,e)}},Lc=class{constructor(t){this.expr=t}evaluate(t,e){Y(this.expr.params.length===2,1392);let n=!1,s=et(this.expr.params[0]).evaluate(t,e);switch(s.type){case"ARRAY":break;case"NULL":n=!0;break;default:return A.Mi()}let i=et(this.expr.params[1]).evaluate(t,e);switch(i.type){case"ARRAY":break;case"NULL":n=!0;break;default:return A.Mi()}if(n)return A.Bi();let o=i.value?.arrayValue?.values??[],u=s.value?.arrayValue?.values??[];for(let B of o){let l=!1;n=!1;for(let f of u){switch(Ee(B)&&Ee(f)?"EQ":pn(B,f)){case"EQ":l=!0;break;case"NOT_EQ":case"TYPE_MISMATCH":break;case"NULL":n=!0;break;default:Z(44613,{value:f,search:B})}if(l)break}if(!l)return A.newValue(zt)}return A.newValue(he)}},Vc=class{constructor(t){this.expr=t}evaluate(t,e){Y(this.expr.params.length===2,2680);let n=!1,s=et(this.expr.params[0]).evaluate(t,e);switch(s.type){case"ARRAY":break;case"NULL":n=!0;break;default:return A.Mi()}let i=et(this.expr.params[1]).evaluate(t,e);switch(i.type){case"ARRAY":break;case"NULL":n=!0;break;default:return A.Mi()}if(n)return A.Bi();let o=i.value?.arrayValue?.values??[],u=s.value?.arrayValue?.values??[];for(let B of u)for(let l of o)switch(Ee(B)&&Ee(l)?"EQ":pn(B,l)){case"EQ":return A.newValue(he);case"NOT_EQ":case"TYPE_MISMATCH":break;case"NULL":n=!0;break;default:Z(60403,{value:B,search:l})}return n?A.Bi():A.newValue(zt)}},kc=class{constructor(t){this.expr=t}evaluate(t,e){Y(this.expr.params.length===1,38605);let n=et(this.expr.params[0]).evaluate(t,e);switch(n.type){case"NULL":return A.Bi();case"ARRAY":return A.newValue({integerValue:`${n.value?.arrayValue?.values?.length??0}`});default:return A.Mi()}}},Mc=class{constructor(t){this.expr=t}evaluate(t,e){throw new Error("Unimplemented")}},Gc=class{constructor(t){this.expr=t}evaluate(t,e){Y(this.expr.params.length===1,1508);let n=et(this.expr.params[0]).evaluate(t,e);switch(n.type){case"NULL":return A.Bi();case"BYTES":{let s=n.value?.bytesValue;if(typeof s=="string"){let i=bt.fromBase64String(s).toUint8Array();return i.reverse(),A.newValue({bytesValue:bt.fromUint8Array(i).toBase64()})}return A.newValue({bytesValue:new Uint8Array(s).reverse()})}case"STRING":{let s=n.value?.stringValue,i=new Intl.__PRIVATE_Segmenter(void 0,{granularity:"grapheme"}).segment(s),o=Array.from(i,u=>u.segment).reverse();return A.newValue({stringValue:o.join("")})}default:return A.Mi()}}},Hc=class{constructor(t){this.expr=t}evaluate(t,e){throw new Error("Unimplemented")}},Uc=class{constructor(t){this.expr=t}evaluate(t,e){throw new Error("Unimplemented")}},qc=class{constructor(t){this.expr=t}evaluate(t,e){Y(this.expr.params.length===1,19400);let n=et(this.expr.params[0]).evaluate(t,e);switch(n.type){case"NULL":return A.Bi();case"STRING":{let s=(function(o){let u=0;for(let B=0;B<o.length;B++){let l=o.codePointAt(B);if(l===void 0)return;if(l<=65535)if(l>=55296&&l<=57343)if(l<=56319){let f=o.codePointAt(B+1);f!==void 0&&f>=56320&&f<=57343?(u+=1,B++):u+=1}else u+=1;else u+=1;else{if(!(l<=1114111))return;u+=1,B++}}return u})(n.value.stringValue);return s===void 0?A.Mi():A.newValue({integerValue:s})}default:return A.Mi()}}},jc=class{constructor(t){this.expr=t}evaluate(t,e){Y(this.expr.params.length===1,8486);let n=et(this.expr.params[0]).evaluate(t,e);switch(n.type){case"BYTES":{let s=n.value?.bytesValue;return typeof s=="string"?A.newValue({integerValue:bt.fromBase64String(s).toUint8Array().length}):A.newValue({integerValue:new Uint8Array(s).length})}case"STRING":{let s=(function(o){let u=0;for(let B=0;B<o.length;B++){let l=o.codePointAt(B);if(l===void 0)return;if(l>=55296&&l<=57343){if(!(l<=56319))return;{let f=o.codePointAt(B+1);if(f===void 0||!(f>=56320&&f<=57343))return;u+=4,B++}}else if(l<=127)u+=1;else if(l<=2047)u+=2;else if(l<=65535)u+=3;else{if(!(l<=1114111))return;u+=4,B++}}return u})(n.value?.stringValue);return s===void 0?A.Mi():A.newValue({integerValue:s})}case"NULL":return A.Bi();default:return A.Mi()}}},kn=class{constructor(t){this.expr=t}evaluate(t,e){Y(this.expr.params.length===2,39773,`${this.expr.name}() function should have exactly two parameters`);let n=!1,s=et(this.expr.params[0]).evaluate(t,e);switch(s.type){case"STRING":break;case"NULL":n=!0;break;default:return A.Mi()}let i=et(this.expr.params[1]).evaluate(t,e);switch(i.type){case"STRING":break;case"NULL":n=!0;break;default:return A.Mi()}return n?A.Bi():this.Gi(s.value?.stringValue,i.value?.stringValue)}},Jc=class extends kn{Gi(t,e){try{let n=(function(o){let u="";for(let B=0;B<o.length;B++){let l=o.charAt(B);switch(l){case"_":u+=".";break;case"%":u+=".*";break;case"\\":case".":case"*":case"?":case"+":case"^":case"$":case"|":case"(":case")":case"[":case"]":case"{":case"}":u+="\\"+l;break;default:u+=l}}return"^"+u+"$"})(e),s=yo.compile(n);return A.newValue({booleanValue:s.matches(t)})}catch(n){return be(`Invalid LIKE pattern converted to regex: ${e}, returning error. Error: ${n}`),A.Mi()}}},Kc=class extends kn{Gi(t,e){try{let n=yo.compile(e);return A.newValue({booleanValue:n.test(t)})}catch{return be(`Invalid regex pattern found in regex_contains: ${e}, returning error`),A.Mi()}}},zc=class extends kn{Gi(t,e){try{return A.newValue({booleanValue:yo.compile(e).matches(t)})}catch{return be(`Invalid regex pattern found in regex_match: ${e}, returning error`),A.Mi()}}},Qc=class extends kn{Gi(t,e){return A.newValue({booleanValue:t.includes(e)})}},$c=class extends kn{Gi(t,e){return A.newValue({booleanValue:t.startsWith(e)})}},Wc=class extends kn{Gi(t,e){return A.newValue({booleanValue:t.endsWith(e)})}},Yc=class{constructor(t){this.expr=t}evaluate(t,e){Y(this.expr.params.length===1,29079);let n=et(this.expr.params[0]).evaluate(t,e);switch(n.type){case"STRING":return A.newValue({stringValue:n.value?.stringValue?.toLowerCase()});case"NULL":return A.Bi();default:return A.Mi()}}},Xc=class{constructor(t){this.expr=t}evaluate(t,e){Y(this.expr.params.length===1,60487);let n=et(this.expr.params[0]).evaluate(t,e);switch(n.type){case"STRING":return A.newValue({stringValue:n.value?.stringValue?.toUpperCase()});case"NULL":return A.Bi();default:return A.Mi()}}},Zc=class{constructor(t){this.expr=t}evaluate(t,e){Y(this.expr.params.length===1,28544);let n=et(this.expr.params[0]).evaluate(t,e);switch(n.type){case"STRING":return A.newValue({stringValue:n.value?.stringValue?.trim()});case"NULL":return A.Bi();default:return A.Mi()}}},tl=class{constructor(t){this.expr=t}evaluate(t,e){let n=this.expr.params.map(o=>et(o).evaluate(t,e)),s="",i=!1;for(let o of n)switch(o.type){case"STRING":s+=o.value.stringValue;break;case"NULL":i=!0;break;default:return A.Mi()}return i?A.Bi():A.newValue({stringValue:s})}},el=class{constructor(t){this.expr=t}evaluate(t,e){Y(this.expr.params.length===2,4483);let n=et(this.expr.params[0]).evaluate(t,e);switch(n.type){case"UNSET":return A.Ni();case"MAP":break;default:return A.Mi()}let s=et(this.expr.params[1]).evaluate(t,e);if(s.type!=="STRING")return A.Mi();let i=n.value?.mapValue?.fields?.[s.value?.stringValue];return i===void 0?A.Ni():A.newValue(i)}},Ii=class{constructor(t){this.expr=t}evaluate(t,e){Y(this.expr.params.length===2,25231,`${this.expr.name}() function should have exactly 2 params`);let n=!1,s=et(this.expr.params[0]).evaluate(t,e);switch(s.type){case"VECTOR":break;case"NULL":n=!0;break;default:return A.Mi()}let i=et(this.expr.params[1]).evaluate(t,e);switch(i.type){case"VECTOR":break;case"NULL":n=!0;break;default:return A.Mi()}if(n)return A.Bi();let o=cB(s.value),u=cB(i.value);if(o===void 0||u===void 0||o.values?.length!==u.values?.length)return A.Mi();let B=this.ji(o,u);return B===void 0||isNaN(B)?A.Mi():A.newValue({doubleValue:B})}},nl=class extends Ii{ji(t,e){let n=t?.values??[],s=e?.values??[];if(n.length===0)return;let i=0,o=0,u=0;for(let l=0;l<n.length;l++){if(!fn(n[l])||!fn(s[l]))return;let f=Yt(n[l]),d=Yt(s[l]);i+=f*d,o+=f*f,u+=d*d}let B=Math.sqrt(o)*Math.sqrt(u);if(B!==0)return 1-Math.max(-1,Math.min(1,i/B))}},rl=class extends Ii{ji(t,e){let n=t?.values??[],s=e?.values??[];if(n.length===0)return 0;let i=0;for(let o=0;o<n.length;o++){if(!fn(n[o])||!fn(s[o]))return;i+=Yt(n[o])*Yt(s[o])}return i}},sl=class extends Ii{ji(t,e){let n=t?.values??[],s=e?.values??[];if(n.length===0)return 0;let i=0;for(let o=0;o<n.length;o++){if(!fn(n[o])||!fn(s[o]))return;let u=Yt(n[o]),B=Yt(s[o]);i+=Math.pow(u-B,2)}return Math.sqrt(i)}},il=class{constructor(t){this.expr=t}evaluate(t,e){Y(this.expr.params.length===1,39044);let n=et(this.expr.params[0]).evaluate(t,e);switch(n.type){case"VECTOR":{let s=cB(n.value);return A.newValue({integerValue:s?.values?.length??0})}case"NULL":return A.Bi();default:return A.Mi()}}},Ti=BigInt(-62135596800),bi=BigInt(253402300799),ha=BigInt(1e3),Sn=BigInt(1e6),AD=Ti*ha,vD=bi*ha+BigInt(999),SD=Ti*Sn,RD=bi*Sn+BigInt(999999);function hh(r){return r>=SD&&r<=RD}function zp(r){return r>=Ti&&r<=bi}function Ai(r,t){let e=BigInt(r);return!(e<Ti||e>bi)&&!(t<0||t>=1e9)&&(e!==Ti||t===0)&&!(e===bi&&t>999999999)}function Qp(r,t){return t<0?{seconds:r-1,nanos:t+1e9}:{seconds:r,nanos:t}}function fh(r){return BigInt(r.seconds)*Sn+BigInt(Math.trunc(r.nanoseconds/1e3))}var vi=class{constructor(t){this.expr=t}evaluate(t,e){Y(this.expr.params.length===1,49262,`${this.expr.name}() function should have exactly one parameter`);let n=et(this.expr.params[0]).evaluate(t,e);switch(n.type){case"INT":return this.toTimestamp(BigInt(n.value.integerValue));case"NULL":return A.Bi();default:return A.Mi()}}},ol=class extends vi{toTimestamp(t){if(!hh(t))return A.Mi();let e=Number(t/Sn),n=Number(t%Sn*BigInt(1e3)),s=Qp(e,n);return e=s.seconds,n=s.nanos,Ai(e,n)?A.newValue({timestampValue:{seconds:e,nanos:n}}):A.Mi()}},al=class extends vi{toTimestamp(t){if(!(function(o){return o>=AD&&o<=vD})(t))return A.Mi();let e=Number(t/ha),n=Number(t%ha*BigInt(1e6)),s=Qp(e,n);return e=s.seconds,n=s.nanos,Ai(e,n)?A.newValue({timestampValue:{seconds:e,nanos:n}}):A.Mi()}},ul=class extends vi{toTimestamp(t){if(!zp(t))return A.Mi();let e=Number(t);return A.newValue({timestampValue:{seconds:e,nanos:0}})}},Si=class{constructor(t){this.expr=t}evaluate(t,e){Y(this.expr.params.length===1,1265,`${this.expr.name}() function should have exactly one parameter`);let n=et(this.expr.params[0]).evaluate(t,e);switch(n.type){case"TIMESTAMP":break;case"NULL":return A.Bi();default:return A.Mi()}let s=sh(n.value.timestampValue);return Ai(s.seconds,s.nanoseconds)?this.zi(s):A.Mi()}},Bl=class extends Si{zi(t){let e=fh(t);return hh(e)?A.newValue({integerValue:`${e.toString()}`}):A.Mi()}},cl=class extends Si{zi(t){let e=fh(t),n=e/BigInt(1e3),s=e%BigInt(1e3);return n>BigInt(0)||s===BigInt(0)?A.newValue({integerValue:n.toString()}):A.newValue({integerValue:(n-BigInt(1)).toString()})}},ll=class extends Si{zi(t){let e=BigInt(t.seconds);return zp(e)?A.newValue({integerValue:e.toString()}):A.Mi()}},fa=class{constructor(t){this.expr=t}evaluate(t,e){Y(this.expr.params.length===3,2775,`${this.expr.name}() function should have exactly 3 parameters`);let n=!1,s=et(this.expr.params[0]).evaluate(t,e);switch(s.type){case"TIMESTAMP":break;case"NULL":n=!0;break;default:return A.Mi()}let i=et(this.expr.params[1]).evaluate(t,e),o;switch(i.type){case"STRING":if(o=(function(W){switch(W){case"microsecond":return"microsecond";case"millisecond":return"millisecond";case"second":return"second";case"minute":return"minute";case"hour":return"hour";case"day":return"day";default:return}})(i.value.stringValue),o===void 0)return A.Mi();break;case"NULL":n=!0;break;default:return A.Mi()}let u=et(this.expr.params[2]).evaluate(t,e);switch(u.type){case"INT":break;case"NULL":n=!0;break;default:return A.Mi()}if(n)return A.Bi();let B=BigInt(u.value.integerValue),l;try{switch(o){case"microsecond":l=B;break;case"millisecond":l=B*BigInt(1e3);break;case"second":l=B*BigInt(1e6);break;case"minute":l=B*BigInt(6e7);break;case"hour":l=B*BigInt(36e8);break;case"day":l=B*BigInt(864e8);break;default:return A.Mi()}if(o!=="microsecond"&&B!==BigInt(0)&&l/B!==BigInt(this.Hi(o)))return A.Mi()}catch(J){return be(`Error during timestamp arithmetic: ${J}`),A.Mi()}let f=sh(s.value.timestampValue);if(!Ai(f.seconds,f.nanoseconds))return A.Mi();let d=fh(f),_=this.Ji(d,l);if(!hh(_))return A.Mi();let b=Number(_/Sn),p=_%Sn,O=Number((p<0?p+Sn:p)*BigInt(1e3)),V=p<0?b-1:b;return Ai(V,O)?A.newValue({timestampValue:{seconds:V,nanos:O}}):A.Mi()}Hi(t){switch(t){case"millisecond":return 1e3;case"second":return 1e6;case"minute":return 6e7;case"hour":return 36e8;case"day":return 864e8;default:return 1}}},hl=class extends fa{Ji(t,e){return t+e}},fl=class extends fa{Ji(t,e){return t-e}};/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Ri(r){if((r=Kp(r))instanceof Fn)return`fld(${r.fieldName})`;if(r instanceof fs)return`cst(${(function(e){return e===null?"null":typeof e=="number"?e.toString():typeof e=="string"?`"${e}"`:e instanceof kt?`ref(${e.path})`:e instanceof De?`vec(${JSON.stringify(e)})`:JSON.stringify(e)})(r.value)})`;if(r instanceof F)return`fn(${r.name},[${r.params.map(Ri).join(",")}])`;if(r.expressionType==="ListOfExpressions")return`list([${r.fi.map(Ri).join(",")}])`;throw new Error(`Unrecognized expr ${JSON.stringify(r,null,2)}`)}function xD(r){if(r instanceof aa)return`${r._name}(${bo(r.fields)})`;if(r instanceof ua){let t=`${r._name}(${bo(r.accumulators)})`;return r.groups.size>0&&(t+=`grouping(${bo(r.groups)})`),t}if(r instanceof Ba)return`${r._name}(${bo(r.groups)})`;if(r instanceof ds)return`${r._name}(${r.gi})`;if(r instanceof Cs)return`${r._name}(${r.collectionId})`;if(r instanceof yi)return`${r._name}()`;if(r instanceof wi)return`${r._name}(${r.yi.sort()})`;if(r instanceof ps)return`${r._name}(${Ri(r.condition)})`;if(r instanceof Cn)return`${r._name}(${r.limit})`;if(r instanceof Oe)return`${r._name}(${(function(e){return e.map(n=>`${Ri(n.expr)}${n.direction}`).join(",")})(r.orderings)})`;throw new Error(`Unrecognized stage ${r._name}`)}function bo(r){return`${Array.from(r.entries()).sort().map(([t,e])=>`${t}=${Ri(e)}`).join(",")}`}function Bn(r){return r.stages.map(t=>xD(t)).join("|")}function $p(r,t){return Bn(r)===Bn(t)}function Ht(r){return r instanceof Wt}function NC(r){return Ht(r)?Bn(r):ii(r)}function Wp(r){return Ht(r)?Bn(r):(function(e){return`${Ep(Ke(e))}|lt:${e.limitType}`})(r)}function Ma(r,t){return r instanceof Wt&&t instanceof Wt?$p(r,t):!(r instanceof Wt&&!(t instanceof Wt)||!(r instanceof Wt)&&t instanceof Wt)&&R_(r,t)}function Yp(r){return rr(r)?Bn(r):Ep(r)}function Xp(r,t){return r instanceof Wt&&t instanceof Wt?$p(r,t):!(r instanceof Wt&&!(t instanceof Wt)||!(r instanceof Wt)&&t instanceof Wt)&&_p(r,t)}function ND(r,t){let e=(function(s){let i=!1,o=[];for(let u of s)if(u instanceof Oe)if(i=!0,u.orderings.some(B=>B.expr instanceof Fn&&B.expr.fieldName===He))o.push(u);else{let B=u.orderings.map(l=>l);B.push(xo(He).ascending()),o.push(new Oe(B,{}))}else u instanceof Cn&&(i||(o.push(new Oe([xo(He).ascending()],{})),i=!0)),o.push(u);return i||o.push(new Oe([xo(He).ascending()],{})),o})(r.stages);if(r.userDataReader){let n=r.userDataReader.createContext(3,"toCorePipeline");e.forEach(s=>s._readUserData(n))}return new Wt(r.userDataReader.serializer,e,t)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var dl=class{constructor(t,e,n,s){this.batchId=t,this.localWriteTime=e,this.baseMutations=n,this.mutations=s}applyToRemoteDocument(t,e){let n=e.mutationResults;for(let s=0;s<this.mutations.length;s++){let i=this.mutations[s];i.key.isEqual(t.key)&&__(i,t,n[s])}}applyToLocalView(t,e){for(let n of this.baseMutations)n.key.isEqual(t.key)&&(e=si(n,t,e,this.localWriteTime));for(let n of this.mutations)n.key.isEqual(t.key)&&(e=si(n,t,e,this.localWriteTime));return e}applyToLocalDocumentSet(t,e){let n=bp();return this.mutations.forEach(s=>{let i=t.get(s.key),o=i.overlayedDocument,u=this.applyToLocalView(o,i.mutatedFields);u=e.has(s.key)?null:u;let B=hp(o,u);B!==null&&n.set(s.key,B),o.isValidDocument()||o.convertToNoDocument(nt.min())}),n}keys(){return this.mutations.reduce((t,e)=>t.add(e.key),ut())}isEqual(t){return this.batchId===t.batchId&&Kr(this.mutations,t.mutations,(e,n)=>dC(e,n))&&Kr(this.baseMutations,t.baseMutations,(e,n)=>dC(e,n))}},Cl=class r{constructor(t,e,n,s){this.batch=t,this.commitVersion=e,this.mutationResults=n,this.docVersions=s}static from(t,e,n){Y(t.mutations.length===n.length,58842,{Yi:t.mutations.length,Zi:n.length});let s=(function(){return F_})(),i=t.mutations;for(let o=0;o<i.length;o++)s=s.insert(i[o].key,n[o].version);return new r(t,e,n,s)}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Zp="";function OD(r){let t="";for(let e=0;e<r.length;e++)t.length>0&&(t=OC(t)),t=FD(r.get(e),t);return OC(t)}function FD(r,t){let e=t,n=r.length;for(let s=0;s<n;s++){let i=r.charAt(s);switch(i){case"\0":e+="";break;case Zp:e+="";break;default:e+=i}}return e}function OC(r){return r+Zp+""}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var PD="remoteDocuments",tg="owner";var eg="mutationQueues";var ng="mutations";/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var rg="documentMutations",LD="remoteDocumentsV14";var sg="remoteDocumentGlobal";var ig="targets";var og="targetDocuments";var ag="targetGlobal",ug="collectionParents";var Bg="clientMetadata";var cg="bundles";var lg="namedQueries";var VD="indexConfiguration";var kD="indexState";var MD="indexEntries";var hg="documentOverlays";var GD="globals";var HD=[eg,ng,rg,PD,ig,tg,ag,og,Bg,sg,ug,cg,lg],p0=[...HD,hg],UD=[eg,ng,rg,LD,ig,tg,ag,og,Bg,sg,ug,cg,lg,hg],qD=UD,jD=[...qD,VD,kD,MD];var g0=[...jD,GD];/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var pl=class{constructor(t,e){this.largestBatchId=t,this.mutation=e}getKey(){return this.mutation.key}isEqual(t){return t!==null&&this.mutation===t.mutation}toString(){return`Overlay{
      largestBatchId: ${this.largestBatchId},
      mutation: ${this.mutation.toString()}
    }`}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ms=class r{constructor(t,e,n,s,i=nt.min(),o=nt.min(),u=bt.EMPTY_BYTE_STRING,B=null){this.target=t,this.targetId=e,this.purpose=n,this.sequenceNumber=s,this.snapshotVersion=i,this.lastLimboFreeSnapshotVersion=o,this.resumeToken=u,this.expectedCount=B}withSequenceNumber(t){return new r(this.target,this.targetId,this.purpose,t,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,this.expectedCount)}withResumeToken(t,e){return new r(this.target,this.targetId,this.purpose,this.sequenceNumber,e,this.lastLimboFreeSnapshotVersion,t,null)}withExpectedCount(t){return new r(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,t)}withLastLimboFreeSnapshotVersion(t){return new r(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,t,this.resumeToken,this.expectedCount)}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var gl=class{constructor(t){this.es=t}};function JD(r){let t=W_({parent:r.parent,structuredQuery:r.structuredQuery});return r.limitType==="LAST"?Mo(t,t.limit,"L"):t}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var da=class{constructor(){}Ps(t,e){this.Is(t,e),e.Rs()}Is(t,e){if("nullValue"in t)this.As(e,5);else if("booleanValue"in t)this.As(e,10),e.Vs(t.booleanValue?1:0);else if("integerValue"in t)this.As(e,15),e.Vs(It(t.integerValue));else if("doubleValue"in t){let n=It(t.doubleValue);this.ds(n,e)}else if("timestampValue"in t)this.fs(t.timestampValue,e);else if("stringValue"in t)this.ps(t.stringValue,e),this.gs(e);else if("bytesValue"in t)this.As(e,30),e.ys(Ne(t.bytesValue)),this.gs(e);else if("referenceValue"in t)this.ws(t.referenceValue,e);else if("geoPointValue"in t)this.bs(t.geoPointValue,e);else if("mapValue"in t){let n=eh(t);if(n===Bt.pe)this.As(e,Number.MAX_SAFE_INTEGER);else if(n===Bt.ge)this.Ss(t.mapValue,e);else if(n===Bt.me)this.As(e,999);else if(n===Bt.fe)this.As(e,7);else if(n===Bt.de){let s=t.mapValue?.fields,i=s?.[Yr],o=i?.bytesValue,u=Ne(o).toUint8Array();if(u[0]===0){let B=u.slice(1);this.As(e,30),e.ys(bt.fromUint8Array(B)),this.gs(e)}else this.xs(t.mapValue,e)}else if(n===Bt.Pe)this.vs(t.mapValue,e);else if(n===Bt.Ve)this.Ds(t.mapValue,e);else if(n===Bt.Ie)this.Cs(t.mapValue,e);else if(n===Bt.Re)this.Fs(t.mapValue,e);else if(n===Bt.Ae){let s=parseFloat(t.mapValue.fields[hn].stringValue);this.ds(s,e)}else this.Os(t.mapValue,e),this.gs(e)}else"arrayValue"in t?(this.Ms(t.arrayValue,e),this.gs(e)):Z(19022,{Ns:t})}ps(t,e){this.As(e,25),this.Bs(t,e)}Bs(t,e){e.Ls(t)}ds(t,e){isNaN(t)?this.As(e,13):(this.As(e,15),Qr(t)?e.Vs(0):e.Vs(t))}Fs(t,e){this.As(e,15),e.Vs(It(t.fields[Un].integerValue))}fs(t,e){this.As(e,20),typeof t=="string"&&(t=ln(t)),e.Ls(`${t.seconds||""}`),e.Vs(t.nanos||0)}bs(t,e){this.As(e,45),e.Vs(t.latitude||0),e.Vs(t.longitude||0)}Os(t,e){let n=t.fields||{};this.As(e,55);for(let s of Object.keys(n))this.ps(s,e),this.Is(n[s],e)}Ss(t,e){let n=t.fields||{};this.As(e,53);let s=cr,i=n[s].arrayValue?.values?.length||0;this.As(e,15),e.Vs(It(i)),this.ps(s,e),this.Is(n[s],e)}Ms(t,e){let n=t.values||[];this.As(e,50);for(let s of n)this.Is(s,e)}ws(t,e){this.As(e,37);let n=t.split("/").filter(s=>s.length>0);tt.fromSegments(n.slice(5)).path.forEach(s=>{this.As(e,60),this.Bs(s,e)})}As(t,e){t.Vs(e)}gs(t){t.Vs(2)}Ds(t,e){this.As(e,22);let n=t.fields||{};n&&this.Os(n[on].mapValue,e)}Cs(t,e){this.As(e,43);let n=t.fields||{},s=n[lr]?.stringValue||"";e.ys(Ne(s))}xs(t,e){this.As(e,31);let n=t.fields||{},s=n[Yr]?.bytesValue||"";e.ys(Ne(s)),this.gs(e)}vs(t,e){this.As(e,47);let n=t.fields||{},s=n[Ue]?.mapValue?.fields||{};s&&(e.Ls(s[$r]?.stringValue||""),e.Ls(s[Wr]?.stringValue||"")),this.gs(e)}};da.$s=new da;/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law | agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES | CONDITIONS OF ANY KIND, either express | implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ml=class{constructor(){this.f_=new El}addToCollectionParentIndex(t,e){return this.f_.add(e),G.resolve()}getCollectionParents(t,e){return G.resolve(this.f_.getEntries(e))}addFieldIndex(t,e){return G.resolve()}deleteFieldIndex(t,e){return G.resolve()}deleteAllFieldIndexes(t){return G.resolve()}createTargetIndexes(t,e){return G.resolve()}getDocumentsMatchingTarget(t,e){return G.resolve(null)}getIndexType(t,e){return G.resolve(0)}getFieldIndexes(t,e){return G.resolve([])}getNextCollectionGroupToUpdate(t){return G.resolve(null)}getMinOffset(t,e){return G.resolve(_r.min())}getMinOffsetFromCollectionGroup(t,e){return G.resolve(_r.min())}updateCollectionGroup(t,e,n){return G.resolve()}updateIndexEntries(t,e){return G.resolve()}},El=class{constructor(){this.index={}}add(t){let e=t.lastSegment(),n=t.popLast(),s=this.index[e]||new Ut(Et.comparator),i=!s.has(n);return this.index[e]=s.add(n),i}has(t){let e=t.lastSegment(),n=t.popLast(),s=this.index[e];return s&&s.has(n)}getEntries(t){return(this.index[t]||new Ut(Et.comparator)).toArray()}};/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var m0=new Uint8Array(0);/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ar=class r{constructor(t){this.W_=t}next(){return this.W_+=2,this.W_}static G_(){return new r(0)}static j_(){return new r(-1)}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */// Copyright 2024 Google LLC* @license
function fg(r,t){let e=t;for(let n of r.stages)e=zD({serializer:r.serializer,serverTimestampBehavior:r.listenOptions?.serverTimestampBehavior},n,e);return e}function Ga(r,t){return fg(r,[t]).length>0}function KD(r,t){return Ht(r)?Ga(r,t):Na(r,t)}function zD(r,t,e){if(t instanceof ds)return(function(s,i,o){return o.filter(u=>u.isFoundDocument()&&`/${u.key.getCollectionPath().canonicalString()}`===i.gi)})(0,t,e);if(t instanceof ps)return(function(s,i,o){return o.filter(u=>{let B=ui(et(i.condition).evaluate(s,u));return B!==void 0&&Ae(B,he)})})(r,t,e);if(t instanceof Cs)return(function(s,i,o){return o.filter(u=>u.isFoundDocument()&&u.key.getCollectionPath().lastSegment()===i.collectionId)})(0,t,e);if(t instanceof yi)return(function(s,i,o){return o.filter(u=>u.isFoundDocument())})(0,0,e);if(t instanceof wi)return(function(s,i,o){return o.filter(u=>u.isFoundDocument()&&i.wi.has(u.key.path.toStringWithLeadingSlash()))})(0,t,e);if(t instanceof Cn)return(function(s,i,o){return o.slice(0,i.limit)})(0,t,e);if(t instanceof Oe)return(function(s,i,o){let u=i.orderings.map(B=>({no:et(B.expr),direction:B.direction}));return[...o].sort((B,l)=>{for(let{no:f,direction:d}of u){let _=ui(f.evaluate(s,B)),b=ui(f.evaluate(s,l)),p=fe(_??Xr,b??Xr);if(p!==0)return d==="ascending"?p:-p}return 0})})(r,t,e);throw new Error(`Unknown stage: ${t._name}`)}function _l(r){let t=(function(n){for(let s=n.stages.length-1;s>=0;s--){let i=n.stages[s];if(i instanceof Oe)return i.orderings}throw new Error("Pipeline must contain at least one Sort stage")})(r);return(e,n)=>{for(let s of t){let i=ui(et(s.expr).evaluate({serializer:r.serializer},e)),o=ui(et(s.expr).evaluate({serializer:r.serializer},n)),u=fe(i||Xr,o||Xr);if(u!==0)return s.direction==="ascending"?u:-u}return 0}}function rB(r){for(let t=r.stages.length-1;t>=0;t--){let e=r.stages[t];if(e instanceof Cn)return{limit:e.limit}}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Dl=class{constructor(){this.changes=new dn(t=>t.toString(),(t,e)=>t.isEqual(e)),this.changesApplied=!1}addEntry(t){this.assertNotApplied(),this.changes.set(t.key,t)}removeEntry(t,e){this.assertNotApplied(),this.changes.set(t,Le.newInvalidDocument(t).setReadTime(e))}getEntry(t,e){this.assertNotApplied();let n=this.changes.get(e);return n!==void 0?G.resolve(n):this.getFromCache(t,e)}getEntries(t,e){return this.getAllFromCache(t,e)}apply(t){return this.assertNotApplied(),this.changesApplied=!0,this.applyChanges(t)}assertNotApplied(){}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var yl=class{constructor(t,e){this.overlayedDocument=t,this.mutatedFields=e}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var wl=class{constructor(t,e,n,s){this.remoteDocumentCache=t,this.mutationQueue=e,this.documentOverlayCache=n,this.indexManager=s}getDocument(t,e){let n=null;return this.documentOverlayCache.getOverlay(t,e).next(s=>(n=s,this.remoteDocumentCache.getEntry(t,e))).next(s=>(n!==null&&si(n.mutation,s,Te.empty(),At.now()),s))}getDocuments(t,e){return this.remoteDocumentCache.getEntries(t,e).next(n=>this.getLocalViewOfDocuments(t,n,ut()).next(()=>n))}getLocalViewOfDocuments(t,e,n=ut()){let s=bn();return this.populateOverlays(t,s,e).next(()=>this.computeViews(t,e,s,n).next(i=>{let o=Vr();return i.forEach((u,B)=>{o=o.insert(u,B.overlayedDocument)}),o}))}getOverlayedDocuments(t,e){let n=bn();return this.populateOverlays(t,n,e).next(()=>this.computeViews(t,e,n,ut()))}populateOverlays(t,e,n){let s=[];return n.forEach(i=>{e.has(i)||s.push(i)}),this.documentOverlayCache.getOverlays(t,s).next(i=>{i.forEach((o,u)=>{e.set(o,u)})})}computeViews(t,e,n,s){let i=ce(),o=oi(),u=(function(){return oi()})();return e.forEach((B,l)=>{let f=n.get(l.key);s.has(l.key)&&(f===void 0||f.mutation instanceof $e)?i=i.insert(l.key,l):f!==void 0?(o.set(l.key,f.mutation.getFieldMask()),si(f.mutation,l,f.mutation.getFieldMask(),At.now())):o.set(l.key,Te.empty())}),this.recalculateAndSaveOverlays(t,i).next(B=>(B.forEach((l,f)=>o.set(l,f)),e.forEach((l,f)=>u.set(l,new yl(f,o.get(l)??null))),u))}recalculateAndSaveOverlays(t,e){let n=oi(),s=new vt((o,u)=>o-u),i=ut();return this.mutationQueue.getAllMutationBatchesAffectingDocumentKeys(t,e).next(o=>{for(let u of o)u.keys().forEach(B=>{let l=e.get(B);if(l===null)return;let f=n.get(B)||Te.empty();f=u.applyToLocalView(l,f),n.set(B,f);let d=(s.get(u.batchId)||ut()).add(B);s=s.insert(u.batchId,d)})}).next(()=>{let o=[],u=s.getReverseIterator();for(;u.hasNext();){let B=u.getNext(),l=B.key,f=B.value,d=bp();f.forEach(_=>{if(!i.has(_)){let b=hp(e.get(_),n.get(_));b!==null&&d.set(_,b),i=i.add(_)}}),o.push(this.documentOverlayCache.saveOverlays(t,l,d))}return G.waitFor(o)}).next(()=>n)}recalculateAndSaveOverlaysForDocumentKeys(t,e){return this.remoteDocumentCache.getEntries(t,e).next(n=>this.recalculateAndSaveOverlays(t,n))}getDocumentsMatchingQuery(t,e,n,s){return Ht(e)?this.getDocumentsMatchingPipeline(t,e,n,s):v_(e)?this.getDocumentsMatchingDocumentQuery(t,e.path):yp(e)?this.getDocumentsMatchingCollectionGroupQuery(t,e,n,s):this.getDocumentsMatchingCollectionQuery(t,e,n,s)}getNextDocuments(t,e,n,s){return this.remoteDocumentCache.getAllFromCollectionGroup(t,e,n,s).next(i=>{let o=s-i.size>0?this.documentOverlayCache.getOverlaysForCollectionGroup(t,e,n.largestBatchId,s-i.size):G.resolve(bn()),u=gi,B=i;return o.next(l=>G.forEach(l,(f,d)=>(u<d.largestBatchId&&(u=d.largestBatchId),i.get(f)?G.resolve():this.remoteDocumentCache.getEntry(t,f).next(_=>{B=B.insert(f,_)}))).next(()=>this.populateOverlays(t,l,i)).next(()=>this.computeViews(t,B,l,ut())).next(f=>({batchId:u,changes:Tp(f)})))})}getDocumentsMatchingDocumentQuery(t,e){return this.getDocument(t,new tt(e)).next(n=>{let s=Vr();return n.isFoundDocument()&&(s=s.insert(n.key,n)),s})}getDocumentsMatchingCollectionGroupQuery(t,e,n,s){let i=e.collectionGroup,o=Vr();return this.indexManager.getCollectionParents(t,i).next(u=>G.forEach(u,B=>{let l=(function(d,_){return new is(_,null,d.explicitOrderBy.slice(),d.filters.slice(),d.limit,d.limitType,d.startAt,d.endAt)})(e,B.child(i));return this.getDocumentsMatchingCollectionQuery(t,l,n,s).next(f=>{f.forEach((d,_)=>{o=o.insert(d,_)})})}).next(()=>o))}getDocumentsMatchingCollectionQuery(t,e,n,s){let i;return this.documentOverlayCache.getOverlaysForCollection(t,e.path,n.largestBatchId).next(o=>(i=o,this.remoteDocumentCache.getDocumentsMatchingQuery(t,e,n,i,s))).next(o=>this.retrieveMatchingLocalDocuments(i,o,u=>Na(e,u)))}getDocumentsMatchingPipeline(t,e,n,s){if(vn(e)==="collection_group"){let i=lh(e),o=Vr();return this.indexManager.getCollectionParents(t,i).next(u=>G.forEach(u,B=>{let l=(function(d,_){let b=d.stages.map(p=>p instanceof Cs?new ds(_.canonicalString(),{}):p);return new Wt(d.serializer,b)})(e,B.child(i));return this.getDocumentsMatchingPipeline(t,l,n,s).next(f=>{f.forEach((d,_)=>{o=o.insert(d,_)})})}).next(()=>o))}{let i;return this.getOverlaysForPipeline(t,e,n.largestBatchId).next(o=>{switch(i=o,vn(e)){case"collection":return this.remoteDocumentCache.getDocumentsMatchingQuery(t,e,n,i,s);case"documents":let u=ut();for(let B of ic(e))u=u.add(tt.fromPath(B));return this.remoteDocumentCache.getEntries(t,u);case"database":return this.remoteDocumentCache.getAllEntries(t);default:throw new K("invalid-argument",`Invalid pipeline source to execute offline: ${Bn(e)}`)}}).next(o=>this.retrieveMatchingLocalDocuments(i,o,u=>Ga(e,u)))}}retrieveMatchingLocalDocuments(t,e,n){t.forEach((i,o)=>{let u=o.getKey();e.get(u)===null&&(e=e.insert(u,Le.newInvalidDocument(u)))});let s=Vr();return e.forEach((i,o)=>{let u=t.get(i);u!==void 0&&si(u.mutation,o,Te.empty(),At.now()),n(o)&&(s=s.insert(i,o))}),s}getOverlaysForPipeline(t,e,n){switch(vn(e)){case"collection":return this.documentOverlayCache.getOverlaysForCollection(t,Et.fromString(ka(e)),n);case"collection_group":throw new K("invalid-argument",`Unexpected collection group pipeline: ${Bn(e)}`);case"documents":return this.documentOverlayCache.getOverlays(t,ic(e).map(s=>tt.fromPath(s)));case"database":return this.documentOverlayCache.getAllOverlays(t,n);default:throw new K("invalid-argument",`Failed to get overlays for pipeline: ${Bn(e)}`)}}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Il=class{constructor(t){this.serializer=t,this.lo=new Map,this.Eo=new Map}getBundleMetadata(t,e){return G.resolve(this.lo.get(e))}saveBundleMetadata(t,e){return this.lo.set(e.id,(function(s){return{id:s.id,version:s.version,createTime:ze(s.createTime)}})(e)),G.resolve()}getNamedQuery(t,e){return G.resolve(this.Eo.get(e))}saveNamedQuery(t,e){return this.Eo.set(e.name,(function(s){return{name:s.name,query:JD(s.bundledQuery),readTime:ze(s.readTime)}})(e)),G.resolve()}};/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Tl=class{constructor(){this.overlays=new vt(tt.comparator),this.ho=new Map}getOverlay(t,e){return G.resolve(this.overlays.get(e))}getOverlays(t,e){let n=bn();return G.forEach(e,s=>this.getOverlay(t,s).next(i=>{i!==null&&n.set(s,i)})).next(()=>n)}getAllOverlays(t,e){let n=bn();return this.overlays.forEach((s,i)=>{i.largestBatchId>e&&n.set(s,i)}),G.resolve(n)}saveOverlays(t,e,n){return n.forEach((s,i)=>{this.hs(t,e,i)}),G.resolve()}removeOverlaysForBatchId(t,e,n){let s=this.ho.get(n);return s!==void 0&&(s.forEach(i=>this.overlays=this.overlays.remove(i)),this.ho.delete(n)),G.resolve()}getOverlaysForCollection(t,e,n){let s=bn(),i=e.length+1,o=new tt(e.child("")),u=this.overlays.getIteratorFrom(o);for(;u.hasNext();){let B=u.getNext().value,l=B.getKey();if(!e.isPrefixOf(l.path))break;l.path.length===i&&B.largestBatchId>n&&s.set(B.getKey(),B)}return G.resolve(s)}getOverlaysForCollectionGroup(t,e,n,s){let i=new vt((l,f)=>l-f),o=this.overlays.getIterator();for(;o.hasNext();){let l=o.getNext().value;if(l.getKey().getCollectionGroup()===e&&l.largestBatchId>n){let f=i.get(l.largestBatchId);f===null&&(f=bn(),i=i.insert(l.largestBatchId,f)),f.set(l.getKey(),l)}}let u=bn(),B=i.getIterator();for(;B.hasNext()&&(B.getNext().value.forEach((l,f)=>u.set(l,f)),!(u.size()>=s)););return G.resolve(u)}hs(t,e,n){let s=this.overlays.get(n.key);if(s!==null){let o=this.ho.get(s.largestBatchId).delete(n.key);this.ho.set(s.largestBatchId,o)}this.overlays=this.overlays.insert(n.key,new pl(e,n));let i=this.ho.get(e);i===void 0&&(i=ut(),this.ho.set(e,i)),this.ho.set(e,i.add(n.key))}};/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var bl=class{constructor(){this.sessionToken=bt.EMPTY_BYTE_STRING}getSessionToken(t){return G.resolve(this.sessionToken)}setSessionToken(t,e){return this.sessionToken=e,G.resolve()}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var xi=class{constructor(){this.To=new Ut(Lt.Po),this.Io=new Ut(Lt.Ro)}isEmpty(){return this.To.isEmpty()}addReference(t,e){let n=new Lt(t,e);this.To=this.To.add(n),this.Io=this.Io.add(n)}Ao(t,e){t.forEach(n=>this.addReference(n,e))}removeReference(t,e){this.Vo(new Lt(t,e))}fo(t,e){t.forEach(n=>this.removeReference(n,e))}mo(t){let e=new tt(new Et([])),n=new Lt(e,t),s=new Lt(e,t+1),i=[];return this.Io.forEachInRange([n,s],o=>{this.Vo(o),i.push(o.key)}),i}po(){this.To.forEach(t=>this.Vo(t))}Vo(t){this.To=this.To.delete(t),this.Io=this.Io.delete(t)}yo(t){let e=new tt(new Et([])),n=new Lt(e,t),s=new Lt(e,t+1),i=ut();return this.Io.forEachInRange([n,s],o=>{i=i.add(o.key)}),i}containsKey(t){let e=new Lt(t,0),n=this.To.firstAfterOrEqual(e);return n!==null&&t.isEqual(n.key)}},Lt=class{constructor(t,e){this.key=t,this.wo=e}static Po(t,e){return tt.comparator(t.key,e.key)||at(t.wo,e.wo)}static Ro(t,e){return at(t.wo,e.wo)||tt.comparator(t.key,e.key)}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Al=class{constructor(t,e){this.indexManager=t,this.referenceDelegate=e,this.mutationQueue=[],this.ss=1,this.bo=new Ut(Lt.Po)}checkEmpty(t){return G.resolve(this.mutationQueue.length===0)}addMutationBatch(t,e,n,s){let i=this.ss;this.ss++,this.mutationQueue.length>0&&this.mutationQueue[this.mutationQueue.length-1];let o=new dl(i,e,n,s);this.mutationQueue.push(o);for(let u of s)this.bo=this.bo.add(new Lt(u.key,i)),this.indexManager.addToCollectionParentIndex(t,u.key.path.popLast());return G.resolve(o)}lookupMutationBatch(t,e){return G.resolve(this.So(e))}getNextMutationBatchAfterBatchId(t,e){let n=e+1,s=this.xo(n),i=s<0?0:s;return G.resolve(this.mutationQueue.length>i?this.mutationQueue[i]:null)}getHighestUnacknowledgedBatchId(){return G.resolve(this.mutationQueue.length===0?Zl:this.ss-1)}getAllMutationBatches(t){return G.resolve(this.mutationQueue.slice())}getAllMutationBatchesAffectingDocumentKey(t,e){let n=new Lt(e,0),s=new Lt(e,Number.POSITIVE_INFINITY),i=[];return this.bo.forEachInRange([n,s],o=>{let u=this.So(o.wo);i.push(u)}),G.resolve(i)}getAllMutationBatchesAffectingDocumentKeys(t,e){let n=new Ut(at);return e.forEach(s=>{let i=new Lt(s,0),o=new Lt(s,Number.POSITIVE_INFINITY);this.bo.forEachInRange([i,o],u=>{n=n.add(u.wo)})}),G.resolve(this.vo(n))}getAllMutationBatchesAffectingQuery(t,e){let n=e.path,s=n.length+1,i=n;tt.isDocumentKey(i)||(i=i.child(""));let o=new Lt(new tt(i),0),u=new Ut(at);return this.bo.forEachWhile(B=>{let l=B.key.path;return!!n.isPrefixOf(l)&&(l.length===s&&(u=u.add(B.wo)),!0)},o),G.resolve(this.vo(u))}vo(t){let e=[];return t.forEach(n=>{let s=this.So(n);s!==null&&e.push(s)}),e}removeMutationBatch(t,e){Y(this.Do(e.batchId,"removed")===0,55003),this.mutationQueue.shift();let n=this.bo;return G.forEach(e.mutations,s=>{let i=new Lt(s.key,e.batchId);return n=n.delete(i),this.referenceDelegate.markPotentiallyOrphaned(t,s.key)}).next(()=>{this.bo=n})}cs(t){}containsKey(t,e){let n=new Lt(e,0),s=this.bo.firstAfterOrEqual(n);return G.resolve(e.isEqual(s&&s.key))}performConsistencyCheck(t){return this.mutationQueue.length,G.resolve()}Do(t,e){return this.xo(t)}xo(t){return this.mutationQueue.length===0?0:t-this.mutationQueue[0].batchId}So(t){let e=this.xo(t);return e<0||e>=this.mutationQueue.length?null:this.mutationQueue[e]}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var vl=class{constructor(t){this.Co=t,this.docs=(function(){return new vt(tt.comparator)})(),this.size=0}setIndexManager(t){this.indexManager=t}addEntry(t,e){let n=e.key,s=this.docs.get(n),i=s?s.size:0,o=this.Co(e);return this.docs=this.docs.insert(n,{document:e.mutableCopy(),size:o}),this.size+=o-i,this.indexManager.addToCollectionParentIndex(t,n.path.popLast())}removeEntry(t){let e=this.docs.get(t);e&&(this.docs=this.docs.remove(t),this.size-=e.size)}getEntry(t,e){let n=this.docs.get(e);return G.resolve(n?n.document.mutableCopy():Le.newInvalidDocument(e))}getEntries(t,e){let n=ce();return e.forEach(s=>{let i=this.docs.get(s);n=n.insert(s,i?i.document.mutableCopy():Le.newInvalidDocument(s))}),G.resolve(n)}getAllEntries(t){let e=ce();return this.docs.forEach((n,s)=>{e=e.insert(n,s.document)}),G.resolve(e)}getDocumentsMatchingQuery(t,e,n,s){let i,o;Ht(e)?(i=Et.fromString(ka(e)),o=f=>Ga(e,f)):(i=e.path,o=f=>Na(e,f));let u=ce(),B=new tt(i.child("__id-9223372036854775808__")),l=this.docs.getIteratorFrom(B);for(;l.hasNext();){let{key:f,value:{document:d}}=l.getNext();if(!i.isPrefixOf(f.path))break;f.path.length>i.length+1||b_(T_(d),n)<=0||(s.has(d.key)||o(d))&&(u=u.insert(d.key,d.mutableCopy()))}return G.resolve(u)}getAllFromCollectionGroup(t,e,n,s){Z(9500)}Fo(t,e){return G.forEach(this.docs,n=>e(n))}newChangeBuffer(t){return new Sl(this)}getSize(t){return G.resolve(this.size)}},Sl=class extends Dl{constructor(t){super(),this.uo=t}applyChanges(t){let e=[];return this.changes.forEach((n,s)=>{s.isValidDocument()?e.push(this.uo.addEntry(t,s)):this.uo.removeEntry(n)}),G.waitFor(e)}getFromCache(t,e){return this.uo.getEntry(t,e)}getAllFromCache(t,e){return this.uo.getEntries(t,e)}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Rl=class{constructor(t){this.persistence=t,this.Oo=new dn(e=>Yp(e),Xp),this.lastRemoteSnapshotVersion=nt.min(),this.highestTargetId=0,this.Mo=0,this.No=new xi,this.targetCount=0,this.Bo=Ar.G_()}forEachTarget(t,e){return this.Oo.forEach((n,s)=>e(s)),G.resolve()}getLastRemoteSnapshotVersion(t){return G.resolve(this.lastRemoteSnapshotVersion)}getHighestSequenceNumber(t){return G.resolve(this.Mo)}allocateTargetId(t){return this.highestTargetId=this.Bo.next(),G.resolve(this.highestTargetId)}setTargetsMetadata(t,e,n){return n&&(this.lastRemoteSnapshotVersion=n),e>this.Mo&&(this.Mo=e),G.resolve()}J_(t){this.Oo.set(t.target,t);let e=t.targetId;e>this.highestTargetId&&(this.Bo=new Ar(e),this.highestTargetId=e),t.sequenceNumber>this.Mo&&(this.Mo=t.sequenceNumber)}addTargetData(t,e){return this.J_(e),this.targetCount+=1,G.resolve()}updateTargetData(t,e){return this.J_(e),G.resolve()}removeTargetData(t,e){return this.Oo.delete(e.target),this.No.mo(e.targetId),this.targetCount-=1,G.resolve()}removeTargets(t,e,n){let s=0,i=[];return this.Oo.forEach((o,u)=>{u.sequenceNumber<=e&&n.get(u.targetId)===null&&(this.Oo.delete(o),i.push(this.removeMatchingKeysForTargetId(t,u.targetId)),s++)}),G.waitFor(i).next(()=>s)}getTargetCount(t){return G.resolve(this.targetCount)}getTargetData(t,e){let n=this.Oo.get(e)||null;return G.resolve(n)}addMatchingKeys(t,e,n){return this.No.Ao(e,n),G.resolve()}removeMatchingKeys(t,e,n){this.No.fo(e,n);let s=this.persistence.referenceDelegate,i=[];return s&&e.forEach(o=>{i.push(s.markPotentiallyOrphaned(t,o))}),G.waitFor(i)}removeMatchingKeysForTargetId(t,e){return this.No.mo(e),G.resolve()}getMatchingKeysForTargetId(t,e){let n=this.No.yo(e);return G.resolve(n)}containsKey(t,e){return G.resolve(this.No.containsKey(e))}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ca=class{constructor(t,e){this.Lo={},this.overlays={},this.$o=new cs(0),this.Uo=!1,this.Uo=!0,this.ko=new bl,this.referenceDelegate=t(this),this.Qo=new Rl(this),this.indexManager=new ml,this.remoteDocumentCache=(function(s){return new vl(s)})(n=>this.referenceDelegate.qo(n)),this.serializer=new gl(e),this.Ko=new Il(this.serializer)}start(){return Promise.resolve()}shutdown(){return this.Uo=!1,Promise.resolve()}get started(){return this.Uo}setDatabaseDeletedListener(){}setNetworkEnabled(){}getIndexManager(t){return this.indexManager}getDocumentOverlayCache(t){let e=this.overlays[t.toKey()];return e||(e=new Tl,this.overlays[t.toKey()]=e),e}getMutationQueue(t,e){let n=this.Lo[t.toKey()];return n||(n=new Al(e,this.referenceDelegate),this.Lo[t.toKey()]=n),n}getGlobalsCache(){return this.ko}getTargetCache(){return this.Qo}getRemoteDocumentCache(){return this.remoteDocumentCache}getBundleCache(){return this.Ko}runTransaction(t,e,n){Q("MemoryPersistence","Starting transaction:",t);let s=new xl(this.$o.next());return this.referenceDelegate.Wo(),n(s).next(i=>this.referenceDelegate.Go(s).next(()=>i)).toPromise().then(i=>(s.raiseOnCommittedEvent(),i))}jo(t,e){return G.or(Object.values(this.Lo).map(n=>()=>n.containsKey(t,e)))}},xl=class extends UB{constructor(t){super(),this.currentSequenceNumber=t}},Nl=class r{constructor(t){this.persistence=t,this.zo=new xi,this.Ho=null}static Jo(t){return new r(t)}get Yo(){if(this.Ho)return this.Ho;throw Z(60996)}addReference(t,e,n){return this.zo.addReference(n,e),this.Yo.delete(n.toString()),G.resolve()}removeReference(t,e,n){return this.zo.removeReference(n,e),this.Yo.add(n.toString()),G.resolve()}markPotentiallyOrphaned(t,e){return this.Yo.add(e.toString()),G.resolve()}removeTarget(t,e){this.zo.mo(e.targetId).forEach(s=>this.Yo.add(s.toString()));let n=this.persistence.getTargetCache();return n.getMatchingKeysForTargetId(t,e.targetId).next(s=>{s.forEach(i=>this.Yo.add(i.toString()))}).next(()=>n.removeTargetData(t,e))}Wo(){this.Ho=new Set}Go(t){let e=this.persistence.getRemoteDocumentCache().newChangeBuffer();return G.forEach(this.Yo,n=>{let s=tt.fromPath(n);return this.Zo(t,s).next(i=>{i||e.removeEntry(s,nt.min())})}).next(()=>(this.Ho=null,e.apply(t)))}updateLimboDocument(t,e){return this.Zo(t,e).next(n=>{n?this.Yo.delete(e.toString()):this.Yo.add(e.toString())})}qo(t){return 0}Zo(t,e){return G.or([()=>G.resolve(this.zo.containsKey(e)),()=>this.persistence.getTargetCache().containsKey(t,e),()=>this.persistence.jo(t,e)])}},pa=class r{constructor(t,e){this.persistence=t,this.Xo=new dn(n=>OD(n.path),(n,s)=>n.isEqual(s)),this.garbageCollector=lD(this,e)}static Jo(t,e){return new r(t,e)}Wo(){}Go(t){return G.resolve()}forEachTarget(t,e){return this.persistence.getTargetCache().forEachTarget(t,e)}Ii(t){let e=this.Z_(t);return this.persistence.getTargetCache().getTargetCount(t).next(n=>e.next(s=>n+s))}Z_(t){let e=0;return this.Ri(t,n=>{e++}).next(()=>e)}Ri(t,e){return G.forEach(this.Xo,(n,s)=>this.eo(t,n,s).next(i=>i?G.resolve():e(s)))}removeTargets(t,e,n){return this.persistence.getTargetCache().removeTargets(t,e,n)}removeOrphanedDocuments(t,e){let n=0,s=this.persistence.getRemoteDocumentCache(),i=s.newChangeBuffer();return s.Fo(t,o=>this.eo(t,o,e).next(u=>{u||(n++,i.removeEntry(o,nt.min()))})).next(()=>i.apply(t)).next(()=>n)}markPotentiallyOrphaned(t,e){return this.Xo.set(e,t.currentSequenceNumber),G.resolve()}removeTarget(t,e){let n=e.withSequenceNumber(t.currentSequenceNumber);return this.persistence.getTargetCache().updateTargetData(t,n)}addReference(t,e,n){return this.Xo.set(n,t.currentSequenceNumber),G.resolve()}removeReference(t,e,n){return this.Xo.set(n,t.currentSequenceNumber),G.resolve()}updateLimboDocument(t,e){return this.Xo.set(e,t.currentSequenceNumber),G.resolve()}qo(t){let e=t.key.toString().length;return t.isFoundDocument()&&(e+=Lo(t.data.value)),e}eo(t,e,n){return G.or([()=>this.persistence.jo(t,e),()=>this.persistence.getTargetCache().containsKey(t,e),()=>{let s=this.Xo.get(e);return G.resolve(s!==void 0&&s>n)}])}getCacheSize(t){return this.persistence.getRemoteDocumentCache().getSize(t)}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ol=class r{constructor(t,e,n,s){this.targetId=t,this.fromCache=e,this.Ua=n,this.ka=s}static Qa(t,e){let n=ut(),s=ut();for(let i of e.docChanges)switch(i.type){case 0:n=n.add(i.doc.key);break;case 1:s=s.add(i.doc.key)}return new r(t,e.fromCache,n,s)}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function QD(r,t){return tt.comparator(r.key,t.key)}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Fl=class{constructor(){this._documentReadCount=0}get documentReadCount(){return this._documentReadCount}incrementDocumentReadCount(t){this._documentReadCount+=t}};/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Pl=class{constructor(){this.qa=!1,this.Ka=!1,this.Wa=100,this.Ga=(function(){return Gf()?8:BD(oo())>0?6:4})()}initialize(t,e){this.ja=t,this.indexManager=e,this.qa=!0}getDocumentsMatchingQuery(t,e,n,s){let i={result:null};return this.za(t,e).next(o=>{i.result=o}).next(()=>{if(!i.result)return this.Ha(t,e,s,n).next(o=>{i.result=o})}).next(()=>{if(i.result)return;let o=new Fl;return this.Ja(t,e,o).next(u=>{if(i.result=u,this.Ka)return this.Ya(t,e,o,u.size)})}).next(()=>i.result)}Ya(t,e,n,s){return Ht(e)?G.resolve():n.documentReadCount<this.Wa?(Pr()<=ct.DEBUG&&Q("QueryEngine","SDK will not create cache indexes for query:",ii(e),"since it only creates cache indexes for collection contains","more than or equal to",this.Wa,"documents"),G.resolve()):(Pr()<=ct.DEBUG&&Q("QueryEngine","Query:",ii(e),"scans",n.documentReadCount,"local documents and returns",s,"documents as results."),n.documentReadCount>this.Ga*s?(Pr()<=ct.DEBUG&&Q("QueryEngine","The SDK decides to create cache indexes for query:",ii(e),"as using cache indexes may help improve performance."),this.indexManager.createTargetIndexes(t,Ke(e))):G.resolve())}za(t,e){if(Ht(e))return G.resolve(null);let n=e;if(_C(n))return G.resolve(null);let s=Ke(n);return this.indexManager.getIndexType(t,s).next(i=>i===0?null:(n.limit!==null&&i===1&&(n=Mo(n,null,"F"),s=Ke(n)),this.indexManager.getDocumentsMatchingTarget(t,s).next(o=>{let u=ut(...o);return this.ja.getDocuments(t,u).next(B=>this.indexManager.getMinOffset(t,s).next(l=>{let f=this.Za(n,B);return this.Xa(n,f,u,l.readTime)?this.za(t,Mo(n,null,"F")):this.eu(t,f,n,l)}))})))}Ha(t,e,n,s){return(Ht(e)?(function(o){for(let u of o.stages){if(u instanceof Cn||u instanceof ca)return!1;if(u instanceof ps){if(u.condition instanceof sa&&u.condition._expr.name==="exists"&&u.condition._expr.params[0]instanceof Fn&&u.condition._expr.params[0].fieldName===He)continue;return!1}}return!0})(e):_C(e))||s.isEqual(nt.min())?G.resolve(null):this.ja.getDocuments(t,n).next(i=>{let o=this.Za(e,i);return this.Xa(e,o,n,s)?G.resolve(null):(Pr()<=ct.DEBUG&&Q("QueryEngine","Re-using previous result from %s to execute query: %s",s.toString(),NC(e)),this.eu(t,o,e,I_(s,gi)).next(u=>u))})}Za(t,e){let n,s;return Ht(t)?(n=new Ut(QD),s=i=>Ga(t,i)):(n=new Ut(rh(t)),s=i=>Na(t,i)),e.forEach((i,o)=>{s(o)&&(n=n.add(o))}),n}Xa(t,e,n,s){if(Ht(t))return(function(u){return u.stages.some(B=>B instanceof Cn||B instanceof ca)})(t);if(t.limit===null)return!1;if(n.size!==e.size)return!0;let i=t.limitType==="F"?e.last():e.first();return!!i&&(i.hasPendingWrites||i.version.compareTo(s)>0)}Ja(t,e,n){return Pr()<=ct.DEBUG&&Q("QueryEngine","Using full collection scan to execute query:",NC(e)),this.ja.getDocumentsMatchingQuery(t,e,_r.min(),n)}eu(t,e,n,s){return this.ja.getDocumentsMatchingQuery(t,n,s).next(i=>(e.forEach(o=>{i=i.insert(o.key,o)}),i))}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var dh="LocalStore",$D=3e8,Ll=class{constructor(t,e,n,s){this.persistence=t,this.tu=e,this.serializer=s,this.nu=new vt(at),this.ru=new dn(i=>Yp(i),Xp),this.iu=new Map,this.su=t.getRemoteDocumentCache(),this.Qo=t.getTargetCache(),this.Ko=t.getBundleCache(),this._u(n)}_u(t){this.documentOverlayCache=this.persistence.getDocumentOverlayCache(t),this.indexManager=this.persistence.getIndexManager(t),this.mutationQueue=this.persistence.getMutationQueue(t,this.indexManager),this.localDocuments=new wl(this.su,this.mutationQueue,this.documentOverlayCache,this.indexManager),this.su.setIndexManager(this.indexManager),this.tu.initialize(this.localDocuments,this.indexManager)}collectGarbage(t){return this.persistence.runTransaction("Collect garbage","readwrite-primary",e=>t.collect(e,this.nu))}};function WD(r,t,e,n){return new Ll(r,t,e,n)}async function dg(r,t){let e=rt(r);return await e.persistence.runTransaction("Handle user change","readonly",n=>{let s;return e.mutationQueue.getAllMutationBatches(n).next(i=>(s=i,e._u(t),e.mutationQueue.getAllMutationBatches(n))).next(i=>{let o=[],u=[],B=ut();for(let l of s){o.push(l.batchId);for(let f of l.mutations)B=B.add(f.key)}for(let l of i){u.push(l.batchId);for(let f of l.mutations)B=B.add(f.key)}return e.localDocuments.getDocuments(n,B).next(l=>({ou:l,removedBatchIds:o,addedBatchIds:u}))})})}function YD(r,t){let e=rt(r);return e.persistence.runTransaction("Acknowledge batch","readwrite-primary",n=>{let s=t.batch.keys(),i=e.su.newChangeBuffer({trackRemovals:!0});return(function(u,B,l,f){let d=l.batch,_=d.keys(),b=G.resolve();return _.forEach(p=>{b=b.next(()=>f.getEntry(B,p)).next(O=>{let V=l.docVersions.get(p);Y(V!==null,48541),O.version.compareTo(V)<0&&(d.applyToRemoteDocument(O,l),O.isValidDocument()&&(O.setReadTime(l.commitVersion),f.addEntry(O)))})}),b.next(()=>u.mutationQueue.removeMutationBatch(B,d))})(e,n,t,i).next(()=>i.apply(n)).next(()=>e.mutationQueue.performConsistencyCheck(n)).next(()=>e.documentOverlayCache.removeOverlaysForBatchId(n,s,t.batch.batchId)).next(()=>e.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(n,(function(u){let B=ut();for(let l=0;l<u.mutationResults.length;++l)u.mutationResults[l].transformResults.length>0&&(B=B.add(u.batch.mutations[l].key));return B})(t))).next(()=>e.localDocuments.getDocuments(n,s))})}function Cg(r){let t=rt(r);return t.persistence.runTransaction("Get last remote snapshot version","readonly",e=>t.Qo.getLastRemoteSnapshotVersion(e))}function XD(r,t){let e=rt(r),n=t.snapshotVersion,s=e.nu;return e.persistence.runTransaction("Apply remote event","readwrite-primary",i=>{let o=e.su.newChangeBuffer({trackRemovals:!0});s=e.nu;let u=[];t.targetChanges.forEach((f,d)=>{let _=s.get(d);if(!_)return;u.push(e.Qo.removeMatchingKeys(i,f.removedDocuments,d).next(()=>e.Qo.addMatchingKeys(i,f.addedDocuments,d)));let b=_.withSequenceNumber(i.currentSequenceNumber);t.targetMismatches.get(d)!==null?b=b.withResumeToken(bt.EMPTY_BYTE_STRING,nt.min()).withLastLimboFreeSnapshotVersion(nt.min()):f.resumeToken.approximateByteSize()>0&&(b=b.withResumeToken(f.resumeToken,n)),s=s.insert(d,b),(function(O,V,J){return O.resumeToken.approximateByteSize()===0||V.snapshotVersion.toMicroseconds()-O.snapshotVersion.toMicroseconds()>=$D?!0:J.addedDocuments.size+J.modifiedDocuments.size+J.removedDocuments.size>0})(_,b,f)&&u.push(e.Qo.updateTargetData(i,b))});let B=ce(),l=ut();if(t.documentUpdates.forEach(f=>{t.resolvedLimboDocuments.has(f)&&u.push(e.persistence.referenceDelegate.updateLimboDocument(i,f))}),u.push(ZD(i,o,t.documentUpdates).next(f=>{B=f.au,l=f.uu})),!n.isEqual(nt.min())){let f=e.Qo.getLastRemoteSnapshotVersion(i).next(d=>e.Qo.setTargetsMetadata(i,i.currentSequenceNumber,n));u.push(f)}return G.waitFor(u).next(()=>o.apply(i)).next(()=>e.localDocuments.getLocalViewOfDocuments(i,B,l)).next(()=>B)}).then(i=>(e.nu=s,i))}function ZD(r,t,e){let n=ut(),s=ut();return e.forEach(i=>n=n.add(i)),t.getEntries(r,n).next(i=>{let o=ce();return e.forEach((u,B)=>{let l=i.get(u);B.isFoundDocument()!==l.isFoundDocument()&&(s=s.add(u)),B.isNoDocument()&&B.version.isEqual(nt.min())?(t.removeEntry(u,B.readTime),o=o.insert(u,B)):!l.isValidDocument()||B.version.compareTo(l.version)>0||B.version.compareTo(l.version)===0&&l.hasPendingWrites?(t.addEntry(B),o=o.insert(u,B)):Q(dh,"Ignoring outdated watch update for ",u,". Current version:",l.version," Watch version:",B.version)}),{au:o,uu:s}})}function ty(r,t){let e=rt(r);return e.persistence.runTransaction("Get next mutation batch","readonly",n=>(t===void 0&&(t=Zl),e.mutationQueue.getNextMutationBatchAfterBatchId(n,t)))}function ey(r,t){let e=rt(r);return e.persistence.runTransaction("Allocate target","readwrite",n=>{let s;return e.Qo.getTargetData(n,t).next(i=>i?(s=i,G.resolve(s)):e.Qo.allocateTargetId(n).next(o=>(s=new ms(t,o,"TargetPurposeListen",n.currentSequenceNumber),e.Qo.addTargetData(n,s).next(()=>s))))}).then(n=>{let s=e.nu.get(n.targetId);return(s===null||n.snapshotVersion.compareTo(s.snapshotVersion)>0)&&(e.nu=e.nu.insert(n.targetId,n),e.ru.set(t,n.targetId)),n})}async function Vl(r,t,e){let n=rt(r),s=n.nu.get(t),i=e?"readwrite":"readwrite-primary";try{e||await n.persistence.runTransaction("Release target",i,o=>n.persistence.referenceDelegate.removeTarget(o,s))}catch(o){if(!Is(o))throw o;Q(dh,`Failed to update sequence numbers for target ${t}: ${o}`)}n.nu=n.nu.remove(t),n.ru.delete(s.target)}function FC(r,t,e){let n=rt(r),s=nt.min(),i=ut();return n.persistence.runTransaction("Execute query","readwrite",o=>(function(B,l,f){let d=rt(B),_=d.ru.get(f);return _!==void 0?G.resolve(d.nu.get(_)):d.Qo.getTargetData(l,f)})(n,o,Ht(t)?t:Ke(t)).next(u=>{if(u)return s=u.lastLimboFreeSnapshotVersion,n.Qo.getMatchingKeysForTargetId(o,u.targetId).next(B=>{i=B})}).next(()=>n.tu.getDocumentsMatchingQuery(o,t,e?s:nt.min(),e?i:ut())).next(u=>(ny(n,u),{documents:u,cu:i})))}function ny(r,t){t.forEach((e,n)=>{let s=n.key.getCollectionGroup(),i=r.iu.get(s)||nt.min();n.readTime.compareTo(i)>0&&r.iu.set(s,n.readTime)})}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var kl=class{constructor(t,e){this.asyncQueue=t,this.onlineStateHandler=e,this.state="Unknown",this.Iu=0,this.Ru=null,this.Au=!0}Vu(){this.Iu===0&&(this.du("Unknown"),this.Ru=this.asyncQueue.enqueueAfterDelay("online_state_timeout",1e4,()=>(this.Ru=null,this.fu("Backend didn't respond within 10 seconds."),this.du("Offline"),Promise.resolve())))}mu(t){this.state==="Online"?this.du("Unknown"):(this.Iu++,this.Iu>=1&&(this.pu(),this.fu(`Connection failed 1 times. Most recent error: ${t.toString()}`),this.du("Offline")))}set(t){this.pu(),this.Iu=0,t==="Online"&&(this.Au=!1),this.du(t)}du(t){t!==this.state&&(this.state=t,this.onlineStateHandler(t))}fu(t){let e=`Could not reach Cloud Firestore backend. ${t}
This typically indicates that your device does not have a healthy Internet connection at the moment. The client will operate in offline mode until it is able to successfully connect to the backend.`;this.Au?(cn(e),this.Au=!1):Q("OnlineStateTracker",e)}pu(){this.Ru!==null&&(this.Ru.cancel(),this.Ru=null)}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Xe="RemoteStore",Ml=class{constructor(t,e,n,s,i){this.localStore=t,this.datastore=e,this.asyncQueue=n,this.remoteSyncer={},this.gu=[],this.yu=new Map,this.wu=new Map,this.bu=new Map,this.Su=new Ar(1e3),this.xu=new Ar(1001),this.vu=new Set,this.Du=[],this.Cu=i,this.Cu.nn(o=>{n.enqueueAndForget(async()=>{Sr(this)&&(Q(Xe,"Restarting streams for network reachability change."),await(async function(B){let l=rt(B);l.vu.add(4),await Gi(l),l.Fu.set("Unknown"),l.vu.delete(4),await Ha(l)})(this))})}),this.Fu=new kl(n,s)}};async function Ha(r){if(Sr(r))for(let t of r.Du)await t(!0)}async function Gi(r){for(let t of r.Du)await t(!1)}function Gl(r,t){return r.wu.get(t)||void 0}function pg(r,t){let e=rt(r),n=Gl(e,t.targetId);if(n!==void 0&&e.yu.has(n))return;let s=(function(u,B){let l=Gl(u,B);l!==void 0&&u.bu.delete(l);let f=(function(_,b){return b%2!=0?_.xu.next():_.Su.next()})(u,B);return u.wu.set(B,f),u.bu.set(f,B),f})(e,t.targetId);Q(Xe,"remoteStoreListen mapping SDK target ID to remote",t.targetId,s);let i=new ms(t.target,s,t.purpose,t.sequenceNumber,t.snapshotVersion,t.lastLimboFreeSnapshotVersion,t.resumeToken);e.yu.set(s,i),mh(e)?gh(e):Ts(e).cr()&&ph(e,i)}function Ch(r,t){let e=rt(r),n=Ts(e),s=Gl(e,t);Q(Xe,"remoteStoreUnlisten removing mapping of SDK target ID to remote",t,s),e.yu.delete(s),e.wu.delete(t),e.bu.delete(s),n.cr()&&gg(e,s),e.yu.size===0&&(n.cr()?n.hr():Sr(e)&&e.Fu.set("Unknown"))}function ph(r,t){if(r.Ou.st(t.targetId),t.resumeToken.approximateByteSize()>0||t.snapshotVersion.compareTo(nt.min())>0){let e=r.bu.get(t.targetId);if(e===void 0)return void Q(Xe,"SDK target ID not found for remote ID: "+t.targetId);let n=r.remoteSyncer.getRemoteKeysForTarget(e).size;t=t.withExpectedCount(n)}Ts(r).wr(t)}function gg(r,t){r.Ou.st(t),Ts(r).br(t)}function gh(r){r.Ou=new TB({getRemoteKeysForTarget:t=>{let e=r.bu.get(t);return e!==void 0?r.remoteSyncer.getRemoteKeysForTarget(e):ut()},Nt:t=>r.yu.get(t)||null,vt:()=>r.datastore.serializer.databaseId}),Ts(r).start(),r.Fu.Vu()}function mh(r){return Sr(r)&&!Ts(r).ur()&&r.yu.size>0}function Sr(r){return rt(r).vu.size===0}function mg(r){r.Ou=void 0}async function ry(r){r.Fu.set("Online")}async function sy(r){r.yu.forEach((t,e)=>{ph(r,t)})}async function iy(r,t){mg(r),mh(r)?(r.Fu.mu(t),gh(r)):r.Fu.set("Unknown")}async function oy(r,t,e){if(r.Fu.set("Online"),t instanceof Ho&&t.state===2&&t.cause)try{await(async function(s,i){let o=i.cause;for(let u of i.targetIds){if(s.yu.has(u)){let B=s.bu.get(u);B!==void 0&&(await s.remoteSyncer.rejectListen(B,o),s.wu.delete(B),s.bu.delete(u)),s.yu.delete(u)}s.Ou.removeTarget(u)}})(r,t)}catch(n){Q(Xe,"Failed to remove targets %s: %s ",t.targetIds.join(","),n),await ga(r,n)}else if(t instanceof jr?r.Ou.It(t):t instanceof Go?r.Ou.yt(t):r.Ou.Vt(t),!e.isEqual(nt.min()))try{let n=await Cg(r.localStore);e.compareTo(n)>=0&&await(function(i,o){let u=i.Ou.Ct(o);u.targetChanges.forEach((l,f)=>{if(l.resumeToken.approximateByteSize()>0){let d=i.yu.get(f);d&&i.yu.set(f,d.withResumeToken(l.resumeToken,o))}}),u.targetMismatches.forEach((l,f)=>{let d=i.yu.get(l);if(!d)return;i.yu.set(l,d.withResumeToken(bt.EMPTY_BYTE_STRING,d.snapshotVersion)),gg(i,l);let _=new ms(d.target,l,f,d.sequenceNumber);ph(i,_)});let B=(function(f,d){let _=new Map;d.targetChanges.forEach((p,O)=>{let V=f.bu.get(O);V!==void 0&&_.set(V,p)});let b=new vt(at);return d.targetMismatches.forEach((p,O)=>{let V=f.bu.get(p);V!==void 0&&(b=b.insert(V,O))}),new mi(d.snapshotVersion,_,b,d.documentUpdates,d.augmentedDocumentUpdates,d.resolvedLimboDocuments)})(i,u);return i.remoteSyncer.applyRemoteEvent(B)})(r,e)}catch(n){Q(Xe,"Failed to raise snapshot:",n),await ga(r,n)}}async function ga(r,t,e){if(!Is(t))throw t;r.vu.add(1),await Gi(r),r.Fu.set("Offline"),e||(e=()=>Cg(r.localStore)),r.asyncQueue.enqueueRetryable(async()=>{Q(Xe,"Retrying IndexedDB access"),await e(),r.vu.delete(1),await Ha(r)})}function Eg(r,t){return t().catch(e=>ga(r,e,t))}async function Ua(r){let t=rt(r),e=Mn(t),n=t.gu.length>0?t.gu[t.gu.length-1].batchId:Zl;for(;ay(t);)try{let s=await ty(t.localStore,n);if(s===null){t.gu.length===0&&e.hr();break}n=s.batchId,uy(t,s)}catch(s){await ga(t,s)}_g(t)&&Dg(t)}function ay(r){return Sr(r)&&r.gu.length<10}function uy(r,t){r.gu.push(t);let e=Mn(r);e.cr()&&e.Sr&&e.vr(t.mutations)}function _g(r){return Sr(r)&&!Mn(r).ur()&&r.gu.length>0}function Dg(r){Mn(r).start()}async function By(r){Mn(r).Fr()}async function cy(r){let t=Mn(r);for(let e of r.gu)t.vr(e.mutations)}async function ly(r,t,e){let n=r.gu.shift(),s=Cl.from(n,t,e);await Eg(r,()=>r.remoteSyncer.applySuccessfulWrite(s)),await Ua(r)}async function hy(r,t){t&&Mn(r).Sr&&await(async function(n,s){if((function(o){return N_(o)&&o!==k.ABORTED})(s.code)){let i=n.gu.shift();Mn(n).Er(),await Eg(n,()=>n.remoteSyncer.rejectFailedWrite(i.batchId,s)),await Ua(n)}})(r,t),_g(r)&&Dg(r)}async function PC(r,t){let e=rt(r);e.asyncQueue.verifyOperationInProgress(),Q(Xe,"RemoteStore received new credentials");let n=Sr(e);e.vu.add(3),await Gi(e),n&&e.Fu.set("Unknown"),await e.remoteSyncer.handleCredentialChange(t),e.vu.delete(3),await Ha(e)}async function fy(r,t){let e=rt(r);t?(e.vu.delete(2),await Ha(e)):t||(e.vu.add(2),await Gi(e),e.Fu.set("Unknown"))}function Ts(r){return r.Mu||(r.Mu=(function(e,n,s){let i=rt(e);return i.Mr(),new kB(n,i.connection,i.authCredentials,i.appCheckCredentials,i.serializer,s)})(r.datastore,r.asyncQueue,{gn:ry.bind(null,r),wn:sy.bind(null,r),Sn:iy.bind(null,r),yr:oy.bind(null,r)}),r.Du.push(async t=>{t?(r.Mu.Er(),mh(r)?gh(r):r.Fu.set("Unknown")):(await r.Mu.stop(),mg(r))})),r.Mu}function Mn(r){return r.Nu||(r.Nu=(function(e,n,s){let i=rt(e);return i.Mr(),new MB(n,i.connection,i.authCredentials,i.appCheckCredentials,i.serializer,s)})(r.datastore,r.asyncQueue,{gn:()=>Promise.resolve(),wn:By.bind(null,r),Sn:hy.bind(null,r),Dr:cy.bind(null,r),Cr:ly.bind(null,r)}),r.Du.push(async t=>{t?(r.Nu.Er(),await Ua(r)):(await r.Nu.stop(),r.gu.length>0&&(Q(Xe,`Stopping write stream with ${r.gu.length} pending writes`),r.gu=[]))})),r.Nu}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ni=class{constructor(t){this.observer=t,this.muted=!1}next(t){this.muted||this.observer.next&&this.Bu(this.observer.next,t)}error(t){this.muted||(this.observer.error?this.Bu(this.observer.error,t):cn("Uncaught Error in snapshot listener:",t.toString()))}Lu(){this.muted=!0}Bu(t,e){setTimeout(()=>{this.muted||t(e)},0)}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Hl=class r{constructor(t,e,n,s,i){this.asyncQueue=t,this.timerId=e,this.targetTimeMs=n,this.op=s,this.removalCallback=i,this.deferred=new Fe,this.then=this.deferred.promise.then.bind(this.deferred.promise),this.deferred.promise.catch(o=>{})}get promise(){return this.deferred.promise}static createAndSchedule(t,e,n,s,i){let o=Date.now()+n,u=new r(t,e,o,s,i);return u.start(n),u}start(t){this.timerHandle=setTimeout(()=>this.handleDelayElapsed(),t)}skipDelay(){return this.handleDelayElapsed()}cancel(t){this.timerHandle!==null&&(this.clearTimeout(),this.deferred.reject(new K(k.CANCELLED,"Operation cancelled"+(t?": "+t:""))))}handleDelayElapsed(){this.asyncQueue.enqueueAndForget(()=>this.timerHandle!==null?(this.clearTimeout(),this.op().then(t=>this.deferred.resolve(t))):Promise.resolve())}clearTimeout(){this.timerHandle!==null&&(this.removalCallback(this),clearTimeout(this.timerHandle),this.timerHandle=null)}};function Eh(r,t){if(cn("AsyncQueue",`${t}: ${r}`),Is(r))return new K(k.UNAVAILABLE,`${t}: ${r}`);throw r}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2018 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ma=class{constructor(){this.activeTargetIds=V_()}rc(t){this.activeTargetIds=this.activeTargetIds.add(t)}sc(t){this.activeTargetIds=this.activeTargetIds.delete(t)}nc(){let t={activeTargetIds:this.activeTargetIds.toArray(),updateTimeMs:Date.now()};return JSON.stringify(t)}};var Ul=class{constructor(){this.Qc=new ma,this.qc={},this.onlineStateHandler=null,this.sequenceNumberHandler=null}addPendingMutation(t){}updateMutationState(t,e,n){}addLocalQueryTarget(t,e=!0){return e&&this.Qc.rc(t),this.qc[t]||"not-current"}updateQueryState(t,e,n){this.qc[t]=e}removeLocalQueryTarget(t){this.Qc.sc(t)}isLocalQueryTarget(t){return this.Qc.activeTargetIds.has(t)}clearQueryState(t){delete this.qc[t]}getAllActiveQueryTargets(){return this.Qc.activeTargetIds}isActiveQueryTarget(t){return this.Qc.activeTargetIds.has(t)}start(){return this.Qc=new ma,Promise.resolve()}handleUserChange(t,e,n){}setOnlineState(t){}shutdown(){}writeSequenceNumber(t){}notifyBundleLoaded(t){}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function sB(){return typeof document<"u"?document:null}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Oi=class r{static emptySet(t){return new r(t.comparator)}constructor(t){this.comparator=t?(e,n)=>t(e,n)||tt.comparator(e.key,n.key):(e,n)=>tt.comparator(e.key,n.key),this.keyedMap=Vr(),this.sortedSet=new vt(this.comparator)}has(t){return this.keyedMap.get(t)!=null}get(t){return this.keyedMap.get(t)}first(){return this.sortedSet.minKey()}last(){return this.sortedSet.maxKey()}isEmpty(){return this.sortedSet.isEmpty()}indexOf(t){let e=this.keyedMap.get(t);return e?this.sortedSet.indexOf(e):-1}get size(){return this.sortedSet.size}forEach(t){this.sortedSet.inorderTraversal((e,n)=>(t(e),!1))}add(t){let e=this.delete(t.key);return e.copy(e.keyedMap.insert(t.key,t),e.sortedSet.insert(t,null))}delete(t){let e=this.get(t);return e?this.copy(this.keyedMap.remove(t),this.sortedSet.remove(e)):this}isEqual(t){if(!(t instanceof r)||this.size!==t.size)return!1;let e=this.sortedSet.getIterator(),n=t.sortedSet.getIterator();for(;e.hasNext();){let s=e.getNext().key,i=n.getNext().key;if(!s.isEqual(i))return!1}return!0}toString(){let t=[];return this.forEach(e=>{t.push(e.toString())}),t.length===0?"DocumentSet ()":`DocumentSet (
  `+t.join(`  
`)+`
)`}copy(t,e){let n=new r;return n.comparator=this.comparator,n.keyedMap=t,n.sortedSet=e,n}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ea=class{constructor(){this.Kc=new vt(tt.comparator)}track(t){let e=t.doc.key,n=this.Kc.get(e);n?t.type!==0&&n.type===3?this.Kc=this.Kc.insert(e,t):t.type===3&&n.type!==1?this.Kc=this.Kc.insert(e,{type:n.type,doc:t.doc}):t.type===2&&n.type===2?this.Kc=this.Kc.insert(e,{type:2,doc:t.doc}):t.type===2&&n.type===0?this.Kc=this.Kc.insert(e,{type:0,doc:t.doc}):t.type===1&&n.type===0?this.Kc=this.Kc.remove(e):t.type===1&&n.type===2?this.Kc=this.Kc.insert(e,{type:1,doc:n.doc}):t.type===0&&n.type===1?this.Kc=this.Kc.insert(e,{type:2,doc:t.doc}):Z(63341,{Bt:t,Wc:n}):this.Kc=this.Kc.insert(e,t)}Gc(){let t=[];return this.Kc.inorderTraversal((e,n)=>{t.push(n)}),t}},Es=class r{constructor(t,e,n,s,i,o,u,B,l){this.query=t,this.docs=e,this.oldDocs=n,this.docChanges=s,this.mutatedKeys=i,this.fromCache=o,this.syncStateChanged=u,this.excludesMetadataChanges=B,this.hasCachedResults=l}static fromInitialDocuments(t,e,n,s,i){let o=[];return e.forEach(u=>{o.push({type:0,doc:u})}),new r(t,e,Oi.emptySet(e),o,n,s,!0,!1,i)}get hasPendingWrites(){return!this.mutatedKeys.isEmpty()}isEqual(t){if(!(this.fromCache===t.fromCache&&this.hasCachedResults===t.hasCachedResults&&this.syncStateChanged===t.syncStateChanged&&this.mutatedKeys.isEqual(t.mutatedKeys)&&Ma(this.query,t.query)&&this.docs.isEqual(t.docs)&&this.oldDocs.isEqual(t.oldDocs)))return!1;let e=this.docChanges,n=t.docChanges;if(e.length!==n.length)return!1;for(let s=0;s<e.length;s++)if(e[s].type!==n[s].type||!e[s].doc.isEqual(n[s].doc))return!1;return!0}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ql=class{constructor(){this.jc=void 0,this.zc=[]}Hc(){return this.zc.some(t=>t.Jc())}},jl=class{constructor(){this.queries=LC(),this.onlineState="Unknown",this.Yc=new Set}terminate(){(function(e,n){let s=rt(e),i=s.queries;s.queries=LC(),i.forEach((o,u)=>{for(let B of u.zc)B.onError(n)})})(this,new K(k.ABORTED,"Firestore shutting down"))}};function LC(){return new dn(r=>Wp(r),Ma)}async function _h(r,t){let e=rt(r),n=3,s=t.query,i=e.queries.get(s);i?!i.Hc()&&t.Jc()&&(n=2):(i=new ql,n=t.Jc()?0:1);try{switch(n){case 0:i.jc=await e.onListen(s,!0);break;case 1:i.jc=await e.onListen(s,!1);break;case 2:await e.onFirstRemoteStoreListen(s)}}catch(o){let u=Eh(o,`Initialization of query '${Ht(t.query)?Bn(t.query):ii(t.query)}' failed`);return void t.onError(u)}e.queries.set(s,i),i.zc.push(t),t.Zc(e.onlineState),i.jc&&t.Xc(i.jc)&&yh(e)}async function Dh(r,t){let e=rt(r),n=t.query,s=3,i=e.queries.get(n);if(i){let o=i.zc.indexOf(t);o>=0&&(i.zc.splice(o,1),i.zc.length===0?s=t.Jc()?0:1:!i.Hc()&&t.Jc()&&(s=2))}switch(s){case 0:return e.queries.delete(n),e.onUnlisten(n,!0);case 1:return e.queries.delete(n),e.onUnlisten(n,!1);case 2:return e.onLastRemoteStoreUnlisten(n);default:return}}function dy(r,t){let e=rt(r),n=!1;for(let s of t){let i=s.query,o=e.queries.get(i);if(o){for(let u of o.zc)u.Xc(s)&&(n=!0);o.jc=s}}n&&yh(e)}function Cy(r,t,e){let n=rt(r),s=n.queries.get(t);if(s)for(let i of s.zc)i.onError(e);n.queries.delete(t)}function yh(r){r.Yc.forEach(t=>{t.next()})}var Jl;(function(r){r.Default="default",r.Cache="cache"})(Jl||(Jl={}));var Fi=class{constructor(t,e,n){this.query=t,this.el=e,this.tl=!1,this.nl=null,this.onlineState="Unknown",this.options=n||{}}Xc(t){if(!this.options.includeMetadataChanges){let n=[];for(let s of t.docChanges)s.type!==3&&n.push(s);t=new Es(t.query,t.docs,t.oldDocs,n,t.mutatedKeys,t.fromCache,t.syncStateChanged,!0,t.hasCachedResults)}let e=!1;return this.tl?this.rl(t)&&(this.el.next(t),e=!0):this.il(t,this.onlineState)&&(this.sl(t),e=!0),this.nl=t,e}onError(t){this.el.error(t)}Zc(t){this.onlineState=t;let e=!1;return this.nl&&!this.tl&&this.il(this.nl,t)&&(this.sl(this.nl),e=!0),e}il(t,e){if(!t.fromCache||!this.Jc())return!0;let n=e!=="Offline";return(!this.options.waitForSyncWhenOnline||!n)&&(!t.docs.isEmpty()||t.hasCachedResults||e==="Offline")}rl(t){if(t.docChanges.length>0)return!0;let e=this.nl&&this.nl.hasPendingWrites!==t.hasPendingWrites;return!(!t.syncStateChanged&&!e)&&this.options.includeMetadataChanges===!0}sl(t){t=Es.fromInitialDocuments(t.query,t.docs,t.mutatedKeys,t.fromCache,t.hasCachedResults),this.tl=!0,this.el.next(t)}Jc(){return this.options.source!==Jl.Cache}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var _a=class{constructor(t){this.key=t}},Da=class{constructor(t){this.key=t}},Kl=class{constructor(t,e){this.query=t,this.Tl=e,this.Pl=null,this.hasCachedResults=!1,this.current=!1,this.Il=ut(),this.mutatedKeys=ut(),this.Rl=Ht(t)?_l(t):rh(t),this.Al=new Oi(this.Rl)}get Vl(){return this.Tl}dl(t,e){let n=e?e.fl:new Ea,s=e?e.Al:this.Al,i=e?e.mutatedKeys:this.mutatedKeys,o=s,u=!1,[B,l]=this.ml(this.query,s);t.inorderTraversal((d,_)=>{let b=s.get(d),p=KD(this.query,_)?_:null,O=!!b&&this.mutatedKeys.has(b.key),V=!!p&&(p.hasLocalMutations||this.mutatedKeys.has(p.key)&&p.hasCommittedMutations),J=!1;b&&p?b.data.isEqual(p.data)?O!==V&&(n.track({type:3,doc:p}),J=!0):this.pl(b,p)||(n.track({type:2,doc:p}),J=!0,(B&&this.Rl(p,B)>0||l&&this.Rl(p,l)<0)&&(u=!0)):!b&&p?(n.track({type:0,doc:p}),J=!0):b&&!p&&(n.track({type:1,doc:b}),J=!0,(B||l)&&(u=!0)),J&&(p?(o=o.add(p),i=V?i.add(d):i.delete(d)):(o=o.delete(d),i=i.delete(d)))});let f=this.gl(this.query);if(f)if(Ht(this.query)){let d=[];o.forEach(p=>d.push(p));let _=fg(this.query,d),b=new Oi(_l(this.query));for(let p of _)b=b.add(p);o.forEach(p=>{b.has(p.key)||(i=i.delete(p.key),n.track({type:1,doc:p}))}),o=b}else{let d=this.yl(this.query);for(;o.size>f;){let _=d==="F"?o.last():o.first();o=o.delete(_.key),i=i.delete(_.key),n.track({type:1,doc:_})}}return{Al:o,fl:n,Xa:u,mutatedKeys:i}}gl(t){return Ht(t)?rB(t)?.limit:t.limit||void 0}yl(t){if(Ht(t)){let e=rB(t);return e&&e.limit<0?"L":"F"}return t.limitType}ml(t,e){if(Ht(t)){let n=rB(t)?.limit;return[e.size===n?e.last():null,null]}return[t.limitType==="F"&&e.size===this.gl(this.query)?e.last():null,t.limitType==="L"&&e.size===this.gl(this.query)?e.first():null]}pl(t,e){return t.hasLocalMutations&&e.hasCommittedMutations&&!e.hasLocalMutations}applyChanges(t,e,n,s){let i=this.Al;this.Al=t.Al,this.mutatedKeys=t.mutatedKeys;let o=t.fl.Gc();o.sort((f,d)=>(function(b,p){let O=V=>{switch(V){case 0:return 1;case 2:case 3:return 2;case 1:return 0;default:return Z(20277,{Bt:V})}};return O(b)-O(p)})(f.type,d.type)||this.Rl(f.doc,d.doc)),this.wl(n),s=s??!1;let u=e&&!s?this.bl():[],B=this.Il.size===0&&this.current&&!s?1:0,l=B!==this.Pl;return this.Pl=B,o.length!==0||l?{snapshot:new Es(this.query,t.Al,i,o,t.mutatedKeys,B===0,l,!1,!!n&&n.resumeToken.approximateByteSize()>0),Sl:u}:{Sl:u}}Zc(t){return this.current&&t==="Offline"?(this.current=!1,this.applyChanges({Al:this.Al,fl:new Ea,mutatedKeys:this.mutatedKeys,Xa:!1},!1)):{Sl:[]}}xl(t){return!this.Tl.has(t)&&!!this.Al.has(t)&&!this.Al.get(t).hasLocalMutations}wl(t){t&&(t.addedDocuments.forEach(e=>this.Tl=this.Tl.add(e)),t.modifiedDocuments.forEach(e=>{}),t.removedDocuments.forEach(e=>this.Tl=this.Tl.delete(e)),this.current=t.current)}bl(){if(!this.current)return[];let t=this.Il;this.Il=ut(),this.Al.forEach(n=>{this.xl(n.key)&&(this.Il=this.Il.add(n.key))});let e=[];return t.forEach(n=>{this.Il.has(n)||e.push(new Da(n))}),this.Il.forEach(n=>{t.has(n)||e.push(new _a(n))}),e}vl(t){this.Tl=t.cu,this.Il=ut();let e=this.dl(t.documents);return this.applyChanges(e,!0)}Dl(){return Es.fromInitialDocuments(this.query,this.Al,this.mutatedKeys,this.Pl===0,this.hasCachedResults)}},wh="SyncEngine",zl=class{constructor(t,e,n){this.query=t,this.targetId=e,this.view=n}},Ql=class{constructor(t){this.key=t,this.Cl=!1}},$l=class{constructor(t,e,n,s,i,o){this.localStore=t,this.remoteStore=e,this.eventManager=n,this.sharedClientState=s,this.currentUser=i,this.maxConcurrentLimboResolutions=o,this.Fl={},this.Ol=new dn(u=>Wp(u),Ma),this.Ml=new Map,this.Nl=new Set,this.Bl=new vt(tt.comparator),this.Ll=new Map,this.$l=new xi,this.Ul={},this.kl=new Map,this.Ql=Ar.j_(),this.onlineState="Unknown",this.ql=void 0}get isPrimaryClient(){return this.ql===!0}};async function py(r,t,e=!0){let n=Ag(r),s,i=n.Ol.get(t);return i?(n.sharedClientState.addLocalQueryTarget(i.targetId),s=i.view.Dl()):s=await yg(n,t,e,!0),s}async function gy(r,t){let e=Ag(r);await yg(e,t,!0,!1)}async function yg(r,t,e,n){let s=await ey(r.localStore,Ht(t)?t:Ke(t)),i=s.targetId,o=r.sharedClientState.addLocalQueryTarget(i,e),u;return n&&(u=await my(r,t,i,o==="current",s.resumeToken)),r.isPrimaryClient&&e&&pg(r.remoteStore,s),u}async function my(r,t,e,n,s){r.Kl=(d,_,b)=>(async function(O,V,J,W){let $=V.view.dl(J);$.Xa&&($=await FC(O.localStore,V.query,!1).then(({documents:T})=>V.view.dl(T,$)));let st=W&&W.targetChanges.get(V.targetId),St=W&&W.targetMismatches.get(V.targetId)!=null,gt=V.view.applyChanges($,O.isPrimaryClient,st,St);return kC(O,V.targetId,gt.Sl),gt.snapshot})(r,d,_,b);let i=await FC(r.localStore,t,!0),o=new Kl(t,i.cu),u=o.dl(i.documents),B=Ei.createSynthesizedTargetChangeForCurrentChange(e,n&&r.onlineState!=="Offline",s),l=o.applyChanges(u,r.isPrimaryClient,B);kC(r,e,l.Sl);let f=new zl(t,e,o);return r.Ol.set(t,f),r.Ml.has(e)?r.Ml.get(e).push(t):r.Ml.set(e,[t]),l.snapshot}async function Ey(r,t,e){let n=rt(r),s=n.Ol.get(t),i=n.Ml.get(s.targetId);if(i.length>1)return n.Ml.set(s.targetId,i.filter(o=>!Ma(o,t))),void n.Ol.delete(t);n.isPrimaryClient?(n.sharedClientState.removeLocalQueryTarget(s.targetId),n.sharedClientState.isActiveQueryTarget(s.targetId)||await Vl(n.localStore,s.targetId,!1).then(()=>{n.sharedClientState.clearQueryState(s.targetId),e&&Ch(n.remoteStore,s.targetId),Wl(n,s.targetId)}).catch(ws)):(Wl(n,s.targetId),await Vl(n.localStore,s.targetId,!0))}async function _y(r,t){let e=rt(r),n=e.Ol.get(t),s=e.Ml.get(n.targetId);e.isPrimaryClient&&s.length===1&&(e.sharedClientState.removeLocalQueryTarget(n.targetId),Ch(e.remoteStore,n.targetId))}async function Dy(r,t,e){let n=vy(r);try{let s=await(function(o,u){let B=rt(o),l=At.now(),f=u.reduce((b,p)=>b.add(p.key),ut()),d,_;return B.persistence.runTransaction("Locally write mutations","readwrite",b=>{let p=ce(),O=ut();return B.su.getEntries(b,f).next(V=>{p=V,p.forEach((J,W)=>{W.isValidDocument()||(O=O.add(J))})}).next(()=>B.localDocuments.getOverlayedDocuments(b,p)).next(V=>{d=V;let J=[];for(let W of u){let $=D_(W,d.get(W.key).overlayedDocument);$!=null&&J.push(new $e(W.key,$,ap($.value.mapValue),_e.exists(!0)))}return B.mutationQueue.addMutationBatch(b,l,J,u)}).next(V=>{_=V;let J=V.applyToLocalDocumentSet(d,O);return B.documentOverlayCache.saveOverlays(b,V.batchId,J)})}).then(()=>({batchId:_.batchId,changes:Tp(d)}))})(n.localStore,t);n.sharedClientState.addPendingMutation(s.batchId),(function(o,u,B){let l=o.Ul[o.currentUser.toKey()];l||(l=new vt(at)),l=l.insert(u,B),o.Ul[o.currentUser.toKey()]=l})(n,s.batchId,e),await Hi(n,s.changes),await Ua(n.remoteStore)}catch(s){let i=Eh(s,"Failed to persist write");e.reject(i)}}async function wg(r,t){let e=rt(r);try{let n=await XD(e.localStore,t);t.targetChanges.forEach((s,i)=>{let o=e.Ll.get(i);o&&(Y(s.addedDocuments.size+s.modifiedDocuments.size+s.removedDocuments.size<=1,22616),s.addedDocuments.size>0?o.Cl=!0:s.modifiedDocuments.size>0?Y(o.Cl,14607):s.removedDocuments.size>0&&(Y(o.Cl,42227),o.Cl=!1))}),await Hi(e,n,t)}catch(n){await ws(n)}}function VC(r,t,e){let n=rt(r);if(n.isPrimaryClient&&e===0||!n.isPrimaryClient&&e===1){let s=[];n.Ol.forEach((i,o)=>{let u=o.view.Zc(t);u.snapshot&&s.push(u.snapshot)}),(function(o,u){let B=rt(o);B.onlineState=u;let l=!1;B.queries.forEach((f,d)=>{for(let _ of d.zc)_.Zc(u)&&(l=!0)}),l&&yh(B)})(n.eventManager,t),s.length&&n.Fl.yr(s),n.onlineState=t,n.isPrimaryClient&&n.sharedClientState.setOnlineState(t)}}async function yy(r,t,e){let n=rt(r);n.sharedClientState.updateQueryState(t,"rejected",e);let s=n.Ll.get(t),i=s&&s.key;if(i){let o=new vt(tt.comparator);o=o.insert(i,Le.newNoDocument(i,nt.min()));let u=ut().add(i),B=new mi(nt.min(),new Map,new vt(at),o,ce(),u);await wg(n,B),n.Bl=n.Bl.remove(i),n.Ll.delete(t),Ih(n)}else await Vl(n.localStore,t,!1).then(()=>Wl(n,t,e)).catch(ws)}async function wy(r,t){let e=rt(r),n=t.batch.batchId;try{let s=await YD(e.localStore,t);Tg(e,n,null),Ig(e,n),e.sharedClientState.updateMutationState(n,"acknowledged"),await Hi(e,s)}catch(s){await ws(s)}}async function Iy(r,t,e){let n=rt(r);try{let s=await(function(o,u){let B=rt(o);return B.persistence.runTransaction("Reject batch","readwrite-primary",l=>{let f;return B.mutationQueue.lookupMutationBatch(l,u).next(d=>(Y(d!==null,37113),f=d.keys(),B.mutationQueue.removeMutationBatch(l,d))).next(()=>B.mutationQueue.performConsistencyCheck(l)).next(()=>B.documentOverlayCache.removeOverlaysForBatchId(l,f,u)).next(()=>B.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(l,f)).next(()=>B.localDocuments.getDocuments(l,f))})})(n.localStore,t);Tg(n,t,e),Ig(n,t),n.sharedClientState.updateMutationState(t,"rejected",e),await Hi(n,s)}catch(s){await ws(s)}}function Ig(r,t){(r.kl.get(t)||[]).forEach(e=>{e.resolve()}),r.kl.delete(t)}function Tg(r,t,e){let n=rt(r),s=n.Ul[n.currentUser.toKey()];if(s){let i=s.get(t);i&&(e?i.reject(e):i.resolve(),s=s.remove(t)),n.Ul[n.currentUser.toKey()]=s}}function Wl(r,t,e=null){r.sharedClientState.removeLocalQueryTarget(t);for(let n of r.Ml.get(t))r.Ol.delete(n),e&&r.Fl.Wl(n,e);r.Ml.delete(t),r.isPrimaryClient&&r.$l.mo(t).forEach(n=>{r.$l.containsKey(n)||bg(r,n)})}function bg(r,t){r.Nl.delete(t.path.canonicalString());let e=r.Bl.get(t);e!==null&&(Ch(r.remoteStore,e),r.Bl=r.Bl.remove(t),r.Ll.delete(e),Ih(r))}function kC(r,t,e){for(let n of e)n instanceof _a?(r.$l.addReference(n.key,t),Ty(r,n)):n instanceof Da?(Q(wh,"Document no longer in limbo: "+n.key),r.$l.removeReference(n.key,t),r.$l.containsKey(n.key)||bg(r,n.key)):Z(19791,{Gl:n})}function Ty(r,t){let e=t.key,n=e.path.canonicalString();r.Bl.get(e)||r.Nl.has(n)||(Q(wh,"New document in limbo: "+e),r.Nl.add(n),Ih(r))}function Ih(r){for(;r.Nl.size>0&&r.Bl.size<r.maxConcurrentLimboResolutions;){let t=r.Nl.values().next().value;r.Nl.delete(t);let e=new tt(Et.fromString(t)),n=r.Ql.next();r.Ll.set(n,new Ql(e)),r.Bl=r.Bl.insert(e,n),pg(r.remoteStore,new ms(Ke(Mi(e.path)),n,"TargetPurposeLimboResolution",cs.Lr))}}async function Hi(r,t,e){let n=rt(r),s=[],i=[],o=[];n.Ol.isEmpty()||(n.Ol.forEach((u,B)=>{o.push(n.Kl(B,t,e).then(l=>{if((l||e)&&n.isPrimaryClient){let f=l?!l.fromCache:e?.targetChanges.get(B.targetId)?.current;n.sharedClientState.updateQueryState(B.targetId,f?"current":"not-current")}if(l){s.push(l);let f=Ol.Qa(B.targetId,l);i.push(f)}}))}),await Promise.all(o),n.Fl.yr(s),await(async function(B,l){let f=rt(B);try{await f.persistence.runTransaction("notifyLocalViewChanges","readwrite",d=>G.forEach(l,_=>G.forEach(_.Ua,b=>f.persistence.referenceDelegate.addReference(d,_.targetId,b)).next(()=>G.forEach(_.ka,b=>f.persistence.referenceDelegate.removeReference(d,_.targetId,b)))))}catch(d){if(!Is(d))throw d;Q(dh,"Failed to update sequence numbers: "+d)}for(let d of l){let _=d.targetId;if(!d.fromCache){let b=f.nu.get(_),p=b.snapshotVersion,O=b.withLastLimboFreeSnapshotVersion(p);f.nu=f.nu.insert(_,O)}}})(n.localStore,i))}async function by(r,t){let e=rt(r);if(!e.currentUser.isEqual(t)){Q(wh,"User change. New user:",t.toKey());let n=await dg(e.localStore,t);e.currentUser=t,(function(i,o){i.kl.forEach(u=>{u.forEach(B=>{B.reject(new K(k.CANCELLED,o))})}),i.kl.clear()})(e,"'waitForPendingWrites' promise is rejected due to a user change."),e.sharedClientState.handleUserChange(t,n.removedBatchIds,n.addedBatchIds),await Hi(e,n.ou)}}function Ay(r,t){let e=rt(r),n=e.Ll.get(t);if(n&&n.Cl)return ut().add(n.key);{let s=ut(),i=e.Ml.get(t);if(!i)return s;for(let o of i??[]){let u=e.Ol.get(o);s=s.unionWith(u.view.Vl)}return s}}function Ag(r){let t=rt(r);return t.remoteStore.remoteSyncer.applyRemoteEvent=wg.bind(null,t),t.remoteStore.remoteSyncer.getRemoteKeysForTarget=Ay.bind(null,t),t.remoteStore.remoteSyncer.rejectListen=yy.bind(null,t),t.Fl.yr=dy.bind(null,t.eventManager),t.Fl.Wl=Cy.bind(null,t.eventManager),t}function vy(r){let t=rt(r);return t.remoteStore.remoteSyncer.applySuccessfulWrite=wy.bind(null,t),t.remoteStore.remoteSyncer.rejectFailedWrite=Iy.bind(null,t),t}var vr=class{constructor(){this.kind="memory",this.synchronizeTabs=!1}async initialize(t){this.serializer=Oa(t.databaseInfo.databaseId),this.sharedClientState=this.zl(t),this.persistence=this.Hl(t),await this.persistence.start(),this.localStore=this.Jl(t),this.gcScheduler=this.Yl(t,this.localStore),this.indexBackfillerScheduler=this.Zl(t,this.localStore)}Yl(t,e){return null}Zl(t,e){return null}Jl(t){return WD(this.persistence,new Pl,t.initialUser,this.serializer)}Hl(t){return new Ca(Nl.Jo,this.serializer)}zl(t){return new Ul}async terminate(){this.gcScheduler?.stop(),this.indexBackfillerScheduler?.stop(),this.sharedClientState.shutdown(),await this.persistence.shutdown()}};vr.provider={build:()=>new vr};var ya=class extends vr{constructor(t){super(),this.cacheSizeBytes=t}Yl(t,e){Y(this.persistence.referenceDelegate instanceof pa,46915);let n=this.persistence.referenceDelegate.garbageCollector;return new jB(n,t.asyncQueue,e)}Hl(t){let e=this.cacheSizeBytes!==void 0?Ie.withCacheSize(this.cacheSizeBytes):Ie.DEFAULT;return new Ca(n=>pa.Jo(n,e),this.serializer)}};var _s=class{async initialize(t,e){this.localStore||(this.localStore=t.localStore,this.sharedClientState=t.sharedClientState,this.datastore=this.createDatastore(e),this.remoteStore=this.createRemoteStore(e),this.eventManager=this.createEventManager(e),this.syncEngine=this.createSyncEngine(e,!t.synchronizeTabs),this.sharedClientState.onlineStateHandler=n=>VC(this.syncEngine,n,1),this.remoteStore.remoteSyncer.handleCredentialChange=by.bind(null,this.syncEngine),await fy(this.remoteStore,this.syncEngine.isPrimaryClient))}createEventManager(t){return(function(){return new jl})()}createDatastore(t){let e=Oa(t.databaseInfo.databaseId),n=sD(t.databaseInfo);return iD(t.authCredentials,t.appCheckCredentials,n,e)}createRemoteStore(t){return(function(n,s,i,o,u){return new Ml(n,s,i,o,u)})(this.localStore,this.datastore,t.asyncQueue,e=>VC(this.syncEngine,e,0),(function(){return Wo.En()?new Wo:new FB})())}createSyncEngine(t,e){return(function(s,i,o,u,B,l,f){let d=new $l(s,i,o,u,B,l);return f&&(d.ql=!0),d})(this.localStore,this.remoteStore,this.eventManager,this.sharedClientState,t.initialUser,t.maxConcurrentLimboResolutions,e)}async terminate(){await(async function(e){let n=rt(e);Q(Xe,"RemoteStore shutting down."),n.vu.add(5),await Gi(n),n.Cu.shutdown(),n.Fu.set("Unknown")})(this.remoteStore),this.datastore?.terminate(),this.eventManager?.terminate()}};_s.provider={build:()=>new _s};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Gn="FirestoreClient",Yl=class{constructor(t,e,n,s,i){this.authCredentials=t,this.appCheckCredentials=e,this.asyncQueue=n,this._databaseInfo=s,this.user=Kt.UNAUTHENTICATED,this.clientId=Jr.newId(),this.authCredentialListener=()=>Promise.resolve(),this.appCheckCredentialListener=()=>Promise.resolve(),this._uninitializedComponentsProvider=i,this.authCredentials.start(n,async o=>{Q(Gn,"Received user=",o.uid),await this.authCredentialListener(o),this.user=o}),this.appCheckCredentials.start(n,o=>(Q(Gn,"Received new app check token=",o),this.appCheckCredentialListener(o,this.user)))}get configuration(){return{asyncQueue:this.asyncQueue,databaseInfo:this._databaseInfo,clientId:this.clientId,authCredentials:this.authCredentials,appCheckCredentials:this.appCheckCredentials,initialUser:this.user,maxConcurrentLimboResolutions:100}}setCredentialChangeListener(t){this.authCredentialListener=t}setAppCheckTokenChangeListener(t){this.appCheckCredentialListener=t}terminate(){this.asyncQueue.enterRestrictedMode();let t=new Fe;return this.asyncQueue.enqueueAndForgetEvenWhileRestricted(async()=>{try{this._onlineComponents&&await this._onlineComponents.terminate(),this._offlineComponents&&await this._offlineComponents.terminate(),this.authCredentials.shutdown(),this.appCheckCredentials.shutdown(),t.resolve()}catch(e){let n=Eh(e,"Failed to shutdown persistence");t.reject(n)}}),t.promise}};async function iB(r,t){r.asyncQueue.verifyOperationInProgress(),Q(Gn,"Initializing OfflineComponentProvider");let e=r.configuration;await t.initialize(e);let n=e.initialUser;r.setCredentialChangeListener(async s=>{n.isEqual(s)||(await dg(t.localStore,s),n=s)}),t.persistence.setDatabaseDeletedListener(()=>r.terminate()),r._offlineComponents=t}async function MC(r,t){r.asyncQueue.verifyOperationInProgress();let e=await Sy(r);Q(Gn,"Initializing OnlineComponentProvider"),await t.initialize(e,r.configuration),r.setCredentialChangeListener(n=>PC(t.remoteStore,n)),r.setAppCheckTokenChangeListener((n,s)=>PC(t.remoteStore,s)),r._onlineComponents=t}async function Sy(r){if(!r._offlineComponents)if(r._uninitializedComponentsProvider){Q(Gn,"Using user provided OfflineComponentProvider");try{await iB(r,r._uninitializedComponentsProvider._offline)}catch(t){let e=t;if(!(function(s){return s.name==="FirebaseError"?s.code===k.FAILED_PRECONDITION||s.code===k.UNIMPLEMENTED:!(typeof DOMException<"u"&&s instanceof DOMException)||s.code===22||s.code===20||s.code===11})(e))throw e;be("Error using user provided cache. Falling back to memory cache: "+e),await iB(r,new vr)}}else Q(Gn,"Using default OfflineComponentProvider"),await iB(r,new ya(void 0));return r._offlineComponents}async function vg(r){return r._onlineComponents||(r._uninitializedComponentsProvider?(Q(Gn,"Using user provided OnlineComponentProvider"),await MC(r,r._uninitializedComponentsProvider._online)):(Q(Gn,"Using default OnlineComponentProvider"),await MC(r,new _s))),r._onlineComponents}function Ry(r){return vg(r).then(t=>t.syncEngine)}async function wa(r){let t=await vg(r),e=t.eventManager;return e.onListen=py.bind(null,t.syncEngine),e.onUnlisten=Ey.bind(null,t.syncEngine),e.onFirstRemoteStoreListen=gy.bind(null,t.syncEngine),e.onLastRemoteStoreUnlisten=_y.bind(null,t.syncEngine),e}function Sg(r,t,e,n){let s=new Ni(n),i=new Fi(t,s,e);return r.asyncQueue.enqueueAndForget(async()=>_h(await wa(r),i)),()=>{s.Lu(),r.asyncQueue.enqueueAndForget(async()=>Dh(await wa(r),i))}}function Rg(r,t,e={}){let n=new Fe;return r.asyncQueue.enqueueAndForget(async()=>(function(i,o,u,B,l){let f=new Ni({next:_=>{f.Lu(),o.enqueueAndForget(()=>Dh(i,d));let b=_.docs.has(u);!b&&_.fromCache?l.reject(new K(k.UNAVAILABLE,"Failed to get document because the client is offline.")):b&&_.fromCache&&B&&B.source==="server"?l.reject(new K(k.UNAVAILABLE,'Failed to get document from server. (However, this document does exist in the local cache. Run again without setting source to "server" to retrieve the cached document.)')):l.resolve(_)},error:_=>l.reject(_)}),d=new Fi(Mi(u.path),f,{includeMetadataChanges:!0,waitForSyncWhenOnline:!0});return _h(i,d)})(await wa(r),r.asyncQueue,t,e,n)),n.promise}function xg(r,t,e={}){let n=new Fe;return r.asyncQueue.enqueueAndForget(async()=>(function(i,o,u,B,l){let f=new Ni({next:_=>{f.Lu(),o.enqueueAndForget(()=>Dh(i,d)),_.fromCache&&B.source==="server"?l.reject(new K(k.UNAVAILABLE,'Failed to get documents from server. (However, these documents may exist in the local cache. Run again without setting source to "server" to retrieve the cached documents.)')):l.resolve(_)},error:_=>l.reject(_)}),d=new Fi(u instanceof sc?ND(u):u,f,{includeMetadataChanges:!0,waitForSyncWhenOnline:!0});return _h(i,d)})(await wa(r),r.asyncQueue,t,e,n)),n.promise}function Ng(r,t){let e=new Fe;return r.asyncQueue.enqueueAndForget(async()=>Dy(await Ry(r),t,e)),e.promise}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Th=class{constructor(t,e,n,s,i){this._firestore=t,this._userDataWriter=e,this._key=n,this._document=s,this._converter=i}get id(){return this._key.path.lastSegment()}get ref(){return new kt(this._firestore,this._converter,this._key)}exists(){return this._document!==null}data(){if(this._document){if(this._converter){let t=new xy(this._firestore,this._userDataWriter,this._key,this._document,null);return this._converter.fromFirestore(t)}return this._userDataWriter.convertValue(this._document.data.value)}}_fieldsProto(){return this._document?.data.clone().value.mapValue.fields??void 0}get(t){if(this._document){let e=this._document.data.field(Tr("DocumentSnapshot.get",t));if(e!==null)return this._userDataWriter.convertValue(e)}}},xy=class extends Th{data(){return super.data()}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ia=class{convertValue(t,e="none"){switch(Mt(t)){case 0:return null;case 2:return t.booleanValue;case 3:if("mapValue"in t){if(Nn(t))return this.convertToInt32Value(t.mapValue);if(ve(t))return this.convertToDecimal128Value(t.mapValue)}return It(t.integerValue||t.doubleValue);case 4:return this.convertTimestamp(t.timestampValue);case 6:return this.convertServerTimestamp(t,e);case 7:return t.stringValue;case 8:return"bytesValue"in t?this.convertBytes(Ne(t.bytesValue)):this.convertToBytesWithSubtype(t.mapValue);case 9:return this.convertReference(t.referenceValue);case 11:return this.convertGeoPoint(t.geoPointValue);case 13:return this.convertArray(t.arrayValue,e);case 15:return this.convertObject(t.mapValue,e);case 14:return this.convertVectorValue(t.mapValue);case 12:return this.convertToRegexValue(t.mapValue);case 10:return this.convertToBsonObjectId(t.mapValue);case 5:return this.convertToBsonTimestamp(t.mapValue);case 16:return yr.instance();case 1:return wr.instance();default:throw Z(62114,{value:t})}}convertObject(t,e){return this.convertObjectMap(t.fields,e)}convertObjectMap(t,e="none"){let n={};return Hn(t,(s,i)=>{n[s]=this.convertValue(i,e)}),n}convertVectorValue(t){let e=t.fields?.[cr].arrayValue?.values?.map(n=>It(n.doubleValue));return new De(e)}convertToBsonObjectId(t){let e=t.fields?.[lr]?.stringValue??"";return new os(e)}convertToBytesWithSubtype(t){let e=t.fields?.[Yr],n=e?.bytesValue;if(!n)throw new Error("Received incorrect bytesValue for Bytes with subtype");let s=Ne(n).toUint8Array();if(s.length===0)throw new Error("Received empty bytesValue for Bytes with subtype");let i=s[0],o=s.slice(1);return new Qe(bt.fromUint8Array(o),i)}convertToBsonTimestamp(t){let e=t.fields?.[on],n=Number(e?.mapValue?.fields?.[li]?.integerValue),s=Number(e?.mapValue?.fields?.[hi]?.integerValue);return new as(n,s)}convertToRegexValue(t){let e=t.fields?.[Ue]?.mapValue?.fields?.[$r]?.stringValue??"",n=t.fields?.[Ue]?.mapValue?.fields?.[Wr]?.stringValue??"";return new hs(e,n)}convertToInt32Value(t){let e=Number(t.fields?.[Un]?.integerValue);return new Bs(e)}convertToDecimal128Value(t){let e=t.fields?.[hn]?.stringValue??"";return new us(e)}convertGeoPoint(t){return new an(It(t.latitude),It(t.longitude))}convertArray(t,e){return(t.values||[]).map(n=>this.convertValue(n,e))}convertServerTimestamp(t,e){switch(e){case"previous":let n=Vi(t);return n==null?null:this.convertValue(n,e);case"estimate":return this.convertTimestamp(zr(t));default:return null}}convertTimestamp(t){let e=ln(t);return new At(e.seconds,e.nanos)}convertDocumentKey(t,e){let n=Et.fromString(t);Y(Np(n),9688,{name:t});let s=new ci(n.get(1),n.get(3)),i=new tt(n.popFirst(5));return s.isEqual(e)||cn(`A document reference to ${i} refers to a different database (${s.projectId}/${s.database}), which is not supported. It will be treated as a reference in the current database (${e.projectId}/${e.database}) instead.`),i}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function bh(r,t,e){let n;return n=r?e&&(e.merge||e.mergeFields)?r.toFirestore(t,e):r.toFirestore(t):t,n}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var GC="AsyncQueue",Ta=class{constructor(t=Promise.resolve()){this.oE=[],this.aE=!1,this.uE=[],this.cE=null,this.lE=!1,this.EE=!1,this.hE=[],this.ar=new Xo(this,"async_queue_retry"),this.TE=()=>{let n=sB();n&&Q(GC,"Visibility state changed to "+n.visibilityState),this.ar.er()},this.PE=t;let e=sB();e&&typeof e.addEventListener=="function"&&e.addEventListener("visibilitychange",this.TE)}get isShuttingDown(){return this.aE}enqueueAndForget(t){this.enqueue(t)}enqueueAndForgetEvenWhileRestricted(t){this.IE(),this.RE(t)}enterRestrictedMode(t){if(!this.aE){this.aE=!0,this.EE=t||!1;let e=sB();e&&typeof e.removeEventListener=="function"&&e.removeEventListener("visibilitychange",this.TE)}}enqueue(t){if(this.IE(),this.aE)return new Promise(()=>{});let e=new Fe;return this.RE(()=>this.aE&&this.EE?Promise.resolve():(t().then(e.resolve,e.reject),e.promise)).then(()=>e.promise)}enqueueRetryable(t){this.enqueueAndForget(()=>(this.oE.push(t),this.AE()))}async AE(){if(this.oE.length!==0){try{await this.oE[0](),this.oE.shift(),this.ar.reset()}catch(t){if(!Is(t))throw t;Q(GC,"Operation failed with retryable error: "+t)}this.oE.length>0&&this.ar.Zn(()=>this.AE())}}RE(t){let e=this.PE.then(()=>(this.lE=!0,t().catch(n=>{throw this.cE=n,this.lE=!1,cn("INTERNAL UNHANDLED ERROR: ",HC(n)),n}).then(n=>(this.lE=!1,n))));return this.PE=e,e}enqueueAfterDelay(t,e,n){this.IE(),this.hE.indexOf(t)>-1&&(e=0);let s=Hl.createAndSchedule(this,t,e,n,i=>this.VE(i));return this.uE.push(s),s}IE(){this.cE&&Z(47125,{dE:HC(this.cE)})}verifyOperationInProgress(){}async fE(){let t;do t=this.PE,await t;while(t!==this.PE)}mE(t){for(let e of this.uE)if(e.timerId===t)return!0;return!1}pE(t){return this.fE().then(()=>{this.uE.sort((e,n)=>e.targetTimeMs-n.targetTimeMs);for(let e of this.uE)if(e.skipDelay(),t!=="all"&&e.timerId===t)break;return this.fE()})}gE(t){this.hE.push(t)}VE(t){let e=this.uE.indexOf(t);this.uE.splice(e,1)}};function HC(r){let t=r.message||"";return r.stack&&(t=r.stack.includes(r.message)?r.stack:r.message+`
`+r.stack),t}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Se=class extends Fa{constructor(t,e,n,s){super(t,e,n,s),this.type="firestore",this._queue=new Ta,this._persistenceKey=s?.name||"[DEFAULT]"}async _terminate(){if(this._firestoreClient){let t=this._firestoreClient.terminate();this._queue=new Ta(t),this._firestoreClient=void 0,await t}}};function Ny(r,t){let e=typeof r=="object"?r:od(),n=typeof r=="string"?r:t||Po,s=rd(e,"firestore").getImmediate({identifier:n});if(!s._initialized){let i=kf("firestore");i&&Pa(s,...i)}return s}function bs(r){if(r._terminated)throw new K(k.FAILED_PRECONDITION,"The client has already been terminated.");return r._firestoreClient||Oy(r),r._firestoreClient}function Oy(r){let t=r._freezeSettings(),e=aD(r._databaseId,r._app?.options.appId||"",r._persistenceKey,r._app?.options.apiKey,t);r._componentsProvider||t.localCache?._offlineComponentProvider&&t.localCache?._onlineComponentProvider&&(r._componentsProvider={_offline:t.localCache._offlineComponentProvider,_online:t.localCache._onlineComponentProvider}),r._firestoreClient=new Yl(r._authCredentials,r._appCheckCredentials,r._queue,e,r._componentsProvider&&(function(s){let i=s?._online.build();return{_offline:s?._offline.build(i),_online:i}})(r._componentsProvider))}/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ds=class extends Ia{constructor(t){super(),this.firestore=t}convertBytes(t){return new Qe(t)}convertReference(t){let e=this.convertDocumentKey(t,this.firestore._databaseId);return new kt(this.firestore,null,e)}};/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var An=class{constructor(t,e){this.hasPendingWrites=t,this.fromCache=e}isEqual(t){return this.hasPendingWrites===t.hasPendingWrites&&this.fromCache===t.fromCache}},Rn=class r extends Th{constructor(t,e,n,s,i,o){super(t,e,n,s,o),this._firestore=t,this._firestoreImpl=t,this.metadata=i}exists(){return super.exists()}data(t={}){if(this._document){if(this._converter){let e=new ar(this._firestore,this._userDataWriter,this._key,this._document,this.metadata,null);return this._converter.fromFirestore(e,t)}return this._userDataWriter.convertValue(this._document.data.value,t.serverTimestamps)}}get(t,e={}){if(this._document){let n=this._document.data.field(Tr("DocumentSnapshot.get",t));if(n!==null)return this._userDataWriter.convertValue(n,e.serverTimestamps)}}toJSON(){if(this.metadata.hasPendingWrites)throw new K(k.FAILED_PRECONDITION,"DocumentSnapshot.toJSON() attempted to serialize a document with pending writes. Await waitForPendingWrites() before invoking toJSON().");let t=this._document,e={};return e.type=r._jsonSchemaVersion,e.bundle="",e.bundleSource="DocumentSnapshot",e.bundleName=this._key.toString(),!t||!t.isValidDocument()||!t.isFoundDocument()?e:(this._userDataWriter.convertObjectMap(t.data.value.mapValue.fields,"previous"),e.bundle=(this._firestore,this.ref.path,"NOT SUPPORTED"),e)}};Rn._jsonSchemaVersion="firestore/documentSnapshot/1.0",Rn._jsonSchema={type:Ot("string",Rn._jsonSchemaVersion),bundleSource:Ot("string","DocumentSnapshot"),bundleName:Ot("string"),bundle:Ot("string")};var ar=class extends Rn{data(t={}){return super.data(t)}},xn=class r{constructor(t,e,n,s){this._firestore=t,this._userDataWriter=e,this._snapshot=s,this.metadata=new An(s.hasPendingWrites,s.fromCache),this.query=n}get docs(){let t=[];return this.forEach(e=>t.push(e)),t}get size(){return this._snapshot.docs.size}get empty(){return this.size===0}forEach(t,e){this._snapshot.docs.forEach(n=>{t.call(e,new ar(this._firestore,this._userDataWriter,n.key,n,new An(this._snapshot.mutatedKeys.has(n.key),this._snapshot.fromCache),this.query.converter))})}docChanges(t={}){let e=!!t.includeMetadataChanges;if(e&&this._snapshot.excludesMetadataChanges)throw new K(k.INVALID_ARGUMENT,"To include metadata changes with your document changes, you must also pass { includeMetadataChanges:true } to onSnapshot().");return this._cachedChanges&&this._cachedChangesIncludeMetadataChanges===e||(this._cachedChanges=(function(s,i){if(s._snapshot.oldDocs.isEmpty()){let o=0;return s._snapshot.docChanges.map(u=>{Ht(s._snapshot.query)?_l(s._snapshot.query):rh(s.query._query);let B=new ar(s._firestore,s._userDataWriter,u.doc.key,u.doc,new An(s._snapshot.mutatedKeys.has(u.doc.key),s._snapshot.fromCache),s.query.converter);return u.doc,{type:"added",doc:B,oldIndex:-1,newIndex:o++}})}{let o=s._snapshot.oldDocs;return s._snapshot.docChanges.filter(u=>i||u.type!==3).map(u=>{let B=new ar(s._firestore,s._userDataWriter,u.doc.key,u.doc,new An(s._snapshot.mutatedKeys.has(u.doc.key),s._snapshot.fromCache),s.query.converter),l=-1,f=-1;return u.type!==0&&(l=o.indexOf(u.doc.key),o=o.delete(u.doc.key)),u.type!==1&&(o=o.add(u.doc),f=o.indexOf(u.doc.key)),{type:Fy(u.type),doc:B,oldIndex:l,newIndex:f}})}})(this,e),this._cachedChangesIncludeMetadataChanges=e),this._cachedChanges}toJSON(){if(this.metadata.hasPendingWrites)throw new K(k.FAILED_PRECONDITION,"QuerySnapshot.toJSON() attempted to serialize a document with pending writes. Await waitForPendingWrites() before invoking toJSON().");let t={};t.type=r._jsonSchemaVersion,t.bundleSource="QuerySnapshot",t.bundleName=Jr.newId(),this._firestore._databaseId.database,this._firestore._databaseId.projectId;let e=[],n=[],s=[];return this.docs.forEach(i=>{i._document!==null&&(e.push(i._document),n.push(this._userDataWriter.convertObjectMap(i._document.data.value.mapValue.fields,"previous")),s.push(i.ref.path))}),t.bundle=(this._firestore,this.query._query,t.bundleName,"NOT SUPPORTED"),t}};function Fy(r){switch(r){case 0:return"added";case 2:case 3:return"modified";case 1:return"removed";default:return Z(61501,{type:r})}}/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */xn._jsonSchemaVersion="firestore/querySnapshot/1.0",xn._jsonSchema={type:Ot("string",xn._jsonSchemaVersion),bundleSource:Ot("string","QuerySnapshot"),bundleName:Ot("string"),bundle:Ot("string")};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Lg(r){if(r.limitType==="L"&&r.explicitOrderBy.length===0)throw new K(k.UNIMPLEMENTED,"limitToLast() queries require specifying at least one orderBy() clause")}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Og(r){return(function(e,n){if(typeof e!="object"||e===null)return!1;let s=e;for(let i of n)if(i in s&&typeof s[i]=="function")return!0;return!1})(r,["next","error","complete"])}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var vh=class{constructor(t,e){this._firestore=t,this._commitHandler=e,this._mutations=[],this._committed=!1,this._dataReader=La(t)}set(t,e,n){this._verifyNotCommitted();let s=Ah(t,this._firestore),i=bh(s.converter,e,n),o=oh(this._dataReader,"WriteBatch.set",s._key,i,s.converter!==null,n);return this._mutations.push(o.toMutation(s._key,_e.none())),this}update(t,e,n,...s){this._verifyNotCommitted();let i=Ah(t,this._firestore),o;return o=typeof(e=Ce(e))=="string"||e instanceof On?uh(this._dataReader,"WriteBatch.update",i._key,e,n,s):ah(this._dataReader,"WriteBatch.update",i._key,e),this._mutations.push(o.toMutation(i._key,_e.exists(!0))),this}delete(t){this._verifyNotCommitted();let e=Ah(t,this._firestore);return this._mutations=this._mutations.concat(new gr(e._key,_e.none())),this}commit(){return this._verifyNotCommitted(),this._committed=!0,this._mutations.length>0?this._commitHandler(this._mutations):Promise.resolve()}_verifyNotCommitted(){if(this._committed)throw new K(k.FAILED_PRECONDITION,"A write batch can no longer be used after commit() has been called.")}};function Ah(r,t){if((r=Ce(r)).firestore!==t)throw new K(k.INVALID_ARGUMENT,"Provided document reference is from a different Firestore instance.");return r}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function AI(r){r=oe(r,kt);let t=oe(r.firestore,Se),e=bs(t);return Rg(e,r._key).then(n=>Vg(t,r,n))}function vI(r){r=oe(r,ls);let t=oe(r.firestore,Se),e=bs(t),n=new Ds(t);return Lg(r._query),xg(e,r._query).then(s=>new xn(t,n,r,s))}function SI(r,t,e){r=oe(r,kt);let n=oe(r.firestore,Se),s=bh(r.converter,t,e),i=La(n);return qa(n,[oh(i,"setDoc",r._key,s,r.converter!==null,e).toMutation(r._key,_e.none())])}function RI(r,t,e,...n){r=oe(r,kt);let s=oe(r.firestore,Se),i=La(s),o;return o=typeof(t=Ce(t))=="string"||t instanceof On?uh(i,"updateDoc",r._key,t,e,n):ah(i,"updateDoc",r._key,t),qa(s,[o.toMutation(r._key,_e.exists(!0))])}function xI(r){return qa(oe(r.firestore,Se),[new gr(r._key,_e.none())])}function NI(r,...t){r=Ce(r);let e={includeMetadataChanges:!1,source:"default"},n=0;typeof t[n]!="object"||Og(t[n])||(e=t[n++]);let s={includeMetadataChanges:e.includeMetadataChanges,source:e.source};if(Og(t[n])){let l=t[n];t[n]=l.next?.bind(l),t[n+1]=l.error?.bind(l),t[n+2]=l.complete?.bind(l)}let i,o,u;if(r instanceof kt)o=oe(r.firestore,Se),u=Mi(r._key.path),i={next:l=>{t[n]&&t[n](Vg(o,r,l))},error:t[n+1],complete:t[n+2]};else{let l=oe(r,ls);o=oe(l.firestore,Se),u=l._query;let f=new Ds(o);i={next:d=>{t[n]&&t[n](new xn(o,f,l,d))},error:t[n+1],complete:t[n+2]},Lg(r._query)}let B=bs(o);return Sg(B,u,s,i)}function qa(r,t){let e=bs(r);return Ng(e,t)}function Vg(r,t,e){let n=e.docs.get(t._key),s=new Ds(r);return new Rn(r,s,t._key,n,new An(e.hasPendingWrites,e.fromCache),t.converter)}function OI(r){return r=oe(r,Se),bs(r),new vh(r,t=>qa(r,t))}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Fg="@firebase/firestore",Pg="4.21.0";(function(t,e=!0){UC(id),Ks(new tn("firestore",(n,{instanceIdentifier:s,options:i})=>{let o=n.getProvider("app").getImmediate(),u=new Se(new zo(n.getProvider("auth-internal")),new $o(o,n.getProvider("app-check-internal")),XC(o,s),o);return i={useFetchStreams:e,...i},u._setSettings(i),u},"PUBLIC").setMultipleInstances(!0)),wn(Fg,Pg,t),wn(Fg,Pg,"esm2020")})();var kg=new WeakSet;function MI(r,t){if(!t.endpoint||t.projectId!=="demo-rafiq"||kg.has(r))return;let e=new URL(t.endpoint);Pa(r,e.hostname,+e.port),kg.add(r)}var Py="firebase",Ly="13.5.0";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */wn(Py,Ly,"app");export{Lf as a,bm as b,My as c,so as d,oo as e,Gy as f,Hy as g,Uy as h,qy as i,jy as j,Ze as k,js as l,Jy as m,$n as n,Ky as o,zy as p,Qy as q,$y as r,Ce as s,Eu as t,Uf as u,tn as v,ct as w,Or as x,Ks as y,rd as z,sd as A,id as B,TE as C,od as D,fw as E,wn as F,dw as G,hD as H,fD as I,gD as J,Ny as K,AI as L,vI as M,SI as N,RI as O,xI as P,NI as Q,OI as R,MI as S};
