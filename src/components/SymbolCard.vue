<script setup lang="ts">
import { onUnmounted, ref } from 'vue'
import type { SymbolMetadata } from '../types/symbol'

const props = defineProps<{ symbol: SymbolMetadata }>()
const url = import.meta.env.BASE_URL + props.symbol.filePath
const label = ref('Copy')
let timer = 0

async function copy() {
  try {
    const response = await fetch(url)
    if (!response.ok) throw Error()
    await navigator.clipboard.writeText(await response.text())
    label.value = 'Copied'
  } catch {
    label.value = 'Failed'
  }
  clearTimeout(timer)
  timer = window.setTimeout(() => { label.value = 'Copy' }, 1600)
}
onUnmounted(() => clearTimeout(timer))
</script>

<template>
  <article class="catalog-card">
    <a :href="'#/symbols/' + symbol.id">
      <span class="catalog-preview" aria-hidden="true">
        <span class="catalog-art" :style="{ maskImage: `url(${url})` }"></span>
      </span>
      <strong>{{ symbol.name }}</strong>
      <small>{{ symbol.tifinagh ? symbol.tifinagh + ' ' : '' }}{{ symbol.category }}, {{ symbol.region }}</small>
    </a>
    <button class="catalog-copy" :aria-label="`${label} SVG: ${symbol.name}`" @click="copy">{{ label }}</button>
  </article>
</template>
