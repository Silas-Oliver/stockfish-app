/* Offline support: keeps every file the app needs on the device.
   Also marks every page and file as cross-origin isolated, which browsers require
   before the engine may use more than one processor core.
   Bump VERSION whenever a file changes so phones pick up the new copy. */
const VERSION = 'sf19-v12';
const FULL = 'sf19-full-1'; // the optional 95 MB full network: downloaded from Options, kept across versions
// the game review's pictures and sounds
const REVIEW_ART = [
  ...['brilliant_128x', 'great_find_128x', 'best_128x', 'excellent_128x', 'good_128x', 'book_128x', 'inaccuracy_128x', 'mistake_128x', 'miss',
    'blunder_128x', 'forced_128x', 'correct_128x', 'incorrect_128x', 'coach'].map(n => `review/marks/${n}.svg`),
  ...['wp', 'wn', 'wb', 'wr', 'wq', 'wk', 'bp', 'bn', 'bb', 'br', 'bq', 'bk'].map(n => `review/pieces/standard/${n}.svg`),
  'review/boards/standard.svg', 'review/sounds/move.wav', 'review/sounds/capture.wav'
];
const FILES = [
  './', 'index.html', 'vision.js', 'chess.min.js', 'book.json',
  'stockfish-19-lite.js', 'stockfish-19-lite.wasm',
  'stockfish-19-lite-single.js', 'stockfish-19-lite-single.wasm',
  'archivo.woff2', 'inter.woff2',
  'review/index.html', 'review/assets/index.js', 'review/assets/index.css', 'review/assets/EvalGraph.js', 'review/assets/openings.js', 'review/assets/archivo.woff2', 'review/assets/inter.woff2',
  ...REVIEW_ART,
  'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'apple-touch-icon.png'
];
// The page itself and the screenshot reader are checked online first, so changes show up at once.
const FRESH = /(\/|index\.html|vision\.js)$/;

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
  if (page || FRESH.test(url.pathname)) { // online first, saved copy when offline
    const key = page ? (url.pathname.includes('/review/') ? 'review/index.html' : 'index.html') : req;
    const saved = () => caches.match(key, { ignoreSearch: true });
    const net = fetch(req, { cache: 'no-cache' }).then(r => {
      if (r.ok) { const copy = r.clone(); e.waitUntil(caches.open(VERSION).then(c => c.put(key, copy))); }
      return r;
    });
    // on a weak signal, open the saved copy after 2.5 seconds instead of waiting
    const slow = new Promise(res => setTimeout(() => saved().then(r => r && res(r)), 2500));
    e.respondWith(Promise.race([net.catch(saved), slow]).then(isolate));
    return;
  }
  e.respondWith(caches.match(req, { ignoreSearch: true }).then(hit => hit || fetch(req)).then(isolate));
});
