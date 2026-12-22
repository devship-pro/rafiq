import { tr, lang, locale } from './locale.js';
// Small UI toolkit: escaping, icons, toasts, sheets, formatting.
export const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
export const $ = (sel, root = document) => root.querySelector(sel);
export const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

// stroke icons (24px grid, 1.6 stroke)
const P = {
  map: '<path d="M3 6l6-3 6 3 6-3v15l-6 3-6-3-6 3zM9 3v15m6-12v15"/>',
  phone: '<rect x="7" y="3" width="10" height="18" rx="2.2"/><path d="M12 7v6M9.5 10.8l2.5 2.5 2.5-2.5M10.5 17.8h3"/>',
  iosShare: '<path d="M8.5 9H6v11.5h12V9h-2.5M12 14.5V3M8.5 6.3 12 3l3.5 3.3"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2.500v2M12 19.500v2M2.500 12h2M19.500 12h2M5.300 5.300l1.400 1.400M17.300 17.300l1.400 1.400M5.300 18.700l1.400-1.400M17.300 6.700l1.400-1.400"/>',
  home: '<path d="M4 11.5 12 5l8 6.5V19a1 1 0 0 1-1 1h-4.5v-5h-5v5H5a1 1 0 0 1-1-1z"/>',
  review: '<path d="M20 12a8 8 0 1 1-2.34-5.66"/><path d="M20 4v4.5h-4.5"/><path d="M12 8v4l2.5 2"/>',
  book: '<path d="M12 6.5C10 5 7 4.5 4 5v13c3-.5 6 0 8 1.5 2-1.5 5-2 8-1.5V5c-3-.5-6 0-8 1.5z"/><path d="M12 6.5v13"/>',
  chart: '<path d="M5 19V11M12 19V5M19 19v-5"/>',
  note: '<path d="M6 4h9l3 3v13H6z"/><path d="M9 11h6M9 15h4"/>',
  gear: '<circle cx="12" cy="12" r="3"/><path d="M12 3v2.2M12 18.8V21M3 12h2.2M18.8 12H21M5.6 5.6l1.6 1.6M16.8 16.8l1.6 1.6M5.6 18.4l1.6-1.6M16.8 7.2l1.6-1.6"/>',
  play: '<path d="M8 5.5v13l10.5-6.5z" fill="currentColor" stroke="none"/>',
  pause: '<path d="M8 5v14M16 5v14"/>',
  turn: '<path d="M4 12a8 8 0 1 0 2.6-5.9"/><path d="M6.4 2.4v4h4"/>',
  repeat: '<path d="M17 3l3 3-3 3"/><path d="M4 11V9a3 3 0 0 1 3-3h13"/><path d="M7 21l-3-3 3-3"/><path d="M20 13v2a3 3 0 0 1-3 3H4"/>',
  eye: '<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="2.8"/>',
  eyeOff: '<path d="M3 3l18 18"/><path d="M10.6 6.1A9.6 9.6 0 0 1 12 6c6 0 9.5 6 9.5 6a16 16 0 0 1-3 3.6M6.5 7.6C4 9.4 2.5 12 2.5 12S6 18 12 18c1.6 0 3-.4 4.2-1"/>',
  check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
  x: '<path d="M6 6l12 12M18 6 6 18"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  next: '<path d="M6 5.5v13l9.5-6.5z" fill="currentColor" stroke="none"/><path d="M18 6v12"/>',
  prev: '<path d="M18 5.5v13L8.500 12z" fill="currentColor" stroke="none"/><path d="M6 6v12"/>',
  minus: '<path d="M5 12h14"/>',
  chevL: '<path d="M15 5l-7 7 7 7"/>',
  chevR: '<path d="M9 5l7 7-7 7"/>',
  search: '<circle cx="11" cy="11" r="6.5"/><path d="M20 20l-4.2-4.2"/>',
  bookmark: '<path d="M7 4h10v16l-5-3.5L7 20z"/>',
  star: '<path d="M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8-5.2-2.8-5.2 2.8 1-5.8L3.5 9.7l5.9-.9z"/>',
  moon: '<path d="M19.5 14.5A8 8 0 0 1 9.5 4.5a8 8 0 1 0 10 10z"/>',
  sparkle: '<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6"/>',
  headphones: '<path d="M4 15v-3a8 8 0 0 1 16 0v3"/><rect x="3.5" y="14" width="4" height="6" rx="1.5"/><rect x="16.5" y="14" width="4" height="6" rx="1.5"/>',
  pen: '<path d="M4 20l4-1 11-11-3-3L5 16z"/><path d="M14 6l3 3"/>',
  trash: '<path d="M5 7h14M9 7V5h6v2M7 7l1 13h8l1-13"/>',
  download: '<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>',
  upload: '<path d="M12 20V9M7 14l5-5 5 5M5 4h14"/>',
  info: '<circle cx="12" cy="12" r="8.5"/><path d="M12 11v5M12 8h.01"/>',
  cloud: '<path d="M7 18.5h10a4 4 0 0 0 .6-7.96A5.5 5.5 0 0 0 7.1 9.6 4.5 4.5 0 0 0 7 18.5z"/><path d="M9.5 14l2 2 3.5-3.5"/>',
  link: '<path d="M10 14a4 4 0 0 0 5.66 0l3-3a4 4 0 0 0-5.66-5.66l-1 1"/><path d="M14 10a4 4 0 0 0-5.66 0l-3 3a4 4 0 0 0 5.66 5.66l1-1"/>',
  copy: '<rect x="8.5" y="8.5" width="11" height="11" rx="2"/><path d="M15.5 8.5V6a1.5 1.5 0 0 0-1.5-1.5H6A1.5 1.5 0 0 0 4.5 6v8A1.5 1.5 0 0 0 6 15.5h2.5"/>',
  share: '<circle cx="17" cy="6" r="2.5"/><circle cx="7" cy="12" r="2.5"/><circle cx="17" cy="18" r="2.5"/><path d="M9.2 10.8l5.6-3.4M9.2 13.2l5.6 3.4"/>',
  shuffle: '<path d="M4 7h3c4 0 6 10 10 10h3M17 14l3 3-3 3M4 17h3c1.6 0 2.8-1.5 3.8-3.4M13.2 9.4C14.2 7.5 15.4 7 17 7h3M17 4l3 3-3 3"/>',
  wifiOff: '<path d="M3 3l18 18M8.5 16.5a5 5 0 0 1 7 0M5 13a10 10 0 0 1 5.2-2.7M14.5 10.4A10 10 0 0 1 19 13M2 9.5a15 15 0 0 1 4.5-2.8M11 6a15 15 0 0 1 11 3.5"/><circle cx="12" cy="20" r=".8" fill="currentColor"/>',
  bell: '<path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15z"/><path d="M10 20.5a2 2 0 0 0 4 0"/>',
  pause2: '<rect x="7" y="5" width="3.5" height="14" rx="1"/><rect x="13.5" y="5" width="3.5" height="14" rx="1"/>',
  flag: '<path d="M6 21V4M6 4h11l-2 4 2 4H6"/>',
  layers: '<path d="M12 4 3 9l9 5 9-5z"/><path d="M3 14l9 5 9-5"/>',
  clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
  target: '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r=".8" fill="currentColor"/>',
};
export const icon = (n, cls = '') => `<svg class="ic ${cls} ${/^chev[LR]$/.test(n) ? 'arrow' : ''}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[n] || ''}</svg>`;

export function toast(msg, tone = '') {
  const host = $('#toasts');
  const t = document.createElement('div');
  t.className = 'toast ' + tone;
  t.setAttribute('role', 'status');
  t.textContent = msg;
  host.append(t);
  setTimeout(() => { t.classList.add('out'); setTimeout(() => t.remove(), 400); }, 2800);
}

/** modal sheet; returns {el, close}. content is HTML; onMount(el, close) */
export function sheet(html, { onMount, onClose, label = tr("نافذة"), wide = false } = {}) {
  const back = document.createElement('div');
  back.className = 'sheet-back';
  back.innerHTML = `<div class="sheet ${wide ? 'wide' : ''}" role="dialog" aria-modal="true" aria-label="${esc(label)}"><button class="icon-btn sheet-x" data-close aria-label="${tr("إغلاق")}">${icon('x')}</button>${html}</div>`;
  const prevFocus = document.activeElement;
  document.body.append(back);
  requestAnimationFrame(() => back.classList.add('in'));
  const close = () => { onClose?.(); back.classList.remove('in'); setTimeout(() => back.remove(), 250); document.removeEventListener('keydown', onKey); prevFocus?.focus?.(); };
  const onKey = (e) => {
    if (e.key === 'Escape') close();
    if (e.key === 'Tab') { // keep focus inside
      const f = $$('button,[href],input,select,textarea,[tabindex]:not([tabindex="-1"])', back).filter((x) => !x.disabled && x.offsetParent);
      if (!f.length) return;
      if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
    }
  };
  document.addEventListener('keydown', onKey);
  back.addEventListener('click', (e) => { if (e.target === back || e.target.closest('[data-close]')) close(); });
  const el = back.firstElementChild;
  onMount?.(el, close);
  setTimeout(() => (el.querySelector('[autofocus]') || el.querySelector('input,textarea,select,button:not(.sheet-x)') || el).focus?.(), 60);
  return { el, close };
}

export function confirmSheet(title, text, okLabel = tr("تأكيد"), danger = false) {
  return new Promise((res) => {
    let done = false;
    const s = sheet(`<h2 class="sheet-title">${esc(title)}</h2><p class="muted">${esc(text)}</p><div class="row gap end mt"><button class="btn ghost" data-close>${tr("تراجع")}</button><button class="btn ${danger ? 'danger' : 'primary'}" data-ok>${esc(okLabel)}</button></div>`, {
      label: title,
      onMount: (el, close) => el.querySelector('[data-ok]').addEventListener('click', () => { done = true; res(true); close(); }),
    });
    const obs = new MutationObserver(() => { if (!document.body.contains(s.el)) { obs.disconnect(); if (!done) res(false); } });
    obs.observe(document.body, { childList: true });
  });
}

// formatting
const nf = new Intl.NumberFormat(locale);
export const num = (n) => nf.format(Math.round(n));
export const pct = (x) => `${nf.format(Math.round(x * 1000) / 10)}${tr("٪")}`;
export function dateLabel(s, opts = { day: 'numeric', month: 'long' }) {
  const [y, m, d] = s.split('-').map(Number);
  return new Intl.DateTimeFormat(locale, opts).format(new Date(y, m - 1, d));
}
export const hijri = () => { try { return new Intl.DateTimeFormat(lang + '-u-ca-islamic-umalqura-nu-latn', { day: 'numeric', month: 'long', year: 'numeric' }).format(new Date()); } catch { return ''; } };
export const gregorian = () => new Intl.DateTimeFormat(locale, { weekday: 'long', day: 'numeric', month: 'long' }).format(new Date());
export function minutes(n) {
  if (lang !== 'ar' && n >= 1) return num(n) + ' min';
  n = Math.max(0, Math.round(n));
  if (n < 1) return tr("أقل من دقيقة");
  if (n === 1) return tr("دقيقة");
  if (n === 2) return tr("دقيقتان");
  if (n <= 10) return `${num(n)} ${tr("دقائق")}`;
  if (n < 60) return `${num(n)} ${tr("دقيقة")}`;
  const h = Math.floor(n / 60), m = n % 60;
  return `${countWord(h, tr("ساعة"), tr("ساعتان"), tr("ساعات"), tr("ساعة"))}${m === 30 ? ` ${tr("ونصف")}` : m === 15 ? ` ${tr("وربع")}` : m ? ` ${tr("و")}` + minutes(m) : ''}`;
}
export function daysWord(n) {
  if (n === 0) return tr("اليوم");
  if (n === 1) return tr("غداً");
  if (n === 2) return tr("بعد يومين");
  if (n <= 10) return `${tr("بعد")} ${num(n)} ${tr("أيام")}`;
  return `${tr("بعد")} ${num(n)} ${tr("يوماً")}`;
}
/** Arabic counted noun: countWord(n, 'ملاحظة واحدة', 'ملاحظتان', 'ملاحظات', 'ملاحظة') */
export function countWord(n, one, two, few, many) {
  if (lang !== 'ar') return n === 1 ? one : n === 2 ? two : num(n) + ' ' + few;
  if (n === 0) return `${num(0)} ${many}`;
  if (n === 1) return one;
  if (n === 2) return two;
  const r = n % 100;
  return `${num(n)} ${r >= 3 && r <= 10 ? few : many}`;
}
export function versesWord(n) { return countWord(n, tr("آية واحدة"), tr("آيتان"), tr("آيات"), tr("آية")); }
export function timesWord(n) { return countWord(n, tr("مرة"), tr("مرتان"), tr("مرات"), tr("مرة")); }

export const fileSize = (b) => (b >= 1048576 ? `${nf.format(Math.round(b / 104857.6) / 10)} ${tr("م.ب")}` : `${num(Math.max(1, b / 1024))} ${tr("ك.ب")}`);
/** 75 -> 1:15 */
export function clock(sec) {
  sec = Math.max(0, Math.round(sec || 0));
  const h = Math.floor(sec / 3600), m = Math.floor(sec / 60) % 60, s = String(sec % 60).padStart(2, '0');
  return h ? `${h}:${String(m).padStart(2, '0')}:${s}` : `${m}:${s}`;
}

/** progress ring svg */
export function ring(frac, size = 120, stroke = 7, cls = '') {
  const r = (size - stroke) / 2, c = 2 * Math.PI * r;
  const f = Math.max(0, Math.min(1, frac || 0));
  return `<svg class="ring ${cls}" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" aria-hidden="true"><circle cx="${size / 2}" cy="${size / 2}" r="${r}" class="ring-bg" stroke-width="${stroke}" fill="none"/><circle cx="${size / 2}" cy="${size / 2}" r="${r}" class="ring-fg" stroke-width="${stroke}" fill="none" stroke-linecap="round" stroke-dasharray="${c}" stroke-dashoffset="${c * (1 - f)}" style="--c:${c}" transform="rotate(-90 ${size / 2} ${size / 2})"/></svg>`;
}

export function downloadFile(name, text, type = 'application/json') {
  if (window.phoneSave) return window.phoneSave(new File([text], name, { type }));
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([text], { type }));
  a.download = name;
  document.body.append(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 2000);
}
