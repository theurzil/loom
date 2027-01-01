import assert from 'node:assert/strict'
import { access, readFile } from 'node:fs/promises'
import { test } from 'node:test'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { createSSRApp, h } from 'vue'
import { renderToString } from 'vue/server-renderer'
import { symbols } from '../src/data/symbols.ts'

await import('../packages/core/build.mjs')
const svgs = await import('../packages/core/dist/index.js')
const react = await import('../packages/core/dist/react.js')
const vue = await import('../packages/core/dist/vue.js')

const renderers = {
  react: (name, props) => renderToStaticMarkup(createElement(react[name], props)),
  vue: (name, props) => renderToString(createSSRApp({ render: () => h(vue[name], props) })),
}

for (const [framework, render] of Object.entries(renderers)) {
  test(`${framework} has a component for every symbol`, async () => {
    const components = framework === 'react' ? react : vue
    assert.equal(Object.keys(components).length, symbols.length)
    for (const [key, svg] of Object.entries(svgs)) {
      const html = await render(key[0].toUpperCase() + key.slice(1))
      assert.ok(html.endsWith(svg.slice(svg.indexOf('>') + 1)), key)
    }
  })

  test(`${framework} props`, async () => {
    const plain = await render('Yaz')
    assert.match(plain, /width="48" height="48"/)
    assert.match(plain, /stroke-width="2.75"/)
    assert.match(plain, /aria-hidden="true"/)

    const custom = await render('Yaz', { size: 22, stroke: 2, color: 'red', 'aria-label': 'Yaz' })
    assert.match(custom, /width="22" height="22"/)
    assert.match(custom, /stroke-width="8"/)
    assert.match(custom, /color="red"/)
    assert.match(custom, /role="img"/)
    assert.doesNotMatch(custom, /aria-hidden/)
  })
}

test('astro has the same components', async () => {
  const dist = new URL('../packages/core/dist/', import.meta.url)
  const names = [...(await readFile(new URL('astro.js', dist), 'utf8')).matchAll(/as (\w+) \} from '\.\/(.+)'/g)]
  assert.deepEqual(names.map(([, name]) => name).sort(), Object.keys(react).sort())
  for (const [, , file] of names) await access(new URL(file, dist))
})
