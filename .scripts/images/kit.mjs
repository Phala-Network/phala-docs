// One drawing kit for every diagram in the docs: the site's line-art rules (white nodes, graphite lines, a mint TEE
// with a lock, green only for what is proven), in a light and a dark version. Canvas units are CSS px. The colours are
// the website's: src/styles/theme/colors.css, and scripts/engineered/palette.mjs with src/styles/theme/art.css.
export const themes = {
  light: { ink: '#292e29', muted: '#515552', line: '#707471', node: '#ffffff', edge: '#a9b0aa', field: '#f4f6f3', fieldEdge: '#cfd4cd', tee: '#f0f9dc', teeEdge: '#7ea32a', proof: '#4d7a00', tag: '#c5ff2e', tagInk: '#292e29', bad: '#dd000e' },
  dark: { ink: '#f2f5ee', muted: '#b0b7b0', line: '#8b928c', node: '#0a0c0a', edge: '#59605a', field: '#1c201c', fieldEdge: '#3a413b', tee: '#1d2611', teeEdge: '#8fb52f', proof: '#a9d63a', tag: '#c5ff2e', tagInk: '#292e29', bad: '#ff6467' },
}
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;')
export class Diagram {
  constructor(w, h) { Object.assign(this, { w, h, back: [], mid: [], front: [], n: {} }) }
  text(x, y, s, { size = 13, fill = 'ink', anchor = 'middle', weight = 400, mono = false } = {}) {
    // A trailing _x sets a subscript.
    const body = String(s).split(/(_\{[^}]+\})/).map((p) => p.startsWith('_{') ? `<tspan font-size="${size * 0.74}" dy="${size * 0.26}">${esc(p.slice(2, -1))}</tspan>` : esc(p)).join('')
    this.front.push(`<text x="${x}" y="${y}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}" fill="var(--${fill})"${mono ? ' class="m"' : ''}>${body}</text>`)
    return this
  }
  // A white box with one or more centred lines; the first is the name, the rest are notes.
  node(id, x, y, w, h, lines, { dash = false, tee = false, color = 'ink', mono = false, round = false } = {}) {
    this.n[id] = { x, y, w, h }
    this.mid.push(`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${round ? h / 2 : 0}" fill="var(--${tee ? 'tee' : 'node'})" stroke="var(--${tee ? 'teeEdge' : 'edge'})" stroke-width="1.25"${dash ? ' stroke-dasharray="4 3"' : ''}/>`)
    const L = [].concat(lines); const step = 17; const y0 = y + h / 2 - ((L.length - 1) * step) / 2 + 4.6
    L.forEach((s, i) => this.text(x + w / 2, y0 + i * step, s, i ? { size: 12, fill: 'muted', mono } : { size: 13.5, weight: 500, fill: color }))
    return this
  }
  // A labelled area. `tee` draws the glass box: mint, a green edge and the lock tag.
  area(id, x, y, w, h, label, { tee = false, open = false, at = 'top' } = {}) {
    this.n[id] = { x, y, w, h }
    this.back.push(`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${open ? 'none' : `var(--${tee ? 'tee' : 'field'})`}" stroke="var(--${tee ? 'teeEdge' : 'fieldEdge'})" stroke-width="1.25"${open ? ' stroke-dasharray="5 4"' : ''}/>`)
    const ty = at === 'top' ? y + 20 : y + h - 11
    if (tee) { this.lock(x + 11, ty - 11); this.text(x + 45, ty, label, { size: 12.5, weight: 500, anchor: 'start' }) }
    else if (label) this.text(x + 12, ty, label, { size: 12.5, anchor: 'start', fill: 'muted' })
    return this
  }
  lock(x, y) {
    this.front.push(`<g transform="translate(${x} ${y - 2})"><rect width="28" height="16" fill="var(--tag)" stroke="var(--tagInk)" stroke-width=".9"/><path d="M4.4 7.6V6a1.9 1.9 0 0 1 3.8 0v1.6" fill="none" stroke="var(--tagInk)" stroke-width="1"/><rect x="3.4" y="7.4" width="5.8" height="4.6" rx=".6" fill="var(--tagInk)"/><text x="18.8" y="11.4" font-size="8.2" font-weight="700" text-anchor="middle" fill="var(--tagInk)">TEE</text></g>`)
    return this
  }
  // 'id.side' or 'id.side+offset' (side l r t b), or [x, y].
  at(p) {
    if (Array.isArray(p)) return p
    const [, id, side, off] = p.match(/^(\w+)\.([lrtb])([+-]\d+)?$/); const b = this.n[id]; const o = Number(off ?? 0)
    return { l: [b.x, b.y + b.h / 2 + o], r: [b.x + b.w, b.y + b.h / 2 + o], t: [b.x + b.w / 2 + o, b.y], b: [b.x + b.w / 2 + o, b.y + b.h] }[side]
  }
  // An arrow along straight segments; a bend is a point in between.
  link(points, { label, lx, ly, anchor = 'middle', kind = 'line', dash = false, both = false, plain = false } = {}) {
    const P = points.map((p) => this.at(p)); const c = `var(--${kind})`
    const head = (a, b) => { const t = Math.atan2(b[1] - a[1], b[0] - a[0]); const q = (d) => `${(b[0] - 7.5 * Math.cos(t + d)).toFixed(1)} ${(b[1] - 7.5 * Math.sin(t + d)).toFixed(1)}`; return `<path d="M${q(0.42)}L${b[0]} ${b[1]}L${q(-0.42)}" fill="none" stroke="${c}" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round"/>` }
    this.mid.push(`<path d="M${P.map((p) => p.join(' ')).join('L')}" fill="none" stroke="${c}" stroke-width="1.4" stroke-linejoin="round"${dash ? ' stroke-dasharray="4 3"' : ''}/>${plain ? '' : head(P.at(-2), P.at(-1))}${both ? head(P[1], P[0]) : ''}`)
    if (label) { const L = [].concat(label); const mx = lx ?? (P[0][0] + P.at(-1)[0]) / 2; const my = ly ?? (P[0][1] + P.at(-1)[1]) / 2 - 8 - (L.length - 1) * 15; L.forEach((s, i) => this.text(mx, my + i * 15, s, { size: 12, fill: kind === 'line' ? 'muted' : kind, anchor })) }
    return this
  }
  rule(x1, y1, x2, y2) { this.back.push(`<path d="M${x1} ${y1}L${x2} ${y2}" stroke="var(--fieldEdge)" stroke-width="1.25" stroke-dasharray="5 4"/>`); return this }
  svg() { return `<svg xmlns="http://www.w3.org/2000/svg" width="${this.w}" height="${this.h}" viewBox="0 0 ${this.w} ${this.h}">${this.back.join('')}${this.mid.join('')}${this.front.join('')}</svg>` }
}
