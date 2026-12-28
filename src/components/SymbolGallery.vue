<script setup lang="ts">
import { computed, ref } from 'vue'
import { symbols } from '../data/symbols'
import type { SymbolMetadata } from '../types/symbol'

const base = import.meta.env.BASE_URL
const query = ref('')
const kind = ref<SymbolMetadata['kind'] | ''>('')
const region = ref('')
const category = ref('')
const kinds = [
  { value: '', label: 'All forms' },
  { value: 'Symbol', label: 'Symbols' },
  { value: 'Pattern', label: 'Patterns' },
  { value: 'Letter', label: 'Letters' },
] as const
const regions = [...new Set(symbols.map(symbol => symbol.region))].sort()
const categories = [...new Set(symbols.map(symbol => symbol.category))].sort()
const filtered = computed(() => Boolean(query.value || kind.value || category.value || region.value))
const results = computed(() => {
  const words = query.value.trim().toLowerCase().split(/\s+/)
  return symbols.filter(symbol => {
    const text = [symbol.name, symbol.description, symbol.tifinagh, symbol.amazighName,
      symbol.category, symbol.kind, symbol.region, ...symbol.tags].join(' ').toLowerCase()
    return (!kind.value || symbol.kind === kind.value)
      && (!category.value || symbol.category === category.value)
      && (!region.value || symbol.region === region.value)
      && words.every(word => text.includes(word))
  })
})

function clearFilters() {
  query.value = ''
  kind.value = ''
  region.value = ''
  category.value = ''
}
</script>

<template>
  <section aria-labelledby="catalog-title">
    <header class="catalog-heading">
      <h1 id="catalog-title">Symbol library</h1>
      <p>Browse documented Amazigh motifs, repeating patterns, and Tifinagh letters. Open a form to edit or export its SVG.</p>
    </header>
    <div class="catalog-search" role="search" aria-label="Search the symbol library">
      <label>Search
        <input v-model="query" type="search" placeholder="Search names, regions, or tags">
      </label>
      <label>Category
        <select v-model="category"><option value="">All categories</option>
          <option v-for="name in categories" :key="name">{{ name }}</option>
        </select>
      </label>
      <label>Region
        <select v-model="region"><option value="">All regions</option>
          <option v-for="name in regions" :key="name">{{ name }}</option>
        </select>
      </label>
    </div>
    <div class="catalog-row">
      <div class="catalog-kinds" role="group" aria-label="Form type">
        <button v-for="type in kinds" :key="type.value" :aria-pressed="kind === type.value"
          @click="kind = type.value">{{ type.label }}</button>
      </div>
      <div class="catalog-summary">
        <span role="status">{{ results.length }} {{ results.length === 1 ? 'form' : 'forms' }}</span>
        <button v-if="filtered" @click="clearFilters">Clear filters</button>
      </div>
    </div>
    <ul v-if="results.length" class="catalog-grid">
      <li v-for="symbol in results" :key="symbol.id">
        <a class="catalog-card" :href="'#/symbols/' + symbol.id">
          <span class="catalog-preview" aria-hidden="true">
            <span class="catalog-art" :style="{ maskImage: 'url(' + base + symbol.filePath + ')' }"></span>
          </span>
          <strong>{{ symbol.name }}</strong>
          <small>{{ symbol.kind }} / {{ symbol.category }}</small>
        </a>
      </li>
    </ul>
    <p v-else class="catalog-empty">No matching forms. Try another search or clear your filters.</p>
  </section>
</template>
