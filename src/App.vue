<script setup lang="ts">
import { computed, nextTick, onMounted, onUnmounted, ref, watchEffect } from 'vue'
import AboutPage from './components/AboutPage.vue'
import Editor from './components/Editor.vue'
import SymbolCard from './components/SymbolCard.vue'
import SymbolGallery from './components/SymbolGallery.vue'
import Toast from './components/Toast.vue'
import { symbols } from './data/symbols'
import './styles/gallery.css'
import './styles/toast.css'

const route = ref(location.hash)
const base = import.meta.env.BASE_URL
const home = base + '#/symbols'
const missingPath = ![base, base + 'index.html'].includes(location.pathname)
const isGallery = computed(() => !missingPath && ['', '#', '#symbols', '#/symbols'].includes(route.value))
const isAbout = computed(() => ['#about', '#/about'].includes(route.value))
const item = computed(() => symbols.find(symbol => route.value === '#/symbols/' + symbol.id))
const related = computed(() => {
  const group = symbols.filter(symbol => symbol.category === item.value?.category)
  const index = group.findIndex(symbol => symbol.id === item.value?.id)
  return [...group.slice(index + 1), ...group.slice(0, index)].slice(0, 4)
})
const main = ref<HTMLElement>()
const dark = ref(localStorage.theme ? localStorage.theme === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches)

watchEffect(() => document.documentElement.classList.toggle('dark', dark.value))
watchEffect(() => {
  document.title = (item.value ? item.value.name + ' - ' : isAbout.value ? 'About - ' : '') + 'Loom, Amazigh symbols'
})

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
  <div class="surface">
    <div class="site-shell">
      <header class="site-header">
        <a class="wordmark" :href="home" aria-label="Loom home"><span class="brand-art" aria-hidden="true"></span></a>
        <nav class="main-nav" aria-label="Main navigation">
          <a :href="home" :aria-current="isGallery ? 'page' : undefined">Symbols</a>
          <a :href="base + '#/about'" :aria-current="isAbout ? 'page' : undefined">About</a>
          <a href="https://github.com/theurzil/loom">GitHub</a>
        </nav>
        <button class="theme-toggle" :aria-pressed="dark" @click="toggleTheme">Dark mode</button>
      </header>
      <main ref="main" tabindex="-1" class="browser-page">
        <KeepAlive><SymbolGallery v-if="isGallery" /></KeepAlive>
        <template v-if="item">
          <a class="back-link" href="#/symbols">Back to symbols</a>
          <header class="catalog-heading">
            <h1>{{ item.name }}</h1>
            <p>{{ item.description }}</p>
            <p class="catalog-meta">{{ item.kind }}, {{ item.category }}, {{ item.region }}</p>
          </header>
          <Editor :key="item.id" :item="item" />
          <section class="catalog-info" aria-labelledby="source-heading">
            <h2 id="source-heading">Cultural reference</h2>
            <dl>
              <dt>Documented region</dt><dd>{{ item.region }}</dd>
              <template v-if="item.alsoFoundIn">
                <dt>Also found in</dt>
                <dd><div v-for="place in item.alsoFoundIn" :key="place.category + place.region">{{ place.category }}, {{ place.region }}. <a :href="place.sourceUrl">{{ place.source }}</a></div></dd>
              </template>
              <dt>Interpretation</dt><dd>{{ item.interpretation }}</dd>
              <dt>Historical certainty</dt><dd>{{ item.certainty }}</dd>
              <dt>Amazigh name</dt><dd>{{ item.amazighName ?? 'Unknown' }}</dd>
              <template v-if="item.tifinagh"><dt>Tifinagh</dt><dd>{{ item.tifinagh }}</dd></template>
              <dt>Reference</dt><dd><a :href="item.sourceUrl">{{ item.source }}</a></dd>
            </dl>
          </section>
          <section v-if="related.length" class="related" aria-labelledby="related-heading">
            <h2 id="related-heading">More from {{ item.category.toLowerCase() }}</h2>
            <ul class="catalog-grid">
              <li v-for="symbol in related" :key="symbol.id"><SymbolCard :symbol="symbol" /></li>
            </ul>
          </section>
        </template>
        <AboutPage v-else-if="isAbout" />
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
        <a href="mailto:contact@urzil.com">contact@urzil.com</a>
      </footer>
    </div>
    <Toast />
  </div>
</template>
