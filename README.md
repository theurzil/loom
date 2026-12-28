# Loom

Browse North African symbols, patterns and Tifinagh letters. Search by name or tag, filter by type, category or region, then open a form to inspect its source and customise its SVG.

## Local development

Install with `pnpm install --frozen-lockfile`. Start the site with `pnpm dev`. Run `pnpm build` for type checking and the static GitHub Pages build under `/loom/`.

## Use one SVG

Download a form from its detail page and save it alongside your HTML:

```html
<img src="./lozenge.svg" width="88" height="88" alt="Woven lozenge">
```

Use Copy Vue or Copy React for an inline component. No Loom package installation is required. Framework packages are planned.

Original assets live in `public/symbols/`. Cultural records and file paths live in `src/data/symbols.ts`. See [the contribution guide](CONTRIBUTING.md) before adding a form.
