import {label as L} from './locale.js';
import {state} from './db.js';
import {newCode,protectedSync} from './sync.js';
import {sheet,toast,esc,confirmSheet} from './ui.js';
import * as access from './access.js';

const error = () => toast(L('تعذّر الربط. تحقق من الرمز والاتصال.','Could not connect. Check the code and connection.','Connexion impossible. Vérifiez le code et le réseau.'),'warn');
export async function requestDevice(pin,mode,done) {
  const check = await access.claim(pin);
  timed(pin, L('طابق الرقم على جهازك الأول ثم وافق','Match this number on the first device before approving','Vérifiez ce numéro sur le premier appareil avant de valider'), check, async (data,el,close) => {
    if (!data?.accepted || data.check !== check) return;
    close();
    try { await protectedSync(data.room, mode); done(); } catch { error(); }
  });
}
function timed(pin,title,code,handler,qr = '') {
  let unsub, timer;
  sheet(`<h2 class="sheet-title">${title}</h2><div class="center">${qr}</div><p dir="ltr" class="code center">${code}</p>
    <p class="small muted center">${L('صالح لخمس دقائق','Valid for five minutes','Valable cinq minutes')}</p><div data-action></div>`,{
    onClose:()=>{ clearTimeout(timer); unsub?.(); },
    onMount(el,close) {
      timer = setTimeout(close,300000);
      unsub = access.observe(pin, data=>handler(data,el,close),()=>{ close(); error(); });
    }
  });
}
export async function action(name,render,qr) {
  try {
    if (name === 'new' || name === 'recover') {
      const id = name === 'new' ? await access.createRoom(newCode()) : await access.google(true);
      if (!id) throw Error('no profile');
      await protectedSync(id, name === 'new' ? undefined : 'merge-first');
      return render();
    }
    const id = state.kv.sync.id;
    if (name === 'google') {
      await access.google(false);
      toast(L('تم ربط Google','Google recovery linked','Récupération Google activée'));
    }
    if (name === 'devices') {
      const list = await access.devices(id);
      if (!list) return toast(L('إدارة الأجهزة من الجهاز الأول','Manage devices on the original device','Gestion depuis le premier appareil'));
      sheet(`<h2 class="sheet-title">${L('أجهزتي','My devices','Mes appareils')}</h2>
        <p class="teal">${L('هذا الجهاز · المالك','This device · Owner','Cet appareil · Propriétaire')}</p>
        ${list.map((d,i)=>`<div class="row between gap mt"><span>${esc(d.name)} · ${esc(d.added.toDate().toLocaleString())}</span><button class="btn sm danger" data-drop="${i}">${L('فصل','Disconnect','Déconnecter')}</button></div>`).join('')}`,{
        onMount(el) {
          el.querySelectorAll('[data-drop]').forEach(btn=>btn.onclick=async()=>{
            const device = list[+btn.dataset.drop];
            if (!await confirmSheet(device.name,L('ستبقى النسخة المحلية على الجهاز.','Its local copy will remain.','La copie locale sera conservée.'),L('فصل','Disconnect','Déconnecter'),true)) return;
            try { await access.revoke(id,device.id); btn.parentElement.remove(); } catch { error(); }
          });
        }
      });
    }
    if (name === 'invite') {
      const pin = await access.offer(id);
      timed(pin,L('أدخل الرمز على جهازك الآخر','Enter on the other device','Saisissez sur l’autre appareil'),pin,(data,el,close)=>{
        if (!data?.uid || data.accepted) return;
        const area = el.querySelector('[data-action]');
        area.innerHTML = `<p class="mt">${esc(data.name)} · ${L('وافق فقط إذا تطابق الرقم','Approve only if this number matches','Validez uniquement si le numéro correspond')}</p><p dir="ltr" class="code">${esc(data.check)}</p>
          <button class="btn primary" data-accept>${L('موافقة','Approve','Valider')}</button>`;
        area.querySelector('button').onclick=async()=>{
          try { await access.approve(pin,data); close(); toast(L('تم الربط','Device linked','Appareil associé')); } catch { error(); }
        };
      },'<div class="qr" style="width:150px;margin:auto">'+qr(pin)+'</div>');
    }
  } catch { error(); }
}
