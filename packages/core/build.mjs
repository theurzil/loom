import { copyFile, mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'
import { symbols } from '../../src/data/symbols.ts'

const output = resolve(import.meta.dirname, 'dist')
const camelCase = id => id.replace(/-(.)/g, (_, letter) => letter.toUpperCase())

await rm(output, { recursive: true, force: true })
const js = []
const types = []
const components = []
const componentTypes = []
const astro = []
await mkdir(resolve(output, 'astro'), { recursive: true })
await copyFile(new URL('src/Symbol.astro', import.meta.url), resolve(output, 'astro/Symbol.astro'))
for (const { id, name, filePath } of symbols) {
  const source = new URL('../../public/' + filePath, import.meta.url)
  const target = resolve(output, filePath)
  await mkdir(dirname(target), { recursive: true })
  await copyFile(source, target)
  const key = camelCase(id)
  const component = key[0].toUpperCase() + key.slice(1)
  const svg = (await readFile(source, 'utf8')).replace(/\s*\n\s*/g, '')
  js.push(`export const ${key} = ${JSON.stringify(svg)}`)
  types.push(`/** ${name} */\nexport declare const ${key}: string`)
  components.push(`export const ${component} = /* @__PURE__ */ createSymbol('${component}', svgs.${key})`)
  astro.push(`export { default as ${component} } from './astro/${component}.astro'`)
  await writeFile(resolve(output, `astro/${component}.astro`), `---\nimport Symbol from './Symbol.astro'\nimport { ${key} } from '../index.js'\n---\n<Symbol svg={${key}} {...Astro.props} />\n`)
  componentTypes.push(`/** ${name} */\nexport declare const ${component}: LoomSymbol`)
}
await writeFile(resolve(output, 'index.js'), js.join('\n') + '\n')
await writeFile(resolve(output, 'index.d.ts'), types.join('\n') + '\n')

const propTypes = `  /** Width and height in pixels. Default 48. */
  size?: number
  /** Line thickness in pixels, the same at any size. Default 1.5. */
  stroke?: number
`
const frameworks = {
  react: `import type { ForwardRefExoticComponent, RefAttributes, SVGAttributes } from 'react'

export interface LoomProps extends Omit<SVGAttributes<SVGSVGElement>, 'stroke' | 'strokeWidth' | 'width' | 'height' | 'viewBox' | 'children' | 'dangerouslySetInnerHTML'> {
${propTypes}}
export type LoomSymbol = ForwardRefExoticComponent<LoomProps & RefAttributes<SVGSVGElement>>
`,
  vue: `import type { FunctionalComponent, SVGAttributes } from 'vue'

export interface LoomProps extends /* @vue-ignore */ Omit<SVGAttributes, 'stroke' | 'stroke-width' | 'width' | 'height' | 'viewBox' | 'innerHTML'> {
${propTypes}}
export type LoomSymbol = FunctionalComponent<LoomProps>
`,
  astro: `import type { HTMLAttributes } from 'astro/types'

export interface LoomProps extends Omit<HTMLAttributes<'svg'>, 'stroke' | 'stroke-width' | 'width' | 'height' | 'viewBox'> {
${propTypes}}
export type LoomSymbol = (props: LoomProps) => any
`,
}
for (const [framework, header] of Object.entries(frameworks)) {
  await writeFile(resolve(output, `${framework}.d.ts`), `${header}\n${componentTypes.join('\n')}\n`)
  if (framework === 'astro') continue
  await copyFile(new URL(`src/create-${framework}.js`, import.meta.url), resolve(output, `create-${framework}.js`))
  await writeFile(resolve(output, `${framework}.js`), `import * as svgs from './index.js'\nimport { createSymbol } from './create-${framework}.js'\n\n${components.join('\n')}\n`)
}
await writeFile(resolve(output, 'astro.js'), astro.join('\n') + '\n')

const metadata = JSON.stringify(symbols, null, 2)
const model = await readFile(new URL('../../src/types/symbol.ts', import.meta.url), 'utf8')
await writeFile(resolve(output, 'metadata.json'), metadata + '\n')
await writeFile(resolve(output, 'metadata.js'), `export const symbols = ${metadata}\n`)
await writeFile(resolve(output, 'metadata.d.ts'), `${model}\nexport declare const symbols: SymbolMetadata[]\n`)
