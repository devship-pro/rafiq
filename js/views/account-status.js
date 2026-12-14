import { state } from '../db.js';
import { label as L, locale, tr } from '../locale.js';
import { esc, icon } from '../ui.js';
import { FIREBASE } from '../sync-config.js';
import { syncInfo } from '../sync.js';

function syncLine() {
  const s = navigator.onLine ? syncInfo.state : 'offline';
  const text = s === 'offline' ? L('دون اتصال','Offline','Hors ligne')
    : s === 'syncing' ? tr('جارٍ المزامنة…')
    : s === 'error' ? L('تعذّرت المزامنة','Sync failed','Échec de synchronisation')
    : s === 'ok' ? tr('متزامن') : L('بانتظار المزامنة','Sync pending','En attente de synchronisation');
  const at = state.kv.syncState?.at;
  const time = at ? new Date(at).toLocaleString(locale,{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'}) : '';
  return `<span class="${s==='error'?'warn':s==='ok'?'teal':''}">${icon('cloud')} ${text}</span>${time ? ' · '+tr('آخر مزامنة')+' '+esc(time) : ''}`;
}

export function accountStatus(page) {
  const cfg=state.kv.sync, signed=!!cfg?.googleUid;
  const title=signed ? L('مسجّل الدخول عبر Google','Signed in with Google','Connecté avec Google')
    : cfg ? L('ضيف · جهاز مرتبط','Guest · Linked device','Invité · Appareil associé')
    : L('ضيف · لم تسجّل الدخول','Guest · Signed out','Invité · Déconnecté');
  const action=page==='welcome' ? '' : signed && page==='settings'
    ? `<button class="btn ghost sm" data-mail-off>${L('تسجيل الخروج','Sign out','Déconnexion')}</button>`
    : !cfg && FIREBASE.googleLogin
    ? `<button class="btn teal sm" data-google-login>${L('تسجيل الدخول','Sign in','Se connecter')}</button>`
    : `<a class="btn ghost sm" href="#/settings/sync">${L('المزامنة','Sync','Synchronisation')} ${icon('chevL')}</a>`;
  return `<div class="account-strip mb" data-account="${signed?'google':cfg?'linked':'guest'}">
    <div class="account-copy">
      <strong class="${signed?'teal':''}"><i></i>${title}</strong>
      ${signed && cfg.email ? '<bdi dir="ltr">'+esc(cfg.email)+'</bdi>' : ''}
      ${cfg ? '<div class="tiny muted" role="status" data-cloud>'+syncLine()+'</div>' : ''}
    </div>${action}</div>`;
}

window.addEventListener('sync-status',()=>{
  document.querySelectorAll('[data-account] [data-cloud]').forEach(el=>{el.innerHTML=syncLine();});
});
