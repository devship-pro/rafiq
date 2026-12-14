// Protected rooms are opt-in, independent of the existing code-based cloud copy.
import { FIREBASE } from './sync-config.js';
import { services, signInWithCredential, signOut, signInAnonymously, GoogleAuthProvider, linkWithPopup, signInWithPopup,
  doc, getDoc, setDoc, updateDoc, deleteDoc, collection, getDocs, serverTimestamp, writeBatch, onSnapshot } from './vendor/access.js';
const { auth, db } = services(FIREBASE);
const name = () => /iPhone|iPad/.test(navigator.userAgent) ? 'iOS' : /Android/.test(navigator.userAgent) ? 'Android' : 'Web';
async function user(create = false) {
  await auth.authStateReady();
  if (auth.currentUser) return auth.currentUser;
  if (create) return (await signInAnonymously(auth)).user;
  throw Error('signed-out');
}
export async function token(expected) {
  const current = await user();
  if (expected && current.uid !== expected) throw Error('signed-out');
  return current.getIdToken();
}
export const logout = () => signOut(auth);
export async function googleConfig() {
  const client = FIREBASE.webClientId;
  if (!/^\d+-[a-zA-Z0-9_-]+\.apps\.googleusercontent\.com$/.test(client)) throw Error('setup');
  return client;
}
function nativeToken(client) {
  return new Promise((resolve,reject)=>{
    const timer=setTimeout(()=>finish('', 'picker-timeout'),90000);
    function finish(value,error) {
      clearTimeout(timer);
      delete window.rafiqGoogleResult;
      if (value) resolve(value);
      else reject(Error(error));
    }
    window.rafiqGoogleResult=finish;
    try { window.RafiqPhone.googleLogin(client); } catch { finish('', 'credential'); }
  });
}
export async function googleLogin(client,onSelected) {
  const provider = new GoogleAuthProvider();
  provider.setCustomParameters({prompt:'select_account'});
  let result;
  if (window.RafiqPhone?.googleLogin || window.rafiqGoogleIOS) {
    const idToken = await (window.rafiqGoogleIOS ? window.rafiqGoogleIOS() : nativeToken(client));
    onSelected?.();
    result = await signInWithCredential(auth,GoogleAuthProvider.credential(idToken));
  } else result = await signInWithPopup(auth,provider);
  return {googleUid:result.user.uid,email:result.user.email};
}
const profile = uid => doc(db,'profiles',uid);
const member = (id,uid) => doc(db,'owners',id,'devices',uid);
const owner = id => doc(db,'owners',id);
const invite = pin => doc(db,'invites',pin);
export async function createRoom(id,expected) {
  const {uid} = await user(!expected);
  if (expected && uid !== expected) throw Error('signed-out');
  const known = await getDoc(profile(uid));
  if (known.exists()) return known.data().room;
  const batch = writeBatch(db);
  batch.set(owner(id), {uid});
  batch.set(profile(uid), {room:id});
  await batch.commit();
  return id;
}
export async function google(recover) {
  const provider = new GoogleAuthProvider();
  if (!recover) return linkWithPopup(await user(), provider);
  const {user:u} = await signInWithPopup(auth,provider);
  return (await getDoc(profile(u.uid))).data()?.room;
}
export async function devices(id) {
  const {uid} = await user();
  if ((await getDoc(owner(id))).data()?.uid !== uid) return null;
  return (await getDocs(collection(db,'owners',id,'devices'))).docs.map(d => ({...d.data(),id:d.id}));
}
export const revoke = (id,uid) => deleteDoc(member(id,uid));
export async function offer(id) {
  const {uid} = await user();
  const pin = String(crypto.getRandomValues(new Uint32Array(1))[0] % 1000000).padStart(6,'0');
  await setDoc(invite(pin),{owner:uid,room:id,created:serverTimestamp()});
  return pin;
}
export async function claim(pin) {
  const {uid} = await user(true);
  const check = String(crypto.getRandomValues(new Uint32Array(1))[0] % 1000000).padStart(6,'0');
  await updateDoc(invite(pin), {uid, name:name(), check});
  return check;
}
export function observe(pin,cb,error) {
  return onSnapshot(invite(pin), s => { if (!s.metadata.fromCache) cb(s.data()); }, error);
}
export async function approve(pin,request) {
  const batch = writeBatch(db);
  batch.set(member(request.room,request.uid), {name:request.name,added:serverTimestamp(),pin});
  batch.update(invite(pin),{accepted:true});
  await batch.commit();
}
export const cancel = pin => deleteDoc(invite(pin));
