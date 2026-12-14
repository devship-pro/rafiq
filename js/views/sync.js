import { tr, locale, label } from '../locale.js';
import { FIREBASE } from '../sync-config.js';
import { scanner, scanButton } from '../scan.js';
const secureBtn = (name,text) => `<button class="btn sm ghost" data-protected="${name}">${text}</button>`;
const google = () => FIREBASE.googleRecovery && !window.rafiqMobile;
// Sync between devices: settings section, link sheet, and the #/sync/<code> pairing page (opened from the QR code).
import { state } from '../db.js';
import { syncAvailable, syncInfo, SYNC_ERRORS, enableSync, linkSync, disableSync, deleteCloud, syncNow, formatCode, cleanCode, pairLink, CODE_RE } from '../sync.js';
import { icon, esc, toast, sheet, confirmSheet } from '../ui.js';
import { go } from '../main.js';
import qrcode from '../vendor/qrcode.js';

const hasLocalData = () => state.passages.size > 0 || !!state.kv.profile?.onboarded;
const errText = (code) => SYNC_ERRORS[code] || (code === 'invalid' ? `${tr("الرمز غير صحيح. يتكوّن من 32 حرفاً ورقماً")}.` : SYNC_ERRORS.server);

export function statusText() {
  const at = syncInfo.at || state.kv.syncState?.at;
  const time = at ? new Date(at).toLocaleString(locale, { hour: '2-digit', minute: '2-digit', day: 'numeric', month: 'short' }) : '';
  if (syncInfo.state === 'pending') return { cls:'muted', text:label('بانتظار المزامنة','Sync pending','En attente de synchronisation') };
  if (syncInfo.state === 'syncing') return { cls: 'muted', text: tr("جارٍ المزامنة…") };
  if (syncInfo.state === 'error') return { cls: 'warn', text: errText(syncInfo.err) };
  if (syncInfo.state === 'offline') return { cls: 'muted', text: SYNC_ERRORS.offline };
  return { cls: 'teal', text: at ? `${tr("متزامن")} · ${tr("آخر مزامنة")} ${time}` : tr("بانتظار أول مزامنة") };
}
// keep any visible status line current
window.addEventListener('sync-status', () => {
  const s = statusText();
  document.querySelectorAll('[data-sync-status]').forEach((el) => { el.className = 'small ' + s.cls; el.textContent = s.text; });
});

function qrSVG(text) {
  const q = qrcode(0, 'M');
  q.addData(text);
  q.make();
  return q.createSvgTag({ cellSize: 4, margin: 4, scalable: true, title: tr("رمز ربط جهاز آخر") });
}

/** settings section body ('' when sync is not configured on this deployment) */
export function syncSection() {
  if (!syncAvailable()) return '';
  const cfg = state.kv.sync;
  const email = FIREBASE.googleLogin ? `<div class="mb"><button class="btn primary" data-google-login>${icon('cloud')} ${label('تسجيل الدخول باستخدام Google','Sign in with Google','Se connecter avec Google')}</button></div>` : '';
  if (!cfg) {
    return `${email}${FIREBASE.protectedRooms ? '<div class="row wrap gap mb">' + secureBtn('new',label('مزامنة محمية','Protected sync','Synchronisation protégée')) + (google() ? secureBtn('recover',label('استعادة عبر Google','Recover with Google','Récupérer via Google')) : '') + '</div>' : ''}<p class="small">${tr("احفظ في حاسوبك وأكمل في هاتفك: تُزامَن خطتك ومحفوظك ومراجعاتك وملاحظاتك تلقائياً بين أجهزتك")}.</p>
      <div class="row wrap gap mt"><button class="btn teal" data-sync-enable>${icon('cloud')} ${tr("فعّل المزامنة")}</button><button class="btn ghost" data-sync-link>${icon('link')} ${tr("لديّ رمز من جهاز آخر")}</button></div>
      <p class="tiny muted mt-s">${tr("اختيارية ومجانية، ودون حساب أو بريد. تُحفظ نسخة من بياناتك في خدمة Firebase من Google، ولا يصل إليها إلا من يملك رمزك السري. يبقى التطبيق يعمل دون اتصال، وتتم المزامنة حين يعود الاتصال")}.</p>`;
  }
  const s = statusText();
  if (cfg.googleUid) return `<div class="row wrap gap between">
    <div style="min-width:0"><b dir="ltr" style="overflow-wrap:anywhere">${esc(cfg.email)}</b>
    <p class="small ${s.cls}" data-sync-status role="status">${esc(s.text)}</p></div>
    <button class="btn sm ghost" data-sync-now>${tr('زامن الآن')}</button></div>
    <div class="row wrap gap mt">
      ${secureBtn('invite',label('رمز مؤقت','Temporary code','Code temporaire'))}
      ${secureBtn('devices',label('أجهزتي','My devices','Mes appareils'))}
      <button class="btn sm ghost" data-mail-off>${label('تسجيل الخروج','Sign out','Déconnexion')}</button>
    </div>`;
  if (cfg.secure) return `<p data-sync-status role="status">${esc(s.text)}</p>
    <div class="row wrap gap mt">
      <button class="btn sm ghost" data-sync-now>${tr('زامن الآن')}</button>
      ${secureBtn('invite',label('رمز مؤقت','Temporary code','Code temporaire'))}
      ${secureBtn('devices',label('أجهزتي','My devices','Mes appareils'))}
      ${google() ? secureBtn('google',label('ربط Google','Link Google recovery','Associer Google')) : ''}
      <button class="btn sm ghost" data-sync-off>${tr('إيقاف المزامنة على هذا الجهاز')}</button>
      <button class="btn sm danger" data-sync-delete>${tr('حذف النسخة السحابية')}</button>
    </div>`;
  const link = pairLink(cfg.id);
  return `${email}<div class="row between wrap gap"><p class="${'small ' + s.cls}" data-sync-status role="status">${esc(s.text)}</p><button class="btn sm ghost" data-sync-now>${icon('review')} ${tr("زامن الآن")}</button></div>
    <div class="pair mt">
      <div class="qr" aria-hidden="false">${qrSVG(link)}</div>
      <div class="grow">
        <b style="font-weight:500">${tr("أضف جهازاً آخر")}</b>
        <p class="small muted mt-s">${tr("امسح الرمز بكاميرا الهاتف، أو افتح التطبيق على الجهاز الآخر واختر «لديّ رمز من جهاز آخر» وأدخل")}:</p>
        <p class="code mt-s" dir="ltr">${esc(formatCode(cfg.id))}</p>
        <div class="row wrap gap-s mt-s"><button class="btn sm ghost" data-sync-copy>${icon('copy')} ${tr("انسخ رابط الربط")}</button>${navigator.share ? `<button class="btn sm ghost" data-sync-share>${icon('share')} ${tr("أرسله")}</button>` : ''}</div>
      </div>
    </div>
    <p class="tiny warn mt">${tr("هذا الرمز مفتاح بياناتك: من يملكه يستطيع رؤيتها وتعديلها. أرسله لأجهزتك فقط ولا تنشره")}.</p>
    <div class="row wrap gap mt"><button class="btn sm ghost" data-sync-off>${tr("إيقاف المزامنة على هذا الجهاز")}</button><button class="btn sm danger" data-sync-delete>${icon('trash')} ${tr("حذف النسخة السحابية")}</button></div>`;
}

/** handle a click inside the settings sync section. Returns true when handled. */
export async function syncClick(b, rerender) {
  const ds = b.dataset;
  if ('googleLogin' in ds || 'mailOff' in ds) {
    const m = await import('../account.js');
    if ('googleLogin' in ds) m.login();
    else if ('mailOff' in ds) await m.logout();

    return true;
  }
  if (ds.protected && FIREBASE.protectedRooms) {
    b.disabled = true;
    try { await (await import('../protected-ui.js')).action(ds.protected,rerender,qrSVG); }
    finally { b.disabled = false; }
    return true;
  }
  if (ds.syncEnable !== undefined) {
    b.disabled = true; b.textContent = tr("جارٍ التفعيل…");
    const err = await enableSync();
    if (err) { toast(errText(err), 'warn'); await disableSync(); } else toast(`${tr("فُعّلت المزامنة. أضف جهازك الآخر بمسح الرمز")}.`, 'gold');
    rerender(); return true;
  }
  if (ds.syncLink !== undefined) { linkSheet({ onDone: rerender }); return true; }
  if (ds.syncNow !== undefined) { await syncNow(); if (syncInfo.state === 'ok') toast(tr("تمت المزامنة")); return true; }
  if (ds.syncCopy !== undefined) {
    try { await navigator.clipboard.writeText(pairLink(state.kv.sync.id)); toast(tr("نُسخ رابط الربط؛ افتحه على جهازك الآخر")); }
    catch { toast(tr("تعذّر النسخ؛ انسخ الرمز يدوياً")); }
    return true;
  }
  if (ds.syncShare !== undefined) { navigator.share({ title: tr("رفيق القرآن — ربط جهاز"), url: pairLink(state.kv.sync.id) }).catch(() => {}); return true; }
  if (ds.syncOff !== undefined) {
    if (!(await confirmSheet(tr("إيقاف المزامنة على هذا الجهاز؟"), `${tr("تبقى بياناتك على هذا الجهاز، وتبقى النسخة السحابية وأجهزتك الأخرى كما هي. يمكنك الربط من جديد بالرمز نفسه")}.`, tr("أوقف المزامنة")))) return true;
    await disableSync(); toast(tr("أُوقفت المزامنة على هذا الجهاز")); rerender(); return true;
  }
  if (ds.syncDelete !== undefined) {
    if (!(await confirmSheet(tr("حذف النسخة السحابية؟"), `${tr("ستُحذف بياناتك من السحابة نهائياً، وتتوقف المزامنة على كل أجهزتك. تبقى البيانات على كل جهاز كما هي")}.`, tr("احذف من السحابة"), true))) return true;
    try { await deleteCloud(); toast(tr("حُذفت النسخة السحابية")); } catch (e) { toast(errText(e.code), 'warn'); }
    rerender(); return true;
  }
  return false;
}

/** ask for a code (or use one from a link) and link this device */
export function linkSheet({ code = '', onDone } = {}) {
  if (state.kv.sync?.secure) return toast(label('سجّل الخروج قبل تغيير الحساب','Sign out before switching accounts','Déconnectez-vous avant de changer de compte'));
  const local = hasLocalData();
  let stop;
  const done = () => { if (onDone) onDone(); else go('#/home'); };
  sheet(`<h2 class="sheet-title">${tr("ربط هذا الجهاز")}</h2>
    <p class="muted small">${tr("على جهازك الأول: الإعدادات ← المزامنة بين الأجهزة، ثم امسح الرمز أو انسخه")}.</p>
    <label class="field mt"><span>${tr("رمز المزامنة")}</span><input type="text" dir="ltr" autocomplete="off" autocapitalize="none" spellcheck="false" placeholder="xxxx-xxxx-xxxx-…" value="${esc(code ? formatCode(code) : '')}" data-code style="font-family:ui-monospace,Consolas,monospace;letter-spacing:.04em"></label>
    ${scanButton()}
    ${local ? `<fieldset class="field mt" style="border:0;padding:0;margin-inline:0"><legend class="small" style="margin-bottom:6px">${tr("على هذا الجهاز بيانات أيضاً")}:</legend>
      <label class="radio-row"><input type="radio" name="lm" value="merge" checked><span><b style="font-weight:500">${tr("ادمج بيانات الجهازين")}</b><br><span class="tiny muted">${tr("يبقى كل محفوظك ومراجعاتك من الجهازين، وتُعتمد إعدادات الجهاز الأول")}.</span></span></label>
      <label class="radio-row mt-s"><input type="radio" name="lm" value="replace"><span><b style="font-weight:500">${tr("استبدل بيانات هذا الجهاز")}</b><br><span class="tiny muted">${tr("مناسب إن كان هذا الجهاز جديداً أو للتجربة فقط")}.</span></span></label></fieldset>` : ''}
    <p class="small warn mt-s" data-err hidden></p>
    <div class="row gap end mt"><button class="btn ghost" data-close>${tr("تراجع")}</button><button class="btn primary" data-go>${icon('link')} ${tr("اربط")}</button></div>`, {
    label: tr("ربط هذا الجهاز"),
    onClose: () => stop?.(),
    onMount: (el, close) => {
      stop = scanner(el);
      const go1 = el.querySelector('[data-go]'), err = el.querySelector('[data-err]');
      go1.addEventListener('click', async () => {
        const c = cleanCode(el.querySelector('[data-code]').value.split('#/sync/').pop());
        if (FIREBASE.protectedRooms && /^\d{6}$/.test(c) && !state.kv.sync) {
          go1.disabled = true;
          try {
            await (await import('../protected-ui.js')).requestDevice(c, local ? 'merge-first' : 'replace', done);
            close();
          } catch {
            err.hidden = false; err.textContent = label('الرمز غير صالح أو انتهت صلاحيته','Code invalid or expired','Code invalide ou expiré');
            go1.disabled = false;
          }
          return;
        }
        if (!CODE_RE.test(c)) { err.hidden = false; err.textContent = errText('invalid'); return; }
        const mode = el.querySelector('input[name=lm]:checked')?.value || 'replace';
        go1.disabled = true; go1.textContent = tr("جارٍ الربط…"); err.hidden = true;
        if (state.kv.sync && state.kv.sync.id !== c) await disableSync();
        const e = await linkSync(c, mode);
        if (e) { if (e === 'notfound' || e === 'invalid' || e === 'denied') await disableSync(); err.hidden = false; err.textContent = errText(e); go1.disabled = false; go1.innerHTML = `${icon('link')} ${tr("اربط")}`; return; }
        close();
        toast(tr("رُبط هذا الجهاز وتمت المزامنة"), 'gold');
        done();
      });
    },
  });
}

/** #/sync/<code>: opened from the QR code or a shared link */
export async function render(root, params) {
  const code = cleanCode(params[0]);
  if (!syncAvailable()) { root.innerHTML = `<div class="card empty">${icon('info')}<h2>${tr("المزامنة غير متاحة")}</h2><p class="muted mt-s">${tr("هذه النسخة من التطبيق لم تُعدّ للمزامنة")}.</p><a class="btn mt" href="#/home">${tr("إلى الرئيسية")}</a></div>`; return; }
  if (state.kv.sync?.id === code) { toast(tr("هذا الجهاز مربوط بالفعل")); go('#/home'); return; }
  root.innerHTML = `<section class="card center" style="margin-top:6vh;padding:30px 20px">
    <svg viewBox="0 0 64 64" width="56" height="56" aria-hidden="true"><use href="#logo"/></svg>
    <h1 class="mt">${tr("ربط هذا الجهاز")}</h1>
    <p class="muted mt-s">${tr("سيُزامَن هذا الجهاز مع جهازك الآخر: الخطة والمحفوظ والمراجعات والملاحظات")}.</p>
    <p class="code mt" dir="ltr">${esc(formatCode(code))}</p>
    <div class="row wrap gap mt" style="justify-content:center"><button class="btn primary" data-open>${icon('link')} ${tr("متابعة الربط")}</button><a class="btn ghost" href="#/home">${tr("ليس الآن")}</a></div>
  </section>`;
  root.onclick = (e) => { if (e.target.closest('[data-open]')) linkSheet({ code }); };
  setTimeout(() => linkSheet({ code }), 150);
}
