/* Customize: every picture, font, sound and color in the app, replaceable with the person's own files.
   Whole sets are sorted by file name; any single part can also be picked by hand. */
(() => {
'use strict';
const { L, DEF, IC, SLOTS } = Look;
const TABS = [['pieces', 'Pieces'], ['board', 'Board'], ['marks', 'Move marks'], ['coach', 'Avatars'], ['colors', 'Colors'], ['text', 'Fonts'], ['icons', 'Icons'], ['sounds', 'Sounds']];
const CSS = `
:host{all:initial}*{box-sizing:border-box;margin:0}
.p{position:fixed;inset:0;z-index:400;display:flex;flex-direction:column;background:var(--bg);color:var(--ink);font:500 15px/1.35 var(--font);padding:env(safe-area-inset-top) env(safe-area-inset-right) 0 env(safe-area-inset-left);animation:in .28s cubic-bezier(.2,.8,.2,1);-webkit-tap-highlight-color:transparent;-webkit-user-select:none;user-select:none}
.p.bye{animation:out .2s ease-in forwards}@keyframes in{from{transform:translateX(100%)}}@keyframes out{to{transform:translateX(100%)}}@keyframes fade{from{opacity:0}}
button,select,input{font:inherit;color:inherit}button{background:none;border:0;padding:0;cursor:pointer}:focus-visible{outline:2px solid var(--acc);outline-offset:2px}
header{flex:none;height:48px;display:grid;grid-template-columns:104px 1fr 104px;align-items:center;max-width:720px;width:100%;margin:0 auto}
h1{font:800 21px/1 var(--font);text-align:center}header button{width:52px;height:48px;display:grid;place-items:center;color:var(--t2)}header svg{width:22px;height:22px}header button:last-child{justify-self:end;width:auto;padding:0 16px;font-weight:600;color:var(--mute)}
.pv{flex:none;max-width:720px;width:100%;margin:0 auto;padding:4px 16px 12px;display:grid;grid-template-columns:148px minmax(0,1fr);gap:14px}
.bd{display:grid;grid-template-columns:repeat(4,1fr);background:var(--bdimg);background-size:200% 200%!important;background-position:100% 0!important;position:relative;align-self:end;border-radius:4px}.sq{aspect-ratio:1;background:var(--sqlt);position:relative}.sq.d{background:var(--sqdk)}.sq.h:after{content:"";position:absolute;inset:0;background:var(--hl)}
.sq i{position:absolute;inset:0;z-index:1;background-position:center;background-size:contain;background-repeat:no-repeat}.sq .mk{position:absolute;z-index:2;right:-8px;top:-8px;width:18px;height:18px}
.co{display:flex;flex-direction:column;justify-content:flex-end;gap:6px;min-width:0;height:148px}.co>div:first-child{background:var(--bub);color:var(--bubt);font:500 calc(14px*var(--cs))/1.3 var(--cfont);border-radius:max(var(--rad),6px);padding:10px 12px}.co b{display:flex;gap:6px;align-items:center;font-weight:700;margin-bottom:4px}.co .mk{width:19px;height:19px;flex:none}.fc{width:62px;height:60px}.fc svg{width:100%;height:100%;overflow:visible}
nav{flex:none;overflow-x:auto;scrollbar-width:none;display:flex;gap:6px;padding:0 16px 10px;max-width:720px;width:100%;margin:0 auto}nav::-webkit-scrollbar{display:none}nav button{flex:none;height:38px;padding:0 14px;border-radius:var(--rs);background:var(--card);color:var(--t2);font-weight:600}nav button[aria-selected=true]{background:var(--ink);color:var(--bg)}
main{flex:1;min-height:0;overflow-y:auto;overscroll-behavior:contain;padding:14px 16px calc(28px + env(safe-area-inset-bottom));border-top:1px solid var(--line)}main{scrollbar-width:none}main::-webkit-scrollbar{display:none}main>div{max-width:688px;margin:0 auto;display:grid;gap:18px}
.go,.sec{position:relative;display:flex;align-items:center;justify-content:center;gap:9px;min-height:50px;border-radius:var(--rad);font:700 17px/1.1 var(--font);background:var(--go);color:var(--on);box-shadow:var(--goS);width:100%;cursor:pointer}.sec{background:var(--raise);color:var(--ink);box-shadow:var(--secS);font-size:15px;min-height:44px}.go svg,.sec svg{width:18px;height:18px}
label input[type=file]{position:absolute;inset:0;opacity:0;width:100%;height:100%;cursor:pointer;font-size:0}label:focus-within{outline:2px solid var(--acc);outline-offset:2px}
.n{color:var(--mute);font-size:13.5px;line-height:1.4}h2{font:700 15px/1.2 var(--font);color:var(--ink);margin-bottom:9px}
.g{display:grid;grid-template-columns:repeat(auto-fill,minmax(76px,1fr));gap:8px}.g.six{grid-template-columns:repeat(6,1fr);gap:5px}.g.big{grid-template-columns:repeat(3,1fr)}
.s{position:relative;display:grid;justify-items:center;align-content:start;gap:5px;text-align:center;background:var(--card);border-radius:var(--rs);padding:8px 4px;font-size:12px;line-height:1.2;color:var(--t2);border:2px solid transparent;cursor:pointer;min-width:0}.s.own{border-color:var(--acc)}.s>i,.s>.t{width:44px;height:44px;display:grid;place-items:center;background-position:center;background-size:contain;background-repeat:no-repeat}.six .s{padding:5px 1px;font-size:11px}.six .s>i{width:100%;max-width:52px;height:auto;aspect-ratio:1}.s svg{width:30px;height:30px}.s .wide svg{width:44px;height:44px}
.s .x{position:absolute;right:-6px;top:-6px;width:26px;height:26px;border-radius:50%;background:var(--raise);display:grid;place-items:center;z-index:2;border:2px solid var(--bg)}.s .x svg{width:9px;height:9px}
.c{display:flex;flex-wrap:wrap;gap:8px}.c button{min-height:42px;padding:0 13px;border-radius:var(--rs);background:var(--card);font-weight:600;color:var(--t2);display:flex;align-items:center;gap:8px;border:2px solid transparent}.c button[aria-pressed=true]{border-color:var(--acc);color:var(--ink)}.sw{width:22px;height:22px;border-radius:5px;display:flex;overflow:hidden;box-shadow:0 0 0 1px #8886}.sw i{flex:1}
.r{display:flex;align-items:center;justify-content:space-between;gap:12px;min-height:50px;font-weight:600;color:var(--t2);width:100%;text-align:left}.r+.r{border-top:1px solid var(--line)}.r>span:not(.tg){flex:1;text-align:left}.r .mk{width:24px;height:24px}
.ex{display:flex;align-items:flex-end;gap:14px;min-height:108px}.ex>span{flex:none;width:var(--cw)}.ex svg{display:block;width:var(--cw);height:calc(var(--cw)*.968);overflow:visible}.ex p{flex:1;background:var(--bub);color:var(--bubt);font:500 calc(15px*var(--cs))/1.3 var(--cfont);border-radius:max(var(--rad),6px);padding:12px 14px}
input[type=range]{-webkit-appearance:none;appearance:none;flex:1;min-width:0;height:44px;margin:0;background:none;cursor:pointer}input[type=range]::-webkit-slider-runnable-track{height:6px;border-radius:3px;background:linear-gradient(90deg,var(--acc) var(--p),var(--raise) 0)}input[type=range]::-webkit-slider-thumb{-webkit-appearance:none;width:26px;height:26px;margin-top:-10px;border-radius:50%;background:#fff;box-shadow:0 1px 4px #0007}input[type=range]::-moz-range-track{height:6px;border-radius:3px;background:linear-gradient(90deg,var(--acc) var(--p),var(--raise) 0)}input[type=range]::-moz-range-thumb{width:26px;height:26px;border:0;border-radius:50%;background:#fff;box-shadow:0 1px 4px #0007}
input[type=color]{width:52px;height:34px;border:0;border-radius:8px;padding:0;background:none;cursor:pointer}input[type=color]::-webkit-color-swatch-wrapper{padding:0}input[type=color]::-webkit-color-swatch{border:1px solid #8888;border-radius:8px}input[type=color]::-moz-color-swatch{border:1px solid #8888;border-radius:8px}.rs{color:var(--mute);font-size:13px;padding:8px 4px}
.tg{width:51px;height:31px;border-radius:16px;background:var(--raise);flex:none;position:relative;transition:background .2s}.tg:after{content:"";position:absolute;left:2px;top:2px;width:27px;height:27px;border-radius:50%;background:#fff;box-shadow:0 2px 4px #0005;transition:transform .2s}[aria-checked=true] .tg{background:var(--acc)}[aria-checked=true] .tg:after{transform:translateX(20px)}
.sh{position:absolute;inset:0;background:var(--bg);z-index:5;display:flex;flex-direction:column;padding-top:env(safe-area-inset-top);animation:fade .18s}.sh main{border:0}.u{display:grid;grid-template-columns:52px 1fr;gap:12px;align-items:center;padding:10px 0;border-bottom:1px solid var(--line)}.u>i{width:52px;height:52px;border-radius:6px;background:var(--card) center/contain no-repeat;display:grid;place-items:center}.u>i svg{width:22px;height:22px;color:var(--mute)}.u small{display:block;color:var(--mute);font-size:13px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.u>div{min-width:0;display:grid;gap:6px}.u select{width:100%;height:40px;border-radius:var(--rs);border:1px solid var(--line);background:var(--field);padding:0 10px;font-size:16px}
.to{position:absolute;left:50%;bottom:calc(34px + env(safe-area-inset-bottom));transform:translateX(-50%);z-index:9;background:var(--ink);color:var(--bg);border-radius:var(--rs);padding:11px 16px;font-weight:600;font-size:14px;box-shadow:0 4px 16px #0006;animation:fade .2s;max-width:88%;text-align:center}
@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}`;
let host = null, root, tab = 'pieces', left = [], onDone = null;
const $ = s => root.querySelector(s), esc = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const file = (k, multi) => `<input type="file" data-f="${k}" ${multi ? 'multiple' : ''} aria-label="Choose a file">`;
const drawn = (c, t, set, o = {}) => `url("data:image/svg+xml,${encodeURIComponent(Look.piece(c, t, { set, ...o }))}")`;
function thumb(k) {
  const o = Look.url(k);
  if (/^[wb][kqrbnp]$/.test(k)) return `<i style="background-image:var(--${k})"></i>`;
  if (k === 'coach') return `<span class="t wide">${Look.coach()}</span>`;
  if (o) return `<i style='background-image:url("${o}")'></i>`;
  if (k.startsWith('m-')) return `<span class="t">${Look.mark(k.slice(2))}</span>`; if (k.startsWith('i-')) return `<span class="t">${IC[k.slice(2)]}</span>`;
  if (k === 'sqlight' || k === 'sqdark') return `<i style="background:var(--${k === 'sqlight' ? 'lt' : 'dk'})"></i>`;
  if (k === 'board') return '<i style="background:conic-gradient(var(--lt) 25%,var(--dk) 0 50%,var(--lt) 0 75%,var(--dk) 0) 0 0/22px 22px"></i>';
  if (k === 'you' || k === 'engine') return `<span class="t">${k === 'you' ? IC.user : IC.bot}</span>`;
  if (k.startsWith('font')) return `<span class="t" style="font:700 26px/1 var(--${k === 'font' ? 'font' : 'cfont'})">Aa</span>`;
  return `<span class="t">${IC.plus}</span>`;
}
const slot = (k, name = SLOTS[k].name) => { const mine = Look.own.has(k); return `<label class="s ${mine ? 'own' : ''}">${thumb(k)}<span>${name}</span>${file(k)}${mine ? `<button class="x" data-x="${k}" aria-label="Remove your ${esc(name)}">${IC.close}</button>` : ''}</label>`; };
const grid = (ks, cls = '', names) => `<div class="g ${cls}">${ks.map((k, i) => slot(k, names && names[i])).join('')}</div>`;
const of = t => Object.keys(SLOTS).filter(k => SLOTS[k].tab === t);
const chips = (key, o, art) => `<div class="c">${Object.entries(o).map(([k, v]) => `<button data-k="${key}" data-v="${k}" aria-pressed="${L[key] === k}">${art ? art(k, v) : ''}${Array.isArray(v) ? v[0] : v}</button>`).join('')}</div>`;
const sec = (t, h) => `<section><h2>${t}</h2>${h}</section>`;
const toggle = (k, l) => `<button class="r" role="switch" aria-checked="${L[k]}" data-t="${k}"><span>${l}</span><span class="tg"></span></button>`;
const live = n => getComputedStyle(document.documentElement).getPropertyValue('--' + n).trim();
const colour = (k, l, now) => `<div class="r"><span>${l}</span>${L[k] !== DEF[k] ? `<button class="rs" data-r="${k}">Reset</button>` : ''}<input type="color" data-c="${k}" value="${(L[k] || now).slice(0, 7)}" aria-label="${l}"></div>`;
const add = (t, what) => `<div><label class="go">${IC.plus}${t}${file('*', true)}</label><p class="n" style="margin-top:9px">${what}</p></div>`;
const clear = t => (of(t).some(k => Look.own.has(k)) ? `<button class="sec" data-clear="${t}">Remove my ${{ pieces: 'pieces', board: 'board', marks: 'marks', coach: 'avatars', colors: 'background', text: 'fonts', icons: 'icons' }[t]}</button>` : '');
const two = (k, v) => `<span class="sw"><i style="background:${v[1]}"></i><i style="background:${v[2]}"></i></span>`;
const PAGE = {
  pieces: () => { const row = c => [...'kqrbnp'].map(t => c + t), n = ['King', 'Queen', 'Rook', 'Bishop', 'Knight', 'Pawn'];
    return add('Add a Piece Set', 'Choose all your piece pictures at once, or a .zip. They are matched by name (wK, black-queen, K…). Or tap one piece below to pick its file.') + sec('White', grid(row('w'), 'six', n)) + sec('Black', grid(row('b'), 'six', n)) + clear('pieces') +
      sec('Built-in sets', chips('pieces', Look.PSETS, k => `<span class="sw" style="width:30px;height:30px;box-shadow:none;background:${drawn('w', 'n', k).replace(/"/g, "'")} center/contain no-repeat"></span>`)) + sec('Colors for built-in sets', chips('pcol', Look.PCOL, two) + colour('wf', 'White pieces', Look.cols().w) + colour('bf', 'Black pieces', Look.cols().b)); },
  board: () => add('Add Board Pictures', 'One picture of a whole board, or one each for the light and dark squares.') + grid(of('board'), 'big') + clear('board') + sec('Colors', chips('board', Look.BOARDS, two) + colour('lt', 'Light squares', live('lt')) + colour('dk', 'Dark squares', live('dk')) + colour('hl', 'Last move', L.hl) + colour('arrow', 'Best move arrow', L.arrow)) + sec('Piece movement', chips('anim', { off: 'Off', fast: 'Fast', normal: 'Normal', slow: 'Slow' })),
  marks: () => add('Add a Mark Set', 'Choose all your marks at once, or a .zip. They are matched by name (brilliant, blunder…). Or tap one to pick its file.') + grid(of('marks')) + clear('marks') + sec('Built-in marks', chips('mshape', Object.fromEntries(Object.entries(Look.SHAPE).map(([k, v]) => [k, v[0]]))) + '<div style="height:8px"></div>' + chips('mstyle', { filled: 'Filled', outline: 'Outline' })) +
    sec('Colors', chips('mpal', Object.fromEntries(Object.entries(Look.MPAL).map(([k, v]) => [k, v[0]]))) + Look.ALL.map(k => `<div class="r">${Look.mark(k)}<span>${k}</span>${L.mcol[k] ? `<button class="rs" data-rm="${k}">Reset</button>` : ''}<input type="color" data-m="${k}" value="${Look.color(k)}" aria-label="${k} color"></div>`).join('')) +
    sec('Show on the board', Look.ALL.map(k => `<button class="r" role="switch" aria-checked="${!L.mhide.includes(k)}" data-h="${k}">${Look.mark(k)}<span>${k}</span><span class="tg"></span></button>`).join('')),
  coach: () => add('Add Pictures', 'Pictures for your coach, yourself and Stockfish. Tap one below to choose it by hand.') + grid(of('coach'), 'big') + clear('coach') + sec('Coach size', `<div class="ex"><span>${Look.coach()}</span><p>This is how big I'll be in your reviews.</p></div><div class="r"><input type="range" min="40" max="110" step="2" value="${L.coachw}" data-w style="--p:${(L.coachw - 40) / .7}%" aria-label="Coach size">${L.coachw !== DEF.coachw ? '<button class="rs" data-r="coachw">Reset</button>' : ''}</div>`) + sec('Built-in coaches', `<div class="g">${Look.COACHES.map(c => `<button class="s ${L.coach === c.id ? 'own' : ''}" data-k="coach" data-v="${c.id}" aria-pressed="${L.coach === c.id}"><span class="t wide">${Look.coachArt(c.id)}</span><span>${c.name}</span></button>`).join('')}</div>`) +
    (L.coach === 'own' ? '' : sec('Change this coach', colour('skin', 'Skin', Look.coachOf(L.coach).c.skin) + colour('hair', 'Hair', Look.coachOf(L.coach).c.hair) + colour('shirt', 'Shirt', Look.coachOf(L.coach).c.shirt) + toggle('glasses', 'Glasses'))) + sec('Speech bubble', chips('bubble', { white: 'White', dark: 'Dark', tint: 'Tinted' }) + colour('bubc', 'Bubble', live('bub')) + colour('bubt', 'Bubble text', live('bubt'))),
  colors: () => sec('Color scheme', chips('scheme', Look.SCHEMES, two) + colour('bg', 'Background', live('panel')) + colour('ink', 'Text', live('ink')) + colour('acc', 'Buttons', live('acc')) + colour('evw', "Evaluation bar, White's side", L.evw) + colour('evb', "Evaluation bar, Black's side", L.evb)) + sec('Background picture', grid(of('colors'), 'big')) + clear('colors') + sec('Corners', chips('corners', { square: 'Square', soft: 'Soft', round: 'Round' })) + sec('Buttons', chips('buttons', { raised: 'Raised', flat: 'Flat' })),
  text: () => add('Add Fonts', 'Font files ending in .ttf, .otf, .woff or .woff2.') + grid(of('text'), 'big') + clear('text') + ['font', 'cfont'].map(k => sec(k === 'font' ? 'App font' : "Coach's font", chips(k, { ...(Look.own.has(k === 'font' ? 'font' : 'fontcoach') ? { own: ['Yours'] } : {}), ...Look.FONTS }))).join('') + sec("Coach's text size", chips('csize', { s: 'Small', m: 'Medium', l: 'Large' })),
  icons: () => add('Add Icons', 'Choose several at once, or a .zip. They are matched by name (hint, flag, settings…). Or tap one to pick its file.') + grid(of('icons')) + clear('icons'),
  sounds: () => add('Add a Sound Pack', 'Choose a .zip or several sound files. They are matched by name (capture, move-check…). Or tap a name below to pick its file.') + `<section>${Object.entries(Sounds.SLOTS).map(([k, n]) => `<div class="r"><button data-p="${k}" aria-label="Play ${n}" style="width:44px;height:44px;display:grid;place-items:center;color:var(--t2)"><span style="width:20px;display:block">${IC.sound}</span></button><span>${n}</span>${Sounds.has(k) ? `<button class="rs" data-sx="${k}">Remove</button>` : ''}<label class="rs" style="position:relative;color:${Sounds.has(k) ? 'var(--acc)' : 'var(--t2)'};font-weight:600">${Sounds.has(k) ? 'Yours' : 'Choose'}${file('s:' + k)}</label></div>`).join('')}</section>` + (Object.keys(Sounds.SLOTS).some(Sounds.has) ? '<button class="sec" data-clear="sounds">Remove my sounds</button>' : '') + `<section>${toggle('sound', 'Sound')}${toggle('silent', 'Play in silent mode')}<p class="n">In silent mode the app counts as media, so it can pause your music.</p></section>`,
};
/* The example: a real endgame that fits in the top right corner (e5 to h8), with the marks this app's own review gives it.
   5rk1/5Npp/4Q3/4Kpq1/8/8/8/8 w: 1. Nh6+ Kh8 2. Qg8+!! Rxg8 3. Nf7#. Anything else at move 2 lets Black back in. */
const EX = { start: '1rk1/1Npp/Q3/Kpq1', moves: [
  ['f7', 'h6', 'Nh6+', 'Excellent', 'Check from the knight and the queen at once.'], ['g8', 'h8', 'Kh8', 'Forced', 'The only legal move.'],
  ['e6', 'g8', 'Qg8+', 'Brilliant', 'A queen sacrifice that forces mate.'], ['f8', 'g8', 'Rxg8', 'Forced', 'The only legal move.'], ['h6', 'f7', 'Nf7#', 'Best', 'Checkmate! The king has no way out.']] };
const WORD = { Brilliant: 'is brilliant', Excellent: 'is excellent', Best: 'is best', Forced: 'is forced' };
let ply = 2, clock = 0;
const at = q => (8 - q[1]) * 4 + q.charCodeAt(0) - 101;
function preview() {
  const b = []; for (const c of EX.start.replace(/\//g, '')) if (+c) for (let i = 0; i < +c; i++) b.push(''); else b.push((c < 'a' ? 'w' : 'b') + c.toLowerCase());
  for (const [f, t] of EX.moves.slice(0, ply + 1)) { b[at(t)] = b[at(f)]; b[at(f)] = ''; }
  const [f, t, san, kind, text] = EX.moves[ply], F = at(f), T = at(t);
  return `<div class="bd">${b.map((p, i) => `<div class="sq ${(i + (i >> 2)) % 2 ? 'd' : ''} ${i === F || i === T ? 'h' : ''}">${p ? `<i style="background-image:var(--${p})"></i>` : ''}${i === T && Look.shows(kind) ? Look.mark(kind) : ''}</div>`).join('')}</div><div class="co"><div><b>${Look.mark(kind)}${san} ${WORD[kind]}</b>${text}</div><div class="fc">${Look.coach()}</div></div>`;
}
function nextPly() {
  clearTimeout(clock); if (!host || matchMedia('(prefers-reduced-motion:reduce)').matches) return;
  clock = setTimeout(() => {
    if (!host) return; ply = (ply + 1) % EX.moves.length; $('.pv').innerHTML = preview();
    const [f, t] = EX.moves[ply], q = root.querySelectorAll('.pv .sq'), a = q[at(f)].getBoundingClientRect(), z = q[at(t)].getBoundingClientRect(), ms = Look.ms();
    if (ms) q[at(t)].querySelector('i').animate([{ transform: `translate(${a.x - z.x}px,${a.y - z.y}px)`, zIndex: 3 }, { transform: 'none', zIndex: 3 }], { duration: ms, easing: 'ease-out' });
    nextPly();
  }, EX.moves[ply][3] === 'Brilliant' || ply === EX.moves.length - 1 ? 4500 : 2200);
}
function draw() {
  if (!host) return; const m = $('main'), y = m ? m.scrollTop : 0, same = m && m.dataset.t === tab, nx = $('nav')?.scrollLeft ?? 0, a = root.activeElement, picking = a && a.type === 'color' ? a.dataset.c || a.dataset.m : null;
  $('.pv').innerHTML = preview(); $('nav').innerHTML = TABS.map(([k, n]) => `<button role="tab" data-tab="${k}" aria-selected="${k === tab}">${n}</button>`).join(''); $('nav').scrollLeft = nx;
  if (picking) return; // the system color picker is open: leave its input in place
  m.innerHTML = `<div>${PAGE[tab]()}</div>`; m.dataset.t = tab; m.scrollTop = same ? y : 0;
}
let tT = 0; function toast(t) { root.querySelector('.to')?.remove(); const d = document.createElement('div'); d.className = 'to'; d.setAttribute('role', 'status'); d.textContent = t; $('.p').append(d); clearTimeout(tT); tT = setTimeout(() => d.remove(), 3200); }
const KINDS = { pieces: ['piece', 'pieces'], board: ['board picture', 'board pictures'], marks: ['move mark', 'move marks'], coach: ['avatar', 'avatars'], colors: ['background', 'backgrounds'], text: ['font', 'fonts'], icons: ['icon', 'icons'], sounds: ['sound', 'sounds'] };
const tally = c => Object.entries(c).map(([t, n]) => `${n} ${KINDS[t][n === 1 ? 0 : 1]}`).join(', ');
const say = n => `${n} file${n === 1 ? '' : 's'}`;
/* A batch: pictures and fonts go to the slot their name points to, sounds to theirs, the rest is asked about. */
async function batch(files) {
  const list = await Look.spread(files), pics = new Map(), un = [], snd = [], C = {}; let ok = 0;
  if (list.length === 1 && tab === 'pieces' && Look.kindOf(list[0].file) === 'picture' && !Look.guess(list[0].path, 'picture', tab)) { const cut = await Look.sheetOf(list[0].file); if (cut) { for (const [k, f] of cut) await Look.put(k, f); Look.set({}); toast('Cut that picture into 12 pieces. If any are swapped, tap them to choose again'); return; } }
  for (const x of list) {
    const kind = Look.kindOf(x.file) || Look.kindOf({ name: x.path, type: '' }); if (kind === 'sound') { snd.push(x); continue; } if (kind !== 'picture' && kind !== 'font') { un.push({ ...x, why: x.bad ? 'This zip could not be opened' : 'Not a picture, font or sound' }); continue; }
    const k = Look.guess(x.path, kind, tab); if (!k || !SLOTS[k]) { un.push({ ...x, kind }); continue; }
    const was = pics.get(k), rank = f => (/\.svg$/i.test(f.path) ? 1e9 : 0) + f.file.size; if (!was || rank(x) > rank(was)) pics.set(k, { ...x, kind }); // several sizes of the same picture: keep the sharpest
  }
  for (const [k, x] of pics) { try { await Look.put(k, x.file); ok++; C[SLOTS[k].tab] = (C[SLOTS[k].tab] || 0) + 1; } catch { un.push({ ...x, why: "This file couldn't be opened" }); } }
  if (snd.length) { const r = Sounds.sort(snd), done = await Sounds.put(r.files); ok += done.length; if (done.length) C.sounds = done.length; if (done.length) Look.L.sound = true; if (tab === 'sounds' || !ok) for (const x of r.left) un.push({ ...x, kind: 'sound' }); }
  Look.set({}); const ask = un.filter(x => !x.why); if (ask.length && !(snd.length > 3 && ask.every(x => x.kind === 'sound') && ok)) { left = ask; sorter(ok ? tally(C) : ''); }
  else toast(ok ? `${tally(C)} added${un.length && un[0].why ? `, ${un.length} skipped` : ''}` : un[0]?.why || 'Nothing to add in there');
}
let urls = [];
function sorter(ok = 0) {
  root.querySelector('.to')?.remove();
  let s = root.querySelector('.sh'); if (!s) { s = document.createElement('div'); s.className = 'sh'; $('.p').append(s); } urls.forEach(URL.revokeObjectURL); urls = [];
  const opts = kind => (kind === 'sound' ? Object.entries(Sounds.SLOTS).map(([k, n]) => `<option value="s:${k}">${n}</option>`).join('') : TABS.filter(([t]) => (kind === 'font' ? t === 'text' : t !== 'text' && t !== 'sounds')).sort((a, b) => (b[0] === tab) - (a[0] === tab)).map(([t, n]) => `<optgroup label="${n}">${of(t).map(k => `<option value="${k}">${SLOTS[k].name}</option>`).join('')}</optgroup>`).join(''));
  s.innerHTML = `<header><button data-done aria-label="Back">${IC.back}</button><h1>Sort Files</h1><span></span></header><main><div><p class="n">${ok ? `Added ${ok}. ` : ''}I couldn't tell what ${left.length === 1 ? 'this one is' : 'these are'} from the name. Choose where ${left.length === 1 ? 'it goes' : 'each one goes'}, or leave ${left.length === 1 ? 'it' : 'any'} out.</p><section>${left.map((x, i) => { let u = ''; if (x.kind === 'picture') { u = URL.createObjectURL(new Blob([x.file], { type: /\.svg$/i.test(x.path) ? 'image/svg+xml' : x.file.type })); urls.push(u); } return `<div class="u"><i ${u ? `style='background-image:url("${u}")'` : ''}>${u ? '' : x.kind === 'sound' ? IC.sound : IC.copy}</i><div><small>${esc(x.path)}</small><select data-u="${i}" aria-label="Where ${esc(x.path)} goes"><option value="">Leave out</option>${opts(x.kind)}</select></div></div>`; }).join('')}</section><button class="go" data-save>Use These</button></div></main>`;
}
async function place(k, f) { if (k.startsWith('s:')) { const d = await Sounds.put({ [k.slice(2)]: f }); if (!d.length) throw 0; Look.L.sound = true; Sounds.test(k.slice(2)); } else { if (/^m-/.test(k)) L.mhide = L.mhide.filter(x => x !== k.slice(2)); await Look.put(k, f); } }
async function save() { let n = 0, bad = 0; for (const s of root.querySelectorAll('[data-u]')) if (s.value) { try { await place(s.value, left[+s.dataset.u].file); n++; } catch { bad++; } } closeSort(); Look.set({}); toast(bad ? `${say(n)} added, ${bad} couldn't be opened` : n ? `${say(n)} added` : 'Nothing changed'); }
const closeSort = () => { urls.forEach(URL.revokeObjectURL); urls = []; left = []; root.querySelector('.sh')?.remove(); };
async function changeEv(e) {
  const t = e.target, d = t.dataset; if ('w' in d) { Look.set({ coachw: +t.value }); return; } if (d.f == null) { if (t.type === 'color') { t.blur(); draw(); } return; } const l = [...t.files]; t.value = ''; if (!l.length) return;
  try { if (d.f === '*') { toast('Reading…'); await batch(l); } else { await place(d.f, l[0]); Look.set({}); toast('Added'); } } catch (x) { draw(); toast("That file couldn't be used. Try another one"); }
}
function input(e) { const d = e.target.dataset, v = e.target.value; if ('w' in d) { L.coachw = +v; e.target.style.setProperty('--p', (v - 40) / .7 + '%'); document.documentElement.style.setProperty('--cw', v + 'px'); } else if (d.c) Look.set({ [d.c]: v }); else if (d.m) Look.set({ mcol: { ...L.mcol, [d.m]: v } }); }
function click(e) {
  const x = e.target.closest('[data-x]'); if (x) { e.preventDefault(); void Look.drop([x.dataset.x]); return; }
  const b = e.target.closest('button'); if (!b) return; const d = b.dataset;
  if (d.tab) { tab = d.tab; draw(); b.isConnected || $(`[data-tab="${tab}"]`)?.scrollIntoView({ inline: 'center', block: 'nearest' }); }
  else if (d.k) { const o = { [d.k]: d.v }; if (d.k === 'scheme') Object.assign(o, { bg: '', acc: '', ink: '' }); if (d.k === 'board') { Object.assign(o, { lt: '', dk: '' }); void Look.drop(['board', 'sqlight', 'sqdark']); } if (d.k === 'pcol') Object.assign(o, { wf: '', bf: '' }); if (d.k === 'pieces') void Look.drop(of('pieces')); if (d.k === 'mpal') o.mcol = {}; if (d.k === 'mshape' || d.k === 'mstyle') void Look.drop(of('marks')); if (d.k === 'coach') Object.assign(o, { skin: '', hair: '', shirt: '', glasses: false }); if (d.k === 'bubble') Object.assign(o, { bubc: '', bubt: '' }); Look.set(o); }
  else if (d.t) Look.set({ [d.t]: !L[d.t] }); else if (d.r) Look.set({ [d.r]: DEF[d.r] }); else if (d.rm) { const c = { ...L.mcol }; delete c[d.rm]; Look.set({ mcol: c }); }
  else if (d.h) Look.set({ mhide: L.mhide.includes(d.h) ? L.mhide.filter(k => k !== d.h) : [...L.mhide, d.h] }); else if (d.p) Sounds.test(d.p); else if (d.sx) void Sounds.drop(d.sx).then(draw);
  else if (d.clear) { if (b.textContent !== 'Tap again to remove') { const was = b.textContent; b.textContent = 'Tap again to remove'; setTimeout(() => { if (b.isConnected) b.textContent = was; }, 3000); } else if (d.clear === 'sounds') void Sounds.dropAll().then(draw); else void Look.drop(of(d.clear)); }
  else if ('done' in d) { closeSort(); draw(); } else if ('save' in d) void save(); else if ('back' in d) close(); 
}
const keys = e => { if (host && e.key === 'Escape') { e.preventDefault(); e.stopImmediatePropagation(); if (root.querySelector('.sh')) closeSort(); else close(); } };
function open(t, done) {
  if (host) return; tab = TABS.some(x => x[0] === t) ? t : 'pieces'; onDone = done; host = document.createElement('div'); host.id = 'customize'; root = host.attachShadow({ mode: 'open' });
  root.innerHTML = `<style>${CSS}</style><div class="p" role="dialog" aria-modal="true" aria-label="Customize" tabindex="-1"><header><button data-back aria-label="Back">${IC.back}</button><h1>Customize</h1><span></span></header><div class="pv" aria-hidden="true"></div><nav role="tablist"></nav><main></main></div>`;
  document.body.append(host); root.addEventListener('click', click); root.addEventListener('change', changeEv); root.addEventListener('input', input); addEventListener('keydown', keys, true); addEventListener('look', draw);
  const p = $('.p'); p.addEventListener('dragover', e => e.preventDefault()); p.addEventListener('drop', e => { e.preventDefault(); const l = [...e.dataTransfer.files]; if (l.length) void batch(l).catch(() => toast("Those files couldn't be used")); });
  ply = 2; draw(); nextPly(); p.focus({ preventScroll: true }); void Sounds.ready().then(() => { if (host && tab === 'sounds') draw(); });
}
function close() { if (!host) return; const h = host; host = null; clearTimeout(clock); removeEventListener('keydown', keys, true); removeEventListener('look', draw); $('.p').classList.add('bye'); setTimeout(() => h.remove(), 200); onDone?.(); }
Look.open = open; Look.isOpen = () => !!host;
})();
