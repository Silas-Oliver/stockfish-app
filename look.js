/* The look and the shared artwork of the whole app: colors, board, pieces, move marks, fonts and coaches.
   index.html, Game Review (review/review.js) and the Customize screen all read from here, so they always match.
   Everything the person picks is kept on the device under "brilliancy.look". */
(() => {
'use strict';
const KEY = 'brilliancy.look';
const DEF = {
  scheme: 'classic', bg: '', acc: '', corners: 'soft', buttons: 'raised',
  board: 'green', lt: '', dk: '', hl: '#ffff33', arrow: '#7fb04a', anim: 'normal',
  pieces: 'classic', pcol: 'classic', wf: '', bf: '',
  mshape: 'circle', mstyle: 'filled', mpal: 'classic', mcol: {}, mhide: [],
  font: 'figtree', cfont: 'figtree', csize: 'm',
  coach: 'theo', skin: '', hair: '', shirt: '', glasses: false, bubble: 'white', bubc: '', bubt: '', coachw: 62,
  ink: '', evw: '#ffffff', evb: '#403d39',
  sound: true, silent: true,
};
const L = JSON.parse(JSON.stringify(DEF));
const read = k => { try { return JSON.parse(localStorage.getItem(k) || 'null'); } catch { return null; } };
{
  const j = read(KEY), old = read('brilliancy.review');
  if (j) { for (const k in DEF) if (typeof j[k] === typeof DEF[k] && j[k] !== null) L[k] = j[k]; }
  else if (old) { if (typeof old.coach === 'string') L.coach = old.coach; if (typeof old.sound === 'boolean') L.sound = old.sound; }
  if (!Array.isArray(L.mhide)) L.mhide = [];
}

/* ---------- the person's own files ----------
   Each part of the app is a slot: a piece ("wk"), a mark ("m-Best"), an icon ("i-gear"), the board, a font…
   Files are kept in the browser's database on this device and never uploaded. */
const own = new Map(); // slot -> { url, name, buf }
const db = (mode, run) => new Promise((ok, no) => {
  const o = indexedDB.open('brilliancy-files', 1); o.onerror = () => no(o.error); o.onupgradeneeded = () => o.result.createObjectStore('files');
  o.onsuccess = () => { const t = o.result.transaction('files', mode), q = run(t.objectStore('files')); t.oncomplete = () => { o.result.close(); ok(q && q.result); }; t.onerror = t.onabort = () => { o.result.close(); no(t.error); }; };
});
const url = k => own.get(k)?.url;
async function hold(k, f) {
  if (k.startsWith('font')) { const face = new FontFace(k === 'font' ? 'OwnFont' : 'OwnCoachFont', f.buf); await face.load(); const was = own.get(k); if (was) document.fonts.delete(was.face); document.fonts.add(face); own.set(k, { ...f, face }); return; }
  const was = url(k); own.set(k, { ...f, url: URL.createObjectURL(new Blob([f.buf], { type: f.type })) }); if (was) setTimeout(() => URL.revokeObjectURL(was), 2000);
}
const loaded = db('readonly', s => s.getAllKeys()).then(async keys => {
  for (const k of keys || []) { try { await hold(k, await db('readonly', s => s.get(k))); } catch { /* unreadable file: the built-in one shows */ } }
  if (own.size) changed();
}).catch(() => {});
// Big photos are scaled down so the board stays quick. Throws if the file isn't a picture.
const LIMIT = k => (k === 'board' ? 1400 : k === 'background' ? 1800 : /^sq/.test(k) ? 400 : 320);
async function prepare(k, file) {
  if (k.startsWith('font')) return { name: file.name, type: 'font', buf: await file.arrayBuffer() };
  const svgFile = /\.svg$/i.test(file.name) || file.type === 'image/svg+xml', type = svgFile ? 'image/svg+xml' : file.type || 'image/png', u = URL.createObjectURL(new Blob([await file.arrayBuffer()], { type }));
  try {
    const im = new Image(); im.src = u; await im.decode();
    const w = im.naturalWidth, h = im.naturalHeight, m = LIMIT(k), big = Math.max(w, h) / m;
    if (svgFile || big <= 1) return { name: file.name, type, buf: await file.arrayBuffer() };
    const c = document.createElement('canvas'); c.width = Math.round(w / big); c.height = Math.round(h / big); const x = c.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(im, 0, 0, c.width, c.height);
    const b = await new Promise(ok => c.toBlob(ok, k === 'background' || k === 'board' ? 'image/jpeg' : 'image/png', .9)); return { name: file.name, type: b.type, buf: await b.arrayBuffer() };
  } finally { URL.revokeObjectURL(u); }
}
async function put(k, file) { await loaded; const f = await prepare(k, file); await hold(k, f); await db('readwrite', s => s.put(f, k)); used(k); }
function used(k) { if (k === 'font') L.font = 'own'; if (k === 'fontcoach') L.cfont = 'own'; if (k === 'coach') L.coach = 'own'; }
async function drop(keys) {
  for (const k of keys) { const o = own.get(k); if (!o) continue; if (o.face) document.fonts.delete(o.face); else URL.revokeObjectURL(o.url); own.delete(k); if (k === 'font') L.font = DEF.font; if (k === 'fontcoach') L.cfont = DEF.cfont; if (k === 'coach') L.coach = DEF.coach; }
  await db('readwrite', s => { let q; for (const k of keys) q = s.delete(k); return q; }); set({});
}
const pic = (u, cls) => `<svg class="${cls}" viewBox="0 0 24 24" aria-hidden="true"><image href="${u}" width="24" height="24" preserveAspectRatio="xMidYMid meet"/></svg>`;

/* ---------- colors ---------- */
const hex = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16));
const mix = (a, b, t) => { const A = hex(a), B = hex(b); return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * t).toString(16).padStart(2, '0')).join(''); };
const lum = c => { const [r, g, b] = hex(c).map(v => { v /= 255; return v <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; }); return .2126 * r + .7152 * g + .0722 * b; };
const SCHEMES = {
  classic: ['Classic', '#262421', '#81b64c'], walnut: ['Walnut', '#221d19', '#d4442c'], midnight: ['Midnight', '#1a2230', '#4d8fd6'], ink: ['Black', '#0d0d0d', '#81b64c'],
  plum: ['Plum', '#251f2e', '#a277d6'], forest: ['Forest', '#1b2622', '#3fae7f'], ember: ['Ember', '#2a2220', '#e88a2e'], light: ['Light', '#f4f2ee', '#5f9a35'], paper: ['Paper', '#f3e9d8', '#b5532f'],
};
const BOARDS = {
  green: ['Green', '#ebecd0', '#739552'], walnut: ['Walnut', '#f0d9b5', '#b58863'], sky: ['Sky', '#e9edf2', '#6394bd'], stone: ['Stone', '#dee3e6', '#8ca2ad'], slate: ['Slate', '#d9dbdf', '#6f7680'], plum: ['Plum', '#ece4f2', '#8a6aa8'],
  rose: ['Rose', '#f6e3e0', '#c27f7a'], sand: ['Sand', '#f4ead4', '#c8a86b'], forest: ['Forest', '#dfe7d3', '#4f7553'], night: ['Night', '#97a0b3', '#525c72'], mono: ['Mono', '#f4f4f4', '#a0a0a0'], cherry: ['Cherry', '#f3dcc8', '#a65446'],
};
const FONTS = {
  figtree: ['Figtree', 'Figtree,system-ui,sans-serif'], inter: ['Inter', 'Inter,system-ui,sans-serif'], system: ['System', '-apple-system,BlinkMacSystemFont,"SF Pro Text",system-ui,sans-serif'],
  rounded: ['Rounded', 'ui-rounded,"SF Pro Rounded","Arial Rounded MT Bold",Figtree,sans-serif'], serif: ['Serif', 'ui-serif,"New York",Georgia,serif'], mono: ['Mono', 'ui-monospace,"SF Mono",Menlo,monospace'],
};

/* ---------- pieces ----------
   F fill, S outline, D inner lines. "Classic" is by Colin M.L. Burnett, GPL-2+; the others are Brilliancy's own. */
const BURNETT = {
  wp: '<svg xmlns="http://www.w3.org/2000/svg" width="45" height="45"><path d="M22.5 9c-2.21 0-4 1.79-4 4 0 .89.29 1.71.78 2.38C17.33 16.5 16 18.59 16 21c0 2.03.94 3.84 2.41 5.03-3 1.06-7.41 5.55-7.41 13.47h23c0-7.92-4.41-12.41-7.41-13.47 1.47-1.19 2.41-3 2.41-5.03 0-2.41-1.33-4.5-3.28-5.62.49-.67.78-1.49.78-2.38 0-2.21-1.79-4-4-4z" fill="#fff" stroke="#000" stroke-width="1.5" stroke-linecap="round"/></svg>',
  wb: '<svg xmlns="http://www.w3.org/2000/svg" width="45" height="45"><g fill="none" fill-rule="evenodd" stroke="#000" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><g fill="#fff" stroke-linecap="butt"><path d="M9 36c3.39-.97 10.11.43 13.5-2 3.39 2.43 10.11 1.03 13.5 2 0 0 1.65.54 3 2-.68.97-1.65.99-3 .5-3.39-.97-10.11.46-13.5-1-3.39 1.46-10.11.03-13.5 1-1.354.49-2.323.47-3-.5 1.354-1.94 3-2 3-2z"/><path d="M15 32c2.5 2.5 12.5 2.5 15 0 .5-1.5 0-2 0-2 0-2.5-2.5-4-2.5-4 5.5-1.5 6-11.5-5-15.5-11 4-10.5 14-5 15.5 0 0-2.5 1.5-2.5 4 0 0-.5.5 0 2z"/><path d="M25 8a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0z"/></g><path d="M17.5 26h10M15 30h15m-7.5-14.5v5M20 18h5" stroke-linejoin="miter"/></g></svg>',
  wn: '<svg xmlns="http://www.w3.org/2000/svg" width="45" height="45"><g fill="none" fill-rule="evenodd" stroke="#000" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M22 10c10.5 1 16.5 8 16 29H15c0-9 10-6.5 8-21" fill="#fff"/><path d="M24 18c.38 2.91-5.55 7.37-8 9-3 2-2.82 4.34-5 4-1.042-.94 1.41-3.04 0-3-1 0 .19 1.23-1 2-1 0-4.003 1-4-4 0-2 6-12 6-12s1.89-1.9 2-3.5c-.73-.994-.5-2-.5-3 1-1 3 2.5 3 2.5h2s.78-1.992 2.5-3c1 0 1 3 1 3" fill="#fff"/><path d="M9.5 25.5a.5.5 0 1 1-1 0 .5.5 0 1 1 1 0zm5.433-9.75a.5 1.5 30 1 1-.866-.5.5 1.5 30 1 1 .866.5z" fill="#000"/></g></svg>',
  wr: '<svg xmlns="http://www.w3.org/2000/svg" width="45" height="45"><g fill="#fff" fill-rule="evenodd" stroke="#000" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M9 39h27v-3H9v3zm3-3v-4h21v4H12zm-1-22V9h4v2h5V9h5v2h5V9h4v5" stroke-linecap="butt"/><path d="M34 14l-3 3H14l-3-3"/><path d="M31 17v12.5H14V17" stroke-linecap="butt" stroke-linejoin="miter"/><path d="M31 29.5l1.5 2.5h-20l1.5-2.5"/><path d="M11 14h23" fill="none" stroke-linejoin="miter"/></g></svg>',
  wq: '<svg xmlns="http://www.w3.org/2000/svg" width="45" height="45"><g fill="#fff" fill-rule="evenodd" stroke="#000" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M8 12a2 2 0 1 1-4 0 2 2 0 1 1 4 0zm16.5-4.5a2 2 0 1 1-4 0 2 2 0 1 1 4 0zM41 12a2 2 0 1 1-4 0 2 2 0 1 1 4 0zM16 8.5a2 2 0 1 1-4 0 2 2 0 1 1 4 0zM33 9a2 2 0 1 1-4 0 2 2 0 1 1 4 0z"/><path d="M9 26c8.5-1.5 21-1.5 27 0l2-12-7 11V11l-5.5 13.5-3-15-3 15-5.5-14V25L7 14l2 12z" stroke-linecap="butt"/><path d="M9 26c0 2 1.5 2 2.5 4 1 1.5 1 1 .5 3.5-1.5 1-1.5 2.5-1.5 2.5-1.5 1.5.5 2.5.5 2.5 6.5 1 16.5 1 23 0 0 0 1.5-1 0-2.5 0 0 .5-1.5-1-2.5-.5-2.5-.5-2 .5-3.5 1-2 2.5-2 2.5-4-8.5-1.5-18.5-1.5-27 0z" stroke-linecap="butt"/><path d="M11.5 30c3.5-1 18.5-1 22 0M12 33.5c6-1 15-1 21 0" fill="none"/></g></svg>',
  wk: '<svg xmlns="http://www.w3.org/2000/svg" width="45" height="45"><g fill="none" fill-rule="evenodd" stroke="#000" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M22.5 11.63V6M20 8h5" stroke-linejoin="miter"/><path d="M22.5 25s4.5-7.5 3-10.5c0 0-1-2.5-3-2.5s-3 2.5-3 2.5c-1.5 3 3 10.5 3 10.5" fill="#fff" stroke-linecap="butt" stroke-linejoin="miter"/><path d="M11.5 37c5.5 3.5 15.5 3.5 21 0v-7s9-4.5 6-10.5c-4-6.5-13.5-3.5-16 4V27v-3.5c-3.5-7.5-13-10.5-16-4-3 6 5 10 5 10V37z" fill="#fff"/><path d="M11.5 30c5.5-3 15.5-3 21 0m-21 3.5c5.5-3 15.5-3 21 0m-21 3.5c5.5-3 15.5-3 21 0"/></g></svg>',
  bp: '<svg xmlns="http://www.w3.org/2000/svg" width="45" height="45"><path d="M22.5 9c-2.21 0-4 1.79-4 4 0 .89.29 1.71.78 2.38C17.33 16.5 16 18.59 16 21c0 2.03.94 3.84 2.41 5.03-3 1.06-7.41 5.55-7.41 13.47h23c0-7.92-4.41-12.41-7.41-13.47 1.47-1.19 2.41-3 2.41-5.03 0-2.41-1.33-4.5-3.28-5.62.49-.67.78-1.49.78-2.38 0-2.21-1.79-4-4-4z" stroke="#000" stroke-width="1.5" stroke-linecap="round"/></svg>',
  bb: '<svg xmlns="http://www.w3.org/2000/svg" width="45" height="45"><g fill="none" fill-rule="evenodd" stroke="#000" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><g fill="#000" stroke-linecap="butt"><path d="M9 36c3.39-.97 10.11.43 13.5-2 3.39 2.43 10.11 1.03 13.5 2 0 0 1.65.54 3 2-.68.97-1.65.99-3 .5-3.39-.97-10.11.46-13.5-1-3.39 1.46-10.11.03-13.5 1-1.354.49-2.323.47-3-.5 1.354-1.94 3-2 3-2z"/><path d="M15 32c2.5 2.5 12.5 2.5 15 0 .5-1.5 0-2 0-2 0-2.5-2.5-4-2.5-4 5.5-1.5 6-11.5-5-15.5-11 4-10.5 14-5 15.5 0 0-2.5 1.5-2.5 4 0 0-.5.5 0 2z"/><path d="M25 8a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0z"/></g><path d="M17.5 26h10M15 30h15m-7.5-14.5v5M20 18h5" stroke="#ececec" stroke-linejoin="miter"/></g></svg>',
  bn: '<svg xmlns="http://www.w3.org/2000/svg" width="45" height="45"><g fill="none" fill-rule="evenodd" stroke="#000" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M22 10c10.5 1 16.5 8 16 29H15c0-9 10-6.5 8-21" fill="#000"/><path d="M24 18c.38 2.91-5.55 7.37-8 9-3 2-2.82 4.34-5 4-1.042-.94 1.41-3.04 0-3-1 0 .19 1.23-1 2-1 0-4.003 1-4-4 0-2 6-12 6-12s1.89-1.9 2-3.5c-.73-.994-.5-2-.5-3 1-1 3 2.5 3 2.5h2s.78-1.992 2.5-3c1 0 1 3 1 3" fill="#000"/><path d="M9.5 25.5a.5.5 0 1 1-1 0 .5.5 0 1 1 1 0zm5.433-9.75a.5 1.5 30 1 1-.866-.5.5 1.5 30 1 1 .866.5z" fill="#ececec" stroke="#ececec"/><path d="M24.55 10.4l-.45 1.45.5.15c3.15 1 5.65 2.49 7.9 6.75S35.75 29.06 35.25 39l-.05.5h2.25l.05-.5c.5-10.06-.88-16.85-3.25-21.34-2.37-4.49-5.79-6.64-9.19-7.16l-.51-.1z" fill="#ececec" stroke="none"/></g></svg>',
  br: '<svg xmlns="http://www.w3.org/2000/svg" width="45" height="45"><g fill-rule="evenodd" stroke="#000" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M9 39h27v-3H9v3zm3.5-7l1.5-2.5h17l1.5 2.5h-20zm-.5 4v-4h21v4H12z" stroke-linecap="butt"/><path d="M14 29.5v-13h17v13H14z" stroke-linecap="butt" stroke-linejoin="miter"/><path d="M14 16.5L11 14h23l-3 2.5H14zM11 14V9h4v2h5V9h5v2h5V9h4v5H11z" stroke-linecap="butt"/><path d="M12 35.5h21m-20-4h19m-18-2h17m-17-13h17M11 14h23" fill="none" stroke="#ececec" stroke-width="1" stroke-linejoin="miter"/></g></svg>',
  bq: '<svg xmlns="http://www.w3.org/2000/svg" width="45" height="45"><g fill-rule="evenodd" stroke="#000" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><g stroke="none"><circle cx="6" cy="12" r="2.75"/><circle cx="14" cy="9" r="2.75"/><circle cx="22.5" cy="8" r="2.75"/><circle cx="31" cy="9" r="2.75"/><circle cx="39" cy="12" r="2.75"/></g><path d="M9 26c8.5-1.5 21-1.5 27 0l2.5-12.5L31 25l-.3-14.1-5.2 13.6-3-14.5-3 14.5-5.2-13.6L14 25 6.5 13.5 9 26z" stroke-linecap="butt"/><path d="M9 26c0 2 1.5 2 2.5 4 1 1.5 1 1 .5 3.5-1.5 1-1.5 2.5-1.5 2.5-1.5 1.5.5 2.5.5 2.5 6.5 1 16.5 1 23 0 0 0 1.5-1 0-2.5 0 0 .5-1.5-1-2.5-.5-2.5-.5-2 .5-3.5 1-2 2.5-2 2.5-4-8.5-1.5-18.5-1.5-27 0z" stroke-linecap="butt"/><path d="M11 38.5a35 35 1 0 0 23 0" fill="none" stroke-linecap="butt"/><path d="M11 29a35 35 1 0 1 23 0m-21.5 2.5h20m-21 3a35 35 1 0 0 22 0m-23 3a35 35 1 0 0 24 0" fill="none" stroke="#ececec"/></g></svg>',
  bk: '<svg xmlns="http://www.w3.org/2000/svg" width="45" height="45"><g fill="none" fill-rule="evenodd" stroke="#000" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M22.5 11.63V6" stroke-linejoin="miter"/><path d="M22.5 25s4.5-7.5 3-10.5c0 0-1-2.5-3-2.5s-3 2.5-3 2.5c-1.5 3 3 10.5 3 10.5" fill="#000" stroke-linecap="butt" stroke-linejoin="miter"/><path d="M11.5 37c5.5 3.5 15.5 3.5 21 0v-7s9-4.5 6-10.5c-4-6.5-13.5-3.5-16 4V27v-3.5c-3.5-7.5-13-10.5-16-4-3 6 5 10 5 10V37z" fill="#000"/><path d="M20 8h5" stroke-linejoin="miter"/><path d="M32 29.5s8.5-4 6.03-9.65C34.15 14 25 18 22.5 24.5l.01 2.1-.01-2.1C20 18 9.906 14 6.997 19.85c-2.497 5.65 4.853 9 4.853 9" stroke="#ececec"/><path d="M11.5 30c5.5-3 15.5-3 21 0m-21 3.5c5.5-3 15.5-3 21 0m-21 3.5c5.5-3 15.5-3 21 0" stroke="#ececec"/></g></svg>',
};
const MODERN = {
  p: '<path d="M17.3 20.5h10.4l-1.3 2.8c.2 5.4 2.6 8.8 6.3 11.5V39H12.3v-4.2c3.7-2.7 6.1-6.1 6.3-11.5z"/><circle cx="22.5" cy="14.2" r="6.3"/>',
  r: '<path d="M11.5 7.5h5.2v3.6h3.4V7.5h4.8v3.6h3.4V7.5h5.2v9l-3.3 3 1 12.5 3.3 2.7V39h-24v-4.3l3.3-2.7 1-12.5-3.3-3z"/><path d="M15.3 19.5h14.4M14.3 32h16.4" fill="none" stroke="D"/>',
  n: '<path d="M14.5 39c-.5-8.5 6.8-10.5 7.3-17.3-2.3 2.7-5.6 2.2-7.8 4.9-1.5 1.9-4.9 1.1-5.3-1.5-.3-2 1-3.3 1.9-5 2-3.7 2.2-7.5 6.2-9.6l.7-4.5 4.2 3C30 9.5 35.3 16.3 35.3 26c0 5-.6 9-1.3 13z"/><path d="M24.5 13.5c4 2 6 6.5 6 12.5 0 3-.2 5.5-.6 8.5" fill="none" stroke="D"/><circle cx="17.6" cy="16.6" r="1.1" fill="D" stroke="D" stroke-width=".6"/>',
  b: '<path d="M22.5 10.5c5.7 4.2 8.7 8.6 8.7 13.3 0 3-1.5 5-3.4 6.7l1.4 3.7 4.8 1.3V39H11v-3.5l4.8-1.3 1.4-3.7c-1.9-1.7-3.4-3.7-3.4-6.7 0-4.7 3-9.1 8.7-13.3z"/><circle cx="22.5" cy="8" r="2.7"/><path d="M25.2 15.8l-4 6.7M17.2 30.5h10.6" fill="none" stroke="D"/>',
  q: '<path d="M7.3 14.8l7 8.3 1-11.7 7.2 11.2 7.2-11.2 1 11.7 7-8.3-3.2 14.5-1.7 5.2 1.7 1.8V39h-24v-2.7l1.7-1.8-1.7-5.2z"/><circle cx="6.9" cy="13" r="2.3"/><circle cx="15.1" cy="9.7" r="2.3"/><circle cx="22.5" cy="20" r="0"/><circle cx="29.9" cy="9.7" r="2.3"/><circle cx="38.1" cy="13" r="2.3"/><path d="M11.8 29.5c7-1.6 14.4-1.6 21.4 0M13 34.3h19" fill="none" stroke="D"/>',
  k: '<path d="M20.8 4.5h3.4v2.8H27v3.3h-2.8v3.9h-3.4v-3.9H18V7.3h2.8z"/><path d="M22.5 17.5c4-5.7 15.7-4.3 15 4.2-.4 4.3-3.7 6.6-4.7 9.3l.2 3.3 1 2V39H11v-2.7l1-2 .2-3.3c-1-2.7-4.3-5-4.7-9.3-.7-8.5 11-9.9 15-4.2z"/><path d="M22.5 17.5V28M12.2 31c6.8-2 13.8-2 20.6 0M12 34.5h21" fill="none" stroke="D"/>',
};
const PSETS = { classic: 'Classic', modern: 'Modern', bold: 'Bold', token: 'Tokens' };
const PCOL = { classic: ['Black and white', '#ffffff', '#000000'], slate: ['Slate', '#f9f9f9', '#56524f'], wood: ['Wood', '#f1dcb8', '#5b3a24'], navy: ['Navy', '#f7f4ea', '#223a5e'], crimson: ['Crimson', '#fbf3ea', '#8c2b2b'], emerald: ['Emerald', '#f4f7ec', '#23513f'], gold: ['Gold', '#f3d27a', '#3a3340'] };
const cols = () => { const p = PCOL[L.pcol] || PCOL.classic; return { w: L.wf || p[1], b: L.bf || p[2] }; };
const NS = '<svg xmlns="http://www.w3.org/2000/svg" width="45" height="45" viewBox="0 0 45 45"';
// One piece's drawing in the given colors.
function body(set, c, t, F, S, D, w = 1.5) {
  if (set === 'classic') {
    const s = BURNETT[c + t].replace(/^<svg[^>]*>|<\/svg>$/g, '').replace(/fill="#ececec"/g, 'fill="@D"').replace(/stroke="#ececec"/g, 'stroke="@D"').replace(/fill="#(fff|000)"/g, (m, x) => (c === 'w' && x === '000' ? 'fill="@S"' : 'fill="@F"')).replace(/stroke="#000"/g, 'stroke="@S"').replace(/@F/g, F).replace(/@S/g, S).replace(/@D/g, D);
    return `<g fill="${F}">${w === 1.5 ? s : s.replace(/stroke-width="1.5"/g, `stroke-width="${w}"`)}</g>`;
  }
  const g = (sw, x = '') => `<g fill="${F}" stroke="${S}" stroke-width="${sw}" stroke-linejoin="round" stroke-linecap="round"${x}>${MODERN[t].replace(/"D"/g, `"${D}"`)}</g>`;
  if (set === 'bold') return g(w * 1.7).replace(/<path d="[^"]*" fill="none"[^>]*>/g, '');
  if (set === 'token') return `<circle cx="22.5" cy="22.5" r="18.5" fill="${F}" stroke="${S}" stroke-width="${w * 1.2}"/><g transform="translate(9.5 9) scale(.58)" fill="${D}" stroke="${D}" stroke-width="1.5" stroke-linejoin="round">${MODERN[t].replace(/<path d="[^"]*" fill="none"[^>]*>/g, '').replace(/"D"/g, `"${F}"`)}</g>`;
  return g(w);
}
const edge = (c, f) => { const dark = lum(f) < .18; return c === 'w' ? [mix(f, '#000000', dark ? .6 : f === '#ffffff' ? 1 : .78), mix(f, '#000000', .78)] : [mix(f, '#000000', f === '#000000' ? 0 : .5), lum(f) < .2 ? mix(f, '#ffffff', f === '#000000' ? .93 : .62) : mix(f, '#000000', .6)]; };
function piece(c, t, o = {}) {
  const set = o.set || L.pieces, F = o.fill || cols()[c], [S, D] = edge(c, F);
  return `${NS}>${body(PSETS[set] ? set : 'classic', c, t, F, S, D)}</svg>`;
}
const uri = s => `url("data:image/svg+xml,${encodeURIComponent(s)}")`;
// Small piece for the captured rows: the same drawing with a thin contrasting rim, so dark pieces read on dark screens.
function mini(c, t) {
  const F = cols()[c], [S, D] = edge(c, F), rim = c === 'b' ? (dark() ? '#8f8c88' : '#ffffff') : dark() ? '#1b1a18' : '#55514d', set = L.pieces === 'token' ? 'bold' : L.pieces;
  return `${NS}>${body(set, c, t, rim, rim, rim, 5)}${body(set, c, t, F, c === 'b' ? F : S, D)}</svg>`;
}
// The same pieces as small figures inside move text: solid or outlined, in the text's own color.
const fig = (t, solid) => {
  const set = L.pieces === 'classic' ? 'classic' : 'modern', c = solid ? 'b' : 'w';
  return `<svg class="fig" viewBox="4 4.5 37 37" aria-hidden="true" ${solid ? 'fill="currentColor"' : ''}>${body(set, c, t, solid ? 'currentColor' : 'none', 'currentColor', solid ? 'var(--fb)' : 'currentColor', solid ? 1.5 : 2.4)}</svg>`;
};

/* ---------- move marks ---------- */
const MPAL = {
  classic: ['Classic', { Brilliant: '#26c2a3', Great: '#749bbf', Tricky: '#7a66f4', Book: '#d5a47d', Best: '#81b64c', Excellent: '#81b64c', Good: '#95b776', Inaccuracy: '#f7c631', Mistake: '#ffa459', Miss: '#ff7769', Blunder: '#fa412d', Forced: '#96af8b' }],
  soft: ['Soft', { Brilliant: '#5bb8a8', Great: '#8aa6c1', Tricky: '#9a90d8', Book: '#b89a7c', Best: '#93b374', Excellent: '#a5bd7e', Good: '#9db091', Inaccuracy: '#e2c46a', Mistake: '#dfa06b', Miss: '#d98b80', Blunder: '#cf6a5e', Forced: '#a3b09c' }],
  vivid: ['Vivid', { Brilliant: '#00d1b2', Great: '#2f8dff', Tricky: '#8b46ff', Book: '#c9803a', Best: '#3fc43f', Excellent: '#62cf3a', Good: '#8fd05a', Inaccuracy: '#ffd000', Mistake: '#ff8a00', Miss: '#ff4f7b', Blunder: '#ff1f1f', Forced: '#7fa08a' }],
  clear: ['Color-blind friendly', { Brilliant: '#56b4e9', Great: '#0072b2', Tricky: '#cc79a7', Book: '#a8937a', Best: '#009e73', Excellent: '#2fae8b', Good: '#77bfa8', Inaccuracy: '#f0e442', Mistake: '#e69f00', Miss: '#e07b39', Blunder: '#c03d00', Forced: '#8f9a94' }],
};
const ALL = Object.keys(MPAL.classic[1]).filter(k => k !== 'Forced');
const FIXED = { Right: '#81b64c', Wrong: '#fa412d', Win: '#5d9b3a', Mate: '#fa412d', Resign: '#fa412d', Draw: '#8b8987' };
const color = k => FIXED[k] || L.mcol[k] || (MPAL[L.mpal] || MPAL.classic)[1][k] || '#8b8987';
const COLOR = {}; for (const k of [...ALL, 'Forced']) Object.defineProperty(COLOR, k, { enumerable: true, get: () => color(k) });
const glyph = (t, size = 12.5, y = 13.6) => `<text x="9" y="${y}" text-anchor="middle" font-family="Figtree,sans-serif" font-weight="900" font-size="${size}">${t}</text>`
const DRAW = {
  Brilliant: glyph('!!', 12.6), Great: glyph('!', 13), Tricky: glyph('!?', 11.6, 13.2), Inaccuracy: glyph('?!', 11.6, 13.2), Mistake: glyph('?', 12.8), Blunder: glyph('??', 11.4, 13.2),
  Best: '<path d="M9 3.2l1.75 3.75 4.1.5-3 2.85.76 4.05L9 12.35l-3.6 2 .75-4.05-3-2.85 4.1-.5z"/>',
  Excellent: '<path d="M4 8.2h2.1v5.6H4zM6.9 8.1C8.3 7 8.6 5.6 8.7 4c1.5-.1 2 1 1.7 3h2.7c.9 0 1.3.7 1.1 1.4l-1.2 4.4c-.2.7-.7 1-1.4 1H8.2l-1.3-.6z"/>',
  Good: '<path d="M7.6 13.6 3.7 9.8l1.6-1.6 2.3 2.2L12.7 5l1.6 1.6z"/>',
  Book: '<path d="M3.4 5.1c2-.7 3.7-.5 5.1.5v7.5c-1.5-1-3.2-1.1-5.1-.5zM14.6 5.1c-2-.700-3.7-.500-5.1.5v7.5c1.5-1 3.2-1.1 5.1-.5z"/>',
  Miss: '<path d="M5.7 4.2 9 7.5l3.3-3.3 1.5 1.5L10.5 9l3.3 3.3-1.5 1.5L9 10.5l-3.3 3.3-1.5-1.5L7.5 9 4.2 5.7z"/>',
  Forced: '<path d="M4 7.5h5.2V4.6L14.3 9l-5.1 4.4v-2.9H4z"/>',
  Right: '<path d="M7.6 13.6 3.7 9.8l1.6-1.6 2.3 2.2L12.7 5l1.6 1.6z"/>',
  Wrong: '<path d="M5.7 4.2 9 7.5l3.3-3.3 1.5 1.5L10.5 9l3.3 3.3-1.5 1.5L9 10.5l-3.3 3.3-1.5-1.5L7.5 9 4.2 5.7z"/>',
}

Object.assign(DRAW, {
  Win: '<path d="M3.7 12.3 3 6l3.4 2.7L9 4.2l2.6 4.5L15 6l-.7 6.3zM3.9 13.2h10.2v1.6H3.9z"/>', Mate: glyph('#', 11.5, 13), Draw: glyph('½', 11, 12.8),
  Resign: '<path d="M4.9 3.9h1.6v10.6H4.9zM7.2 4.2c2-1 3.5.9 6.3-.1v5.7c-2.8 1-4.3-.9-6.3.1z"/>',
});
const SHAPE = { circle: ['Circle', '<circle cx="9" cy="9" r="R"/>'], square: ['Square', null], hexagon: ['Hexagon', null], shield: ['Shield', null] };
const shape = (n, r) => {
  const k = r / 9, tr = `transform="translate(${9 - 9 * k} ${9 - 9 * k}) scale(${k})"`;
  return n === 'square' ? `<rect x="0" y="0" width="18" height="18" rx="4.8" ${tr}/>` : n === 'hexagon' ? `<path d="M7.9.5a2.2 2.2 0 0 1 2.2 0l5.9 3.4a2.2 2.2 0 0 1 1.1 1.9v6.4a2.2 2.2 0 0 1-1.1 1.9l-5.9 3.4a2.2 2.2 0 0 1-2.2 0L2 14.1a2.2 2.2 0 0 1-1.1-1.9V5.8A2.2 2.2 0 0 1 2 3.9z" ${tr}/>` : n === 'shield' ? `<path d="M9 0c2.6 1.3 5.2 1.9 8 2v7.2c0 4.2-3.2 7-8 8.8-4.8-1.8-8-4.6-8-8.8V2c2.8-.1 5.4-.7 8-2z" ${tr}/>` : `<circle cx="9" cy="9" r="${r}"/>`;
};
const mark = (k, cls = '') => {
  const c = color(k), d = DRAW[k]; if (!d) return ''; if (url('m-' + k)) return pic(url('m-' + k), 'mk ' + cls);
  const line = L.mstyle === 'outline', ink = line ? c : lum(c) > .62 ? '#312e2b' : '#fff';
  return `<svg class="mk ${cls}" viewBox="0 0 18 18" aria-hidden="true"><g fill="${c}">${shape(L.mshape, 9)}</g>${line ? `<g fill="#fff">${shape(L.mshape, 7.6)}</g>` : `<g opacity=".18" transform="translate(0 .7)">${d}</g>`}<g fill="${ink}"${line ? ' transform="translate(1.3 1.3) scale(.856)"' : ''}>${d}</g></svg>`;
};
const shows = k => !L.mhide.includes(k);

/* ---------- interface icons ---------- */
const svg = (d, vb = '0 0 24 24') => `<svg viewBox="${vb}" fill="currentColor" aria-hidden="true">${d}</svg>`;
// Eight even teeth around the exact middle, with room to spare on every side.
const GEAR = (() => {
  const P = (r, a) => `${(12 + r * Math.sin(a)).toFixed(2)} ${(12 - r * Math.cos(a)).toFixed(2)}`, n = 8, s = 2 * Math.PI / n; let d = '';
  for (let i = 0; i < n; i++) { const a = i * s; d += `${i ? 'L' : 'M'}${P(7.7, a - .27)}L${P(10.2, a - .19)}Q${P(10.6, a - .15)} ${P(10.6, a - .1)}L${P(10.6, a + .1)}Q${P(10.6, a + .15)} ${P(10.2, a + .19)}L${P(7.7, a + .27)}A7.7 7.7 0 0 1 ${P(7.7, a + s - .27)}`; }
  return `<path fill-rule="evenodd" d="${d}zM12 8.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7z"/>`;
})();
const IC = {
  back: svg('<path d="M10.6 4.2 3 12l7.6 7.8 2.3-2.3-3.8-3.9H21v-3.2H9.1l3.8-3.9z"/>'),
  close: svg('<path d="M5.6 3.6 12 10l6.4-6.4 2 2L14 12l6.4 6.4-2 2L12 14l-6.4 6.4-2-2L10 12 3.6 5.6z"/>'),
  lens: svg('<path fill-rule="evenodd" d="M10.5 1.5a9 9 0 0 1 7.2 14.4l4.3 4.3-2 2-4.4-4.3a9 9 0 1 1-5.1-16.4zm0 2.7a6.3 6.3 0 1 0 0 12.6 6.3 6.3 0 0 0 0-12.6z"/><path d="M10.5 6.2v4.3H6.2a4.3 4.3 0 0 1 4.3-4.3zM10.5 10.5h4.3a4.3 4.3 0 0 1-4.3 4.3z"/>'),
  gear: svg(GEAR),
  hand: svg('<path d="M9.3 6.7 14 3.2c.7-.5 1.5-.7 2.4-.7H22v7.3h-3.4c-1 0-1.8.3-2.5.9l-1.7 1.4c-.5.4-1.1.6-1.8.5L8.8 12c-1.6-.3-1.5-2.3 0-2.4l3.5-.2-.9-1.1-4.6 3.2c-1.3.8-2.7-.8-1.6-1.9zM8.7 13.3a2.2 2.2 0 0 1 1 3.9c.2 1.5 1.4 2.2 1.9 3.4.2.5.2.9.2 1.4H4.2c0-.500 0-.900.2-1.4.5-1.2 1.7-1.9 1.9-3.4a2.2 2.2 0 0 1 .900-3.9z"/>'),
  best: svg(`<path fill-rule="evenodd" d="M12 1.5a10.5 10.5 0 1 1 0 21 10.5 10.5 0 0 1 0-21zM12 5l2.05 4.5 4.9.6-3.6 3.4.9 4.85L12 15.95l-4.25 2.4.9-4.85-3.6-3.4 4.9-.6z"/>`),
  retry: svg('<path d="M3 3.5 4.9 6.7A10 10 0 1 1 2.6 15l3-.7A7 7 0 1 0 7.5 8.5l3 1.9L2 12.2z"/>'),
  hint: svg('<path d="M12 6a5.6 5.6 0 0 1 3.3 10.1c-.4.3-.6.7-.6 1.2v.4H9.3v-.4c0-.5-.2-.9-.6-1.2A5.6 5.6 0 0 1 12 6zM9.3 18.8h5.4v1.3H9.3zM10 21.2h4c-.3 1-1 1.5-2 1.5s-1.7-.5-2-1.5zM11.3 1h1.4v3h-1.4zM4.8 3.9l1-1 2.1 2.1-1 1zM16.1 5l2.1-2.1 1 1L17.1 6zM2 10.3h3v1.4H2zM19 10.3h3v1.4h-3z"/>'),
  left: svg('<path d="M15.3 3.2 18 5.8 11.7 12l6.3 6.2-2.7 2.6L6.5 12z"/>'),
  right: svg('<path d="M8.7 3.2 6 5.8l6.3 6.2L6 18.2l2.7 2.6L17.5 12z"/>'),
  first: svg('<path d="M4 4h3v16H4zM17.3 4 20 6.6 14.5 12l5.5 5.4-2.7 2.6L9.2 12z"/>'),
  last: svg('<path d="M17 4h3v16h-3zM6.7 4 4 6.6 9.5 12 4 17.4 6.7 20l8.1-8z"/>'),
  play: svg('<path d="M6 3.5 20 12 6 20.5z"/>'), pause: svg('<path d="M5 4h5v16H5zM14 4h5v16h-5z"/>'),
  down: svg('<path d="M3.2 8.7 5.8 6l6.2 6.3L18.2 6l2.6 2.7L12 17.5z"/>'),
  menu: svg('<path d="M2 4h3v3H2zM7.5 4H22v3H7.5zM2 10.5h3v3H2zM7.5 10.5H22v3H7.5zM2 17h3v3H2zM7.5 17H22v3H7.5z"/>'),
  compass: svg('<path fill-rule="evenodd" d="M12 1.5a10.5 10.5 0 1 1 0 21 10.5 10.5 0 0 1 0-21zm0 2.3a8.2 8.2 0 1 0 0 16.4 8.2 8.2 0 0 0 0-16.4z"/><path fill-rule="evenodd" d="m17.3 6.7-3 7.6-7.6 3 3-7.6zM12 10.7a1.3 1.3 0 1 0 0 2.6 1.3 1.3 0 0 0 0-2.6z"/>'),
  share: svg('<path d="M18 2a3.6 3.6 0 1 1-2.7 6L9 11.2a3.6 3.6 0 0 1 0 1.7l6.3 3.2a3.6 3.6 0 1 1-1 2l-6.3-3.2a3.6 3.6 0 1 1 0-5.8l6.3-3.2A3.6 3.6 0 0 1 18 2z"/>'),
  flip: svg('<path d="M7 3 2 8l5 5V9.6h9V6.4H7zM17 11l5 5-5 5v-3.4H8v-3.2h9z"/>'),
  sound: svg('<path d="M2 8.5h4L12 3.5v17l-6-5H2zM14.5 7.5a6 6 0 0 1 0 9zM16.5 3.8a10 10 0 0 1 0 16.4l-1-1.7a8 8 0 0 0 0-13z"/>'),
  mute: svg('<path d="M2 8.5h4L12 3.5v17l-6-5H2zM14.2 9l1.4-1.4L18 10l2.4-2.4L21.8 9l-2.4 2.5 2.4 2.5-1.4 1.4L18 13l-2.4 2.4-1.4-1.4 2.4-2.5z"/>'),
  bot: svg('<path fill-rule="evenodd" d="M11 2h2v3h5a2.5 2.5 0 0 1 2.5 2.5V10H22v5h-1.5v2.5A2.5 2.5 0 0 1 18 20H6a2.5 2.5 0 0 1-2.5-2.5V15H2v-5h1.5V7.5A2.5 2.5 0 0 1 6 5h5zM8.5 9a1.7 1.7 0 1 0 0 3.4 1.7 1.7 0 0 0 0-3.4zm7 0a1.7 1.7 0 1 0 0 3.4 1.7 1.7 0 0 0 0-3.4zM8 15v1.8h8V15z"/>'),
  plus: svg('<path d="M10.2 3h3.6v7.2H21v3.6h-7.2V21h-3.6v-7.2H3v-3.6h7.2z"/>'),
  undo: svg('<path d="M9.5 3 2.5 9.5l7 6.5v-4h4a4 4 0 0 1 0 8H7v3h6.5a7 7 0 0 0 0-14h-4z"/>'),
  sort: svg('<path d="M12 2.5 18.5 9l-1.8 1.8L12 6.1l-4.7 4.7L5.5 9zM12 21.5 5.5 15l1.8-1.8 4.7 4.7 4.7-4.7 1.8 1.8z"/>'),
  key: svg('<path d="M10 4.2 17.8 12 10 19.8l-2.3-2.3 3.9-3.9H3v-3.2h8.6L7.7 6.5z"/>'),
  target: svg('<path fill-rule="evenodd" d="M12 1.5a10.5 10.5 0 1 1 0 21 10.5 10.5 0 0 1 0-21zm0 3a7.5 7.5 0 1 0 0 15 7.5 7.5 0 0 0 0-15zm0 3.2a4.3 4.3 0 1 1 0 8.6 4.3 4.3 0 0 1 0-8.6z"/>'),
}


Object.assign(IC, {
  bars: svg('<rect x="2.5" y="3.7" width="19" height="3.9" rx="1.2"/><rect x="2.5" y="10.05" width="19" height="3.9" rx="1.2"/><rect x="2.5" y="16.4" width="19" height="3.9" rx="1.2"/>'),
  flag: svg('<path d="M3.3 4.1 5.9 3.4 9 20.3l-2.7.5zM7 4.4c4.3-2.6 7.7 1.7 13 .2l1 9.8c-5 1.7-8.3-2.3-12.3-.1z"/>'),
  board: svg('<path fill-rule="evenodd" d="M4.5 2.5h15a2 2 0 0 1 2 2v15a2 2 0 0 1-2 2h-15a2 2 0 0 1-2-2v-15a2 2 0 0 1 2-2zM5 5v7h7V5zm7 7v7h7v-7z"/>'),
  brush: svg('<path d="M20.9 3.1c1.1 1.1 1 2.8 0 4l-7.8 8.4-4.6-4.6 8.4-7.8c1.2-1 2.9-1.1 4 0zM7.3 12.3l4.4 4.4c.3 3.6-3.7 5.6-9.2 4.3 1.6-1 1.6-2.3 1.7-4.2.1-2.2 1.2-4 3.1-4.5z"/>'),
  copy: svg('<path fill-rule="evenodd" d="M8 2h11a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-2v2a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h1V4a2 2 0 0 1 2-2zm1 4h6a2 2 0 0 1 2 2v7h1V5H9z"/>'),
  user: svg('<circle cx="12" cy="7.3" r="4.8"/><path d="M2.8 21.5c.3-5 3.9-7.7 9.2-7.7s8.9 2.7 9.2 7.7z"/>'),
});

const ICONS = { ...IC };
for (const k in ICONS) Object.defineProperty(IC, k, { enumerable: true, get: () => (url('i-' + k) ? pic(url('i-' + k), 'own') : ICONS[k]) });

/* ---------- coaches: Brilliancy's own characters ---------- */
const tone = s => mix(s, '#7a3f22', .24);
const bust = (c, back, face, hair, badge) =>
  `<svg viewBox="0 0 80 78" aria-hidden="true">${back}<path fill="${c.shirt}" d="M0 78v-4c0-9 8-12 27-18h26c19 6 27 9 27 18v4z"/><path fill="${tone(c.skin)}" d="M28 44h24v15c-4 7-20 7-24 0z"/>` +
  `<path fill="${tone(c.skin)}" d="M21 29c-4-1-4 9 1 10zM59 29c4-1 4 9-1 10z"/><path fill="${c.skin}" d="M22 20c0-13 36-13 36 0 1 16-1 33-18 33S21 36 22 20z"/>` +
  `<ellipse cx="33" cy="30" rx="3.3" ry="1.9" fill="#fff"/><ellipse cx="47" cy="30" rx="3.3" ry="1.9" fill="#fff"/><circle cx="33.3" cy="30" r="1.7" fill="#2d2622"/><circle cx="46.7" cy="30" r="1.7" fill="#2d2622"/>` +
  `<g stroke="${c.hair}" stroke-width="1.9" stroke-linecap="round" fill="none"><path d="M28.5 25.5q4-2.2 8 0M43.5 25.5q4-2.2 8 0"/></g><path d="M38.5 36q1.5 1.2 3 0" stroke="${tone(c.skin)}" stroke-width="1.6" fill="none" stroke-linecap="round"/>` +
  `${face}${c.glasses ? '<g fill="none" stroke="#4a4340" stroke-width="1.5"><circle cx="33" cy="30" r="5.3"/><circle cx="47" cy="30" r="5.3"/><path d="M38.3 29.5h3.4"/></g>' : ''}${hair}<path fill="${badge}" d="M40 66a2.6 2.6 0 0 1 1.6 4.7c.2 1.7 1.9 2.3 2.2 4.3v3h-7.6v-3c.3-2 2-2.6 2.2-4.3A2.6 2.6 0 0 1 40 66z"/></svg>`;
const smile = '<path d="M35 42q5 4 10 0" stroke="#a8504a" stroke-width="1.9" fill="none" stroke-linecap="round"/>', grin = '<path d="M34 41.5q6 5.8 12 0-6 1.1-12 0z" fill="#fff" stroke="#7c3535" stroke-width="1.3" stroke-linejoin="round"/>';
const COACHES = [
  { id: 'theo', name: 'Theo', note: 'Calm and clear', c: { skin: '#f0b796', hair: '#3f2d22', shirt: '#33506b' }, art: c => bust(c, `<path fill="${c.hair}" d="M21 27C17 14 23 4 36 2c5-3 14-1 18 4 6 3 7 12 5 21-2-2-2-7-4-11-3-4-6-4-9-4-6 2-13 1-18 1-4 3-4 9-7 14z"/>`, `<path fill="${c.hair}" opacity=".2" d="M22.5 34c2 7 5 8 9.5 5.5 5-2 11-2 16 0C52.5 42 56 41 57.5 34c0 11-5 19-17.5 19s-18-8-17.5-19z"/>${smile}`, '', '#81b64c') },
  { id: 'maya', name: 'Maya', note: 'Warm and encouraging', c: { skin: '#c98d63', hair: '#1f1a1c', shirt: '#7c3f58' }, art: c => bust(c, `<path fill="${c.hair}" d="M17 26c0-30 46-30 46 0 0 14 4 22 2 32-12 5-38 5-50 0-2-10 2-18 2-32z"/>`, grin, `<path fill="${c.hair}" d="M20 32C14 6 32 2 41 3c17 0 23 11 19 29-3-6-4-11-9-15-10 5-22 4-27 6-2 3-3 6-4 9z"/>`, '#f7c631') },
  { id: 'anders', name: 'Anders', note: 'Direct and precise', c: { skin: '#f3c5a5', hair: '#a56d2b', shirt: '#3d5a49', glasses: true }, art: c => bust(c, '', `<path fill="${c.hair}" d="M22 32c3 6 5 6 10 5 5-1.5 11-1.5 16 0 5 1 7 1 10-5 1 14-6 25-18 25S21 46 22 32z"/><path d="M35 43q5 3.5 10 0" stroke="#7a3f36" stroke-width="2" fill="none" stroke-linecap="round"/>`, `<path fill="${c.hair}" d="M20 24C18 5 32 2 43 3c14 0 19 9 17 21-3-4-3-7-7-9H29c-5 1-7 4-9 9z"/>`, '#26c2a3') },
  { id: 'iris', name: 'Iris', note: 'Playful and quick', c: { skin: '#8d5a3b', hair: '#2a1a16', shirt: '#d9a441' }, art: c => bust(c, '', grin, `<path fill="${c.hair}" d="M21 27c-1-9 2-15 8-17 7-3 15-3 22 0 6 2 9 8 8 17-3-4-5-8-9-9H30c-4 1-6 5-9 9z"/><circle cx="40" cy="6" r="8" fill="${c.hair}"/>`, '#749bbf') },
  { id: 'bolt', name: 'Bolt', note: 'A friendly machine', c: { skin: '#cfd6dd', hair: '#4d8fd6', shirt: '#4a5563' }, art: c => `<svg viewBox="0 0 80 78" aria-hidden="true"><path d="M40 11V4" stroke="${tone(c.skin)}" stroke-width="3" stroke-linecap="round"/><circle cx="40" cy="4.5" r="3.7" fill="${c.hair}"/><path fill="${c.shirt}" d="M6 78c0-11 8-17 21-18h26c13 1 21 7 21 18z"/><rect x="33" y="50" width="14" height="12" fill="${mix(c.skin, '#000000', .3)}"/><rect x="11" y="26" width="8" height="14" rx="3" fill="${c.hair}"/><rect x="61" y="26" width="8" height="14" rx="3" fill="${c.hair}"/><rect x="16" y="11" width="48" height="42" rx="13" fill="${c.skin}"/><rect x="22" y="20" width="36" height="20" rx="8" fill="#232a33"/><circle cx="32" cy="30" r="3.7" fill="${c.hair}"/><circle cx="48" cy="30" r="3.7" fill="${c.hair}"/>${c.glasses ? '<g fill="none" stroke="#fff" stroke-width="1.5"><circle cx="32" cy="30" r="6.2"/><circle cx="48" cy="30" r="6.2"/><path d="M38.2 30h3.6"/></g>' : ''}<path d="M33 46q7 3.5 14 0" stroke="#5b6672" stroke-width="2.2" fill="none" stroke-linecap="round"/><path fill="${c.hair}" d="M34 67h12v4H34z"/></svg>` },
  { id: 'miso', name: 'Miso', note: 'Curious and patient', c: { skin: '#e9a65b', hair: '#8a4f24', shirt: '#5d7f78' }, art: c => `<svg viewBox="0 0 80 78" aria-hidden="true"><path fill="${c.shirt}" d="M12 78c0-12 10-18 28-18s28 6 28 18z"/><path fill="${c.skin}" d="M14 34C12 20 14 9 17 5c5 1 11 5 14 9 6-1.5 12-1.5 18 0 3-4 9-8 14-9 3 4 5 15 3 29 0 17-11 27-26 27S14 51 14 34z"/><path fill="#e79a94" d="M18.5 20c0-4 .3-7 1.2-9 3 1.3 5 3 6.5 5zM61.5 20c0-4-.3-7-1.2-9-3 1.3-5 3-6.5 5z"/><path fill="${c.hair}" d="M37.5 13.5h5L40 25zM30 14.5l4-.7-1 8zM50 14.5l-4-.7 1 8zM14 36l9 1.5-8.5 2.5zM66 36l-9 1.5 8.5 2.5z"/><ellipse cx="40" cy="46" rx="11" ry="8.5" fill="#fff" opacity=".8"/><ellipse cx="29.5" cy="34" rx="4" ry="4.6" fill="#2d2622"/><ellipse cx="50.5" cy="34" rx="4" ry="4.6" fill="#2d2622"/><circle cx="31" cy="32.3" r="1.4" fill="#fff"/><circle cx="52" cy="32.3" r="1.4" fill="#fff"/>${c.glasses ? '<g fill="none" stroke="#4a4340" stroke-width="1.7"><circle cx="29.5" cy="34" r="7.3"/><circle cx="50.5" cy="34" r="7.3"/><path d="M36.8 33.5h6.4"/></g>' : ''}<path fill="#c96f68" d="M37.3 41.5h5.4L40 44.5z"/><path d="M40 44.5v2M40 46.5q-3 3.5-6 .8M40 46.5q3 3.5 6 .8" stroke="#6b3f36" stroke-width="1.5" fill="none" stroke-linecap="round"/><circle cx="40" cy="66" r="3.5" fill="#f7c631"/></svg>` },
];
const coachOf = id => COACHES.find(c => c.id === id) || COACHES[0];
const coach = (id = L.coach, mine = true) => {
  if (mine && id === 'own' && url('coach')) return `<svg viewBox="0 0 80 78" aria-hidden="true"><image href="${url('coach')}" width="80" height="78" preserveAspectRatio="xMidYMax meet"/></svg>`;
  const k = coachOf(id), c = { ...k.c }; if (mine) { for (const x of ['skin', 'hair', 'shirt']) if (L[x]) c[x] = L[x]; if (L.glasses) c.glasses = true; }
  return k.art(c);
};
const coachName = () => (L.coach === 'own' ? 'Your own' : coachOf(L.coach).name);

/* ---------- turning choices into the page's colors ---------- */
let bgNow = '#262421';
const dark = () => lum(bgNow) < .3;
function apply() {
  const s = SCHEMES[L.scheme] || SCHEMES.classic, bg = bgNow = L.bg || s[1], acc = L.acc || s[2], D = dark(), ink = L.ink || (D ? '#ffffff' : '#262421'), B = BOARDS[L.board] || BOARDS.green, up = t => mix(bg, ink, t), k = '#000000', w = '#ffffff';
  const bub = L.bubc || (L.bubble === 'dark' ? (D ? up(.13) : '#33302d') : L.bubble === 'tint' ? mix(acc, w, .84) : w), bt = L.bubt || (lum(bub) < .3 ? '#ffffff' : '#312e2b');
  const v = {
    bg: up(.035), bg0: D ? mix(bg, k, .13) : up(.045), bg2: up(.05), panel: bg, card: up(.065), hover: up(.09), raise: up(.143), field: D ? mix(bg, k, .13) : mix(bg, w, .65), line: up(D ? .135 : .16), lip: D ? mix(up(.143), k, .4) : mix(up(.143), k, .16),
    ink, t2: up(D ? .74 : .84), mute: up(D ? .56 : .7), dim: up(D ? .36 : .45), faint: D ? '#ffffff0a' : '#0000000a',
    acc, g: acc, g2: mix(acc, k, .2), gl: mix(acc, w, .26), gd: mix(acc, k, .44), on: lum(acc) > .55 ? '#23211f' : '#ffffff', err: D ? '#ff8f82' : '#b3261e',
    lt: L.lt || B[1], dk: L.dk || B[2], hl: L.hl + '80', hl2: L.hl + 'a6',
    bub, bubt: bt, bub1: mix(bub, bt, .065), bub2: mix(bub, bt, .4), bub3: mix(bub, bt, .62), fb: bg,
    sqlt: url('board') ? 'transparent' : url('sqlight') ? `url("${url('sqlight')}") center/cover` : L.lt || B[1], sqdk: url('board') ? 'transparent' : url('sqdark') ? `url("${url('sqdark')}") center/cover` : L.dk || B[2],
    bdimg: url('board') ? `url("${url('board')}") center/100% 100%` : 'none', bgimg: url('background') ? `url("${url('background')}") center/cover` : 'none', evw: L.evw, evb: L.evb, evwt: lum(L.evw) > .3 ? '#312e2b' : '#ffffff', evbt: lum(L.evb) > .3 ? '#312e2b' : '#ffffff',
    font: L.font === 'own' && own.has('font') ? 'OwnFont,Figtree,sans-serif' : (FONTS[L.font] || FONTS.figtree)[1], cfont: L.cfont === 'own' && own.has('fontcoach') ? 'OwnCoachFont,Figtree,sans-serif' : (FONTS[L.cfont] || FONTS.figtree)[1], cw: Math.max(40, Math.min(110, L.coachw)) + 'px', cs: { s: .93, m: 1, l: 1.12 }[L.csize] || 1,
    rad: { square: '3px', soft: '9px', round: '18px' }[L.corners] || '9px', rs: { square: '2px', soft: '6px', round: '12px' }[L.corners] || '6px',
  };
  const flat = L.buttons === 'flat';
  v.go = flat ? v.acc : `linear-gradient(${v.acc},${v.g2})`; v.goS = flat ? 'none' : `inset 0 1px 1px ${v.gl},inset 0 -2px 0 ${v.gd},0 1px 2px #0006`; v.secS = flat ? 'none' : `inset 0 -2px 0 ${v.lip}`;
  for (const c of 'wb') for (const t of 'kqrbnp') { const u = url(c + t); v[c + t] = u ? `url("${u}")` : uri(piece(c, t)); v['m' + c + t] = u ? v[c + t] : uri(mini(c, t)); }
  const r = document.documentElement; for (const x in v) r.style.setProperty('--' + x, v[x]);
  r.style.colorScheme = D ? 'dark' : 'light';
}
const ms = () => ({ off: 0, fast: 110, normal: 200, slow: 380 })[L.anim] ?? 200;
let keepT = 0;
function set(o) { Object.assign(L, o); clearTimeout(keepT); keepT = setTimeout(() => { try { localStorage.setItem(KEY, JSON.stringify(L)); } catch { /* storage full or off */ } }, 150); changed(); }
function changed() { apply(); dispatchEvent(new Event('look')); }
addEventListener('pagehide', () => { try { localStorage.setItem(KEY, JSON.stringify(L)); } catch { /* storage off */ } });
apply();

/* ---------- what each slot is called, and which files belong to it ---------- */
const PN = { k: 'King', q: 'Queen', r: 'Rook', b: 'Bishop', n: 'Knight', p: 'Pawn' };
const INAME = { bars: 'Options', flag: 'Resign', hint: 'Hint', undo: 'Undo', best: 'Review and Best', left: 'Back', right: 'Forward', lens: 'Analyze', gear: 'Settings', back: 'Leave', close: 'Close', flip: 'Flip', hand: 'Show', retry: 'Retry', board: 'Set up', brush: 'Customize', user: 'Player', plus: 'New', sound: 'Sound', target: 'Practice', share: 'Share', bot: 'Stockfish', copy: 'Copy', play: 'Play', pause: 'Pause', first: 'First move', last: 'Last move', menu: 'Menu', compass: 'Explore' };
const SLOTS = {};
for (const c of 'wb') for (const t of 'kqrbnp') SLOTS[c + t] = { tab: 'pieces', name: `${c === 'w' ? 'White' : 'Black'} ${PN[t].toLowerCase()}` };
Object.assign(SLOTS, { board: { tab: 'board', name: 'Whole board' }, sqlight: { tab: 'board', name: 'Light square' }, sqdark: { tab: 'board', name: 'Dark square' }, coach: { tab: 'coach', name: 'Coach' }, you: { tab: 'coach', name: 'You' }, engine: { tab: 'coach', name: 'Stockfish' }, background: { tab: 'colors', name: 'Background picture' }, font: { tab: 'text', name: 'App font' }, fontcoach: { tab: 'text', name: "Coach's font" } });
for (const k of [...ALL, 'Forced', 'Right', 'Wrong', 'Win', 'Mate', 'Resign', 'Draw']) SLOTS['m-' + k] = { tab: 'marks', name: { Right: 'Correct', Wrong: 'Incorrect', Win: 'Winner', Mate: 'Checkmate', Resign: 'Resigned' }[k] || k };
for (const k in INAME) SLOTS['i-' + k] = { tab: 'icons', name: INAME[k] };
const SOUND = /\.(mp3|wav|ogg|oga|opus|m4a|aac|flac|webm)$/i, FONT = /\.(woff2?|ttf|otf)$/i, PICTURE = /\.(png|jpe?g|webp|svg|gif|avif|bmp|heic)$/i;
const kindOf = f => (SOUND.test(f.name) || /^audio\//.test(f.type) ? 'sound' : FONT.test(f.name) || /font/.test(f.type || '') ? 'font' : PICTURE.test(f.name) || /^image\//.test(f.type) ? 'picture' : /\.zip$/i.test(f.name) || /zip/.test(f.type || '') ? 'zip' : '');
const MARKW = [['Brilliant', 'brilliant|brilliancy'], ['Great', 'great|greatfind|critical'], ['Tricky', 'tricky|interesting'], ['Book', 'book|theory|opening'], ['Best', 'best|bestmove'], ['Excellent', 'excellent'], ['Inaccuracy', 'inaccuracy|inaccurate|dubious'], ['Mistake', 'mistake'], ['Blunder', 'blunder'], ['Miss', 'miss|missed|missedwin'], ['Forced', 'forced|only|onlymove'], ['Wrong', 'incorrect|wrong'], ['Right', 'correct|right'], ['Win', 'winner|win|won|crown'], ['Mate', 'checkmate|mate'], ['Resign', 'resign|resigned|resignation'], ['Draw', 'draw|drawn'], ['Good', 'good|okay']];
const ICONW = [['bars', 'options|hamburger'], ['flag', 'flag'], ['hint', 'hint|bulb|lightbulb'], ['undo', 'undo|takeback'], ['left', 'left|previous|prev|chevronleft'], ['right', 'forward|next|chevronright'], ['back', 'back|leave|arrowleft'], ['lens', 'lens|analyze|analysis|analyse|magnifier|search'], ['gear', 'gear|settings|cog'], ['close', 'close|exit'], ['flip', 'flip|rotate'], ['hand', 'show|hand'], ['retry', 'retry|again|reload'], ['board', 'setup|editor'], ['brush', 'customize|brush|theme'], ['plus', 'plus|new|add'], ['sound', 'sound|speaker|volume'], ['target', 'target|practice'], ['share', 'share'], ['copy', 'copy'], ['play', 'play'], ['pause', 'pause'], ['first', 'first|start'], ['last', 'last|end'], ['menu', 'menu|list'], ['compass', 'compass|explore|explorer'], ['best', 'star|review'], ['user', 'user|person'], ['bot', 'bot|robot']];
/* Works out where a picture or font belongs from its name and its folder. '' when it can't tell. */
function guess(path, kind, tab) {
  const parts = path.split('/'), raw = parts.pop().replace(/\.\w+$/, ''), dir = parts.join(' ').toLowerCase(), split = x => x.replace(/([a-z])([A-Z])/g, '$1 $2').toLowerCase().split(/[^a-z]+/).filter(Boolean);
  const T = split(raw), D = split(parts.join(' ')), all = T.join(''), has = (list, src = T) => list.split('|').some(w => src.includes(w) || (src === T && w.length > 3 && all === w));
  if (kind === 'font') return tab === 'coach' || has('coach|bubble|avatar|speech') ? 'fontcoach' : 'font';
  if (has('background|bg|wallpaper|backdrop')) return 'background';
  // pieces: wK, white-king, king_w, KingWhite, Chess_klt45, white/king, or K and k the way a FEN writes them
  if (tab !== 'marks' && tab !== 'icons') {
    let m = raw.match(/(?:^|[^a-z])([kqrbnp])([ld])t?\d*$/i); if (m) return (m[2].toLowerCase() === 'l' ? 'w' : 'b') + m[1].toLowerCase();
    m = raw.match(/(?:^|[^a-z])(w|b|l|d)[-_ ]?([kqrbnp])(?:$|[^a-z])/i); if (m && !/icon/.test(dir)) return (/[wl]/i.test(m[1]) ? 'w' : 'b') + m[2].toLowerCase();
    const word = { king: 'k', queen: 'q', rook: 'r', castle: 'r', tower: 'r', bishop: 'b', knight: 'n', horse: 'n', pawn: 'p' }, pc = Object.keys(word).find(w => T.includes(w) || new RegExp(`^(white|black|light|dark|w|b)?${w}(white|black|light|dark|w|b)?\\d*$`).test(all));
    const side = src => (has('white|light|w', src) || /^(white|light)/.test(src.join('')) ? 'w' : has('black|dark|b', src) || /^(black|dark)/.test(src.join('')) ? 'b' : '');
    if (pc) { const c = side(T) || (/(white|light|w)$/.test(all.replace(pc, '|').split('|')[1]) ? 'w' : /(black|dark|b)$/.test(all.replace(pc, '|').split('|')[1]) ? 'b' : '') || (/^(w|white|light)/.test(all) ? 'w' : /^(b(?!ishop)|black|dark)/.test(all) ? 'b' : '') || side(D.slice(-1)); if (c) return c + word[pc]; return ''; }
    if (/^[kqrbnp]$/i.test(raw)) return (side(D.slice(-1)) || (raw === raw.toUpperCase() ? 'w' : 'b')) + raw.toLowerCase();
  }
  const board = has('board|chessboard|brett') || /board/.test(all) || D.slice(-1).some(w => /^boards?$/.test(w));
  if (/square|field|tile/.test(all) || tab === 'board' || board) { if (has('light|white') && !/board/.test(all)) return 'sqlight'; if (has('dark|black') && !/board/.test(all)) return 'sqdark'; if (board || tab === 'board') return 'board'; }
  const icon = tab === 'icons' || /icon|interface|button/.test(dir + all), it = T.filter(w => !/^(icon|icons|btn|button)$/.test(w));
  const ik = () => { const h = ICONW.find(([, w]) => has(w, it) || w.split('|').includes(it.join(''))); return h ? 'i-' + h[0] : ''; };
  if (icon && ik()) return ik();
  if (has('stockfish|opponent|engine|computer|bot')) return 'engine';
  if (has('you|me|profile|player|self')) return 'you';
  if (has('coach|avatar|trainer|teacher|mentor')) return 'coach';
  const h = MARKW.find(([, w]) => has(w) || w.split('|').some(x => x.length > 4 && all.startsWith(x))); if (h) return 'm-' + h[0];
  if (tab === 'coach') return 'coach'; if (tab === 'colors') return 'background';
  return ik();
}
async function unzip(buf) {
  const v = new DataView(buf); let e = buf.byteLength - 22; while (e >= 0 && v.getUint32(e, true) !== 0x06054b50) e--;
  if (e < 0) throw new Error('zip');
  const out = []; let p = v.getUint32(e + 16, true), total = 0;
  for (let i = v.getUint16(e + 10, true); i > 0 && v.getUint32(p, true) === 0x02014b50; i--) {
    const how = v.getUint16(p + 10, true), size = v.getUint32(p + 20, true), nl = v.getUint16(p + 28, true), at = v.getUint32(p + 42, true), name = new TextDecoder().decode(new Uint8Array(buf, p + 46, nl)); p += 46 + nl + v.getUint16(p + 30, true) + v.getUint16(p + 32, true);
    if (/\/$|__MACOSX|(^|\/)\./.test(name) || !kindOf({ name, type: '' }) || (total += size) > 1.5e8) continue;
    const from = at + 30 + v.getUint16(at + 26, true) + v.getUint16(at + 28, true), raw = buf.slice(from, from + size);
    const data = how === 0 ? raw : await new Response(new Blob([raw]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).arrayBuffer();
    out.push({ path: name, file: new File([data], name.split('/').pop(), { type: /\.svg$/i.test(name) ? 'image/svg+xml' : '' }) });
  }
  return out;
}
// Zips are opened; everything else passes through with the folder it came from, if known.
async function spread(files) { const out = []; for (const f of files) { if (kindOf(f) === 'zip') { try { out.push(...await unzip(await f.arrayBuffer())); } catch { out.push({ path: f.name, file: f, bad: true }); } } else out.push({ path: f.webkitRelativePath || f.name, file: f }); } return out; }
/* One picture holding all twelve pieces, six across and two down: white on top, king to pawn. */
async function sheetOf(file) {
  const u = URL.createObjectURL(file); try {
    const im = new Image(); im.src = u; await im.decode(); const w = im.naturalWidth, h = im.naturalHeight; if (Math.abs(w / h - 3) > .12) return null;
    const q = h / 2, out = [], n = Math.min(320, Math.round(q)); for (let y = 0; y < 2; y++) for (let x = 0; x < 6; x++) { const c = document.createElement('canvas'); c.width = c.height = n; c.getContext('2d').drawImage(im, x * w / 6, y * q, w / 6, q, 0, 0, n, n); const b = await new Promise(ok => c.toBlob(ok, 'image/png')); out.push(['wb'[y] + 'kqbnrp'[x], new File([b], file.name, { type: 'image/png' })]); } return out;
  } catch { return null; } finally { URL.revokeObjectURL(u); }
}
window.Look = { own, url, put, drop, guess, spread, sheetOf, kindOf, SLOTS, INAME, loaded, changed, L, DEF, set, mark, shows, color, COLOR, ALL, fig, piece, IC, coach, coachName, ms, dark, SCHEMES, BOARDS, FONTS, PSETS, PCOL, MPAL, SHAPE, COACHES, coachOf, coachArt: id => coach(id, false), mix, cols };
})();
