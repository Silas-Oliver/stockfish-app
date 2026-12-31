/* Offline support: keeps every file the app needs on the device.
   Also marks every page and file as cross-origin isolated, which browsers require
   before the engine may use more than one processor core.
   Bump VERSION whenever a file changes so phones pick up the new copy. */
const VERSION = 'sf19-v25';
const FULL = 'sf19-full-1'; // the optional 95 MB full network: downloaded from Options, kept across versions
const FILES = [
  './', 'index.html', 'look.js', 'sounds.js', 'customize.js', 'vision.js', 'chess.min.js', 'book.json',
  'stockfish-19-lite.js', 'stockfish-19-lite.wasm',
  'stockfish-19-lite-single.js', 'stockfish-19-lite-single.wasm',
  'inter.woff2', 'figtree.woff2',
  'review/review.js', 'review/openings.js', 'review/lessons.json', ...['move1', 'move2', 'move3', 'capture', 'check'].map(n => `review/sounds/${n}.wav`),
  'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'apple-touch-icon.png'
];
function isolate(r) {
  if (!r || r.type === 'opaque' || r.type === 'error' || !r.status) return r;
  const h = new Headers(r.headers);
  h.set('Cross-Origin-Opener-Policy', 'same-origin');
  h.set('Cross-Origin-Embedder-Policy', 'require-corp');
  h.set('Cross-Origin-Resource-Policy', 'same-origin');
  const empty = r.status === 204 || r.status === 304;
  return new Response(empty ? null : r.body, { status: r.status, statusText: r.statusText, headers: h });
}
self.addEventListener('install', e => {
  // cache: 'reload' skips the browser's own cache, so a new version never stores old files
  e.waitUntil(caches.open(VERSION)
    .then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' }))))
    .then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k.startsWith('sf19-') && k !== VERSION && k !== FULL).map(k => caches.delete(k))))
    .then(() => { self.clients.claim(); })); // not waited for: some browsers never finish starting up otherwise
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return;
  if (/\.(png|webmanifest)$/.test(url.pathname)) return; // icons and manifest: straight from the site, never through this worker
  const page = req.mode === 'navigate' && /(\/|index\.html)$/.test(url.pathname); // not the license file
  // The saved copy opens at once, whatever the signal. A new VERSION is looked for on every launch and
  // replaces all the files together, so the page and its scripts always match.
  const key = page ? 'index.html' : req;
  e.respondWith(caches.open(VERSION).then(c => c.match(key, { ignoreSearch: true })).then(hit => hit || caches.match(key, { ignoreSearch: true })).then(hit => hit || fetch(req)).then(isolate));
});
