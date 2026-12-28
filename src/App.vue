<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { symbols } from './data/symbols'
import Editor from './components/Editor.vue'
const query = ref('')
const type = ref('')
const category = ref('')
const region = ref('')
const base = import.meta.env.BASE_URL
const hash = ref(location.hash)
function navigate() { hash.value = location.hash }
onMounted(() => window.addEventListener('hashchange', navigate))
onUnmounted(() => window.removeEventListener('hashchange', navigate))
const item = computed(() => symbols.find(s => '#/symbols/' + s.id === hash.value))
const results = computed(() => symbols.filter(s =>
  (!type.value || s.kind === type.value) && (!region.value || s.region === region.value) &&
  (!category.value || s.category === category.value) &&
  [s.name,s.description,s.tifinagh,s.amazighName,...s.tags].join(' ').toLowerCase().includes(query.value.trim().toLowerCase())))
const dark = ref(localStorage.theme ? localStorage.theme === 'dark' : matchMedia('(prefers-color-scheme:dark)').matches)
function toggle() { dark.value = !dark.value; localStorage.theme = dark.value ? 'dark' : 'light' }
</script>
<template>
<div class="surface" :class="{ dark }"><div class="site-shell">
<header class="site-header"><a class="wordmark" href="#">loom</a>
<nav class="main-nav"><a href="#symbols">Symbols</a><a href="#about">About</a><a href="https://github.com/theurzil/loom">GitHub</a></nav>
<button class="github-link" @click="toggle" :aria-pressed="dark">Dark mode</button></header>
<main v-if="item" class="collection">
<a href="#symbols">Back to collection</a><p class="eyebrow">{{ item.category }} / {{ item.kind }}</p>
<h1>{{ item.name }}</h1><p>{{ item.description }}</p>
<dl><dt>Documented region</dt><dd>{{ item.region }}</dd><dt>Interpretation</dt><dd>{{ item.interpretation }}</dd>
<dt>Historical certainty</dt><dd>{{ item.certainty }}</dd><dt>Amazigh name</dt><dd>{{ item.amazighName ?? 'Unknown' }} {{ item.tifinagh }}</dd>
<dt>Reference</dt><dd><a :href="item.sourceUrl">{{ item.source }}</a></dd></dl>
<Editor :key="item.id" :item="item"/></main>
<main v-else><section class="introduction"><h1>Amazigh symbols, made accessible.</h1>
<p class="intro-copy">An open-source collection of traditional North African geometric motifs, available as SVGs.</p></section>
<section id="symbols" class="collection"><h2>Explore the collection</h2>
<div class="filters"><label>Search<input v-model="query" type="search" placeholder="Name or tag"></label>
<label>Type<select v-model="type"><option value="">All types</option><option value="Symbol">Symbols</option><option value="Pattern">Patterns</option><option value="Letter">Letters</option></select></label>
<label>Category<select v-model="category"><option value="">All categories</option><option v-for="c in new Set(symbols.map(s => s.category))" :key="c">{{ c }}</option></select></label>
<label>Region<select v-model="region"><option value="">All regions</option><option v-for="r in new Set(symbols.map(s => s.region))" :key="r">{{ r }}</option></select></label></div>
<div class="cards"><a v-for="s in results" :key="s.id" :href="'#/symbols/'+s.id"><img :src="base+s.filePath" width="88" height="88" alt=""><small>{{ s.kind }} / {{ s.category }}</small><strong>{{ s.name }}</strong></a></div>
<p v-if="!results.length" role="status">No entries match these filters.</p></section></main>
<footer id="about" class="site-footer"><strong>loom</strong> An open-source library of North African visual heritage.</footer></div></div>
</template>
