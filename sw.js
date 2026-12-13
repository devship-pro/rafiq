// Service worker: app shell precached; Quran/tafsir data cached on first use (or all at once from Settings).
const VERSION = 'v15';
const SHELL = `rafiq-shell-${VERSION}`;
const DATA = 'rafiq-data-v1';
const FILES = [
  './', 'index.html', 'manifest.webmanifest', 'css/app.css', 'css/theme.css',
  'js/ornament.js', 'js/locale.js', 'js/messages.js', 'js/preferences.js',
  'js/start-picker.js', 'js/workshop.js', 'js/practice.js', 'data/pairs-hafs.json', 'data/pairs-warsh.json',
  'js/memory-map.js', 'js/themes.js', 'js/miniatures.js',
  'js/main.js', 'js/install.js', 'js/db.js', 'js/quran.js', 'js/plan.js', 'js/passage.js', 'js/srs.js', 'js/ui.js', 'js/audio.js', 'js/mp3.js', 'js/media.js', 'js/library.js', 'js/download-sheet.js', 'js/views/downloads.js', 'js/sky.js', 'js/verses.js',
  'js/views/onboarding.js', 'js/views/home.js', 'js/views/session.js', 'js/views/review.js', 'js/views/mushaf.js', 'js/views/progress.js', 'js/views/notebook.js', 'js/views/settings.js', 'js/views/sync.js', 'js/sync.js', 'js/sync-config.js', 'js/vendor/qrcode.js',
  'fonts/plex-ar-300.woff2', 'fonts/plex-ar-400.woff2', 'fonts/plex-ar-500.woff2', 'fonts/plex-ar-600.woff2',
  'fonts/plex-lat-300.woff2', 'fonts/plex-lat-400.woff2', 'fonts/plex-lat-500.woff2', 'fonts/plex-lat-600.woff2',
  'fonts/amiri-400.woff2', 'fonts/hafs18.woff2', 'fonts/warsh10.woff2',
  'icons/icon.svg', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/maskable-512.png', 'icons/apple-touch-icon.png',
  'data/meta.json', 'data/hafs/001.json', 'data/warsh/001.json', 'data/tafsir/001.json',
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(SHELL).then((c) => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k.startsWith('rafiq-shell-') && k !== SHELL).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});

self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return; // audio etc. go straight to the network
  // verified Quran data never changes for a given build: cache first
  if (/\/data\/(hafs|warsh|tafsir|audio)\//.test(url.pathname)) {
    e.respondWith(caches.open(DATA).then(async (c) => {
      const hit = (await c.match(e.request)) || (await caches.match(e.request));
      if (hit) return hit;
      const res = await fetch(e.request);
      if (res.ok) c.put(e.request, res.clone());
      return res;
    }));
    return;
  }
  if (e.request.mode === 'navigate') {
    e.respondWith(fetch(e.request).then((r) => { caches.open(SHELL).then((c) => c.put('index.html', r.clone())); return r; }).catch(() => caches.match('index.html')));
    return;
  }
  // app shell: network first (fresh updates), cached copy when offline or slow
  e.respondWith((async () => {
    const cache = await caches.open(SHELL);
    const net = fetch(e.request).then((r) => { if (r.ok) cache.put(e.request, r.clone()); return r; });
    const timeout = new Promise((res) => setTimeout(res, 2500));
    try {
      const r = await Promise.race([net, timeout]);
      if (r) return r;
    } catch { /* offline */ }
    return (await cache.match(e.request, { ignoreSearch: true })) || net;
  })());
});

self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window' }).then((cs) => (cs[0] ? cs[0].focus() : self.clients.openWindow('./'))));
});
