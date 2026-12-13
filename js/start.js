// First file to run: checks the styles, loads translations (English and French only), then the app.
// The service worker is registered in index.html, so the app can repair itself even when this file arrived broken.
// an empty style file counts as loaded: ask for it again at a new address
const style = getComputedStyle(document.documentElement);
for (const [file, name] of [['css/app.css', '--nav'], ['css/theme.css', '--ink']]) {
  if (style.getPropertyValue(name)) continue;
  const l = Object.assign(document.createElement('link'), { rel: 'stylesheet', href: `${file}?r=${Date.now()}` });
  document.querySelector(`link[href="${file}"]`).after(l);
}
const arabic = !['en', 'fr'].includes(document.documentElement.lang);
const words = arabic ? Promise.resolve() : import('./messages.js').then((m) => { globalThis.rafiqMessages = m.default; });
words.then(() => import('./main.js')).catch((e) => { console.error(e); window.startFailed?.(true); });
