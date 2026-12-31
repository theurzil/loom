import { h } from 'vue'

export function createSymbol(name, svg) {
  const innerHTML = svg.slice(svg.indexOf('>') + 1, -'</svg>'.length)
  const Symbol = ({ size, stroke }, { attrs }) => h('svg', {
    xmlns: 'http://www.w3.org/2000/svg',
    width: size,
    height: size,
    viewBox: '0 0 88 88',
    fill: 'none',
    stroke: 'currentColor',
    // Symbols are drawn on an 88 unit square. This keeps the line at `stroke` pixels.
    'stroke-width': stroke * 88 / size,
    ...(attrs['aria-label'] ? { role: 'img' } : { 'aria-hidden': 'true' }),
    innerHTML,
  })
  Symbol.props = {
    size: { type: Number, default: 48 },
    stroke: { type: Number, default: 1.5 },
  }
  Symbol.displayName = name
  return Symbol
}
