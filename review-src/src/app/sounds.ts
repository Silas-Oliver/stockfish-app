// Review sounds. The built-in ones are recorded wood taps by Kenney (CC0). A sound pack the user
// loads from Settings replaces them; it is kept on the device only and never uploaded.
export type Snd = 'move' | 'reply' | 'capture' | 'castle' | 'promote' | 'check' | 'end' | 'right' | 'wrong'

const BUILT = ['move1', 'move2', 'move3', 'capture', 'check']
// The file names packs use for each sound, best first, then the sound to use when a pack has none.
const NAMES: Record<Snd, string[]> = {
  move: ['move-self', 'move'], reply: ['move-opponent'], capture: ['capture'], castle: ['castle', 'castles'], promote: ['promote'],
  check: ['move-check', 'check'], end: ['game-end', 'checkmate'], right: ['puzzle-correct', 'correct'], wrong: ['puzzle-wrong', 'incorrect'],
}
const ELSE: Partial<Record<Snd, Snd>> = { reply: 'move', castle: 'move', promote: 'move', end: 'check', capture: 'move', check: 'move' }

let ac: AudioContext | null = null, turn = 0, ready: Promise<void> | null = null
const clips = new Map<string, Promise<AudioBuffer>>()
let pack = new Map<Snd, AudioBuffer>()

function db<T>(run: (s: IDBObjectStore) => IDBRequest<T>, mode: IDBTransactionMode): Promise<T> {
  return new Promise((ok, no) => {
    const o = indexedDB.open('brilliancy-sounds', 1); o.onerror = () => no(o.error); o.onupgradeneeded = () => o.result.createObjectStore('pack')
    o.onsuccess = () => { const t = o.result.transaction('pack', mode), r = run(t.objectStore('pack')); t.oncomplete = () => { o.result.close(); ok(r.result) }; t.onerror = t.onabort = () => { o.result.close(); no(t.error) } }
  })
}
const decoder = () => new OfflineAudioContext(1, 1, 44100) // decoding never depends on the live output
type Stored = Partial<Record<Snd, ArrayBuffer>>
async function decode(p: Stored) {
  const m = new Map<Snd, AudioBuffer>()
  for (const [k, b] of Object.entries(p) as [Snd, ArrayBuffer][]) { try { m.set(k, await decoder().decodeAudioData(b.slice(0))) } catch { /* not a sound this browser can play */ } }
  return m
}
// iPhones mute Web Audio in silent mode unless the page asks for the media channel.
function channel(type: 'playback' | 'auto') { try { const a = (navigator as { audioSession?: { type: string } }).audioSession; if (a && a.type !== type) a.type = type } catch { /* not supported */ } }

// iOS can cut a page's audio output at any time (app switch, call, file picker, or just a quiet spell)
// and not give it back, sometimes while still reporting it as running. So the output is disposable:
// it is replaced whenever it looks dead, and on the first tap after a quiet spell or an app switch.
const IDLE = 10000
let used = 0, born = 0, stale = false
function renew() {
  const old = ac; ac = null; stale = false; if (old) void old.close().catch(() => {})
  channel('playback'); ac = new AudioContext(); used = born = performance.now()
  const s = ac.createBufferSource(); s.buffer = ac.createBuffer(1, 1, 22050); s.connect(ac.destination); s.start() // opens the output
  if (ac.state !== 'running') void ac.resume().catch(() => {})
}
document.addEventListener('visibilitychange', () => { stale = true })
function load() {
  // Reading the saved pack must never hold the sounds up: iOS can leave a database hanging.
  ready ??= Promise.race([db(s => s.get('pack') as IDBRequest<Stored | undefined>, 'readonly').then(async p => { if (p && !pack.size) pack = await decode(p) }).catch(() => {}), new Promise<void>(r => setTimeout(r, 1500))])
  for (const n of BUILT) if (!clips.has(n)) { const p = fetch(`review/sounds/${n}.wav`).then(r => r.arrayBuffer()).then(b => decoder().decodeAudioData(b)); clips.set(n, p); p.catch(() => clips.delete(n)) }
}
// Called inside taps, the only time iOS lets a page open its audio.
export function wake() {
  try {
    load(); if (ac && !stale && performance.now() - born < 600) { if (ac.state !== 'running') void ac.resume().catch(() => {}) } // one tap fires more than once
    else if (!ac || stale || ac.state !== 'running' || performance.now() - used > IDLE) renew()
  } catch { /* no sound */ }
}
export function rest() { const old = ac; ac = null; if (old) void old.close().catch(() => {}); channel('auto') }

const wait = (ms: number) => new Promise<void>(r => setTimeout(r, ms))
export async function play(n: Snd) {
  const t = performance.now()
  try {
    load(); await ready; let b: AudioBuffer | undefined
    if (pack.size) { let k: Snd | undefined = n; while (k && !pack.has(k)) k = ELSE[k]; b = k && pack.get(k) }
    else if (n !== 'right' && n !== 'wrong') b = await clips.get(n === 'capture' ? n : n === 'check' || n === 'end' ? 'check' : `move${(turn++ % 3) + 1}`)
    if (!b) return
    for (let go = 0; go < 3 && performance.now() - t < 900; go++) {
      if (!ac || go) renew()
      const c = ac!; if (c.state !== 'running') await Promise.race([c.resume(), wait(150)])
      if (c !== ac) { go--; if (!ac) return; continue }
      const at = c.currentTime, s = c.createBufferSource(); s.buffer = b; s.connect(c.destination); s.start(); used = performance.now()
      await wait(120); if (c.currentTime > at || c !== ac) return // its clock moves, so it is really playing
      try { s.stop() } catch { /* already gone */ }
    }
  } catch { /* no sound */ }
}
export const hasPack = async () => { load(); await ready; return pack.size > 0 }

async function unzip(buf: ArrayBuffer): Promise<{ name: string; data: () => Promise<ArrayBuffer> }[]> {
  const v = new DataView(buf); let e = buf.byteLength - 22; while (e >= 0 && v.getUint32(e, true) !== 0x06054b50) e--
  if (e < 0) throw new Error('zip')
  const out = []; let p = v.getUint32(e + 16, true)
  for (let i = v.getUint16(e + 10, true); i > 0 && v.getUint32(p, true) === 0x02014b50; i--) {
    const how = v.getUint16(p + 10, true), size = v.getUint32(p + 20, true), nl = v.getUint16(p + 28, true), at = v.getUint32(p + 42, true), name = new TextDecoder().decode(new Uint8Array(buf, p + 46, nl))
    out.push({ name, data: async () => {
      const from = at + 30 + v.getUint16(at + 26, true) + v.getUint16(at + 28, true), raw = buf.slice(from, from + size)
      return how === 0 ? raw : new Response(new Blob([raw]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).arrayBuffer()
    } })
    p += 46 + nl + v.getUint16(p + 30, true) + v.getUint16(p + 32, true)
  }
  return out
}
// Takes a .zip or loose sound files, keeps the ones the review plays, and returns how many it found.
export async function loadPack(files: File[]): Promise<number> {
  load(); const all: { name: string; data: () => Promise<ArrayBuffer> }[] = []
  for (const f of files) { if (f.size > 2e7) continue; if (/\.zip$/i.test(f.name) || /zip/.test(f.type)) all.push(...(await unzip(await f.arrayBuffer()))); else all.push({ name: f.name, data: () => f.arrayBuffer() }) }
  const by = new Map(all.filter(f => !/__MACOSX|\/\._|^\._/.test(f.name)).map(f => [f.name.replace(/^.*\//, '').replace(/\.\w+$/, '').toLowerCase(), f])), got: Stored = {}
  for (const [k, names] of Object.entries(NAMES) as [Snd, string[]][]) { const f = names.map(n => by.get(n)).find(Boolean); if (f) got[k] = await f.data() }
  const m = await decode(got); if (!m.has('move')) return 0
  for (const k of Object.keys(got) as Snd[]) if (!m.has(k)) delete got[k]
  await ready; pack = m; await db(s => s.put(got, 'pack'), 'readwrite'); return m.size
}
export async function dropPack() { await ready; pack = new Map(); await db(s => s.delete('pack'), 'readwrite') }
