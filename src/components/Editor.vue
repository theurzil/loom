<script setup lang="ts">
import { computed, onMounted, reactive, ref } from 'vue'
import type { SymbolMetadata } from '../types/symbol'
import { showToast } from '../toast'
import RangeSlider from './RangeSlider.vue'

const props = defineProps<{ item: SymbolMetadata }>()
const paths = ref('')
const notice = ref('')
const mode = ref<'Icon' | 'Pattern'>('Icon')
const tokens = getComputedStyle(document.documentElement)
const tokenColor = (name: string) => tokens.getPropertyValue(name).trim()
const defaults = {
  size: 88, width: 2, rotation: 0, padding: 0, opacity: 1, radius: 0,
  flipX: false, flipY: false, filled: false,
  stroke: tokenColor('--editor-stroke'), fill: tokenColor('--editor-fill'),
  start: tokenColor('--editor-fill'), end: tokenColor('--editor-accent'),
  background: 'Transparent', cap: 'butt', join: 'miter', repeat: 'Grid',
}
const o = reactive({ ...defaults })

onMounted(async () => {
  try {
    const response = await fetch(import.meta.env.BASE_URL + props.item.filePath)
    if (!response.ok) throw Error()
    const root = new DOMParser().parseFromString(await response.text(), 'image/svg+xml').documentElement
    if (root.localName !== 'svg') throw Error()
    paths.value = root.innerHTML.trim().replaceAll(' xmlns="http://www.w3.org/2000/svg"', '')
  } catch {
    notice.value = 'Could not load this symbol.'
  }
})

const art = computed(() => {
  const scale = 1 - o.padding / 44
  return `<g color="${o.stroke}" stroke="${o.stroke}" fill="${o.filled ? o.fill : 'none'}" stroke-width="${o.width}" stroke-linecap="${o.cap}" stroke-linejoin="${o.join}" opacity="${o.opacity}" transform="translate(44 44) rotate(${o.rotation}) scale(${scale * (o.flipX ? -1 : 1)} ${scale * (o.flipY ? -1 : 1)}) translate(-44 -44)">
    ${paths.value}
  </g>`
})

const icon = computed(() => {
  const gradient = o.background === 'Linear' ? 'linearGradient' : 'radialGradient'
  const solid = o.background === 'Solid'
  const id = 'bg-' + props.item.id
  const background = o.background === 'Transparent' ? '' :
    (solid ? '' : `<defs><${gradient} id="${id}"><stop stop-color="${o.start}"/><stop offset="1" stop-color="${o.end}"/></${gradient}></defs>`) +
    `<rect width="88" height="88" rx="${o.radius}" fill="${solid ? o.start : `url(#${id})`}"/>`
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${o.size}" height="${o.size}" viewBox="0 0 88 88">
  ${background}
  ${art.value}
</svg>`
})

// Each tile holds enough copies for its edges to meet when repeated.
const layouts: Record<string, { width: number; height: number; copies: string[] }> = {
  Grid: { width: 88, height: 88, copies: [''] },
  Brick: { width: 88, height: 176, copies: ['', 'translate(-44 88)', 'translate(44 88)'] },
  Mirror: { width: 176, height: 176, copies: ['', 'translate(176 0) scale(-1 1)', 'translate(0 176) scale(1 -1)', 'translate(176 176) scale(-1 -1)'] },
}
const tileSize = computed(() => {
  const { width, height } = layouts[o.repeat]
  return { width: width * o.size / 88, height: height * o.size / 88 }
})
const tile = computed(() => {
  const { width, height, copies } = layouts[o.repeat]
  const background = o.background === 'Transparent' ? '' : `<rect width="${width}" height="${height}" fill="${o.start}"/>`
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${tileSize.value.width}" height="${tileSize.value.height}" viewBox="0 0 ${width} ${height}">
  ${background}
  ${copies.map(transform => transform ? `<g transform="${transform}">${art.value}</g>` : art.value).join('\n  ')}
</svg>`
})
const tileUrl = computed(() => `url("data:image/svg+xml,${encodeURIComponent(tile.value.replace(/\s*\n\s*/g, ''))}")`)
const output = computed(() => mode.value === 'Icon' ? icon.value : tile.value)
const formats = computed(() => mode.value === 'Icon' ? ['SVG', 'Vue', 'React'] : ['SVG', 'CSS'])

// The package component, when size, stroke width and colour are the only edits.
function component(format: string) {
  const simple = (Object.keys(defaults) as (keyof typeof defaults)[])
    .every(key => ['size', 'width', 'stroke'].includes(key) || o[key] === defaults[key])
  if (!simple || !o.width) return
  const name = ('-' + props.item.id).replace(/-(.)/g, (_, letter) => letter.toUpperCase())
  const stroke = +(o.width * o.size / 88).toFixed(2)
  const color = o.stroke === defaults.stroke ? '' : ` color="${o.stroke}"`
  const importLine = `import { ${name} } from '@loom-icons/core/${format.toLowerCase()}'`
  return format === 'Vue'
    ? `<script setup>\n${importLine}\n<\/script>\n\n<template>\n  <${name} :size="${o.size}" :stroke="${stroke}"${color} />\n</template>`
    : `${importLine}\n\n<${name} size={${o.size}} stroke={${stroke}}${color} />`
}

async function copy(format: string) {
  const jsx = output.value.replace(/ ([a-z]+)-([a-z])([a-z]*)=/g, (_, a, b, c) => ` ${a}${b.toUpperCase()}${c}=`)
  const short = format === 'Vue' || format === 'React' ? component(format) : undefined
  const code = short ? short
    : format === 'Vue' ? `<template>\n${output.value}\n</template>`
    : format === 'React' ? `export default function LoomSymbol() {\n  return (\n${jsx}\n  )\n}`
    : format === 'CSS' ? `background-image: ${tileUrl.value};`
    : output.value
  try {
    await navigator.clipboard.writeText(code)
    showToast(props.item, short ? `${format} component copied` : `${format} copied`)
  } catch {
    showToast(props.item, 'Could not copy. Use Download SVG.', true)
  }
}

function download() {
  const url = URL.createObjectURL(new Blob([output.value], { type: 'image/svg+xml' }))
  const a = document.createElement('a')
  a.href = url
  a.download = props.item.id + (mode.value === 'Pattern' ? '-pattern.svg' : '.svg')
  a.click()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}
</script>

<template>
  <section class="editor" aria-label="SVG editor">
    <div class="editor-stage">
      <div class="segmented" role="group" aria-label="Output">
        <button v-for="name in (['Icon', 'Pattern'] as const)" :key="name" :aria-pressed="mode === name" @click="mode = name">{{ name }}</button>
      </div>
      <div v-if="mode === 'Icon'" class="preview" role="img" :aria-label="item.name" v-html="icon"></div>
      <div v-else class="preview" role="img" :aria-label="item.name + ' pattern'" :style="{ backgroundImage: tileUrl }"></div>
      <div class="editor-actions">
        <button class="primary" :disabled="!paths" @click="download">Download SVG</button>
        <button v-for="format in formats" :key="format" :disabled="!paths" @click="copy(format)">Copy {{ format }}</button>
      </div>
      <p v-if="notice" class="editor-notice" role="alert">{{ notice }}</p>
    </div>
    <div class="controls">
      <fieldset v-if="mode === 'Pattern'">
        <legend>Repeat</legend>
        <div class="segmented" role="group" aria-label="Repeat layout">
          <button v-for="(_, name) in layouts" :key="name" :aria-pressed="o.repeat === name" @click="o.repeat = name">{{ name }}</button>
        </div>
      </fieldset>
      <fieldset>
        <legend>Stroke</legend>
        <RangeSlider v-model="o.width" label="Stroke width" :min="0" :max="12" :step="0.5" />
        <label class="swatch">Colour<input v-model="o.stroke" type="color"></label>
        <div class="control-pair">
          <label>Cap<select v-model="o.cap"><option>butt</option><option>round</option><option>square</option></select></label>
          <label>Join<select v-model="o.join"><option>miter</option><option>round</option><option>bevel</option></select></label>
        </div>
      </fieldset>
      <fieldset>
        <legend>Shape</legend>
        <RangeSlider v-model="o.size" :label="mode === 'Icon' ? 'Export size' : 'Motif size'" :min="8" :max="512" unit="px" />
        <RangeSlider v-model="o.padding" label="Padding" :min="0" :max="40" />
        <RangeSlider v-model="o.rotation" label="Rotation" :min="0" :max="360" unit="°" />
        <RangeSlider v-model="o.opacity" label="Opacity" :min="0" :max="1" :step="0.05" unit="%" />
        <div class="control-pair">
          <label class="check"><input v-model="o.flipX" type="checkbox"> Flip horizontally</label>
          <label class="check"><input v-model="o.flipY" type="checkbox"> Flip vertically</label>
        </div>
      </fieldset>
      <fieldset>
        <legend>Fill and background</legend>
        <label class="check"><input v-model="o.filled" type="checkbox"> Fill the shape</label>
        <label v-if="o.filled" class="swatch">Fill colour<input v-model="o.fill" type="color"></label>
        <label>Background<select v-model="o.background"><option>Transparent</option><option>Solid</option>
          <template v-if="mode === 'Icon' || ['Linear', 'Radial'].includes(o.background)"><option>Linear</option><option>Radial</option></template></select></label>
        <template v-if="o.background !== 'Transparent'">
          <label class="swatch">Background colour<input v-model="o.start" type="color"></label>
          <template v-if="mode === 'Icon'">
            <label v-if="o.background !== 'Solid'" class="swatch">End colour<input v-model="o.end" type="color"></label>
            <RangeSlider v-model="o.radius" label="Corner radius" :min="0" :max="44" />
          </template>
        </template>
      </fieldset>
      <button @click="Object.assign(o, defaults)">Reset</button>
    </div>
  </section>
</template>
