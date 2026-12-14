/* Offline support: keeps every file the app needs on the device.
   Bump VERSION whenever a file changes so phones pick up the new copy. */
const VERSION = 'sf19-v7';
const FILES = [
  './', 'index.html', 'vision.js', 'chess.min.js', 'book.json',
  'stockfish-19-lite-single.js', 'stockfish-19-lite-single.wasm',
  'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'apple-touch-icon.png'
];
const FONTS = /^https:\/\/fonts\.(googleapis|gstatic)\.com\//;
// The page itself and these small files are checked online first, so changes show up at once.
const FRESH = /(\/|index\.html|vision\.js|manifest\.webmanifest|\.png)$/; // icons too, so home-screen installs get the real file

self.addEventListener('install', e => {
  // cache: 'reload' skips the browser's own cache, so a new version never stores old files
  e.waitUntil(caches.open(VERSION)
    .then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' }))))
    .then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (FONTS.test(req.url)) { // fonts: use the saved copy, refresh it in the background
    e.respondWith(caches.open(VERSION).then(async c => {
      const hit = await c.match(req);
      const net = fetch(req).then(r => { c.put(req, r.clone()); return r; }).catch(() => hit);
      return hit || net;
    }));
    return;
  }
  if (url.origin !== location.origin) return;
  if (/\.(png|webmanifest)$/.test(url.pathname)) return; // icons and manifest: straight from the site, never through this worker
  if (req.mode === 'navigate' || FRESH.test(url.pathname)) { // online first, saved copy when offline
    const key = req.mode === 'navigate' ? 'index.html' : req;
    e.respondWith(fetch(req, { cache: 'no-cache' }).then(r => {
      if (r.ok) { const copy = r.clone(); caches.open(VERSION).then(c => c.put(key, copy)); }
      return r;
    }).catch(() => caches.match(key, { ignoreSearch: true })));
    return;
  }
  e.respondWith(caches.match(req, { ignoreSearch: true }).then(hit => hit || fetch(req)));
});
