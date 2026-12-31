<script setup lang="ts">
import { symbols } from '../data/symbols'

const html = '<img src="./lozenge.svg" width="88" height="88" alt="Woven lozenge">'
const sources = [...new Map(symbols.flatMap(symbol => [symbol, ...(symbol.alsoFoundIn ?? [])]).map(({ source, sourceUrl }) => [source.split(/, (?:vol|p|plate|frontispiece|annex|exhibition)\b/)[0], sourceUrl]))]
</script>

<template>
  <article class="about">
    <header class="catalog-heading">
      <h1>About Loom</h1>
      <p>Loom collects Amazigh motifs, patterns and Tifinagh letters as clean SVGs. Each drawing cites the museum object, catalogue or field record it came from.</p>
    </header>
    <section>
      <h2>Use a symbol</h2>
      <p>Open a form, adjust it, then download the SVG or copy it as Vue or React code. A downloaded file works like any other image:</p>
      <pre tabindex="0"><code>{{ html }}</code></pre>
      <p>For backgrounds, switch the editor to Pattern and copy the CSS. The tile repeats without a visible seam.</p>
    </section>
    <section>
      <h2>License</h2>
      <p>Use the symbols for free in anything you make: art, rugs, tattoos, clothes, prints, logos, websites. Paid work too. What you can't do is sell the symbols themselves, as an icon pack, a font or behind a paywall. Copies of the files must stay free. Read the <a href="https://github.com/theurzil/loom/blob/master/LICENSE">full license</a>.</p>
    </section>
    <section>
      <h2>How we treat meaning</h2>
      <p>Many popular lists give one fixed meaning to each Amazigh symbol. The record is less certain. When a source explains a mark, we name who made that reading. When it does not, we write “Unknown”.</p>
      <p>Some sources are colonial-era field records written by outsiders. They preserve the drawings, and their explanations are one view.</p>
    </section>
    <section>
      <h2>Sources</h2>
      <p>The 33 letters follow the standard Tifinagh alphabet of <a href="https://www.ircam.ma">IRCAM</a>, the Royal Institute of Amazigh Culture in Morocco. Older and Tuareg forms of Tifinagh are not included yet.</p>
      <ul>
        <li v-for="[name, url] in sources" :key="name"><a :href="url">{{ name }}</a></li>
      </ul>
    </section>
    <section>
      <h2>Contribute</h2>
      <p>Corrections, local names and new motifs are welcome, above all from the communities they belong to. Start with the <a href="https://github.com/theurzil/loom/blob/master/CONTRIBUTING.md">contribution guide</a>.</p>
    </section>
    <section>
      <h2>Contact</h2>
      <p>Not on GitHub? Write to me at <a href="mailto:contact@urzil.com">contact@urzil.com</a>. If a symbol is wrong, or you know its name at home, I want to hear it.</p>
    </section>
  </article>
</template>
