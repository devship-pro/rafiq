// Theme (day, night or the device's own setting) and language. Kept per device, outside the synced data.
import { label, lang, tr } from './locale.js';
import { icon } from './ui.js';

const KEY = 'rafiq-theme';
const dark = matchMedia('(prefers-color-scheme: dark)');
let chosen = 'auto', after = () => {};
try { const v = localStorage.getItem(KEY); if (v === 'day' || v === 'night') chosen = v; } catch { /* storage blocked */ }

const isNight = () => document.documentElement.dataset.theme === 'night';
const languages = () => `<select data-language aria-label="${label('اللغة', 'Language', 'Langue')}">${[['ar', 'العربية'], ['en', 'English'], ['fr', 'Français']].map(([id, name]) => `<option value="${id}" lang="${id}" ${id === lang ? 'selected' : ''}>${name}</option>`).join('')}</select>`;

function apply() {
  const theme = chosen === 'auto' ? (dark.matches ? 'night' : 'day') : chosen;
  document.documentElement.dataset.theme = theme;
  document.querySelector('meta[name="theme-color"]').content = theme === 'night' ? '#181d4a' : '#dbe5f8';
  document.querySelectorAll('[data-theme-id]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.themeId === chosen));
  const t = document.querySelector('[data-theme-toggle]');
  if (t) {
    const name = theme === 'night' ? label('السمة النهارية', 'Switch to day theme', 'Passer au thème jour') : label('السمة الليلية', 'Switch to night theme', 'Passer au thème nuit');
    t.innerHTML = icon(theme === 'night' ? 'sun' : 'moon'); t.ariaLabel = t.title = name;
  }
  after();
}
function choose(theme) {
  chosen = theme;
  try { theme === 'auto' ? localStorage.removeItem(KEY) : localStorage.setItem(KEY, theme); } catch { /* applies until the page closes */ }
  apply();
}

// a small picture of each theme: its page, its panel and its button
const picture = (id) => {
  const P = { day: ['#e6edfb', '#3040a0', '#fff', '#2b3990'], night: ['#10143a', '#2a3280', '#20265a', '#ecd3a0'] };
  const draw = ([page, panel, card, act]) => `<rect width="96" height="64" fill="${page}"/><rect x="10" y="9" width="76" height="27" rx="6" fill="${panel}"/><path fill="#ecd3a0" transform="translate(48 22.500)" d="M0-8 2.300-5.500H5.500V-2.300L8 0 5.500 2.300V5.500H2.300L0 8-2.300 5.500H-5.500V2.300L-8 0-5.500-2.300V-5.500H-2.300Z"/><rect x="10" y="41" width="44" height="14" rx="5" fill="${card}"/><rect x="59" y="41" width="27" height="14" rx="5" fill="${act}"/>`;
  if (id !== 'auto') return `<svg viewBox="0 0 96 64" aria-hidden="true">${draw(P[id])}</svg>`;
  return `<svg viewBox="0 0 96 64" aria-hidden="true"><defs><clipPath id="half"><path d="M60 0H96V64H36Z"/></clipPath></defs>${draw(P.day)}<g clip-path="url(#half)">${draw(P.night)}</g></svg>`;
};
/** theme and language controls for the Settings page */
export const appearance = () => `<div class="field"><span>${label('السمة', 'Theme', 'Thème')}</span><div class="theme-cards">${[['auto', label('حسب الجهاز', 'Match device', 'Comme l’appareil')], ['day', label('نهار', 'Day', 'Jour')], ['night', label('ليل', 'Night', 'Nuit')]].map(([id, name]) => `<button class="theme-card" data-theme-id="${id}" aria-pressed="${id === chosen}">${picture(id)}<span>${name}</span></button>`).join('')}</div></div>
  <label class="field mt" style="max-width:240px"><span>${label('اللغة', 'Language', 'Langue')}</span>${languages()}</label>`;

export function preferences(onTheme) {
  after = onTheme;
  document.title = document.querySelector('.brand b').textContent = tr('رفيق القرآن');
  document.querySelector('#nav').ariaLabel = label('التنقل الرئيسي', 'Navigation', 'Navigation');
  document.querySelector('.offline-pill').textContent = label('دون اتصال', 'Offline', 'Hors ligne');
  document.querySelector('#preferences').innerHTML = `<button class="icon-btn" data-theme-toggle></button>${languages()}`;
  apply();
  dark.addEventListener?.('change', () => { if (chosen === 'auto') apply(); });
  document.addEventListener('click', (e) => {
    const b = e.target.closest?.('[data-theme-id],[data-theme-toggle]');
    if (b) choose(b.dataset.themeId || (isNight() ? 'day' : 'night'));
  });
  document.addEventListener('change', (e) => {
    if (!e.target.matches?.('[data-language]')) return;
    try {
      localStorage.setItem('rafiq-language', e.target.value);
      document.querySelector('.ob')?.dispatchEvent(new Event('languagechange'));
      location.reload();
    } catch { e.target.value = lang; }
  });
}
