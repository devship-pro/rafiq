// Service worker. The app opens from the device's own storage and never waits for the network.
// Every file is checked against its fingerprint before it is kept, so an empty, cut or outdated copy from the host is refused.
// An update downloads only the files that changed, and takes over as a whole when the app says it is a good moment.
// FILES and VERSION are written by tools/stamp.mjs; do not edit them by hand.
/*stamp*/
const VERSION = '761713b6dde2';
const FILES = {
  'css/app.css': 'd4c4e27a044b',
  'css/theme.css': '1b8b9344d767',
  'data/hafs/001.json': '3ac68161ef04',
  'data/meta.json': 'afdeb71fcd14',
  'data/pairs-hafs.json': '0c8b78004e9d',
  'data/pairs-warsh.json': '32d81b8b1626',
  'data/tafsir/001.json': 'cd2d02c7e3bf',
  'data/warsh/001.json': '7763a5398f89',
  'fonts/Cairo-OFL.txt': 'ce39edb04b69',
  'fonts/amiri-400.woff2': '22e632534a88',
  'fonts/cairo-ar.woff2': '7f98a17279a7',
  'fonts/hafs18.woff2': '94bbb6ae4edc',
  'fonts/plex-ar-300.woff2': '69204a03e152',
  'fonts/plex-ar-400.woff2': '12042705dc1f',
  'fonts/plex-ar-500.woff2': '73909ecf79d3',
  'fonts/plex-ar-600.woff2': '492775fabc80',
  'fonts/plex-lat-300.woff2': 'a69ccfafb7da',
  'fonts/plex-lat-400.woff2': '696ade043847',
  'fonts/plex-lat-500.woff2': 'b738c41cb94d',
  'fonts/plex-lat-600.woff2': '3360a531ae34',
  'fonts/warsh10.woff2': 'ee30fbc8ead5',
  'icons/apple-touch-icon.png': 'cf0a8ad79ebc',
  'icons/icon-192.png': '19adc3e49c20',
  'icons/icon-512.png': '3ee501d12c33',
  'icons/icon.svg': 'b350ebf17a72',
  'icons/maskable-512.png': '3f593fc61f97',
  'index.html': '678ac150cb91',
  'js/access.js': '7e8eb12fd3bf',
  'js/account.js': '958a8d27b62a',
  'js/audio.js': 'ed14fd2ff2da',
  'js/db.js': '5f60e22ac193',
  'js/download-sheet.js': '16f84e6e6e0f',
  'js/english.js': 'bb9b7428b6f1',
  'js/install.js': 'da98784f2332',
  'js/library.js': 'a97fb1b2721e',
  'js/locale.js': 'd686e588b3e4',
  'js/main.js': '47e4b0abaed3',
  'js/media.js': '5320e688ce94',
  'js/memory-map.js': '4186c2f88fe4',
  'js/messages.js': '7ee0fff27aed',
  'js/miniatures.js': '7ce32eb088fb',
  'js/mp3.js': '8041af7dac59',
  'js/net.js': '31f42a5449f2',
  'js/note-tasks.js': '9394e836befb',
  'js/offline.js': 'b0ca855a3ed0',
  'js/ornament.js': '38d61ec9c7a5',
  'js/passage.js': 'ed55762f12eb',
  'js/plan.js': '5c5afc7451d8',
  'js/practice.js': 'c568405f78a9',
  'js/preferences.js': 'f2b082924a7f',
  'js/protected-ui.js': '70b52610d995',
  'js/quran.js': 'fdd8e332e1c7',
  'js/recite-audio.js': '03b4c343ca47',
  'js/recite-engine.js': '62c49c3251b2',
  'js/recite-input.js': 'dc62642374be',
  'js/recite-match.js': '98a5dbd3fea6',
  'js/recite.js': '721b817b2f76',
  'js/repetitions.js': 'a30ebb568a3f',
  'js/scan.js': '61ab266b5397',
  'js/search.js': 'f02838dd023b',
  'js/sky.js': 'c90bb16a8d23',
  'js/srs.js': 'f371207d7857',
  'js/start-picker.js': '931e374852ba',
  'js/start.js': '1cf9bb9a39fd',
  'js/sync-config.js': 'c8e77ce51dff',
  'js/sync.js': '7e3133a082cd',
  'js/themes.js': '1a42db466cd6',
  'js/ui.js': '58e42c99619f',
  'js/vendor/access.js': '29a4c1690d4b',
  'js/vendor/live.js': '9f81f290e41c',
  'js/vendor/qrcode.js': 'ea91d7118a53',
  'js/vendor/scanner.js': '829eb9ce0551',
  'js/vendor/sync-FBROIUOX.js': '164db81560e2',
  'js/vendor/sync-O6WOJRX5.js': '5a7bc0262953',
  'js/verses.js': '54ab2af03ebb',
  'js/views/account-status.js': '32ab61f68439',
  'js/views/downloads.js': 'cbeb33ae7ed3',
  'js/views/home.js': '2437d8e792af',
  'js/views/mushaf.js': 'd5e8cba91806',
  'js/views/notebook.js': 'fcd793e64fbf',
  'js/views/offline.js': '4c735b8a7246',
  'js/views/onboarding.js': 'd5d49a9df4d4',
  'js/views/progress.js': '325027a660f5',
  'js/views/reader.js': 'a472a9a3ab87',
  'js/views/review.js': 'e4b9290b68a8',
  'js/views/session.js': '2a6ee91a2fbd',
  'js/views/settings.js': '03b7ee9237a5',
  'js/views/sync.js': 'b6cda728ca9a',
  'js/workshop.js': '8dee9fbc06fd',
  'manifest.webmanifest': '81a1a08081a1',
};
/*end*/
const PREFIX = 'rafiq-app-';
const APP = PREFIX + VERSION;
const DATA = 'rafiq-data-v1';
const BASE = new URL('./', self.location).href;
const pause = (ms) => new Promise((r) => setTimeout(r, ms));

/** fingerprint of a file's content. Carriage returns are left out: git may change line endings */
async function fingerprint(buf) {
  const bytes = new Uint8Array(buf).filter((b) => b !== 13);
  const d = new Uint8Array(await crypto.subtle.digest('SHA-256', bytes));
  return [...d.slice(0, 6)].map((b) => b.toString(16).padStart(2, '0')).join('');
}
async function download(path) {
  const want = FILES[path];
  for (let i = 0; i < 6; i++) {
    const stop = new AbortController(), t = setTimeout(() => stop.abort(), 20000);
    try {
      const r = await fetch(`${BASE}${path}?v=${want}${i ? `&r=${Date.now()}` : ''}`, { cache: 'no-store', signal: stop.signal });
      if (r.ok) {
        const buf = await r.arrayBuffer();
        if (await fingerprint(buf) === want) return new Response(buf, { headers: { 'Content-Type': r.headers.get('Content-Type') || '', 'X-Print': want } });
      }
    } catch { /* try again */ } finally { clearTimeout(t); }
    await pause(300 * 2 ** i);
  }
  throw new Error('download ' + path);
}

async function install() {
  const names = (await caches.keys()).filter((k) => k.startsWith(PREFIX) && k !== APP);
  const app = await caches.open(APP), older = await Promise.all(names.map((k) => caches.open(k)));
  const todo = Object.keys(FILES);
  const work = async () => {
    for (let path; (path = todo.shift());) {
      const key = BASE + path, same = (r) => r?.headers.get('X-Print') === FILES[path];
      if (same(await app.match(key))) continue; // an earlier try was interrupted
      let have = null;
      for (const c of older) { const r = await c.match(key); if (same(r)) { have = r; break; } }
      await app.put(key, have || await download(path));
    }
  };
  await Promise.all(Array.from({ length: 6 }, work));
  // the first version with checked files replaces the old kind of worker at once.
  // Not awaited: in Firefox that promise settles only after the install ends, so waiting for it here never finishes
  if ((await caches.keys()).some((k) => k.startsWith('rafiq-shell-'))) self.skipWaiting();
}
self.addEventListener('install', (e) => e.waitUntil(install()));
self.addEventListener('message', (e) => { if (e.data === 'apply') self.skipWaiting(); });
self.addEventListener('activate', (e) => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k.startsWith('rafiq-shell-') || (k.startsWith(PREFIX) && k !== APP)) await caches.delete(k);
  await self.clients.claim();
})()));

async function appFile(path, request) {
  try {
    const c = await caches.open(APP), hit = await c.match(BASE + path);
    if (hit) return hit;
    const r = await download(path); await c.put(BASE + path, r.clone()); return r;
  } catch { return fetch(request); } // storage blocked or full: use the network
}
// Quran, tafsir and timings: kept the first time they are opened, and only when the file is complete
async function dataFile(url, request) {
  const c = await caches.open(DATA), key = url.origin + url.pathname, hit = await c.match(key);
  const reply = (text) => new Response(text, { headers: { 'Content-Type': 'application/json; charset=utf-8' } });
  if (hit) { const text = await hit.text(); try { JSON.parse(text); return reply(text); } catch { await c.delete(key); } }
  for (let i = 0; i < 4; i++) {
    const r = await fetch(i ? `${key}?r=${Date.now()}` : request, i ? { cache: 'no-store' } : undefined);
    if (!r.ok) return r;
    const text = await r.text();
    try { JSON.parse(text); } catch { await pause(200 * 2 ** i); continue; } // empty or cut: ask again
    await c.put(key, reply(text));
    return reply(text);
  }
  return Response.error();
}

self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || !url.href.startsWith(BASE)) return; // audio etc. go straight to the network
  const path = e.request.mode === 'navigate' ? 'index.html' : (url.origin + url.pathname).slice(BASE.length);
  if (Object.hasOwn(FILES, path)) e.respondWith(appFile(path, e.request));
  else if (path.startsWith('data/recite/')) e.respondWith((async()=>{
    const cache=await caches.open('rafiq-recitation-1');
    const hit=await cache.match(e.request);
    if(hit)return hit;
    const response=await fetch(e.request);
    if(response.ok && response.status===200){
      const copy=response.clone();
      try { await cache.put(e.request,copy); } catch { /* still usable online */ }
    }
    return response;
  })());
  else if (/^data\/.+\.json$/.test(path)) e.respondWith(dataFile(url, e.request));
});

self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window' }).then((cs) => (cs[0] ? cs[0].focus() : self.clients.openWindow('./'))));
});
