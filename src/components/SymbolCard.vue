<script setup lang="ts">
import { showToast } from '../toast'
import type { SymbolMetadata } from '../types/symbol'

const props = defineProps<{ symbol: SymbolMetadata; place?: Pick<SymbolMetadata, 'category' | 'region'> }>()
const url = import.meta.env.BASE_URL + props.symbol.filePath

async function copy() {
  try {
    const response = await fetch(url)
    if (!response.ok) throw Error()
    await navigator.clipboard.writeText(await response.text())
    showToast(props.symbol, 'SVG copied')
  } catch {
    showToast(props.symbol, 'Could not copy. Open it and use Download SVG.', true)
  }
}
</script>

<template>
  <article class="catalog-card">
    <a :href="'#/symbols/' + symbol.id">
      <span class="catalog-preview" aria-hidden="true">
        <span class="catalog-art" :style="{ maskImage: `url(${url})` }"></span>
      </span>
      <strong>{{ symbol.name }}</strong>
      <small>{{ symbol.tifinagh ? symbol.tifinagh + ' ' : '' }}{{ (place ?? symbol).category }}, {{ (place ?? symbol).region }}{{ symbol.alsoFoundIn ? ` +${symbol.alsoFoundIn.length} ${symbol.alsoFoundIn.length > 1 ? 'places' : 'place'}` : '' }}</small>
    </a>
    <button class="catalog-copy" :aria-label="`Copy SVG: ${symbol.name}`" @click="copy">Copy</button>
  </article>
</template>
