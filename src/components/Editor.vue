<script setup lang="ts">
import { computed, ref, reactive, onMounted } from 'vue'
import type { SymbolMetadata } from '../types/symbol'
import RangeSlider from './RangeSlider.vue'
const props = defineProps<{item: SymbolMetadata}>()
const paths = ref('')
const notice = ref('')
const tokens = getComputedStyle(document.documentElement)
const tokenColor = (name: string) => tokens.getPropertyValue(name).trim()
const defaults = {
  size: 88, width: 2, rotation: 0, padding: 0, opacity: 1, radius: 0,
  flipX: false, flipY: false, filled: false,
  stroke: tokenColor('--editor-stroke'), fill: tokenColor('--editor-fill'),
  start: tokenColor('--editor-fill'), end: tokenColor('--editor-accent'),
  background: 'Transparent', cap: 'butt', join: 'miter',
}
const o = reactive({...defaults})
onMounted(async () => {
  try {
    const response = await fetch(import.meta.env.BASE_URL + props.item.filePath)
    if (!response.ok) throw Error()
    const root = new DOMParser().parseFromString(await response.text(),'image/svg+xml').documentElement
    if(root.localName !== 'svg') throw Error()
    paths.value = root.innerHTML.trim()
  } catch { notice.value = 'Could not load this symbol.' }
})
const svg = computed(() => {
  const gradient = o.background === 'Linear' ? 'linearGradient' : 'radialGradient'
  const solid = o.background === 'Solid'
  const scale = 1-o.padding/44
  const bg = o.background === 'Transparent' ? '' :
    (solid ? '' : `<defs><${gradient} id="bg-${props.item.id}"><stop stop-color="${o.start}"/><stop offset="1" stop-color="${o.end}"/></${gradient}></defs>`) +
    `<rect width="88" height="88" rx="${o.radius}" fill="${solid ? o.start : 'url(#bg-'+props.item.id+')'}"/>`
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${o.size}" height="${o.size}" viewBox="0 0 88 88">
  ${bg}
  <g color="${o.stroke}" stroke="${o.stroke}" fill="${o.filled ? o.fill : 'none'}" stroke-width="${o.width}" stroke-linecap="${o.cap}" stroke-linejoin="${o.join}" opacity="${o.opacity}" transform="translate(44 44) rotate(${o.rotation}) scale(${scale*(o.flipX?-1:1)} ${scale*(o.flipY?-1:1)}) translate(-44 -44)">
    ${paths.value}
  </g>
</svg>`
})
async function copy(format:string) {
  const jsx = svg.value.replace(/(stroke|stop)-(width|linecap|linejoin|color)/g, (_,a,b) => a+b[0].toUpperCase()+b.slice(1))
  const code = format==='Vue' ? '<template>\n'+svg.value+'\n</template>' : format==='React' ? 'export default function LoomSymbol() {\n  return (\n'+jsx+'\n  )\n}' : svg.value
  try { await navigator.clipboard.writeText(code); notice.value = format+' copied.' }
  catch { notice.value = 'Clipboard unavailable. Use Download SVG.' }
}
function download() {
  const url = URL.createObjectURL(new Blob([svg.value],{type:'image/svg+xml'}))
  const a = document.createElement('a')
  a.href=url
  a.download=props.item.id+'.svg'
  a.click()
  setTimeout(()=>URL.revokeObjectURL(url),1000)
}
</script>
<template><section><h2>Customise SVG</h2><div class="preview" role="img" :aria-label="item.name" v-html="svg"></div>
<div class="controls">
<RangeSlider v-model="o.size" label="Icon size" :min="8" :max="512" unit="px" />
<RangeSlider v-model="o.width" label="Stroke width" :min="0" :max="12" :step="0.5" />
<RangeSlider v-model="o.rotation" label="Rotation" :min="0" :max="360" unit="°" />
<RangeSlider v-model="o.padding" label="Padding" :min="0" :max="40" />
<RangeSlider v-model="o.opacity" label="Opacity" :min="0" :max="1" :step="0.05" unit="%" />
<RangeSlider v-model="o.radius" label="Background radius" :min="0" :max="44" />
<label>stroke colour<input type="color" v-model="o.stroke"></label>
<label>fill colour<input type="color" v-model="o.fill"></label>
<label>start colour<input type="color" v-model="o.start"></label>
<label>end colour<input type="color" v-model="o.end"></label>
<label><input type="checkbox" v-model="o.filled"> Enable fill</label>
<label><input type="checkbox" v-model="o.flipX"> Flip horizontally</label>
<label><input type="checkbox" v-model="o.flipY"> Flip vertically</label>
<label>cap<select v-model="o.cap"><option>butt</option><option>round</option><option>square</option></select></label>
<label>join<select v-model="o.join"><option>miter</option><option>round</option><option>bevel</option></select></label>
<label>background<select v-model="o.background"><option>Transparent</option><option>Solid</option><option>Linear</option><option>Radial</option></select></label>
</div><div class="filters"><button @click="Object.assign(o,defaults)">Reset</button>
<button v-for="f in ['SVG','Vue','React','HTML']" :key="f" :disabled="!paths" @click="copy(f)">Copy {{ f }}</button>
<button :disabled="!paths" @click="download">Download SVG</button></div><p role="status">{{ notice }}</p></section></template>
