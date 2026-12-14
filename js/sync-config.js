// Firebase project used for optional sync between devices (Firestore, free "Spark" plan).
// These values are public by design; the Firestore security rules (firestore.rules) protect the data.
// Leave apiKey empty to hide the sync feature.
export const FIREBASE = {
  webClientId: '671308166194-pes01q58t2ulb4c7713k44iaru7thglg.apps.googleusercontent.com',
  googleLogin: !globalThis.rafiqMobile || !!globalThis.RafiqPhone?.googleLogin || !!globalThis.rafiqGoogleIOS,
  protectedRooms: true, googleRecovery: false, authDomain: 'rafik-alquran.firebaseapp.com',
  apiKey: 'AIzaSyAGD7t_eKa1zeWNrf1TL8gkaYlFT6bEvsM',
  projectId: 'rafik-alquran',
  appId: '1:671308166194:web:a78cefda29577ad471f82b',
};
