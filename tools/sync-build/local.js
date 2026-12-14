import {connectFirestoreEmulator} from 'firebase/firestore';
const configured = new WeakSet();
export function setupLocal(db,config) {
  if (!config.endpoint || config.projectId !== 'demo-rafiq' || configured.has(db)) return;
  const url = new URL(config.endpoint);
  connectFirestoreEmulator(db,url.hostname,+url.port);
  configured.add(db);
}
