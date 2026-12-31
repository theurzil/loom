# @loom-icons/core

Real Amazigh symbols for your designs. Tattoos, textiles, pottery, jewelry and Tifinagh letters, as clean SVGs.

I'm from the Atlas mountains and I grew up around these patterns. I got tired of finding them in "tribal" packs that never say who made them or where, so here every symbol comes with its region and its source.

Some have a recorded meaning. A lot of them don't, and that's fine. Not everything needs one, this is art. When nobody wrote a meaning down, the record says "Unknown" instead of making one up.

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

## Credit

The 33 Tifinagh letters follow the standard alphabet of [IRCAM](https://www.ircam.ma), the Royal Institute of Amazigh Culture in Morocco.

## Something wrong?

The drawings are simplified from books and museum objects, and many of those were recorded by outsiders. If you grew up with a symbol and I got it wrong, [tell me](https://github.com/theurzil/loom/issues).

MIT licensed. Made by [Urzil](https://urzil.com).
