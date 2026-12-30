# @loom-icons/core

103 Amazigh motifs, patterns and Tifinagh letters as SVGs, each with its documented source. No dependencies.

The package is not on npm yet. Until then, build a tarball and install it by path (see below).

## Inline SVG

Every symbol is a tree-shakeable SVG string. Colour follows `currentColor`.

```js
import { yaz, serratedMedallion } from '@loom-icons/core'

document.querySelector('#logo').innerHTML = yaz
```

Vue: `<span v-html="yaz" />`. React: `<span dangerouslySetInnerHTML={{ __html: yaz }} />`.

Names are the symbol ids in camelCase, so `serrated-medallion` becomes `serratedMedallion`.

## SVG files

In a Vite app:

```js
import lozengeUrl from '@loom-icons/core/symbols/textiles/lozenge.svg?url'
```

## Metadata

```js
import { symbols } from '@loom-icons/core/metadata'

const tattoos = symbols.filter(symbol => symbol.category === 'Tattoos')
```

Each record has the name, region, source, interpretation and certainty. The same data is available as `@loom-icons/core/metadata.json`.

## Build a tarball

With Node 22.6 or newer, run `npm pack` in this directory, then `npm install ./loom-icons-core-0.1.0.tgz` in your project.
