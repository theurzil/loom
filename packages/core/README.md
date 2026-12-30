# @loom-icons/core

Real Amazigh symbols for your designs. Tattoos, textiles, pottery, jewelry and Tifinagh letters as clean SVGs, and every one tells you where it comes from.

Most "tribal" icon packs never say who made the mark or where. Here each symbol carries its region, its source and what is known about its meaning. When nobody recorded a meaning, it says "Unknown" instead of inventing one.

```sh
npm install @loom-icons/core
```

## Use a symbol

Each symbol is an SVG string. Import only what you need, your bundler drops the rest. It takes the text colour around it.

```js
import { yaz, burnous, agadesCross } from '@loom-icons/core'

document.querySelector('#logo').innerHTML = yaz
```

```vue
<span v-html="yaz" />
```

```jsx
<span dangerouslySetInnerHTML={{ __html: yaz }} />
```

Names are the symbol ids in camelCase: `agades-cross` becomes `agadesCross`.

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
```

The same data is in `@loom-icons/core/metadata.json`. TypeScript types are included, and there are no dependencies.

## Something wrong?

The drawings are simplified from books and museum objects, many recorded by outsiders. If you know a symbol from home and we got it wrong, [tell us](https://github.com/theurzil/loom/issues).

MIT licensed.
