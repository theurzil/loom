# @loom-icons/core

Real Amazigh symbols for your designs. Tattoos, textiles, pottery, jewelry and Tifinagh letters, as clean SVGs.

I'm from the Atlas mountains and I grew up around these patterns. I got tired of finding them in "tribal" packs that never say who made them or where, so here every symbol comes with its region and its source.

These symbols carry stories, and a lot of those stories were told, not written. When someone did write one down, the record says who. When it says "Unknown", it means we lost it, not that it's empty. If you know it from home, [tell me](https://github.com/theurzil/loom/issues).

```sh
npm install @loom-icons/core
```

## React, Vue and Astro

Every symbol is a component, so the tattoos, the rugs and the letters all work the same way.

```jsx
import { AgadesCross, Yaz } from '@loom-icons/core/react'

<Yaz />
<AgadesCross size={64} stroke={2} color="crimson" />
```

```vue
<script setup>
import { AgadesCross, Yaz } from '@loom-icons/core/vue'
</script>

<template>
  <Yaz />
  <AgadesCross :size="64" :stroke="2" color="crimson" />
</template>
```

```astro
---
import { AgadesCross, Yaz } from '@loom-icons/core/astro'
---
<Yaz />
<AgadesCross size={64} stroke={2} color="crimson" />
```

In Astro it's plain SVG in the page, no JavaScript.

| Prop | Default | |
|---|---|---|
| `size` | `48` | width and height in pixels |
| `stroke` | `1.5` | line thickness in pixels, the same at any size |
| `color` | text colour | any CSS colour |

Anything else, like `className` or `onClick`, goes to the `<svg>`. Screen readers skip the symbol unless you give it an `aria-label`.

These are not 16px menu icons. Simple ones like `Yaz` hold up small, but a carpet medallion needs some room.

## Use the raw SVG

Each symbol is also an SVG string. Import only what you need, your bundler drops the rest. It takes the text colour around it.

```js
import { yaz, burnous, agadesCross } from '@loom-icons/core'

document.querySelector('#logo').innerHTML = yaz
```

Names are the symbol ids: `agades-cross` is `agadesCross` as a string and `AgadesCross` as a component.

If the symbol is not just decoration, give its wrapper `role="img"` and an `aria-label`.

## Use the SVG files

In a Vite app:

```js
import lozengeUrl from '@loom-icons/core/symbols/textiles/lozenge.svg?url'
```

## Know what you are using

```js
import { symbols } from '@loom-icons/core/metadata'

const cross = symbols.find(symbol => symbol.id === 'agades-cross')
cross.region         // 'Tuareg, Aïr, Niger'
cross.source         // 'Francis Rodd, People of the Veil (1926), plate 37, no. 5'
cross.interpretation // who explained it, and what they said
cross.certainty      // what the drawing simplifies

const chessboard = symbols.find(symbol => symbol.id === 'chessboard')
chessboard.region      // 'Kabylia, Algeria'
chessboard.alsoFoundIn // the same figure elsewhere: [{ category: 'Pottery', region: 'Al Hoceima, Rif, Morocco', source, sourceUrl }]
```

The same data is in `@loom-icons/core/metadata.json`. TypeScript types are included. There are no dependencies, React, Vue and Astro are only needed if you use their components.

## Credit

The 33 Tifinagh letters follow the standard alphabet of [IRCAM](https://www.ircam.ma), the Royal Institute of Amazigh Culture in Morocco.

## Something wrong?

The drawings are simplified from books and museum objects, and many of those were recorded by outsiders. If you grew up with a symbol and I got it wrong, [tell me](https://github.com/theurzil/loom/issues).

## License

Free to use in anything you make, paid work too. Just don't sell the symbols themselves. The full text is in the [LICENSE](https://github.com/theurzil/loom/blob/master/LICENSE).

Made by [Urzil](https://urzil.com).
