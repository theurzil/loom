<script setup lang="ts">
import { computed, ref } from 'vue'
import { symbols } from '../data/symbols'
import type { SymbolMetadata } from '../types/symbol'
import SymbolCard from './SymbolCard.vue'
import WovenPanel from './WovenPanel.vue'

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
const placesOf = (symbol: SymbolMetadata) => [symbol, ...(symbol.alsoFoundIn ?? [])]
const regions = [...new Set(symbols.flatMap(placesOf).map(place => place.region))].sort()
const categories = [...new Set(symbols.flatMap(placesOf).map(place => place.category))].sort()
const filtered = computed(() => Boolean(query.value || kind.value || category.value || region.value))
const results = computed(() => {
  const words = query.value.trim().toLowerCase().split(/\s+/)
  return symbols.flatMap(symbol => {
    const places = placesOf(symbol)
    // "Middle Atlas, Morocco" also covers "Ait Yusi, Middle Atlas, Morocco"
    const place = places.find(({ category: type, region: name }) =>
      (!category.value || type === category.value)
      && (!region.value || name === region.value || name.endsWith(' ' + region.value)))
    const text = [symbol.name, symbol.description, symbol.tifinagh, symbol.amazighName, symbol.kind,
      ...places.flatMap(({ category, region }) => [category, region]), ...symbol.tags].join(' ').toLowerCase()
    return place && (!kind.value || symbol.kind === kind.value) && words.every(word => text.includes(word))
      ? [{ symbol, place }] : []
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
    <header class="hero">
      <div class="hero-copy">
        <h1 id="catalog-title">Amazigh symbols, drawn from the record</h1>
        <p>{{ symbols.length }} motifs, patterns and Tifinagh letters from tattoos, rugs, pottery and jewelry. Edit any SVG, turn it into a pattern, and see the page or object it came from.</p>
      </div>
      <WovenPanel />
    </header>
    <div class="catalog-search" role="search" aria-label="Search the symbol library">
      <label>Search
        <input v-model="query" type="search" placeholder="Try lozenge, tattoo, Rif or ⵣ">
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
      <li v-for="{ symbol, place } in results" :key="symbol.id">
        <SymbolCard :symbol="symbol" :place="place" />
      </li>
    </ul>
    <p v-else class="catalog-empty">No matching forms. Try another search or clear your filters.</p>
  </section>
</template>
