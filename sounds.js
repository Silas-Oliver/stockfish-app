/* Sounds for the whole app. The built-in ones are recorded wood taps by Kenney (CC0). A sound pack the
   person loads in Customize replaces them; it is kept on the device only and never uploaded. */
(() => {
'use strict';
const BUILT = ['move1', 'move2', 'move3', 'capture', 'check'];
// The file names packs use for each sound, best first, then the sound to use when a pack has none.
const NAMES = {
    move: ['move-self', 'move'], reply: ['move-opponent'], capture: ['capture'], castle: ['castle', 'castles'], promote: ['promote'],
    check: ['move-check', 'check'], end: ['game-end', 'checkmate'], right: ['puzzle-correct', 'correct'], wrong: ['puzzle-wrong', 'incorrect'], start: ['game-start'],
};
const ELSE = { reply: 'move', castle: 'move', promote: 'move', end: 'check', capture: 'move', check: 'move' };
let ac = null, turn = 0, ready = null;
const clips = new Map();
let pack = new Map();
function db(run, mode) {
    return new Promise((ok, no) => {
        const o = indexedDB.open('brilliancy-sounds', 1);
        o.onerror = () => no(o.error);
        o.onupgradeneeded = () => o.result.createObjectStore('pack');
        o.onsuccess = () => { const t = o.result.transaction('pack', mode), r = run(t.objectStore('pack')); t.oncomplete = () => { o.result.close(); ok(r.result); }; t.onerror = t.onabort = () => { o.result.close(); no(t.error); }; };
    });
}
const decoder = () => new OfflineAudioContext(1, 1, 44100); // decoding never depends on the live output
async function decode(p) {
    const m = new Map();
    for (const [k, b] of Object.entries(p)) {
        try {
            m.set(k, await decoder().decodeAudioData(b.slice(0)));
        }
        catch { /* not a sound this browser can play */ }
    }
    return m;
}
// iPhones mute Web Audio in silent mode unless the page asks for the media channel.
function channel(type) { try {
    const a = navigator.audioSession;
    if (a && a.type !== type)
        a.type = type;
}
catch { /* not supported */ } }
// iOS can cut a page's audio output at any time (app switch, call, file picker, or just a quiet spell)
// and not give it back, sometimes while still reporting it as running. So the output is disposable:
// it is replaced whenever it looks dead, and on the first tap after a quiet spell or an app switch.
const IDLE = 10000;
let used = 0, born = 0, stale = false, due = null, shaky = false;
function renew() {
    const old = ac;
    ac = null;
    stale = shaky = false;
    if (old)
        void old.close().catch(() => { });
    channel(Look.L.silent ? 'playback' : 'ambient');
    ac = new AudioContext();
    used = born = performance.now();
    const s = ac.createBufferSource();
    s.buffer = ac.createBuffer(1, 1, 22050);
    s.connect(ac.destination);
    s.start(); // opens the output
    if (ac.state !== 'running')
        void ac.resume().catch(() => { });
}
document.addEventListener('visibilitychange', () => { stale = true; });
function load() {
    // Reading the saved pack must never hold the sounds up: iOS can leave a database hanging.
    ready ??= Promise.race([db(s => s.get('pack'), 'readonly').then(async (p) => { if (p && !pack.size)
            pack = await decode(p); }).catch(() => { }), new Promise(r => setTimeout(r, 1500))]);
    for (const n of BUILT)
        if (!clips.has(n)) {
            const p = fetch(`review/sounds/${n}.wav`).then(r => r.arrayBuffer()).then(b => decoder().decodeAudioData(b));
            clips.set(n, p);
            p.catch(() => clips.delete(n));
        }
}
// Called inside taps, the only time iOS lets a page open its audio.
function wake() {
    try {
        load();
        if (ac && !stale && performance.now() - born < 600) {
            if (ac.state !== 'running')
                void ac.resume().catch(() => { });
        } // one tap fires more than once
        else if (!ac || shaky)
            renew();
        else if (!due && (stale || ac.state !== 'running' || performance.now() - used > IDLE))
            // Opening the output can hold the page up for a moment, so the move is drawn first. A timer this
            // short still counts as part of the tap. If iOS disagrees, the next tap opens it at once.
            due = new Promise(ok => setTimeout(() => {
                due = null; try { renew(); } catch { shaky = true; } ok();
                setTimeout(() => { shaky = !!ac && ac.state !== 'running'; }, 400);
            }, 40));
    }
    catch { /* no sound */ }
}
function rest() { const old = ac; ac = null; if (old)
    void old.close().catch(() => { }); channel('auto'); }
const wait = (ms) => new Promise(r => setTimeout(r, ms));
async function play(n) {
    const t = performance.now();
    try {
        load();
        await ready;
        if (due) await due;
        let b;
        { let k = n; while (k && !pack.has(k)) k = ELSE[k]; b = k && pack.get(k); }
        if (!b && n !== 'right' && n !== 'wrong' && n !== 'start') b = await clips.get(n === 'capture' ? n : n === 'check' || n === 'end' ? 'check' : `move${(turn++ % 3) + 1}`);
        if (!b)
            return;
        for (let go = 0; go < 3 && performance.now() - t < 900; go++) {
            if (!ac || go)
                renew();
            const c = ac;
            if (c.state !== 'running')
                await Promise.race([c.resume(), wait(150)]);
            if (c !== ac) {
                go--;
                if (!ac)
                    return;
                continue;
            }
            const at = c.currentTime, s = c.createBufferSource();
            s.buffer = b;
            s.connect(c.destination);
            s.start();
            used = performance.now();
            await wait(120);
            if (c.currentTime > at || c !== ac)
                return; // its clock moves, so it is really playing
            try {
                s.stop();
            }
            catch { /* already gone */ }
        }
    }
    catch { /* no sound */ }
}
// Which sound a file is, from its name. '' when it can't tell.
function guess(name) {
  const n = name.replace(/^.*\//, '').replace(/\.\w+$/, '').toLowerCase().replace(/[\s_]+/g, '-');
  for (const [k, names] of Object.entries(NAMES)) if (names.includes(n)) return k;
  const W = [['wrong', /incorrect|wrong|fail/], ['right', /correct|solved|success/], ['reply', /opponent|enemy|reply/], ['castle', /castl/], ['promote', /promot/], ['end', /checkmate|game-?end|game-?over|victory|defeat/], ['check', /check/], ['capture', /captur|take/], ['start', /game-?start|start|begin/], ['move', /move/]];
  return /illegal|premove|draw|notif|warning|event|lesson|click/.test(n) ? '' : W.find(([, r]) => r.test(n))?.[0] ?? '';
}
// Stores sounds by slot, next to the ones already there. Returns the slots that could be played.
async function put(files) {
  load(); await ready; const got = {}; for (const k in files) got[k] = await files[k].arrayBuffer();
  const m = await decode(got), old = (await db(s => s.get('pack'), 'readonly').catch(() => null)) || {}; for (const [k, b] of m) { pack.set(k, b); old[k] = got[k]; }
  if (m.size) await db(s => s.put(old, 'pack'), 'readwrite'); return [...m.keys()];
}
// Sorts named files into slots, best name first.
function sort(list) { const best = {}, left = []; for (const f of list) { const k = guess(f.path); if (!k) { left.push(f); continue; } const base = f.path.replace(/^.*\//, '').replace(/\.\w+$/, '').toLowerCase(), rank = (NAMES[k].indexOf(base) + 100) % 100; if (!best[k] || rank < best[k].rank) best[k] = { rank, file: f.file }; } return { files: Object.fromEntries(Object.entries(best).map(([k, v]) => [k, v.file])), left }; }
async function drop(k) { await ready; pack.delete(k); const old = (await db(s => s.get('pack'), 'readonly')) || {}; delete old[k]; await db(s => s.put(old, 'pack'), 'readwrite'); }
async function dropPack() { await ready; pack = new Map(); await db(s => s.delete('pack'), 'readwrite'); }
// The right sound for a move. mine: whether the person made it.
function move(m, mine = true, over = false) { say(over || m.san.includes('#') ? 'end' : m.san.includes('+') ? 'check' : m.promotion ? 'promote' : m.captured ? 'capture' : m.san.startsWith('O-O') ? 'castle' : mine ? 'move' : 'reply'); }
function say(n) { if (Look.L.sound) void play(n); }
for (const e of ['pointerup', 'click', 'keydown']) document.addEventListener(e, () => { if (Look.L.sound) wake(); }, true);
let was = Look.L.sound, ch = Look.L.silent;
addEventListener('look', () => { if (was && !Look.L.sound) rest(); if (ch !== Look.L.silent) stale = true; was = Look.L.sound; ch = Look.L.silent; });
const SLOTS = { move: 'Your move', reply: "Opponent's move", capture: 'Capture', castle: 'Castling', promote: 'Promotion', check: 'Check', end: 'Game over', start: 'Game start', right: 'Puzzle right', wrong: 'Puzzle wrong' };
window.Sounds = { play: say, test: n => void play(n), move, SLOTS, has: k => pack.has(k), ready: () => { load(); return ready; }, put, sort, drop, dropAll: dropPack, guess };
})();
