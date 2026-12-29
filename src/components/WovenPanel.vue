<script setup lang="ts">
import { symbols } from '../data/symbols'

const base = import.meta.env.BASE_URL
const rows = [
  ['checked-lozenge', 'brow-arrow', 'stacked-chevrons', 'yaz', 'gun-rosette', 'stepped-brow'],
  ['arched-brow', 'chessboard', 'serrated-medallion', 'barred-zigzag', 'linked-lozenge', 'lozenge-cross'],
  ['five-lozenges', 'yab', 'rif-hands', 'nested-lozenges', 'beaded-zigzag', 'nose-arrow'],
  ['lozenge-chain', 'paired-eyes', 'crowned-brow', 'octagonal-medallion', 'yakh', 'triangle-row'],
]
const dyes = ['madder', 'ink', 'saffron', 'slip', 'indigo']
const tiles = rows.flatMap((row, y) => row.map((id, x) => ({
  symbol: symbols.find(symbol => symbol.id === id)!,
  dye: dyes[(x + y * 2) % dyes.length],
})))
</script>

<template>
  <div class="weave" aria-hidden="true">
    <a v-for="{ symbol, dye } in tiles" :key="symbol.id" :class="'dye-' + dye" :href="'#/symbols/' + symbol.id"
      :title="symbol.name" tabindex="-1">
      <span :style="{ maskImage: `url(${base + symbol.filePath})` }"></span>
    </a>
  </div>
</template>
