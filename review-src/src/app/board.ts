// The review's chess board: sliding pieces, dragging, legal-move dots, arrows, tints, move marks.
import { Chess, type Move, type Square } from 'chess.js'
import { PIECE, COLOR, mark, type Mark } from './art'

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
  instant?: boolean
}
const RGB: Record<Tone, string> = { green: '#96be46', red: '#eb6150', orange: '#ffaa00', blue: '#48c1f9' }
const MARK_TINT = (m: Mark) => (m === 'Right' ? COLOR.Best : m === 'Wrong' ? COLOR.Blunder : m === 'Skill' ? '#e8b031' : COLOR[m as keyof typeof COLOR])
const file = (s: string) => s.charCodeAt(0) - 97
const rank = (s: string) => +s[1] - 1

export class Board {
  el: HTMLElement
  flipped = false
  onMove: (from: string, to: string, promo?: string) => void = () => {}
  private sq: HTMLElement; private pc: HTMLElement; private ar: SVGSVGElement; private mk: HTMLElement; private dots: HTMLElement
  private pieces = new Map<string, { t: string; el: HTMLElement }>()
  private view: View = { fen: '' }
  private sel: string | null = null
  private legal: Move[] = []

  constructor(host: HTMLElement) {
    this.el = host
    host.innerHTML = '<div class="sqs"></div><div class="dots"></div><div class="pcs"></div><svg class="ars" viewBox="0 0 800 800"></svg><div class="mks"></div>'
    const [a, b, c, d, e] = Array.from(host.children)
    this.sq = a as HTMLElement; this.dots = b as HTMLElement; this.pc = c as HTMLElement; this.ar = d as unknown as SVGSVGElement; this.mk = e as HTMLElement
    host.addEventListener('pointerdown', ev => this.down(ev))
  }
  private xy(s: string) { return this.flipped ? [7 - file(s), rank(s)] : [file(s), 7 - rank(s)] }
  private at(ev: PointerEvent) {
    const r = this.el.getBoundingClientRect(), x = Math.floor(((ev.clientX - r.left) / r.width) * 8), y = Math.floor(((ev.clientY - r.top) / r.height) * 8)
    if (x < 0 || x > 7 || y < 0 || y > 7) return null
    return this.flipped ? 'hgfedcba'[x] + (y + 1) : 'abcdefgh'[x] + (8 - y)
  }
  private place(el: HTMLElement, s: string) { const [x, y] = this.xy(s); el.style.transform = `translate(${x * 100}%,${y * 100}%)` }
  flip(to?: boolean) { this.flipped = to ?? !this.flipped; this.set({ ...this.view, instant: true }) }

  set(v: View) {
    const old = this.view; this.view = v
    if (old.fen !== v.fen) this.pick(null)
    this.squares(v)
    this.move(v.fen, !!v.instant)
    this.arrows(v.arrows ?? [])
    const key = v.mark && v.last ? v.mark + v.last.to + v.fen + this.flipped : ''
    if (this.mk.dataset.k !== key) {
      this.mk.dataset.k = key; this.mk.innerHTML = ''
      if (v.mark && v.last) {
        const m = document.createElement('div'); m.className = 'bdg'; m.innerHTML = mark(v.mark)
        const [x, y] = this.xy(v.last.to), edge = x === 7
        m.style.left = `${(x + (edge ? 0.76 : 0.925)) * 12.5}%`; m.style.top = `${(y + (y === 0 ? 0.24 : 0.09)) * 12.5}%`; this.mk.append(m)
      }
    }
    try { this.legal = v.movable ? new Chess(v.fen).moves({ verbose: true }) : [] } catch { this.legal = [] }
    const turn = v.fen.split(' ')[1]; if (v.movable && v.movable !== 'both' && v.movable !== turn) this.legal = []
    this.el.classList.toggle('can', this.legal.length > 0)
  }
  private squares(v: View) {
    let h = ''
    const tint = new Map<string, string>()
    if (v.last) { const c = v.mark ? MARK_TINT(v.mark) : '#ffff33'; tint.set(v.last.from, c); tint.set(v.last.to, c) }
    const over = new Map((v.tints ?? []).map(t => [t.sq, t.color]))
    for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) {
      const s = this.flipped ? 'hgfedcba'[x] + (y + 1) : 'abcdefgh'[x] + (8 - y), dark = (x + y) % 2 === 1
      h += `<i class="${dark ? 'dk' : 'lt'}">${tint.has(s) ? `<b style="background:${tint.get(s)}"></b>` : ''}${over.has(s) ? `<b class="ov" style="background:${over.get(s)}"></b>` : ''}${this.sel === s ? '<b style="background:#ffff33"></b>' : ''}${x === 0 ? `<u>${s[1]}</u>` : ''}${y === 7 ? `<s>${s[0]}</s>` : ''}</i>`
    }
    if (this.sq.dataset.h !== h) { this.sq.dataset.h = h; this.sq.innerHTML = h }
  }
  // Slides each piece to its new square; captured pieces fade out under the arriving one.
  private move(fen: string, instant: boolean) {
    const next = new Map<string, string>()
    fen.split(' ')[0].split('/').forEach((row, r) => { let f = 0; for (const ch of row) { if (/\d/.test(ch)) f += +ch; else { next.set('abcdefgh'[f] + (8 - r), (ch === ch.toUpperCase() ? 'w' : 'b') + ch.toLowerCase()); f++ } } })
    const free: { s: string; t: string; el: HTMLElement }[] = [], done = new Map<string, { t: string; el: HTMLElement }>()
    for (const [s, p] of this.pieces) if (next.get(s) === p.t) done.set(s, p); else free.push({ s, ...p })
    this.pc.classList.toggle('still', instant)
    for (const [s, t] of next) {
      if (done.has(s)) { if (instant) this.place(done.get(s)!.el, s); continue }
      let best = -1, dist = 99
      free.forEach((p, i) => {
        const same = p.t === t, promo = p.t[0] === t[0] && p.t[1] === 'p' && /[18]/.test(s) && /[27]/.test(p.s)
        const back = p.t[0] === t[0] && t[1] === 'p' && /[18]/.test(p.s) && /[27]/.test(s)
        if (!same && !promo && !back) return
        const d = Math.abs(file(p.s) - file(s)) + Math.abs(rank(p.s) - rank(s)) + (same ? 0 : 10); if (d < dist) { dist = d; best = i }
      })
      if (best >= 0) { const [p] = free.splice(best, 1); p.el.style.backgroundImage = PIECE[t]; p.el.classList.add('mv'); this.place(p.el, s); done.set(s, { t, el: p.el }) }
      else { const el = document.createElement('div'); el.className = 'pc'; el.style.backgroundImage = PIECE[t]; this.place(el, s); if (!instant) el.classList.add('in'); this.pc.append(el); done.set(s, { t, el }) }
    }
    for (const p of free) { if (instant) p.el.remove(); else { p.el.classList.add('out'); setTimeout(() => p.el.remove(), 180) } }
    for (const p of done.values()) if (p.el.classList.contains('mv')) setTimeout(() => p.el.classList.remove('mv'), 230)
    this.pieces = done
  }
  private arrows(list: Arrow[]) {
    const c = (s: string) => { const [x, y] = this.xy(s); return [x * 100 + 50, y * 100 + 50] }
    let h = ''; const seen = new Set<string>()
    for (const a of list) {
      const id = a.from + a.to; if (a.from === a.to || seen.has(id)) continue; seen.add(id)
      const [x1, y1] = c(a.from), [x2, y2] = c(a.to), dx = x2 - x1, dy = y2 - y1, w = 11, hw = 26, hl = 36, off = 36
      let pts: number[][]
      const knight = Math.abs(dx * dy) === 20000
      if (knight) { // drawn as an L: the long leg first
        const long = Math.abs(dx) > Math.abs(dy), L = Math.max(Math.abs(dx), Math.abs(dy)), S = Math.min(Math.abs(dx), Math.abs(dy))
        const loc = [[off, -w], [L + w, -w], [L + w, S - hl], [L + hw, S - hl], [L, S], [L - hw, S - hl], [L - w, S - hl], [L - w, w], [off, w]]
        pts = loc.map(([u, v]) => (long ? [x1 + u * Math.sign(dx), y1 + v * Math.sign(dy)] : [x1 + v * Math.sign(dx), y1 + u * Math.sign(dy)]))
      } else {
        const L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L
        pts = [[off, -w], [L - hl, -w], [L - hl, -hw], [L, 0], [L - hl, hw], [L - hl, w], [off, w]].map(([u, v]) => [x1 + u * ux - v * uy, y1 + u * uy + v * ux])
      }
      h += `<polygon class="ar" fill="${RGB[a.tone]}" points="${pts.map(p => p.map(n => n.toFixed(1)).join(',')).join(' ')}"/>`
    }
    if (this.ar.dataset.h !== h) { this.ar.dataset.h = h; this.ar.innerHTML = h }
  }
  private pick(s: string | null) {
    this.sel = s; const to = s ? this.legal.filter(m => m.from === s) : []
    this.dots.innerHTML = [...new Map(to.map(m => [m.to, m])).values()].map(m => { const [x, y] = this.xy(m.to); return `<i class="${m.captured ? 'cap' : ''}" style="left:${x * 12.5}%;top:${y * 12.5}%"></i>` }).join('')
    if (this.view.fen) this.squares(this.view)
  }
  private go(from: string, to: string) {
    const ms = this.legal.filter(m => m.from === from && m.to === to); this.pick(null)
    if (!ms.length) return false
    if (ms[0].promotion) this.promo(from, to, ms[0].color); else this.onMove(from, to)
    return true
  }
  private promo(from: string, to: string, c: 'w' | 'b') {
    const d = document.createElement('div'); d.className = 'promo'; const [x, y] = this.xy(to)
    d.innerHTML = `<div style="left:${x * 12.5}%;${y < 4 ? 'top:0' : 'bottom:0'}">${'qnrb'.split('').map(p => `<button data-p="${p}" aria-label="${{ q: 'Queen', n: 'Knight', r: 'Rook', b: 'Bishop' }[p]}" style='background-image:${PIECE[c + p]}'></button>`).join('')}</div>`
    d.onpointerdown = e => { e.stopPropagation(); const b = (e.target as HTMLElement).closest('button'); d.remove(); if (b) this.onMove(from, to, b.dataset.p); else this.set({ ...this.view, instant: true }) }
    this.el.append(d)
  }
  private down(ev: PointerEvent) {
    if (ev.button || !this.legal.length) return
    const s = this.at(ev); if (!s) return
    if (this.sel && this.sel !== s && this.legal.some(m => m.from === this.sel && m.to === s)) { this.go(this.sel, s); return }
    const p = this.pieces.get(s); if (!p || !this.legal.some(m => m.from === (s as Square))) { this.pick(null); return }
    const again = this.sel === s; this.pick(s); ev.preventDefault()
    const r = this.el.getBoundingClientRect(), q = r.width / 8, x0 = ev.clientX, y0 = ev.clientY; let drag = false
    const mv = (e: PointerEvent) => {
      if (!drag && Math.hypot(e.clientX - x0, e.clientY - y0) < 5) return
      drag = true; p.el.classList.add('drag'); const lift = e.pointerType === 'touch' ? q * 0.6 : 0
      p.el.style.transform = `translate(${e.clientX - r.left - q / 2}px,${e.clientY - r.top - q / 2 - lift}px)${lift ? ' scale(1.35)' : ''}`
    }
    const up = (e: PointerEvent) => {
      removeEventListener('pointermove', mv); removeEventListener('pointerup', up); removeEventListener('pointercancel', up)
      p.el.classList.remove('drag')
      if (!drag) { if (again) this.pick(null); return }
      const t = this.at(e); p.el.classList.add('snap'); setTimeout(() => p.el.classList.remove('snap'), 60)
      if (t && t !== s && e.type === 'pointerup' && this.legal.some(m => m.from === s && m.to === t)) { this.place(p.el, t); this.go(s, t) } else this.place(p.el, s)
    }
    addEventListener('pointermove', mv); addEventListener('pointerup', up); addEventListener('pointercancel', up)
  }
}
