import {setupLocal} from './local.js';
import {initializeApp, getApps} from 'firebase/app';
import {getFirestore, doc, onSnapshot} from 'firebase/firestore';
let db;
export function watch(config, path, receive, failed) {
  const app = getApps().find(a => a.name === 'rafiq') || initializeApp(config, 'rafiq');
  if (!db) {
    db = getFirestore(app);
    setupLocal(db,config);
  }
  return onSnapshot(doc(db, path), {includeMetadataChanges:true}, snap => {
    if (!snap.metadata.fromCache && !snap.metadata.hasPendingWrites) receive(snap.data());
  }, failed);
}
