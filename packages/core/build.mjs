import { copyFile, mkdir, writeFile, rm } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'
import { symbols } from '../../src/data/symbols.ts'

const output = resolve(import.meta.dirname, 'dist')
await rm(output, { recursive: true, force: true })
for (const { filePath } of symbols) {
  const target = resolve(output, filePath)
  await mkdir(dirname(target), { recursive: true })
  await copyFile(new URL('../../public/' + filePath, import.meta.url), target)
}
await writeFile(resolve(output, 'metadata.json'), JSON.stringify(symbols, null, 2) + '\n')
