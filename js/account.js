import {label as L} from './locale.js';
import {state,wipe} from './db.js';
import {joinGoogle,syncNow,syncInfo,disableSync} from './sync.js';
import {sheet,confirmSheet,toast} from './ui.js';

export async function logout() {
  const cfg=state.kv.sync;
  if (!cfg?.googleUid) return;
  if (!await confirmSheet(L('تسجيل الخروج؟','Sign out?','Se déconnecter ?'),
    L('سنزامن تقدمك ثم نزيل بيانات الدراسة من هذا الجهاز. تبقى نسختك في حسابك والملفات الصوتية على الجهاز.','We’ll sync first and remove study data from this device. Your account keeps your progress. Downloaded audio stays here.','La progression sera synchronisée puis effacée de cet appareil. Elle restera dans votre compte. Les fichiers audio seront conservés.'),
    L('تسجيل الخروج','Sign out','Déconnexion'),true)) return;
  try {
    await syncNow();
    if (state.kv.sync!==cfg || state.kv.syncPending || syncInfo.state!=='ok') throw Error('pending');
    await disableSync();
    await wipe();
    location.replace('#/onboarding');location.reload();
  } catch { toast(pending,'warn'); }
}
const pending=L('زامن تغييراتك أولاً.','Sync your pending changes first.','Synchronisez d’abord les modifications.');
const setup=L('لم يتم تفعيل Google بعد. يمكنك المتابعة كضيف أو الربط برمز المزامنة.','Google login isn’t configured yet. Continue as a guest or use a sync code.','Google n’est pas encore configuré. Continuez sans compte ou utilisez un code.');
const retry=L('تعذّر الاتصال. تحقق من الشبكة وحاول مجدداً.','Check your connection and retry.','Vérifiez le réseau et réessayez.');
let active=false;
export function login() {
  if (active || state.kv.sync?.secure) return;
  active=true;
  let busy=false, closed=false;
  const title=L('تسجيل الدخول باستخدام Google','Sign in with Google','Se connecter avec Google');
  sheet(`<h2 class="sheet-title">${title}</h2>
    <p class="small">${L('استخدم الحساب نفسه على أجهزتك. سنُدمج تقدمك المحلي مع بيانات هذا الحساب.','Use the same Google account on each device. Local progress will merge with that account.','Utilisez le même compte Google sur chaque appareil. Votre progression locale sera fusionnée avec ce compte.')}</p>
    ${state.kv.sync ? '<p class="small warn mt">'+L('ستبقى النسخة القديمة برمزها السابق.','Your old sync code keeps its separate copy.','L’ancien code conservera sa copie distincte.')+'</p>' : ''}
    <p role="status" class="small mt" data-result></p>
    <button class="btn primary mt" data-google-continue disabled>${title}</button>`,{
    label:title,
    onClose(){closed=true;if(!busy)active=false;},
    async onMount(el,close){
      const btn=el.querySelector('[data-google-continue]'),msg=el.querySelector('[data-result]');
      const wait=L('يرجى الانتظار…','Please wait…','Un instant…');
      msg.textContent=wait;
      let access,client;
      try {
        access=await import('./access.js');
        client=await access.googleConfig();
      } catch(e) {
        msg.textContent=navigator.onLine && ['setup','permission-denied'].includes(e.code||e.message) ? setup : retry;
        btn.hidden=true;return;
      }
      msg.textContent='';btn.disabled=false;
      btn.onclick=async()=>{
        if(busy || closed || state.kv.sync?.secure)return;
        busy=true;btn.disabled=true;msg.classList.remove('warn');
        msg.textContent=L('اختر حساب Google','Choose a Google account','Choisissez un compte Google');
        let phase='Google';
        try {
          const account=await access.googleLogin(client,()=>{
            phase='Firebase';
            msg.textContent=L('جارٍ التحقق من الحساب…','Verifying your account…','Vérification du compte…');
          });
          if (closed) {await access.logout();return;}
          phase='Firestore';
          msg.textContent=L('تم التحقق. جارٍ فتح بيانات الحساب…','Account verified. Opening your data…','Compte vérifié. Ouverture de vos données…');
          await joinGoogle(account,()=>{
            phase='Sync';
            msg.textContent=L('جارٍ مزامنة تقدمك…','Syncing your progress…','Synchronisation de votre progression…');
          });
          location.replace(state.kv.profile?.onboarded ? '#/home' : '#/onboarding');
          location.reload();
        } catch(e) {
          if(!state.kv.sync?.secure) await access.logout().catch(()=>{});
          const code=e.code||e.message;
          msg.classList.add('warn');
          msg.textContent=['cancel','android-config'].includes(code) && window.RafiqPhone ?
            L('لم يكتمل تسجيل الدخول. إذا اخترت حساباً، تحقّق من تسجيل التطبيق وبصمة SHA-1 في Firebase.','Google didn’t finish sign-in. If you selected an account, check the Android package and SHA-1 in Firebase.','Connexion interrompue. Si vous avez choisi un compte, vérifiez le package Android et l’empreinte SHA-1 dans Firebase.') :
            ['cancel','auth/popup-closed-by-user','picker-timeout'].includes(code) ?
            L('لم يكتمل تسجيل الدخول. حاول مجدداً.','Sign-in did not finish. Please try again.','Connexion interrompue. Réessayez.') :
            code==='no-account' ?
            L('تحقق من حساب Google وخدمات Google Play.','Check your Google account and Google Play services.','Vérifiez votre compte Google et les services Google Play.') :
            code==='pending' ? pending : code==='auth/popup-blocked' ?
            L('اسمح بالنوافذ المنبثقة ثم أعد المحاولة.','Allow pop-ups and retry.','Autorisez les fenêtres contextuelles et réessayez.') :
            ['permission-denied','denied'].includes(code) ?
            L('تحقق من قواعد Firestore. بياناتك المحلية محفوظة.','Check the Firestore rules. Local progress is safe.','Vérifiez les règles Firestore. Votre progression locale est conservée.') :
            code==='auth/unauthorized-domain' ?
            L('أضف نطاق الموقع إلى النطاقات المعتمدة في Firebase.','Add this site to Firebase Authentication’s authorized domains.','Ajoutez ce domaine aux domaines autorisés dans Firebase Authentication.') :
            code==='credential' ?
            L('تحقق من حساب Google على الهاتف وإعدادات التطبيق في Firebase.','Check your phone’s Google account and the app registration in Firebase.','Vérifiez le compte Google du téléphone et la configuration de l’application dans Firebase.') :
            ['auth/operation-not-allowed','auth/configuration-not-found'].includes(code) ? setup : retry;
          const diagnostic=/^(auth\/[a-z-]+|cancel|android-config|token-format|no-account|credential|denied|offline|quota|permission-denied|picker-timeout|pending)$/.test(code) ? code : 'failed';
          const detail=document.createElement('bdi');
          detail.dir='ltr';
          detail.textContent=' ('+phase+' / '+diagnostic+')';
          msg.append(detail);
        } finally {busy=false;btn.disabled=false;if(closed)active=false;}
      };
    }
  });
}
