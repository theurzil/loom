# Loom

Amazigh symbols you can actually use, and actually trace back to where they came from.

![Twelve symbols from Loom, including a Chaouia burnous tattoo, an Agadez cross and the letter yaz](docs/preview.svg)

## Why this exists

Try to find an Amazigh symbol for a design. You will mostly get blurry screenshots, stock packs called "tribal", and charts that tell you this zigzag means water and that diamond means fertility. Almost none of them say who drew it, where, or how they know.

That bothered me. These marks belonged to someone. A woman in the Aurès wore one on her forehead. A potter in Kabylia painted one on a bowl. A Tuareg shield carried one cut into the hide. They deserve better than "ethnic pattern, vector, free download".

So Loom does two simple things:

1. **It gives you clean SVGs.** They take your colour, they scale, and they work in a logo, a website, a poster or a fabric print.
2. **It tells you where each one comes from.** Every motif names its region and links to the book, museum object or catalogue behind it. Letters link to the Unicode proposal for Tifinagh.

## What is inside

- **Tattoos** from the Ait Yusi, Ait Nder and Ait Sadden in Morocco, and the Chaouia of the Aurès in Algeria
- **Textiles** from the Middle and High Atlas
- **Pottery** from the Rif and Kabylia
- **Jewelry, leather and metalwork**, including the Agadez cross and Tuareg shield designs from Niger
- **Tifinagh**, 33 letters

## About meaning

This is the part I care about most. When people ask "what does it mean?", the honest answer is often "nobody wrote it down".

Two researchers spent time with the Chaouia in the 1930s and published their tattoos in 1942. They found that some marks were made to heal or protect. Others were decoration, worn because they were beautiful. That is a real answer too.

So when a source explains a symbol, Loom tells you who said it. When it does not, Loom says "Unknown". I would rather leave a gap than fill it with a nice story.

The drawings are simplified by hand from the originals, and each record says what changed. Many of the sources were written by outsiders, some of them in colonial times. If your family wears, weaves or paints one of these and you know better than the book, please [open an issue](https://github.com/theurzil/loom/issues). You are the better source.

## Use it

**In the browser.** Pick a symbol, change its colour and weight, then copy it as SVG, Vue or React. Switch to Pattern to get a tile that repeats without a seam.

**In your code.** The package is called `@loom-icons/core`. It is not on npm yet. Once it is:

```sh
npm install @loom-icons/core
```

```js
import { yaz, burnous, agadesCross } from '@loom-icons/core'

document.querySelector('#logo').innerHTML = yaz
```

More examples are in the [package README](packages/core/README.md).

## Run it yourself

You need Node 22.18 or newer and pnpm.

```sh
pnpm install
pnpm dev      # the site
pnpm test     # checks every symbol has a clean SVG and a full record
pnpm build    # type check and production build
```

## Add a symbol

Many Amazigh peoples are still missing here: the Mozabites, the people of Siwa, Djerba, the Nafusa mountains, the Canary Islands and more. If you have a good source, I want it in. Start with [CONTRIBUTING.md](CONTRIBUTING.md).

## Licence

The code and drawings are [MIT](LICENSE), so use them freely, commercial work included. The books and museum photos we cite keep their own terms. If you use a symbol, saying where it comes from is not required, but it is a kind thing to do.
