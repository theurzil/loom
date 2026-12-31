import { createElement, forwardRef } from 'react'

export function createSymbol(name, svg) {
  const __html = svg.slice(svg.indexOf('>') + 1, -'</svg>'.length)
  const Symbol = forwardRef(({ size = 48, stroke = 1.5, ...props }, ref) => createElement('svg', {
    xmlns: 'http://www.w3.org/2000/svg',
    width: size,
    height: size,
    viewBox: '0 0 88 88',
    fill: 'none',
    stroke: 'currentColor',
    // Symbols are drawn on an 88 unit square. This keeps the line at `stroke` pixels.
    strokeWidth: stroke * 88 / size,
    ...(props['aria-label'] ? { role: 'img' } : { 'aria-hidden': true }),
    ...props,
    ref,
    dangerouslySetInnerHTML: { __html },
  }))
  Symbol.displayName = name
  return Symbol
}
