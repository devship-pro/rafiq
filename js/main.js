import { preferences } from './preferences.js';
import { tr, label } from './locale.js';
import { init, state, onChange, isSaving } from './db.js';
import { loadMeta } from './quran.js';
import { settings, logDay } from './plan.js';
import { icon, toast, $ } from './ui.js';
import { today } from './srs.js';
import './install.js';
import { startSky, applySky } from './sky.js';

const NAV = [
  { r: 'home', label: tr("الرئيسية"), ic: 'home' },
  { r: 'review', label: tr("المراجعة"), ic: 'review' },
  { r: 'mushaf', label: tr("المصحف"), ic: 'book' },
  { r: 'progress', label: tr("تقدمي"), ic: 'chart' },
  { r: 'notebook', label: tr("الدفتر"), ic: 'note' },
  { r: 'settings', label: tr("الإعدادات"), ic: 'gear' },
];
const VIEWS = {
  onboarding: () => import('./views/onboarding.js'),
  home: () => import('./views/home.js'),
  session: () => import('./views/session.js'),
  review: () => import('./views/review.js'),
  mushaf: () => import('./views/mushaf.js'),
  progress: () => import('./views/progress.js'),
  notebook: () => import('./views/notebook.js'),
  settings: () => import('./views/settings.js'),
  sync: () => import('./views/sync.js'),
  downloads: () => import('./views/downloads.js'),
  offline: () => import('./views/offline.js'),
};

let cleanup = null, tracking = false, renderToken = 0;
export const setTracking = (on) => { tracking = on; };
export const go = (hash) => { if (location.hash === hash) route(); else location.hash = hash; };

export function applyPrefs() {
  const st = settings();
  const html = document.documentElement;
  html.style.setProperty('--qsize', st.quranSize);
  html.style.setProperty('--usize', st.uiSize);
  html.classList.toggle('warsh', st.riwaya === 'warsh');
  html.classList.toggle('motion-none', st.motion === 'none');
  html.classList.toggle('motion-calm', st.motion === 'calm');
  applySky(st);
}

async function route() {
  const token = ++renderToken;
  if (updateReady() && navigator.mediaSession?.playbackState !== 'playing') return applyUpdate(); // changing page is a good moment: nothing is in progress
  const [name, ...params] = (location.hash.replace(/^#\/?/, '') || 'home').split('/');
  const onboarded = state.kv.profile?.onboarded;
  if (!onboarded && name !== 'onboarding' && name !== 'sync') { location.replace('#/onboarding'); return; }
  const key = VIEWS[name] ? name : 'home';
  document.body.dataset.page = key;
  const nav = $('#nav');
  nav.hidden = key === 'onboarding' || !onboarded;
  $('#shell').classList.toggle('no-nav', nav.hidden);
  nav.querySelectorAll('a').forEach((a) => a.toggleAttribute('aria-current', false) || (a.dataset.r === (key === 'downloads' ? 'mushaf' : key === 'offline' ? 'settings' : key) && a.setAttribute('aria-current', 'page')));
  try { cleanup?.(); } catch { /* ignore */ }
  cleanup = null; tracking = false;
  const main = $('#main');
  const view = document.createElement('div');
  view.className = 'view';
  // say so when a page takes long to arrive, instead of leaving the old one there
  const wait = document.createElement('div');
  wait.className = 'loading'; wait.role = 'status'; wait.innerHTML = `<i></i><p>${tr("جارٍ التحميل…")}</p>`;
  const slow = setTimeout(() => { if (token !== renderToken) return; if (!view.isConnected) main.innerHTML = ''; if (!view.childElementCount) main.prepend(wait); }, 350);
  let mod, failed;
  try { mod = await VIEWS[key](); } catch (e) { failed = e; }
  if (token !== renderToken) return;
  main.replaceChildren(...(wait.isConnected ? [wait] : []), view);
  try {
    if (!mod) throw Object.assign(new Error('net'), { cause: failed });
    cleanup = (await mod.render(view, params.map(decodeURIComponent))) || null;
  } catch (e) {
    console.error(e);
    const off = !navigator.onLine;
    view.innerHTML = `<div class="card empty">${icon('info')}<h2>${tr("تعذّر فتح هذه الصفحة")}</h2><p class="muted mt-s">${!off && e?.message === 'net' ? `${tr("الاتصال بطيء ولم يصل الملف كاملاً. بياناتك محفوظة؛ أعد المحاولة")}.` : off ? `${tr("تعذّر تحميل نص هذه السورة: يبدو أنك دون اتصال، ولم تُحفظ هذه البيانات على جهازك بعد. يمكنك تنزيل بيانات المصحف كاملة من الإعدادات ← البيانات ← «نزّل الكل»")}.` : `${tr("حدث خطأ غير متوقع. بياناتك محفوظة")}.`}</p><button class="btn mt" onclick="location.reload()">${tr("إعادة المحاولة")}</button></div>`;
  }
  clearTimeout(slow); wait.remove();
  if (document.activeElement === document.body || !main.contains(document.activeElement)) main.focus({ preventScroll: true });
  window.scrollTo({ top: 0 });
}

// ---------- updates: downloaded in the background, then applied between two pages ----------
let worker = null, replaced = false, applying = false;
let lastApply = 0;
try { lastApply = +sessionStorage.getItem('rafiq-applied') || 0; } catch { /* storage blocked */ }
const updateReady = () => !applying && Date.now() - lastApply > 60000 && ( // never twice in a row
  replaced || !!(worker?.waiting && navigator.serviceWorker.controller));
async function applyUpdate() {
  applying = true;
  try { sessionStorage.setItem('rafiq-applied', Date.now()); } catch { /* storage blocked */ }
  try { cleanup?.(); } catch { /* ignore */ }
  cleanup = null;
  for (let i = 0; i < 20 && isSaving(); i++) await new Promise((r) => setTimeout(r, 50));
  if (worker?.waiting) {
    const done = new Promise((r) => { navigator.serviceWorker.addEventListener('controllerchange', r, { once: true }); setTimeout(r, 3000); });
    worker.waiting.postMessage('apply');
    await done;
  }
  location.reload();
}

async function boot() {
  try {
    await Promise.all([init(), window.phoneReady]);
    await loadMeta();
  } catch (e) {
    console.error(e);
    $('#main').innerHTML = `<div class="card empty" style="margin-top:20vh">${icon('info')}<h2>${tr("تعذّر بدء التطبيق")}</h2><p class="muted mt-s">${e?.message === 'blocked' ? `${tr("التطبيق مفتوح في نافذة أخرى بنسخة أقدم. أغلقها ثم أعد المحاولة")}.` : `${tr("لم نتمكن من فتح التخزين المحلي أو بيانات المصحف. تأكد من أن المتصفح يسمح بالتخزين، ثم أعد المحاولة")}.`}</p><button class="btn mt" onclick="location.reload()">${tr("إعادة المحاولة")}</button></div>`;
    return;
  }
  const nav = $('#nav');
  nav.insertAdjacentHTML('beforeend', NAV.map((n) => `<a href="#/${n.r}" data-r="${n.r}">${icon(n.ic)}<span>${n.label}</span></a>`).join(''));
  applyPrefs();
  preferences(applyPrefs);
  startSky();
  onChange((store) => { if (store === 'kv' || store === 'all' || store === 'remote') applyPrefs(); });
  window.addEventListener('hashchange', route);
  window.addEventListener('save-error', () => toast(`${tr("تعذّر الحفظ في التخزين المحلي. صدّر نسخة احتياطية من الإعدادات")}.`, 'warn'));
  const online = () => document.documentElement.classList.toggle('offline', !navigator.onLine);
  window.addEventListener('online', online); window.addEventListener('offline', online); online();
  route();
  import('./views/downloads.js').then((m) => m.mountMini());
  // optional sync between devices
  import('./sync.js').then((m) => m.startSync());
  window.addEventListener('sync-stopped', e => {
    if (!document.querySelector('.sheet-back') && ['home','settings','onboarding'].includes(document.body.dataset.page)) route();
    toast(e.detail === 'denied' ? label('توقف وصول هذا الجهاز. بياناتك المحلية محفوظة.','Device access ended. Your local data is saved.','Accès interrompu. Les données locales restent disponibles.') : `${tr("حُذفت النسخة السحابية من جهاز آخر، فتوقفت المزامنة هنا. بياناتك باقية على هذا الجهاز")}.`, 'warn');
  });
  window.addEventListener('sync-applied', () => {
    // data arrived from another device: refresh the page unless the user is in the middle of something
    const name = location.hash.replace(/^#\/?/, '').split('/');
    const busy = (name[0] === 'mushaf' && name[1]) || name[0] === 'session' || name[0] === 'onboarding' || name[0] === 'sync' || (name[0] === 'review' && name[1]) || document.querySelector('.sheet-back');
    // Keep routine updates silent during study. Sync errors still use sync-stopped.
    if (!busy) route();
  });
  // study time: counted only while a session or review is open and visible
  setInterval(() => { if (tracking && document.visibilityState === 'visible') logDay({ sec: 15 }); }, 15000);
  setInterval(checkReminder, 60000); checkReminder();
  if (globalThis.rafiqWorker) { // registered in index.html
    const sw = navigator.serviceWorker;
    if (sw.controller) sw.addEventListener('controllerchange', () => { replaced = true; });
    globalThis.rafiqWorker.then((reg) => {
      worker = reg;
      if (updateReady() && performance.now() < 5000) applyUpdate(); // downloaded last time: start with it
      let last = Date.now();
      document.addEventListener('visibilitychange', () => { if (!document.hidden && Date.now() - last > 1800000) { last = Date.now(); reg.update().catch(() => {}); } });
    }).catch(() => {});
  }
}

// daily reminder: works while the app is open (browsers cannot schedule reliable local notifications offline)
async function checkReminder() {
  const st = settings();
  if (!st.notify.on || !('Notification' in window) || Notification.permission !== 'granted') return;
  const now = new Date();
  const hm = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
  if (hm < st.notify.time || state.kv.remindedOn === today()) return;
  const day = state.days.get(today());
  if (day && (day.sessions || day.reviews)) return;
  const { setKV } = await import('./db.js');
  setKV('remindedOn', today());
  const reg = window.rafiqMobile ? null : await navigator.serviceWorker?.getRegistration();
  const body = `${tr("وردك من الحفظ والمراجعة بانتظارك. خطوة صغيرة اليوم تكفي")}.`;
  if (reg) reg.showNotification(tr("رفيق القرآن"), { body, icon: 'icons/icon-192.png', lang: 'ar', dir: 'rtl', tag: 'daily' });
  else new Notification(tr("رفيق القرآن"), { body, lang: 'ar', dir: 'rtl' });
}

boot();
