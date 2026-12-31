# Loom

[Website](https://loomicons.com/) · [npm](https://www.npmjs.com/package/@loom-icons/core)

*Or: how I got tired of seeing my own culture sold as "tribal vector pack, free download"*

![Twelve symbols from Loom, including a Chaouia burnous tattoo, an Agadez cross and the letter yaz](docs/preview.svg)

Loom is a library of real Amazigh symbols. Clean SVGs you can drop into your designs, and each one tells you where it comes from.

## The why behind it

I'm from the Atlas mountains. I grew up around this stuff, the patterns, the shapes, all of it. It was just there, part of normal life, and I loved it long before I knew what an SVG was.

Then I became a developer, and one day you want to use a pattern from your own culture in a design. So you search for it. And what do you get? Blurry screenshots, stock packs called "ethnic", and that one chart telling you this zigzag means water and that diamond means fertility. Who said that? Where? Nobody knows, but the chart looks very confident.

So I made the thing I wanted to find:

- **Clean SVGs.** They take your color, they scale, and they work in a logo, a website, a poster, whatever you're building.
- **Real sources.** Every motif names its region and links to the book, catalogue or museum object behind it. The letters follow IRCAM's standard alphabet and link to the Moroccan standard that defines it.

## "But what does it mean?"

Honestly? Sometimes nothing. And that's fine.

Not everything has to have a meaning. Sometimes a pattern is there because someone made it, and it was beautiful. This is art. Nobody asks a flower on a plate to explain itself, but somehow every Amazigh diamond has to be a secret message.

And it's not just me saying it. Two researchers who studied Chaouia tattoos in the Aurès, back in the 1930s, wrote that some marks were made to heal or protect, and the others were decoration. Only decoration.

So the rule here is simple. If a source explains a symbol, Loom tells you who said it. If nobody did, it says "Unknown". I'd rather leave it empty than make up a nice story.

## What's inside

- **Tattoos** from the Ait Yusi, Ait Nder and Ait Sadden in Morocco, and the Chaouia of the Aurès in Algeria
- **Textiles** from the Middle, High and Anti-Atlas (yes, home gets a mention), the Eastern Rif, and Tamezret in Tunisia
- **Pottery** from Kabylia and the Rif, including the marks of the Beni Urriaguel, plus a vase from Tiddis in Algeria that is about 2,300 years old
- **Doors, walls and a minbar** from the Anti-Atlas and Kabylia
- **Jewelry, leather and metalwork**, including the Agadez cross and Tuareg shield designs from Niger, and fibulae from Tiznit and Haha
- **Tifinagh**, all 33 letters of the standard alphabet by [IRCAM](https://www.ircam.ma), the Royal Institute of Amazigh Culture in Morocco. Tuareg Tifinagh is still missing

Some figures show up in more than one place. When I could check it, the symbol's page says where else, with the source for each place.

## How to use it

**In the browser.** Pick a symbol, play with the color and the stroke, then copy it as SVG, Vue or React. There's also a Pattern mode that gives you a tile that repeats with no visible seam. That one is my favorite kind of rabbit hole.

**In your code.** The package is [`@loom-icons/core`](https://www.npmjs.com/package/@loom-icons/core) on npm:

```sh
npm install @loom-icons/core
```

```jsx
import { AgadesCross, Yaz } from '@loom-icons/core/react' // or /vue

<Yaz />
<AgadesCross size={64} stroke={2} color="crimson" />
```

That's it. No framework? Every symbol is also a plain SVG string and a file. More examples in the [package README](packages/core/README.md).

## Run it on your machine

You need Node 22.18 or newer, and pnpm.

```sh
pnpm install
pnpm dev      # the site
pnpm test     # checks every symbol has a clean SVG and a full record
pnpm build    # type check and production build
```

## I probably got something wrong

The drawings are simplified versions of the originals, and each record says what changed. A lot of the sources were written by outsiders, some of them in colonial times, so take their explanations as one point of view.

If you grew up with one of these and you know better than the book, please [open an issue](https://github.com/theurzil/loom/issues). I trust you more than the book, to be honest.

And a lot is still missing: the Mozabites, Siwa, Djerba, the Nafusa mountains, the Canary Islands and more. If you have a good source, I want it in. [CONTRIBUTING.md](CONTRIBUTING.md) explains how.

## License

The symbols are free to use under the [Loom Symbols License](LICENSE).

- **Yes:** art, rugs, tattoos, clothes, prints, logos, websites, apps. Paid work too, and you don't have to ask.
- **No:** selling the symbols themselves, like an icon pack, a vector pack, a font or anything behind a paywall.
- **Forks and copies of the files** must stay free, keep this license and link back here.

I didn't make this so someone can sell our own culture back to us.

The website code is MIT, at the end of the same file. Versions up to 0.3.0 came out under MIT and stay that way. The books and museum photos keep their own terms.

You don't have to say where a symbol comes from when you use it in your work. But it would be nice.

Made by [Urzil](https://urzil.com), from the Atlas.
