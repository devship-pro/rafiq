import {setupLocal} from './local.js';
import {initializeApp, getApps} from 'firebase/app';
import {getAuth, signInWithCredential, signOut, connectAuthEmulator, signInAnonymously, GoogleAuthProvider, linkWithPopup, signInWithPopup} from 'firebase/auth';
import {getFirestore, connectFirestoreEmulator, doc, getDoc, setDoc, updateDoc, deleteDoc, collection, getDocs, serverTimestamp, writeBatch, onSnapshot} from 'firebase/firestore';
export function services(config) {
  const app = getApps().find(a => a.name === 'rafiq') || initializeApp(config, 'rafiq');
  const auth = getAuth(app), db = getFirestore(app);
  if (config.projectId === 'demo-rafiq' && config.authEmulator) {
    connectAuthEmulator(auth,config.authEmulator,{disableWarnings:true});
    setupLocal(db,config);
  }
  return {auth,db};
}
export {signInWithCredential, signOut, signInAnonymously, GoogleAuthProvider, linkWithPopup, signInWithPopup,
  doc, getDoc, setDoc, updateDoc, deleteDoc, collection, getDocs, serverTimestamp, writeBatch, onSnapshot};
