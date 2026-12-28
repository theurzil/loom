<script setup lang="ts">
import { computed, nextTick, onMounted, onUnmounted, ref } from 'vue'
import Editor from './components/Editor.vue'
import SymbolGallery from './components/SymbolGallery.vue'
import { symbols } from './data/symbols'
import './styles/gallery.css'

const route = ref(location.hash)
const base = import.meta.env.BASE_URL
const home = base + '#/symbols'
const missingPath = ![base, base + 'index.html'].includes(location.pathname)
const isGallery = computed(() => !missingPath && ['', '#', '#symbols', '#/symbols'].includes(route.value))
const isAbout = computed(() => ['#about', '#/about'].includes(route.value))
const item = computed(() => symbols.find(symbol => route.value === '#/symbols/' + symbol.id))
const main = ref<HTMLElement>()
const dark = ref(localStorage.theme ? localStorage.theme === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches)

async function navigate() {
  route.value = location.hash
  await nextTick()
  main.value?.focus({ preventScroll: true })
  window.scrollTo(0, 0)
}

function toggleTheme() {
  dark.value = !dark.value
  localStorage.theme = dark.value ? 'dark' : 'light'
}

onMounted(() => window.addEventListener('hashchange', navigate))
onUnmounted(() => window.removeEventListener('hashchange', navigate))
</script>

<template>
  <div class="surface" :class="{ dark }">
    <div class="site-shell">
      <header class="site-header">
        <a class="wordmark" :href="home" aria-label="Loom home"><span class="brand-art" aria-hidden="true"></span></a>
        <nav class="main-nav" aria-label="Main navigation">
          <a :href="home" :aria-current="isGallery ? 'page' : undefined">Symbols</a>
          <a :href="base + '#/about'" :aria-current="isAbout ? 'page' : undefined">About</a>
          <a href="https://github.com/theurzil/loom">GitHub</a>
        </nav>
        <button class="github-link" :aria-pressed="dark" @click="toggleTheme">Dark mode</button>
      </header>
      <main ref="main" tabindex="-1" class="browser-page">
        <KeepAlive><SymbolGallery v-if="isGallery" /></KeepAlive>
        <template v-if="item">
          <a class="back-link" href="#/symbols">Back to symbols</a>
          <header class="catalog-heading">
            <span class="catalog-meta">{{ item.kind }} / {{ item.category }}</span>
            <h1>{{ item.name }}</h1>
            <p>{{ item.description }}</p>
          </header>
          <Editor :key="item.id" :item="item" />
          <section class="catalog-info" aria-labelledby="source-heading">
            <h2 id="source-heading">Cultural reference</h2>
            <dl>
              <dt>Documented region</dt><dd>{{ item.region }}</dd>
              <dt>Interpretation</dt><dd>{{ item.interpretation }}</dd>
              <dt>Historical certainty</dt><dd>{{ item.certainty }}</dd>
              <dt>Amazigh name</dt><dd>{{ item.amazighName ?? 'Unknown' }}</dd>
              <template v-if="item.tifinagh"><dt>Tifinagh</dt><dd>{{ item.tifinagh }}</dd></template>
              <dt>Reference</dt><dd><a :href="item.sourceUrl">{{ item.source }}</a></dd>
            </dl>
          </section>
        </template>
        <section v-else-if="isAbout" class="catalog-heading">
          <h1>Amazigh symbols, made accessible.</h1>
          <p>An open-source collection of traditional North African geometric motifs, available as SVGs.</p>
          <a class="back-link" href="#/symbols">Browse symbols</a>
        </section>
        <section v-else-if="!isGallery" class="catalog-heading">
          <p class="catalog-meta">404</p>
          <h1>Page not found</h1>
          <p>This address does not match a page in the library.</p>
          <a class="back-link" :href="home">Back to symbols</a>
        </section>
      </main>
      <footer class="site-footer">
        <a class="wordmark" :href="home" aria-label="Loom home"><span class="brand-art" aria-hidden="true"></span></a>
        <span>An open-source library of North African visual heritage.</span>
      </footer>
    </div>
  </div>
</template>
