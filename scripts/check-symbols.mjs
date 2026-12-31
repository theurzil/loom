import assert from 'node:assert/strict'
import { glob, readFile } from 'node:fs/promises'
import { test } from 'node:test'
import { symbols } from '../src/data/symbols.ts'

const root = new URL('../public/', import.meta.url)
const required = ['id', 'name', 'kind', 'category', 'region', 'filePath', 'description', 'interpretation', 'source', 'sourceUrl', 'certainty']

test('ids are unique and safe to use in URLs', () => {
  assert.equal(new Set(symbols.map(symbol => symbol.id)).size, symbols.length)
  for (const { id } of symbols) assert.match(id, /^[a-z]+(-[a-z]+)*$/)
})

test('every record is complete', () => {
  for (const symbol of symbols) {
    for (const key of required) assert.ok(symbol[key], `${symbol.id} is missing ${key}`)
    assert.ok(symbol.tags.length, `${symbol.id} has no tags`)
    assert.equal(new URL(symbol.sourceUrl).protocol, 'https:')
  }
})

test('every shared place has its own source', () => {
  for (const { id, category, region, alsoFoundIn } of symbols) {
    if (!alsoFoundIn) continue
    const places = [{ category, region }, ...alsoFoundIn].map(place => `${place.category}, ${place.region}`)
    assert.ok(places.length > 1, id)
    assert.equal(new Set(places).size, places.length, `${id} repeats a place`)
    for (const place of alsoFoundIn) {
      assert.ok(place.category && place.region && place.source, id)
      assert.equal(new URL(place.sourceUrl).protocol, 'https:')
    }
  }
})

test('every record has a clean SVG', async () => {
  for (const { id, filePath } of symbols) {
    const svg = await readFile(new URL(filePath, root), 'utf8')
    assert.match(svg, /^<svg [^>]*viewBox="0 0 88 88"[^>]*stroke="currentColor"/, id)
    assert.doesNotMatch(svg, /<(script|image|foreignObject|style|use)|href=|\son\w+=|NaN/i, id)
  }
})

test('every SVG has a record', async () => {
  const known = new Set(symbols.map(symbol => symbol.filePath))
  for await (const file of glob('symbols/**/*.svg', { cwd: root })) {
    assert.ok(known.has(file), `${file} has no record`)
  }
})
