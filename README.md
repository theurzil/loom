# Loom

Browse North African symbols, patterns and Tifinagh letters. Search by name or tag, filter by type, category or region, then open a form to inspect its source and customise its SVG.

## Local development

Install with `pnpm install --frozen-lockfile`. Start the site with `pnpm dev`. Run `pnpm test` to check the catalogue and `pnpm build` for type checking and the static GitHub Pages build under `/loom/`.

## Use one SVG

Download a form from its detail page and save it alongside your HTML:

```html
<img src="./lozenge.svg" width="88" height="88" alt="Woven lozenge">
```

Use Copy Vue or Copy React for an inline component. Switch the editor to Pattern for a seamless SVG tile or CSS background.

## Use the package

`@loom-icons/core` holds every SVG, typed string exports and the source metadata. It is ready to pack and not published to npm yet. See [its README](packages/core/README.md).

```js
import { yaz } from '@loom-icons/core'
```

## Library

Original assets live in `public/symbols/`. Cultural records and file paths live in `src/data/`. See [the contribution guide](CONTRIBUTING.md) before adding a form.

## Licence

Code and drawings are under the [MIT licence](LICENSE). Cited books and museum objects keep their own terms.
