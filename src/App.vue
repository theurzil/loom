<script setup lang="ts">
import { ref } from 'vue'
import { symbols } from './data/symbols'
import type { SymbolCategory } from './types/symbol'

type Filter = 'all' | SymbolCategory

const categories: { label: string; value: Filter }[] = [
  { label: 'All', value: 'all' },
  { label: 'Textiles', value: 'textiles' },
  { label: 'Pottery', value: 'pottery' },
  { label: 'Jewelry', value: 'jewelry' },
  { label: 'Tattoos', value: 'tattoos' },
]
const activeCategory = ref<Filter>('all')
const searchQuery = ref('')
</script>

<template>
  <div class="site-shell">
    <header class="site-header">
      <a class="wordmark" href="#top" aria-label="Loom home">loom</a>
      <nav class="main-nav" aria-label="Primary navigation">
        <a href="#symbols">Symbols</a>
        <a href="#about">About</a>
      </nav>
      <a class="github-link" href="https://github.com/theurzil/loom" target="_blank" rel="noreferrer">GitHub <span aria-hidden="true">↗</span></a>
    </header>
    <main id="top">
      <section class="introduction" aria-labelledby="intro-title">
        <p class="eyebrow">A living visual archive</p>
        <h1 id="intro-title">Amazigh symbols, made accessible.</h1>
        <p class="intro-copy">An open-source collection of traditional North African geometric motifs, available as SVGs.</p>
      </section>
      <section id="symbols" class="collection" aria-labelledby="collection-title">
        <div class="collection-heading">
          <div><p class="eyebrow">Collection</p><h2 id="collection-title">Explore the symbols</h2></div>
          <label class="search-field">
            <span class="sr-only">Search symbols</span>
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor"><circle cx="11" cy="11" r="6.5" /><path d="m16 16 4 4" /></svg>
            <input v-model="searchQuery" type="search" placeholder="Search symbols" />
          </label>
        </div>
        <div class="filters" aria-label="Filter symbols by category">
          <button v-for="category in categories" :key="category.value" type="button" :class="{ active: activeCategory === category.value }" :aria-pressed="activeCategory === category.value" @click="activeCategory = category.value">{{ category.label }}</button>
        </div>
        <div class="symbol-grid" aria-live="polite">
          <div v-if="symbols.length === 0" class="empty-state">
            <div class="empty-state-mark" aria-hidden="true">✦</div>
            <h3>The collection is taking shape.</h3>
            <p>Authentic symbols will appear here as they are researched and documented.</p>
          </div>
        </div>
      </section>
    </main>
    <footer id="about" class="site-footer"><p class="footer-name">loom</p><p>An open-source library preserving and sharing Amazigh geometric heritage.</p></footer>
  </div>
</template>
