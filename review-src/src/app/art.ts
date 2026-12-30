// Every picture in the review: chess pieces, move marks, interface icons and coaches.
// All of it is drawn here for Brilliancy.
import type { MoveClass } from '../lib/analysis/classify'

export type Cls = MoveClass | 'Tricky'

const BASE = 'M24 75h52c3 0 5 2 5 5v8H19v-8c0-3 2-5 5-5z'
const SHAPE: Record<string, { body: string[]; extra?: string }> = {
  p: { body: ['M50 44c9 0 11 2 11 5 0 3-3 4-3 6 1 9 11 13 14 23 1 4 1 7 1 10H27c0-3 0-6 1-10 3-10 13-14 14-23 0-2-3-3-3-6 0-3 2-5 11-5z', 'M50 18a14 14 0 1 1 0 28 14 14 0 0 1 0-28z'] },
  r: { body: ['M24 20h12v8h8v-8h12v8h8v-8h12v17l-8 7 3 31H29l3-31-8-7z', BASE] },
  b: { body: ['M50 22c13 9 20 20 18 32-1 6-5 10-9 12l3 9H38l3-9c-4-2-8-6-9-12-2-12 5-23 18-32z', 'M50 11a6 6 0 1 1 0 12 6 6 0 0 1 0-12z', BASE], extra: 'M58 33 48 50' },
  n: { body: ['M45 20l6-9 5 10c18 6 24 25 20 54H33c0-14 16-17 18-29-6 5-12 4-17 9-4 5-12 4-15-2-3-7 9-18 13-25 3-5 8-7 13-8z', BASE], extra: 'EYE' },
  q: { body: ['M17 34l16 21 1-30 12 27 4-31 4 31 12-27 1 30 16-21-8 41H25z', 'M16 27a6 6 0 1 1 0 12 6 6 0 0 1 0-12z', 'M33 17a6 6 0 1 1 0 12 6 6 0 0 1 0-12z', 'M50 12a6 6 0 1 1 0 12 6 6 0 0 1 0-12z', 'M67 17a6 6 0 1 1 0 12 6 6 0 0 1 0-12z', 'M84 27a6 6 0 1 1 0 12 6 6 0 0 1 0-12z', BASE] },
  k: { body: ['M46 8h8v6h6v8h-6v9h-8v-9h-6v-8h6z', 'M50 30c8 0 9 6 9 11 11-8 27-3 27 11 0 10-9 15-12 23H26c-3-8-12-13-12-23 0-14 16-19 27-11 0-5 1-11 9-11z', BASE], extra: 'M50 45c-3 8-3 20 0 30' },
}
const TONE = {
  w: { fill: '#f9f9f9', shade: '#d4d3d1', line: '#4c4845', mark: '#4c4845' },
  b: { fill: '#5c5755', shade: '#47423f', line: '#282523', mark: '#8d8784' },
}
const pieceSvg = (p: string, c: 'w' | 'b') => {
  const s = SHAPE[p], t = TONE[c], all = s.body.join('')
  const extra = s.extra === 'EYE' ? `<circle cx="42" cy="33" r="3" fill="${t.mark}"/>`
    : s.extra ? `<path d="${s.extra}" fill="none" stroke="${t.mark}" stroke-width="4.4" stroke-linecap="round"/>` : ''
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><defs><clipPath id="c"><path d="${all}"/></clipPath></defs>` +
    `<g stroke="${t.line}" stroke-width="6.4" stroke-linejoin="round">${s.body.map(d => `<path d="${d}"/>`).join('')}</g>` +
    `<path d="${all}" fill="${t.fill}"/><path clip-path="url(#c)" fill="${t.shade}" d="M64 0h36v100H19v-6h44c8-14 2-30 0-44s4-30 1-50z"/>` +
    `<g fill="none" stroke="${t.line}" stroke-width="2.6" stroke-linejoin="round">${s.body.map(d => `<path d="${d}"/>`).join('')}</g>${extra}</svg>`
}
export const PIECE: Record<string, string> = {}
for (const c of ['w', 'b'] as const) for (const p of 'pnbrqk') PIECE[c + p] = `url("data:image/svg+xml,${encodeURIComponent(pieceSvg(p, c))}")`

// Small piece figure used inside move text: solid or outlined, in the text's own colour.
export const fig = (p: string, solid: boolean) =>
  `<svg class="fig" viewBox="8 6 84 86" aria-hidden="true">${SHAPE[p].body.map(d => `<path d="${d}" ${solid ? 'fill="currentColor"' : 'fill="none" stroke="currentColor" stroke-width="5.5" stroke-linejoin="round"'}/>`).join('')}</svg>`

export const COLOR: Record<Cls, string> = {
  Brilliant: '#26c2a3', Great: '#749bbf', Tricky: '#7a66f4', Book: '#d5a47d', Best: '#81b64c', Excellent: '#81b64c', Good: '#95b776',
  Inaccuracy: '#f7c631', Mistake: '#ffa459', Miss: '#ff7769', Blunder: '#fa412d', Forced: '#96af8b',
}
const glyph = (t: string, size = 12.5, y = 13.6) => `<text x="9" y="${y}" text-anchor="middle" font-family="Figtree,sans-serif" font-weight="900" font-size="${size}">${t}</text>`
const draw: Record<Cls | 'Right' | 'Wrong' | 'Skill', string> = {
  Brilliant: glyph('!!', 12.6), Great: glyph('!', 13), Tricky: glyph('!?', 11.6, 13.2), Inaccuracy: glyph('?!', 11.6, 13.2), Mistake: glyph('?', 12.8), Blunder: glyph('??', 11.4, 13.2),
  Best: '<path d="M9 3.2l1.75 3.75 4.1.5-3 2.85.76 4.05L9 12.35l-3.6 2 .75-4.05-3-2.85 4.1-.5z"/>',
  Excellent: '<path d="M4 8.2h2.1v5.6H4zM6.9 8.1C8.3 7 8.6 5.6 8.7 4c1.5-.1 2 1 1.7 3h2.7c.9 0 1.3.7 1.1 1.4l-1.2 4.4c-.2.7-.7 1-1.4 1H8.2l-1.3-.6z"/>',
  Good: '<path d="M7.6 13.6 3.7 9.8l1.6-1.6 2.3 2.2L12.7 5l1.6 1.6z"/>',
  Book: '<path d="M3.4 5.1c2-.7 3.700-.5 5.100.5v7.500c-1.500-1-3.200-1.100-5.100-.5zM14.600 5.100c-2-.700-3.700-.500-5.100.500v7.500c1.500-1 3.200-1.100 5.100-.5z"/>',
  Miss: '<path d="M5.700 4.200 9 7.500l3.300-3.300 1.500 1.500L10.500 9l3.300 3.300-1.500 1.500L9 10.500l-3.300 3.300-1.500-1.500L7.500 9 4.200 5.700z"/>',
  Forced: '<path d="M4 7.500h5.200V4.600L14.300 9l-5.100 4.400v-2.900H4z"/>',
  Right: '<path d="M7.600 13.600 3.700 9.800l1.600-1.600 2.300 2.200L12.700 5l1.600 1.600z"/>',
  Wrong: '<path d="M5.700 4.200 9 7.500l3.300-3.300 1.500 1.500L10.500 9l3.300 3.300-1.500 1.500L9 10.500l-3.300 3.300-1.500-1.500L7.500 9 4.200 5.700z"/>',
  Skill: '<path d="M9 3.200l1.750 3.750 4.100.5-3 2.850.760 4.050L9 12.350l-3.600 2 .750-4.050-3-2.850 4.100-.5z"/>',
}
const EXTRA = { Right: '#81b64c', Wrong: '#fa412d', Skill: '#e8b031' }
export type Mark = keyof typeof draw
export const mark = (m: Mark, cls = '') => {
  const c = (EXTRA as Record<string, string>)[m] ?? COLOR[m as Cls]
  return `<svg class="mk ${cls}" viewBox="0 0 18 18" aria-hidden="true"><circle cx="9" cy="9" r="9" fill="${c}"/><g opacity=".18" transform="translate(0 .7)">${draw[m]}</g><g fill="#fff">${draw[m]}</g></svg>`
}

const svg = (d: string, vb = '0 0 24 24') => `<svg viewBox="${vb}" fill="currentColor" aria-hidden="true">${d}</svg>`
const STAR = 'M12 4.600l2.250 4.800 5.250.650-3.850 3.650.970 5.200L12 16.350 7.380 18.900l.970-5.200L4.500 10.050l5.250-.650z'
export const IC = {
  back: svg('<path d="M10.600 4.200 3 12l7.600 7.800 2.300-2.300-3.800-3.900H21v-3.200H9.100l3.800-3.900z"/>'),
  close: svg('<path d="M5.600 3.600 12 10l6.400-6.400 2 2L14 12l6.400 6.400-2 2L12 14l-6.400 6.400-2-2L10 12 3.600 5.600z"/>'),
  lens: svg('<path fill-rule="evenodd" d="M10.500 1.500a9 9 0 0 1 7.200 14.400l4.300 4.300-2 2-4.400-4.300a9 9 0 1 1-5.100-16.400zm0 2.700a6.300 6.300 0 1 0 0 12.600 6.300 6.300 0 0 0 0-12.600z"/><path d="M10.500 6.200v4.300H6.200a4.300 4.300 0 0 1 4.300-4.300zM10.500 10.500h4.300a4.300 4.300 0 0 1-4.300 4.300z"/>'),
  gear: svg('<path fill-rule="evenodd" d="M10 1.500h4l.7 3 2 .8 2.600-1.600 2.800 2.800-1.600 2.600.8 2 3 .7v4l-3 .700-.800 2 1.600 2.600-2.800 2.800-2.600-1.600-2 .800-.700 3h-4l-.700-3-2-.800-2.600 1.600-2.800-2.800 1.600-2.600-.800-2-3-.700v-4l3-.700.800-2L1.900 6.500l2.800-2.800 2.600 1.600 2-.800zM12 8.200a3.800 3.800 0 1 0 0 7.600 3.800 3.800 0 0 0 0-7.600z" transform="translate(.4 .9) scale(.93)"/>'),
  hand: svg('<path d="M9.300 6.700 14 3.200c.7-.5 1.500-.7 2.400-.7H22v7.300h-3.400c-1 0-1.800.3-2.500.9l-1.700 1.400c-.5.400-1.100.6-1.800.5L8.800 12c-1.600-.3-1.500-2.300 0-2.400l3.500-.2-.9-1.100-4.600 3.200c-1.300.8-2.700-.8-1.600-1.900zM8.700 13.300a2.200 2.200 0 0 1 1 3.900c.2 1.500 1.400 2.200 1.900 3.400.2.500.2.900.2 1.400H4.200c0-.500 0-.900.200-1.400.5-1.200 1.700-1.900 1.900-3.400a2.200 2.200 0 0 1 .900-3.900z"/>'),
  best: svg(`<path fill-rule="evenodd" d="M12 1.500a10.500 10.500 0 1 1 0 21 10.500 10.500 0 0 1 0-21zM12 5l2.050 4.500 4.900.6-3.600 3.400.9 4.850L12 15.950l-4.250 2.400.9-4.850-3.600-3.400 4.900-.6z"/>`),
  retry: svg('<path d="M3 3.500 4.900 6.700A10 10 0 1 1 2.600 15l3-.7A7 7 0 1 0 7.500 8.500l3 1.900L2 12.200z"/>'),
  hint: svg('<path d="M12 6a5.600 5.600 0 0 1 3.300 10.100c-.4.300-.6.700-.6 1.200v.4H9.300v-.4c0-.5-.2-.9-.6-1.200A5.600 5.600 0 0 1 12 6zM9.300 18.800h5.400v1.300H9.300zM10 21.200h4c-.3 1-1 1.500-2 1.500s-1.700-.5-2-1.500zM11.300 1h1.400v3h-1.400zM4.800 3.900l1-1 2.100 2.100-1 1zM16.100 5l2.100-2.100 1 1L17.100 6zM2 10.300h3v1.400H2zM19 10.300h3v1.400h-3z"/>'),
  star: svg(`<path transform="translate(-3.600 -3.700) scale(1.300)" d="${STAR}"/>`),
  left: svg('<path d="M15.300 3.200 18 5.800 11.700 12l6.300 6.200-2.700 2.600L6.500 12z"/>'),
  right: svg('<path d="M8.700 3.200 6 5.800l6.300 6.200L6 18.200l2.700 2.600L17.500 12z"/>'),
  first: svg('<path d="M4 4h3v16H4zM17.300 4 20 6.600 14.500 12l5.500 5.400-2.700 2.600L9.200 12z"/>'),
  last: svg('<path d="M17 4h3v16h-3zM6.700 4 4 6.600 9.500 12 4 17.400 6.700 20l8.100-8z"/>'),
  play: svg('<path d="M6 3.500 20 12 6 20.500z"/>'), pause: svg('<path d="M5 4h5v16H5zM14 4h5v16h-5z"/>'),
  down: svg('<path d="M3.200 8.700 5.800 6l6.200 6.300L18.200 6l2.600 2.700L12 17.500z"/>'),
  menu: svg('<path d="M2 4h3v3H2zM7.500 4H22v3H7.500zM2 10.500h3v3H2zM7.500 10.500H22v3H7.500zM2 17h3v3H2zM7.500 17H22v3H7.500z"/>'),
  compass: svg('<path fill-rule="evenodd" d="M12 1.500a10.500 10.500 0 1 1 0 21 10.500 10.500 0 0 1 0-21zm0 2.300a8.200 8.200 0 1 0 0 16.400 8.200 8.200 0 0 0 0-16.400z"/><path fill-rule="evenodd" d="m17.300 6.700-3 7.600-7.600 3 3-7.600zM12 10.700a1.300 1.300 0 1 0 0 2.600 1.300 1.300 0 0 0 0-2.600z"/>'),
  share: svg('<path d="M18 2a3.600 3.600 0 1 1-2.700 6L9 11.200a3.600 3.600 0 0 1 0 1.700l6.300 3.200a3.600 3.600 0 1 1-1 2l-6.300-3.200a3.600 3.600 0 1 1 0-5.800l6.300-3.200A3.600 3.600 0 0 1 18 2z"/>'),
  flip: svg('<path d="M7 3 2 8l5 5V9.600h9V6.400H7zM17 11l5 5-5 5v-3.400H8v-3.200h9z"/>'),
  sound: svg('<path d="M2 8.500h4L12 3.500v17l-6-5H2zM14.500 7.500a6 6 0 0 1 0 9zM16.500 3.800a10 10 0 0 1 0 16.400l-1-1.700a8 8 0 0 0 0-13z"/>'),
  mute: svg('<path d="M2 8.500h4L12 3.500v17l-6-5H2zM14.200 9l1.400-1.400L18 10l2.400-2.400L21.800 9l-2.400 2.500 2.400 2.500-1.400 1.400L18 13l-2.400 2.400-1.400-1.400 2.400-2.500z"/>'),
  bot: svg('<path fill-rule="evenodd" d="M11 2h2v3h5a2.500 2.500 0 0 1 2.500 2.500V10H22v5h-1.500v2.500A2.500 2.500 0 0 1 18 20H6a2.500 2.500 0 0 1-2.500-2.500V15H2v-5h1.500V7.500A2.500 2.500 0 0 1 6 5h5zM8.500 9a1.700 1.700 0 1 0 0 3.400 1.700 1.700 0 0 0 0-3.400zm7 0a1.700 1.700 0 1 0 0 3.400 1.700 1.700 0 0 0 0-3.400zM8 15v1.800h8V15z"/>'),
  plus: svg('<path d="M10.200 3h3.600v7.200H21v3.600h-7.200V21h-3.600v-7.200H3v-3.600h7.200z"/>'),
  undo: svg('<path d="M9.500 3 2.500 9.500l7 6.500v-4h4a4 4 0 0 1 0 8H7v3h6.500a7 7 0 0 0 0-14h-4z"/>'),
  sort: svg('<path d="M12 2.500 18.500 9l-1.800 1.800L12 6.100l-4.700 4.700L5.500 9zM12 21.500 5.500 15l1.800-1.800 4.700 4.700 4.700-4.700 1.800 1.800z"/>'),
  key: svg('<path d="M10 4.200 17.800 12 10 19.800l-2.300-2.300 3.900-3.900H3v-3.200h8.600L7.700 6.500z"/>'),
  target: svg('<path fill-rule="evenodd" d="M12 1.500a10.500 10.500 0 1 1 0 21 10.500 10.500 0 0 1 0-21zm0 3a7.500 7.500 0 1 0 0 15 7.500 7.500 0 0 0 0-15zm0 3.200a4.300 4.300 0 1 1 0 8.600 4.300 4.300 0 0 1 0-8.600z"/>'),
}

// The coaches: Brilliancy's own characters.
export interface Coach { id: string; name: string; note: string; svg: string }
const bust = (skin: string, shade: string, shirt: string, hair: string, back: string, face: string, brow: string, badge: string) =>
  `<svg viewBox="0 0 80 78" aria-hidden="true">${back}<path fill="${shirt}" d="M0 78v-4c0-9 8-12 27-18h26c19 6 27 9 27 18v4z"/><path fill="${shade}" d="M28 44h24v15c-4 7-20 7-24 0z"/>` +
  `<path fill="${shade}" d="M21 29c-4-1-4 9 1 10zM59 29c4-1 4 9-1 10z"/><path fill="${skin}" d="M22 20c0-13 36-13 36 0 1 16-1 33-18 33S21 36 22 20z"/>` +
  `<ellipse cx="33" cy="30" rx="3.300" ry="1.900" fill="#fff"/><ellipse cx="47" cy="30" rx="3.300" ry="1.900" fill="#fff"/><circle cx="33.300" cy="30" r="1.700" fill="#2d2622"/><circle cx="46.700" cy="30" r="1.700" fill="#2d2622"/>` +
  `<g stroke="${brow}" stroke-width="1.900" stroke-linecap="round" fill="none"><path d="M28.500 25.500q4-2.200 8 0M43.500 25.500q4-2.200 8 0"/></g><path d="M38.500 36q1.500 1.200 3 0" stroke="${shade}" stroke-width="1.600" fill="none" stroke-linecap="round"/>` +
  `${face}${hair}<path fill="${badge}" d="M40 66a2.600 2.600 0 0 1 1.600 4.700c.2 1.700 1.900 2.300 2.200 4.300v3h-7.600v-3c.3-2 2-2.600 2.200-4.300A2.600 2.600 0 0 1 40 66z"/></svg>`
const smile = '<path d="M35 42q5 4 10 0" stroke="#a8504a" stroke-width="1.900" fill="none" stroke-linecap="round"/>'
export const COACHES: Coach[] = [
  { id: 'theo', name: 'Theo', note: 'Calm and clear', svg: bust('#f0b796', '#d99a78', '#33506b', '<path fill="#3f2d22" d="M21 27C17 14 23 4 36 2c5-3 14-1 18 4 6 3 7 12 5 21-2-2-2-7-4-11-3-4-6-4-9-4-6 2-13 1-18 1-4 3-4 9-7 14z"/>', '', `<path fill="#3f2d22" opacity=".2" d="M22.500 34c2 7 5 8 9.500 5.500 5-2 11-2 16 0C52.500 42 56 41 57.500 34c0 11-5 19-17.500 19s-18-8-17.500-19z"/>${smile}`, '#3f2d22', '#81b64c') },
  { id: 'maya', name: 'Maya', note: 'Warm and encouraging', svg: bust('#c98d63', '#ab7049', '#7c3f58', '<path fill="#1f1a1c" d="M20 32C14 6 32 2 41 3c17 0 23 11 19 29-3-6-4-11-9-15-10 5-22 4-27 6-2 3-3 6-4 9z"/>', '<path fill="#1f1a1c" d="M17 26c0-30 46-30 46 0 0 14 4 22 2 32-12 5-38 5-50 0-2-10 2-18 2-32z"/>', '<path d="M34 41.500q6 5.500 12 0-6 1-12 0z" fill="#fff" stroke="#8c3a3a" stroke-width="1.300" stroke-linejoin="round"/>', '#1f1a1c', '#f7c631') },
  { id: 'anders', name: 'Anders', note: 'Direct and precise', svg: bust('#f3c5a5', '#dca482', '#3d5a49', '<path fill="#c98a3c" d="M20 24C18 5 32 2 43 3c14 0 19 9 17 21-3-4-3-7-7-9H29c-5 1-7 4-9 9z"/>', '', `<path fill="#c98a3c" d="M22 32c3 6 5 6 10 5 5-1.500 11-1.500 16 0 5 1 7 1 10-5 1 14-6 25-18 25S21 46 22 32z"/><path d="M35 43q5 3.500 10 0" stroke="#7a3f36" stroke-width="2" fill="none" stroke-linecap="round"/><g fill="none" stroke="#4a4340" stroke-width="1.500"><circle cx="33" cy="30" r="5.300"/><circle cx="47" cy="30" r="5.300"/><path d="M38.300 29.500h3.400"/></g>`, '#a56d2b', '#26c2a3') },
  { id: 'iris', name: 'Iris', note: 'Playful and quick', svg: bust('#8d5a3b', '#6f4329', '#d9a441', '<path fill="#2a1a16" d="M21 27c-1-9 2-15 8-17 7-3 15-3 22 0 6 2 9 8 8 17-3-4-5-8-9-9H30c-4 1-6 5-9 9z"/><circle cx="40" cy="6" r="8" fill="#2a1a16"/>', '', '<path d="M34 41.500q6 6 12 0-6 1.200-12 0z" fill="#fff" stroke="#5a2620" stroke-width="1.300" stroke-linejoin="round"/>', '#2a1a16', '#749bbf') },
]
