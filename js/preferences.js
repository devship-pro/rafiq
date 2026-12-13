import { label, lang, tr } from './locale.js';
import { icon } from './ui.js';

export function preferences(onTheme) {
  const bar = document.querySelector('#preferences');
  const brand = document.querySelector('.brand');
  document.title = brand.querySelector('b').textContent = tr('رفيق القرآن');
  document.querySelector('#nav').ariaLabel = label('التنقل الرئيسي', 'Navigation', 'Navigation');
  document.querySelector('.offline-pill').textContent = label('دون اتصال','Offline','Hors ligne');
  const sun = '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.4 1.4M17.6 17.6L19 19M5 19l1.4-1.4M17.6 6.4L19 5"/></svg>';
  const themes = [['day',label('نهار','Day','Jour'),sun],['night',label('ليل','Night','Nuit'),icon('moon')]];
  bar.innerHTML = `<div class="wordmark">${brand.innerHTML}</div>
    <div class="themes">${themes.map(([id,name,svg])=>`<button data-theme-id="${id}" aria-label="${name}" title="${name}">${svg}<span>${name}</span></button>`).join('')}</div>
    <select aria-label="${label('اللغة','Language','Langue')}" dir="auto">
      <option lang="ar" value="ar">العربية</option><option value="en" lang="en">English</option><option value="fr" lang="fr">Français</option>
    </select>`;
  function apply(theme) {
    document.documentElement.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]').content = theme === 'night' ? '#0e2326' : '#f7f7f0';
    for (const b of bar.querySelectorAll('button')) b.setAttribute('aria-pressed', b.dataset.themeId === theme);
  }
  apply(document.documentElement.dataset.theme || 'day');
  bar.onclick = event => {
    const theme = event.target.closest('button')?.dataset.themeId;
    if (!theme) return;
    apply(theme);
    onTheme();
    try { localStorage.setItem('rafiq-theme', theme); } catch {}
  };
  const select = bar.querySelector('select');
  select.value = lang;
  select.onchange = () => {
    try {
      localStorage.setItem('rafiq-language', select.value);
      document.querySelector('.ob')?.dispatchEvent(new Event('languagechange'));
      location.reload();
    } catch { select.value = lang; }
  };
}
