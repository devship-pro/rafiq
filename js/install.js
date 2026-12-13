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
export const installed = () => navigator.standalone === true || ['standalone', 'fullscreen', 'minimal-ui', 'window-controls-overlay'].some((m) => matchMedia(`(display-mode: ${m})`).matches);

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
  toast('ثُبّت التطبيق؛ ستجد أيقونته بين تطبيقات جهازك', 'gold');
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
    `اضغط زر المشاركة ${icon('iosShare')} في المتصفح. إن لم تجده فاضغط «•••» أولاً.`,
    `مرّر القائمة واختر <b>«إضافة إلى الشاشة الرئيسية»</b>${en('Add to Home Screen')}.`,
    `اضغط <b>«إضافة»</b>${en('Add')}، فتظهر الأيقونة على شاشتك.`,
  ],
  android: [
    'افتح قائمة المتصفح <b>⋮</b> في أعلى الشاشة.',
    `اختر <b>«تثبيت التطبيق»</b> أو <b>«إضافة إلى الشاشة الرئيسية»</b>${en('Add to Home screen')}.`,
    'أكّد بالضغط على «تثبيت»، فتظهر الأيقونة على شاشتك.',
  ],
  samsung: [
    'افتح قائمة المتصفح <b>☰</b> في أسفل الشاشة.',
    `اختر <b>«إضافة الصفحة إلى»</b>${en('Add page to')} ثم <b>«الشاشة الرئيسية»</b>${en('Home screen')}.`,
    'أكّد بالإضافة، فتظهر الأيقونة على شاشتك.',
  ],
  'firefox-android': [
    'افتح قائمة المتصفح <b>⋮</b>.',
    `اختر <b>«تثبيت»</b> أو <b>«إضافة إلى الشاشة الرئيسية»</b>${en('Add to Home screen')}.`,
    'أكّد بالإضافة، فتظهر الأيقونة على شاشتك.',
  ],
  inapp: [
    'أنت داخل متصفح تطبيق آخر، وهو لا يسمح بالتثبيت. انسخ الرابط من الزر أدناه.',
    'افتح <b>Chrome</b> على أندرويد، أو <b>Safari</b> على iPhone، والصق الرابط.',
    'اضغط «ثبّت التطبيق» من هناك.',
  ],
  desktop: [
    'ابحث عن أيقونة التثبيت في طرف شريط العنوان واضغطها.',
    `أو افتح قائمة المتصفح واختر <b>«تثبيت رفيق القرآن»</b>${en('Install')}.`,
  ],
  'mac-safari': [
    `من قائمة <b>«ملف»</b>${en('File')} في أعلى الشاشة اختر <b>«إضافة إلى Dock»</b>${en('Add to Dock')}.`,
    'أكّد بالإضافة، فتظهر الأيقونة في Dock.',
  ],
  firefox: [
    'قد لا يدعم Firefox على الحاسوب تثبيت هذا التطبيق. انسخ الرابط من الزر أدناه.',
    'افتحه في Chrome أو Edge، ثم اضغط «ثبّت التطبيق».',
  ],
};

const appUrl = () => new URL('./', location.href.split('#')[0]).href;

// on iPhone the installed app has its own storage: say so before someone thinks their progress is gone
function iosNote() {
  if (!state.kv.profile?.onboarded) return '<p class="tiny muted mt">افتح التطبيق بعدها من الأيقونة وابدأ خطتك من هناك؛ فعلى iPhone لا تنتقل بيانات المتصفح إلى التطبيق المثبّت.</p>';
  const code = state.kv.sync?.id;
  return `<div class="notice warn mt">${icon('info')}<div class="grow"><b style="font-weight:500">لتنتقل خطتك ومحفوظك معك</b>
    <p class="small mt-s">على iPhone لا تنتقل بيانات المتصفح إلى التطبيق المثبّت تلقائياً. ${code
    ? 'انسخ رمز المزامنة الآن، ثم افتح التطبيق من أيقونته واختر «اربط هذا الجهاز» في أول شاشة، وألصق الرمز.'
    : 'فعّل المزامنة أولاً، ثم عُد إلى هذه الخطوات لنسخ رمزك.'}</p>
    <div class="mt-s">${code ? `<button class="btn sm teal" data-copy-code>${icon('copy')} انسخ رمز المزامنة</button>` : `<a class="btn sm teal" href="#/settings/sync" data-close>${icon('cloud')} افتح إعدادات المزامنة</a>`}</div>
    <p class="tiny muted mt-s">ملفات MP3 التي نزّلتها داخل التطبيق لا تنتقل؛ نزّلها من جديد بعد التثبيت.</p></div></div>`;
}

function stepsSheet(kind) {
  const link = kind === 'inapp' || kind === 'firefox';
  const copy = async (text, ok) => { try { await navigator.clipboard.writeText(text); toast(ok); } catch { toast('تعذّر النسخ من هذا المتصفح'); } };
  sheet(`<h2 class="sheet-title">ثبّت رفيق القرآن على جهازك</h2>
    <ol class="how">${STEPS[kind].map((x) => `<li><span>${x}</span></li>`).join('')}</ol>
    ${link ? `<p class="small mt" dir="ltr" style="user-select:all;overflow-wrap:anywhere;text-align:center">${esc(appUrl())}</p><button class="btn teal block mt-s" data-copy-link>${icon('copy')} انسخ الرابط</button>` : ''}
    ${kind === 'ios' ? iosNote() : ''}
    ${kind === 'android' || kind === 'desktop' ? '<p class="tiny muted mt">إن لم تجد خيار التثبيت، فقد يكون التطبيق مثبّتاً من قبل: ابحث عنه بين تطبيقات جهازك.</p>' : ''}
    <div class="row end mt"><button class="btn ghost" data-close>حسناً</button></div>`, {
    label: 'تثبيت التطبيق',
    onMount: (el) => el.addEventListener('click', (e) => {
      if (e.target.closest('[data-copy-link]')) copy(appUrl(), 'نُسخ الرابط');
      if (e.target.closest('[data-copy-code]')) copy(formatCode(state.kv.sync.id), 'نُسخ رمز المزامنة');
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
    if (outcome === 'accepted') { removeCards(); toast('جارٍ التثبيت… ستظهر الأيقونة بعد لحظات'); }
  } catch { stepsSheet(platform()); }
}

document.addEventListener('click', (e) => {
  const b = e.target.closest?.('button'); if (!b) return;
  if ('install' in b.dataset) install(b);
  else if ('installLater' in b.dataset) { save('later'); removeCards(); toast('تجده متى شئت في الإعدادات'); }
});

/** home page card; '' once installed or put off */
export function installCard() {
  if (installed() || read()) return '';
  return `<div class="notice gold mb" data-install-card>${icon('phone')}<div class="grow"><b style="font-weight:500">ثبّت رفيق القرآن على جهازك</b><p class="small mt-s">أيقونة على شاشتك الرئيسية، ويفتح في نافذته الخاصة دون شريط المتصفح.</p><div class="row wrap gap-s mt-s"><button class="btn sm primary" data-install>${icon('download')} ثبّت التطبيق</button><button class="btn sm ghost" data-install-later>ليس الآن</button></div></div></div>`;
}
/** first screen of the onboarding */
export const installButton = () => (installed() ? '' : `<div class="mt" data-install-card><button class="btn ghost" data-install>${icon('phone')} ثبّت التطبيق على جهازك</button></div>`);
/** settings section body */
export const installSection = () => (installed()
  ? `<p class="small teal">${icon('check')} التطبيق مثبّت على هذا الجهاز، وأنت تستخدمه الآن.</p>`
  : `<p class="small">أيقونة على شاشتك الرئيسية، ويفتح في نافذته الخاصة دون شريط المتصفح. التثبيت مجاني ودون متجر تطبيقات.</p><button class="btn teal mt-s" data-install>${icon('download')} ثبّت التطبيق</button>`);
