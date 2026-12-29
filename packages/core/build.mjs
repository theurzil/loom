import { copyFile, mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'
import { symbols } from '../../src/data/symbols.ts'

const output = resolve(import.meta.dirname, 'dist')
const camelCase = id => id.replace(/-(.)/g, (_, letter) => letter.toUpperCase())

await rm(output, { recursive: true, force: true })
const js = []
const types = []
for (const { id, name, filePath } of symbols) {
  const source = new URL('../../public/' + filePath, import.meta.url)
  const target = resolve(output, filePath)
  await mkdir(dirname(target), { recursive: true })
  await copyFile(source, target)
  const svg = (await readFile(source, 'utf8')).replace(/\s*\n\s*/g, '')
  js.push(`export const ${camelCase(id)} = ${JSON.stringify(svg)}`)
  types.push(`/** ${name} */\nexport declare const ${camelCase(id)}: string`)
}
await writeFile(resolve(output, 'index.js'), js.join('\n') + '\n')
await writeFile(resolve(output, 'index.d.ts'), types.join('\n') + '\n')

const metadata = JSON.stringify(symbols, null, 2)
const model = await readFile(new URL('../../src/types/symbol.ts', import.meta.url), 'utf8')
await writeFile(resolve(output, 'metadata.json'), metadata + '\n')
await writeFile(resolve(output, 'metadata.js'), `export const symbols = ${metadata}\n`)
await writeFile(resolve(output, 'metadata.d.ts'), `${model}\nexport declare const symbols: SymbolMetadata[]\n`)
