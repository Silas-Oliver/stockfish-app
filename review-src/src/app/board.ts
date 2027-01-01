// The review's chess board: the same board as the main app's (../../../index.html), with the same
// colors, pieces, slide, lift, dots, arrows and badge. Colors come from the app's own variables.
import { Chess, type Move, type Square } from 'chess.js'
import { Look, mark, pieceImg, type Mark } from './art'

export type Tone = 'green' | 'red' | 'orange' | 'blue'
export interface Arrow { from: string; to: string; tone: Tone }
export interface Tint { sq: string; color: string }
export interface View {
  fen: string
  last?: { from: string; to: string } | null
  mark?: Mark | null
  arrows?: Arrow[]
  tints?: Tint[]
  movable?: 'w' | 'b' | 'both' | null
}
const RGB: Record<Tone, string> = { get green() { return Look.L.arrow }, red: '#eb6150', orange: '#ffaa00', blue: '#4d8fd6' }
const FILES = 'abcdefgh'
const NAMES: Record<string, string> = { p: 'pawn', n: 'knight', b: 'bishop', r: 'rook', q: 'queen', k: 'king' }
const img = (t: string) => `<i class="pc" style="${pieceImg(t)}"></i>`
const still = () => !Look.ms() || matchMedia('(prefers-reduced-motion: reduce)').matches
function read(fen: string) {
  const m = new Map<string, string>()
  fen.split(' ')[0].split('/').forEach((row, r) => { let f = 0; for (const ch of row) { if (/\d/.test(ch)) f += +ch; else { m.set(FILES[f] + (8 - r), (ch === ch.toUpperCase() ? 'w' : 'b') + ch.toLowerCase()); f++ } } })
  return m
}
// Which pieces slid between two positions. Bigger jumps than one move aren't animated, as in the app.
function slides(a: Map<string, string>, b: Map<string, string>) {
  const gone = [...a].filter(([s, t]) => b.get(s) !== t), come = [...b].filter(([s, t]) => a.get(s) !== t), out: [string, string][] = []
  for (const [s, t] of come) {
    let i = gone.findIndex(g => g[1] === t)
    if (i < 0) i = gone.findIndex(g => g[1][0] === t[0] && ((g[1][1] === 'p' && /[18]/.test(s) && /[27]/.test(g[0])) || (t[1] === 'p' && /[18]/.test(g[0]) && /[27]/.test(s))))
    if (i >= 0) out.push([gone.splice(i, 1)[0][0], s])
  }
  return out.length <= 2 && gone.length <= 1 ? out : []
}

export class Board {
  el: HTMLElement
  flipped = false
  dots = true
  coords = true
  onMove: (from: string, to: string, promo?: string) => void = () => {}
  private grid: HTMLElement; private ar: HTMLElement; private bdg: HTMLElement; private box: HTMLElement; private ghost: HTMLElement
  private cells: { el: HTMLElement; k: string; c: string }[] = []
  private view: View = { fen: '' }
  private pcs = new Map<string, string>()
  private sel: string | null = null
  private moves: Move[] | null = null // worked out when first needed: listing them takes longer than drawing the board
  private early = false // the selected piece was picked up before its turn
  private stopDrag: (() => void) | null = null
  canPre: () => boolean = () => false // the other side is to move and has yet to answer, so your next move can be set up now
  onPre: (m: Move | null) => void = () => {}
  pre: Move | null = null // set up for after their answer; the trainer shows it
  private uArrows = new Set<string>()
  private marks = new Set<string>()
  private quiet = false
  private soon = 0
  private get legal(): Move[] {
    if (this.moves) return this.moves
    const v = this.view, turn = v.fen.split(' ')[1]
    if (!v.movable || (v.movable !== 'both' && v.movable !== turn)) return (this.moves = [])
    try { return (this.moves = new Chess(v.fen).moves({ verbose: true })) } catch { return (this.moves = []) }
  }
  // Your own piece, while the other side has yet to answer.
  private waits(s: string) { const v = this.view; return !!v.movable && v.movable !== 'both' && v.movable !== v.fen.split(' ')[1] && this.pcs.get(s)?.[0] === v.movable }
  // Your moves as if it were your turn now: a premove is worked out before the other side answers.
  premoves(from: string): Move[] {
    const side = this.view.movable; if (side !== 'w' && side !== 'b') return []
    const f = this.view.fen.split(' '); f[1] = side; f[3] = '-'
    try { return new Chess(f.join(' ')).moves({ verbose: true, square: from as Square }) } catch { return [] }
  }
  shake() { this.el.classList.remove('nope'); void this.el.offsetWidth; this.el.classList.add('nope') }

  constructor(host: HTMLElement) {
    this.el = host
    host.innerHTML = '<div class="grid"></div><svg class="arrows" viewBox="0 0 8 8" aria-hidden="true"></svg><div class="badge" hidden></div><div class="promo"><div></div></div>'
    const [a, b, c, d] = Array.from(host.children) as HTMLElement[]
    this.grid = a; this.ar = b; this.bdg = c; this.box = d
    this.ghost = document.createElement('div'); this.ghost.className = 'ghost'; this.ghost.hidden = true; host.closest('.gr')!.append(this.ghost)
    for (let i = 0; i < 64; i++) { const el = document.createElement('button'); el.type = 'button'; a.append(el); this.cells.push({ el, k: '', c: '' }) }
    a.addEventListener('pointerdown', ev => this.down(ev))
    a.addEventListener('touchmove', e => { if (e.cancelable) e.preventDefault() }, { passive: false }) // a carried piece must never turn into a scroll
    a.addEventListener('contextmenu', e => e.preventDefault())
    a.addEventListener('click', e => { const s = (e.target as HTMLElement).closest<HTMLElement>('.sq')?.dataset.s; if (e.detail === 0 && s) this.tap(s) }) // keyboard
  }
  private name(i: number) { const r = i >> 3, c = i & 7; return this.flipped ? FILES[7 - c] + (r + 1) : FILES[c] + (8 - r) }
  private xy(s: string) { const f = FILES.indexOf(s[0]), r = +s[1]; return this.flipped ? [7 - f + 0.5, r - 0.5] : [f + 0.5, 8 - r + 0.5] }
  private at(e: PointerEvent) {
    const r = this.grid.getBoundingClientRect(), x = Math.floor(((e.clientX - r.left) / r.width) * 8), y = Math.floor(((e.clientY - r.top) / r.height) * 8)
    return x < 0 || x > 7 || y < 0 || y > 7 ? null : this.name(y * 8 + x)
  }
  // Where a carried piece lands: just past the edge still counts as the edge.
  private over(e: PointerEvent) {
    const r = this.grid.getBoundingClientRect(), q = r.width / 8, x = e.clientX - r.left, y = e.clientY - r.top, f = (n: number) => Math.max(0, Math.min(7, Math.floor(n / q)))
    return x < -q / 2 || y < -q / 2 || x > r.width + q / 2 || y > r.height + q / 2 ? null : this.name(f(y) * 8 + f(x))
  }
  private pic(s: string) { return this.cells.find(c => c.el.dataset.s === s)?.el.querySelector<HTMLElement>('.pc') ?? null }
  flip(to?: boolean) { this.flipped = to ?? !this.flipped; if (this.view.fen) this.set(this.view) }

  set(v: View) {
    const old = this.pcs, moved = this.view.fen !== v.fen, had = !!this.view.fen, wasFor = this.view.movable
    this.view = v; this.pcs = read(v.fen)
    if (moved || !v.movable) this.moves = null
    if (moved || !v.movable) { if (!(this.early && this.sel && v.movable && this.pcs.get(this.sel) === old.get(this.sel))) { this.sel = null; if (moved) this.stopDrag?.() } if (v.fen.split(' ')[1] === v.movable) this.early = false }
    if (moved) { this.uArrows.clear(); this.marks.clear(); this.box.classList.remove('on') }
    if (wasFor !== v.movable) this.moves = null
    if (!this.moves) { clearTimeout(this.soon); this.soon = window.setTimeout(() => { if (this.el.isConnected) void this.legal }, 60) } // ready before the next touch
    this.draw()
    if (moved && had && !this.quiet && !still()) for (const [f, t] of slides(old, this.pcs)) {
      const A = this.xy(f), B = this.xy(t)
      this.pic(t)?.animate([{ transform: `translate(${(A[0] - B[0]) * 100}%,${(A[1] - B[1]) * 100}%) scale(1.06)`, zIndex: 6 }, { transform: 'none', zIndex: 6 }], { duration: Look.ms(), easing: 'cubic-bezier(.3,.7,.4,1)' })
    }
    this.badge()
  }
  // Only squares that changed are touched, so a slide keeps running while arrows and marks arrive.
  private draw() {
    const v = this.view, turn = v.fen.split(' ')[1], tint = new Map((v.tints ?? []).map(t => [t.sq, t.color])), to = this.sel ? (this.canPre() && this.waits(this.sel) ? this.premoves(this.sel) : this.legal.filter(m => m.from === this.sel)) : []
    let chk = ''; try { const c = new Chess(v.fen); if (c.isCheck()) chk = [...this.pcs].find(([, t]) => t === c.turn() + 'k')?.[0] ?? '' } catch { /* not a legal position */ }
    this.cells.forEach((q, i) => {
      const s = this.name(i), p = this.pcs.get(s) ?? '', r = i >> 3, c = i & 7, co = this.coords
      const cls = ['sq', (r + c) % 2 ? 'd' : '', v.last && (s === v.last.from || s === v.last.to) ? 'last' : '', s === this.sel ? 'sel' : '', s === chk ? 'chk' : '', this.marks.has(s) ? 'noted' : '', this.dots && to.some(m => m.to === s) ? (p ? 'hit' : 'dot') : '', p && p[0] === turn && (v.movable === 'both' || v.movable === turn) ? 'can' : ''].filter(Boolean).join(' ')
      if (q.c !== cls) { q.c = cls; q.el.className = cls }
      const k = s + p + (tint.get(s) ?? '') + co
      if (q.k === k) return
      q.k = k; q.el.dataset.s = s; q.el.setAttribute('aria-label', p ? `${p[0] === 'w' ? 'White' : 'Black'} ${NAMES[p[1]]} on ${s}` : s)
      const pc = q.el.querySelector<HTMLElement>('.pc'), same = pc && pc.dataset.t === p
      q.el.innerHTML = (co && c === 0 ? `<span class="co r">${s[1]}</span>` : '') + (co && r === 7 ? `<span class="co f">${s[0]}</span>` : '') + (tint.has(s) ? `<b style="background:${tint.get(s)}"></b>` : '') + (p && !same ? img(p) : '')
      if (p) { if (same) q.el.append(pc); else q.el.querySelector<HTMLElement>('.pc')!.dataset.t = p }
    })
    this.arrows(v.arrows ?? [])
  }
  redraw() { this.bdg.dataset.k = '-'; this.ar.dataset.h = '-'; if (this.view.fen) { this.draw(); this.badge() } }
  private badge() {
    const v = this.view, b = this.bdg, key = v.mark && Look.shows(v.mark) && v.last ? v.mark + v.last.to + v.fen + this.flipped : ''
    if (b.dataset.k === key) return
    b.dataset.k = key; b.hidden = !key; if (!key) return
    const [x, y] = this.xy(v.last!.to)
    b.style.left = `${Math.min((x + 0.5) * 12.5 - 3.2, 93.4)}%`; b.style.top = `${Math.max((y - 0.5) * 12.5 - 3.4, 0)}%`
    b.innerHTML = mark(v.mark!); b.classList.remove('anim'); void b.offsetWidth; b.classList.add('anim')
  }
  private arrow(from: string, to: string, col: string, w = 0.17, op = 0.85) {
    const a = this.xy(from), b = this.xy(to), dx = b[0] - a[0], dy = b[1] - a[1], pts = [a]
    if (Math.abs(dx) * Math.abs(dy) === 2) pts.push(Math.abs(dy) > Math.abs(dx) ? [a[0], b[1]] : [b[0], a[1]])
    const n = pts[1] ?? b, L0 = Math.hypot(n[0] - a[0], n[1] - a[1])
    pts[0] = [a[0] + ((n[0] - a[0]) / L0) * 0.3, a[1] + ((n[1] - a[1]) / L0) * 0.3]
    const q = pts[pts.length - 1], L = Math.hypot(b[0] - q[0], b[1] - q[1]), ux = (b[0] - q[0]) / L, uy = (b[1] - q[1]) / L
    const tip = [b[0] - ux * 0.1, b[1] - uy * 0.1], hl = Math.max(0.3, w * 2), hw = Math.max(0.2, w * 1.35), base = [tip[0] - ux * hl, tip[1] - uy * hl]
    const line = [...pts, base].map(p => p.map(z => +z.toFixed(3)).join(',')).join(' ')
    return `<g opacity="${op}"><polyline points="${line}" fill="none" stroke="${col}" stroke-width="${w}"/><polygon points="${base[0] - uy * hw},${base[1] + ux * hw} ${tip} ${base[0] + uy * hw},${base[1] - ux * hw}" fill="${col}"/></g>`
  }
  private arrows(list: Arrow[]) {
    const seen = new Set<string>(); let h = ''
    for (const a of list) { const id = a.from + a.to; if (a.from === a.to || seen.has(id)) continue; seen.add(id); h += this.arrow(a.from, a.to, RGB[a.tone]) }
    for (const a of this.uArrows) h += this.arrow(a.slice(0, 2), a.slice(2), '#ffaa00', 0.17, 0.8)
    if (this.ar.dataset.h !== h) { this.ar.dataset.h = h; this.ar.innerHTML = h }
  }
  private play(from: string, to: string, dragged = false) {
    const ms = this.legal.filter(m => m.from === from && m.to === to); if (!ms.length) return this.playPre(from, to)
    this.sel = null
    if (ms[0].promotion) { this.draw(); this.promo(from, to, ms[0].color) } else { this.quiet = dragged; this.onMove(from, to); this.quiet = false }
    return true
  }
  private playPre(from: string, to: string): boolean {
    if (!this.canPre() || !this.waits(from)) return false
    const ms = this.premoves(from).filter(m => m.to === to); if (!ms.length) return false
    this.sel = null
    if (ms[0].promotion) { this.draw(); this.promo(from, to, ms[0].color, true) } else this.onPre(ms[0])
    return true
  }
  private promo(from: string, to: string, c: 'w' | 'b', pre = false) {
    const b = this.box.firstElementChild!
    b.innerHTML = ['q', 'r', 'b', 'n'].map(p => `<button type="button" data-p="${p}" aria-label="Promote to ${NAMES[p]}">${img(c + p)}</button>`).join('')
    this.box.classList.add('on')
    this.box.onclick = e => { e.stopPropagation(); const p = (e.target as HTMLElement).closest('button')?.dataset.p; this.box.classList.remove('on'); if (p) { if (pre) { const m = this.premoves(from).find(x => x.to === to && x.promotion === p); if (m) this.onPre(m) } else this.onMove(from, to, p) } else this.draw() }
  }
  private tap(s: string) {
    if (this.sel && this.sel !== s && this.play(this.sel, s)) return 'moved'
    if (this.legal.some(m => m.from === (s as Square))) { const again = this.sel === s; this.sel = s; this.draw(); return again ? 'again' : 'picked' }
    if (this.pre && s === this.pre.from && this.canPre()) { this.pre = null; this.sel = null; this.draw(); this.onPre(null); return null }
    if (this.waits(s) && this.canPre()) { const again = this.sel === s; this.sel = s; this.draw(); return again ? 'again' : 'picked' }
    if (this.sel) { this.sel = null; this.draw() }
    return null
  }
  private down(e: PointerEvent) {
    const s = this.at(e); if (!s) return
    if (e.button === 2) {
      const up = (x: PointerEvent) => { const t = this.at(x), tog = (S: Set<string>, k: string) => { if (!S.delete(k)) S.add(k) }; if (!t) return; if (t === s) tog(this.marks, t); else tog(this.uArrows, s + t); this.draw() }
      addEventListener('pointerup', up, { once: true }); return
    }
    if (e.button) return
    if (this.marks.size || this.uArrows.size) { this.marks.clear(); this.uArrows.clear(); this.draw() }
    if (this.stopDrag) { if (!this.ghost.hidden) return; this.stopDrag() } // a second finger never steals a piece being carried
    const r = this.tap(s); if (r !== 'picked' && r !== 'again') return
    const x0 = e.clientX, y0 = e.clientY, g = this.ghost; let on = false
    const mv = (x: PointerEvent) => {
      if (x.pointerId !== e.pointerId) return
      if (!on && Math.hypot(x.clientX - x0, x.clientY - y0) > 4) { on = true; g.innerHTML = img(this.pcs.get(s)!); g.hidden = false; g.style.width = g.style.height = `${this.grid.clientWidth / 8}px`; this.pic(s)?.classList.add('lift') }
      if (on) g.style.transform = `translate3d(${x.clientX}px,${x.clientY}px,0) translate(-50%,-50%) scale(1.12)`
    }
    const stop = (this.stopDrag = () => { this.stopDrag = null; removeEventListener('pointermove', mv); removeEventListener('pointerup', up); removeEventListener('pointercancel', up); g.hidden = true; this.pic(s)?.classList.remove('lift') })
    const up = (x: PointerEvent) => {
      if (x.pointerId !== e.pointerId) return
      stop()
      if (on) { const t = x.type === 'pointerup' ? this.over(x) : null; if (t && t !== s) this.play(s, t, true) }
      else if (r === 'again' && x.type === 'pointerup') { this.sel = null; this.draw() }
    }
    addEventListener('pointermove', mv); addEventListener('pointerup', up); addEventListener('pointercancel', up)
  }
}
