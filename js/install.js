import { tr } from './locale.js';
// "Install on this device": the browser's own install window where it exists, clear steps where it does not (iPhone, in-app browsers).
import { state } from './db.js';
import { formatCode } from './sync.js';
import { icon, toast, sheet, esc } from './ui.js';

const KEY = 'rafiq-install'; // '' | 'later' | 'done' (per device, so not part of the synced data)
const read = () => { try { return localStorage.getItem(KEY) || ''; } catch { return ''; } };
const save = (v) => { try { localStorage.setItem(KEY, v); } catch { /* private mode */ } };

let prompt = null; // the browser's install event, usable once
const waiting = new Set();

/** true when the page runs as the installed app, not in a browser tab */
export const installed = () => !!window.rafiqMobile || navigator.standalone === true || ['standalone', 'fullscreen', 'minimal-ui', 'window-controls-overlay'].some((m) => matchMedia(`(display-mode: ${m})`).matches);

const removeCards = () => document.querySelectorAll('[data-install-card]').forEach((x) => x.remove());

window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  prompt = e;
  if (read() === 'done') save(''); // the browser only offers this when the app is not installed (any more)
  waiting.forEach((f) => f()); waiting.clear();
});
window.addEventListener('appinstalled', () => {
  prompt = null;
  save('done'); removeCards();
  toast(tr("ثُبّت التطبيق؛ ستجد أيقونته بين تطبيقات جهازك"), 'gold');
});

export function platform(ua = navigator.userAgent, touch = navigator.maxTouchPoints) {
  const ios = /iPad|iPhone|iPod/.test(ua) || (/Macintosh/.test(ua) && touch > 1);
  const android = /Android/.test(ua);
  if ((ios || android) && /FBAN|FBAV|FB_IAB|Instagram|WhatsApp|Snapchat|TikTok|musical_ly|BytedanceWebview|Line\/|Twitter|GSA\/|; wv\)/.test(ua)) return 'inapp';
  if (ios) return 'ios';
  if (android) return /SamsungBrowser/.test(ua) ? 'samsung' : /Firefox/.test(ua) ? 'firefox-android' : 'android';
  if (/Firefox/.test(ua)) return 'firefox';
  if (/Macintosh/.test(ua) && !/Chrome|Chromium|Edg/.test(ua)) return 'mac-safari';
  return 'desktop';
}

const en = (t) => ` <span class="muted" dir="ltr">(${t})</span>`;
const STEPS = {
  ios: [
    `${tr("اضغط زر المشاركة")} ${icon('iosShare')} ${tr("في المتصفح. إن لم تجده فاضغط")} «•••» ${tr("أولاً")}.`,
    `${tr("مرّر القائمة واختر")} <b>«${tr("إضافة إلى الشاشة الرئيسية»")}</b>${en('Add to Home Screen')}.`,
    `${tr("اضغط")} <b>«${tr("إضافة»")}</b>${en('Add')}، ${tr("فتظهر الأيقونة على شاشتك")}.`,
  ],
  android: [
    `${tr("افتح قائمة المتصفح")} <b>⋮</b> ${tr("في أعلى الشاشة")}.`,
    `${tr("اختر")} <b>«${tr("تثبيت التطبيق»")}</b> ${tr("أو")} <b>«${tr("إضافة إلى الشاشة الرئيسية»")}</b>${en('Add to Home screen')}.`,
    `${tr("أكّد بالضغط على «تثبيت»، فتظهر الأيقونة على شاشتك")}.`,
  ],
  samsung: [
    `${tr("افتح قائمة المتصفح")} <b>☰</b> ${tr("في أسفل الشاشة")}.`,
    `${tr("اختر")} <b>«${tr("إضافة الصفحة إلى»")}</b>${en('Add page to')} ${tr("ثم")} <b>«${tr("الشاشة الرئيسية»")}</b>${en('Home screen')}.`,
    `${tr("أكّد بالإضافة، فتظهر الأيقونة على شاشتك")}.`,
  ],
  'firefox-android': [
    `${tr("افتح قائمة المتصفح")} <b>⋮</b>.`,
    `${tr("اختر")} <b>«${tr("تثبيت»")}</b> ${tr("أو")} <b>«${tr("إضافة إلى الشاشة الرئيسية»")}</b>${en('Add to Home screen')}.`,
    `${tr("أكّد بالإضافة، فتظهر الأيقونة على شاشتك")}.`,
  ],
  inapp: [
    `${tr("أنت داخل متصفح تطبيق آخر، وهو لا يسمح بالتثبيت. انسخ الرابط من الزر أدناه")}.`,
    `${tr("افتح")} <b>Chrome</b> ${tr("على أندرويد، أو")} <b>Safari</b> ${tr("على iPhone، والصق الرابط")}.`,
    `${tr("اضغط «ثبّت التطبيق» من هناك")}.`,
  ],
  desktop: [
    `${tr("ابحث عن أيقونة التثبيت في طرف شريط العنوان واضغطها")}.`,
    `${tr("أو افتح قائمة المتصفح واختر")} <b>«${tr("تثبيت رفيق القرآن»")}</b>${en('Install')}.`,
  ],
  'mac-safari': [
    `${tr("من قائمة")} <b>«${tr("ملف»")}</b>${en('File')} ${tr("في أعلى الشاشة اختر")} <b>«${tr("إضافة إلى Dock»")}</b>${en('Add to Dock')}.`,
    `${tr("أكّد بالإضافة، فتظهر الأيقونة في Dock")}.`,
  ],
  firefox: [
    `${tr("قد لا يدعم Firefox على الحاسوب تثبيت هذا التطبيق. انسخ الرابط من الزر أدناه")}.`,
    `${tr("افتحه في Chrome أو Edge، ثم اضغط «ثبّت التطبيق»")}.`,
  ],
};

const appUrl = () => new URL('./', location.href.split('#')[0]).href;

// on iPhone the installed app has its own storage: say so before someone thinks their progress is gone
function iosNote() {
  if (!state.kv.profile?.onboarded) return `<p class="tiny muted mt">${tr("افتح التطبيق بعدها من الأيقونة وابدأ خطتك من هناك؛ فعلى iPhone لا تنتقل بيانات المتصفح إلى التطبيق المثبّت")}.</p>`;
  const code = state.kv.sync?.id;
  return `<div class="notice warn mt">${icon('info')}<div class="grow"><b style="font-weight:500">${tr("لتنتقل خطتك ومحفوظك معك")}</b>
    <p class="small mt-s">${tr("على iPhone لا تنتقل بيانات المتصفح إلى التطبيق المثبّت تلقائياً")}. ${code
    ? `${tr("انسخ رمز المزامنة الآن، ثم افتح التطبيق من أيقونته واختر «اربط هذا الجهاز» في أول شاشة، وألصق الرمز")}.`
    : `${tr("فعّل المزامنة أولاً، ثم عُد إلى هذه الخطوات لنسخ رمزك")}.`}</p>
    <div class="mt-s">${code ? `<button class="btn sm teal" data-copy-code>${icon('copy')} ${tr("انسخ رمز المزامنة")}</button>` : `<a class="btn sm teal" href="#/settings/sync" data-close>${icon('cloud')} ${tr("افتح إعدادات المزامنة")}</a>`}</div>
    <p class="tiny muted mt-s">${tr("ملفات MP3 التي نزّلتها داخل التطبيق لا تنتقل؛ نزّلها من جديد بعد التثبيت")}.</p></div></div>`;
}

function stepsSheet(kind) {
  const link = kind === 'inapp' || kind === 'firefox';
  const copy = async (text, ok) => { try { await navigator.clipboard.writeText(text); toast(ok); } catch { toast(tr("تعذّر النسخ من هذا المتصفح")); } };
  sheet(`<h2 class="sheet-title">${tr("ثبّت رفيق القرآن على جهازك")}</h2>
    <ol class="how">${STEPS[kind].map((x) => `<li><span>${x}</span></li>`).join('')}</ol>
    ${link ? `<p class="small mt" dir="ltr" style="user-select:all;overflow-wrap:anywhere;text-align:center">${esc(appUrl())}</p><button class="btn teal block mt-s" data-copy-link>${icon('copy')} ${tr("انسخ الرابط")}</button>` : ''}
    ${kind === 'ios' ? iosNote() : ''}
    ${kind === 'android' || kind === 'desktop' ? `<p class="tiny muted mt">${tr("إن لم تجد خيار التثبيت، فقد يكون التطبيق مثبّتاً من قبل: ابحث عنه بين تطبيقات جهازك")}.</p>` : ''}
    <div class="row end mt"><button class="btn ghost" data-close>${tr("حسناً")}</button></div>`, {
    label: tr("تثبيت التطبيق"),
    onMount: (el) => el.addEventListener('click', (e) => {
      if (e.target.closest('[data-copy-link]')) copy(appUrl(), tr("نُسخ الرابط"));
      if (e.target.closest('[data-copy-code]')) copy(formatCode(state.kv.sync.id), tr("نُسخ رمز المزامنة"));
    }),
  });
}

async function install(btn) {
  // the browser may still be checking the page right after it opened
  if (!prompt && 'onbeforeinstallprompt' in window) {
    btn.disabled = true;
    await new Promise((res) => { waiting.add(res); setTimeout(res, 1500); });
    btn.disabled = false;
  }
  if (!prompt) return stepsSheet(platform());
  const p = prompt; prompt = null;
  try {
    await p.prompt();
    const { outcome } = await p.userChoice;
    if (outcome === 'accepted') { removeCards(); toast(tr("جارٍ التثبيت… ستظهر الأيقونة بعد لحظات")); }
  } catch { stepsSheet(platform()); }
}

document.addEventListener('click', (e) => {
  const b = e.target.closest?.('button'); if (!b) return;
  if ('install' in b.dataset) install(b);
  else if ('installLater' in b.dataset) { save('later'); removeCards(); toast(tr("تجده متى شئت في الإعدادات")); }
});

/** home page card; '' once installed or put off */
export function installCard() {
  if (installed() || read()) return '';
  return `<div class="notice gold mb" data-install-card>${icon('phone')}<div class="grow"><b style="font-weight:500">${tr("ثبّت رفيق القرآن على جهازك")}</b><p class="small mt-s">${tr("أيقونة على شاشتك الرئيسية، ويفتح في نافذته الخاصة دون شريط المتصفح")}.</p><div class="row wrap gap-s mt-s"><button class="btn sm primary" data-install>${icon('download')} ${tr("ثبّت التطبيق")}</button><button class="btn sm ghost" data-install-later>${tr("ليس الآن")}</button></div></div></div>`;
}
/** first screen of the onboarding */
export const installButton = () => (installed() ? '' : `<div class="mt" data-install-card><button class="btn ghost" data-install>${icon('phone')} ${tr("ثبّت التطبيق على جهازك")}</button></div>`);
/** settings section body */
export const installSection = () => (installed()
  ? `<p class="small teal">${icon('check')} ${tr("التطبيق مثبّت على هذا الجهاز، وأنت تستخدمه الآن")}.</p>`
  : `<p class="small">${tr("أيقونة على شاشتك الرئيسية، ويفتح في نافذته الخاصة دون شريط المتصفح. التثبيت مجاني ودون متجر تطبيقات")}.</p><button class="btn teal mt-s" data-install>${icon('download')} ${tr("ثبّت التطبيق")}</button>`);
