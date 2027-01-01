# Loom

[Website](https://loomicons.com/) · [npm](https://www.npmjs.com/package/@loom-icons/core)

*Or: how I got tired of seeing my own culture sold as "tribal vector pack, free download"*

![Twelve symbols from Loom, including a Chaouia burnous tattoo, an Agadez cross and the letter yaz](docs/preview.svg)

162 real Amazigh symbols, from tattoos, rugs, pottery, jewelry and our letters. Clean SVGs, free to use, and each one tells you where it comes from.

## The why behind it

I'm from the Atlas mountains, and the first library I ever saw was my grandmother.

She had tattoos on her hands and on her cheeks, and I used to hear the stories behind them. The poets had theirs too. Nobody handed me a book and told me "here, this is your culture, read it". I got it by living in it. It was on the walls, on the rugs, in the patterns, in the music, everywhere I looked. You don't study it, you grow up inside it.

That's how I see Amazigh culture. We do write, we even have our own alphabet, but most of it was always shared more than written. It passes through what people do: the poems, the songs, the way a rug is made, the way a door is carved. One generation hands it to the next, and the next one adds its own touch.

And when you don't have paper, you use what you have. Wool, clay, wood, silver, your own skin. People put their stories on the things they used every day, so the rug you sit on is also somebody telling you something.

Then I became a developer and went looking for those symbols online. I found blurry screenshots and a "tribal vector pack". My grandmother deserves better than that.

So I made Loom.

## "But what does it mean?"

It means something. Somebody sat there for hours to weave it, or let a needle go through their face for it. You don't do that for nothing.

The sad part is that we don't always know what anymore. The same shape can say one thing in the Atlas and another one in Kabylia or the Aurès, and a lot of the people who could tell us are gone. A lot of the books were written by visitors, who wrote down what they understood, and sometimes that's not much.

So when a symbol says "Unknown" here, read it as "we lost this one, help me find it". It doesn't mean it's empty. And when someone did explain it, I tell you who said it, so you can judge for yourself. I won't invent a meaning just to fill the box, because then your kids will learn my nonsense as history.

## Your turn

Our ancestors didn't keep this alive by putting it behind glass. Everyone took it, used it, and added something. We can do the same, just with SVGs and worse posture.

So if you know one of these from home, tell me. Ask your grandmother, your aunt, the old man who never stops talking at the souk. What do they call it? Who wore it? When? One sentence from them is worth more to me than a whole page from someone who was just passing by.

You don't need to know how to code. [Open an issue](https://github.com/theurzil/loom/issues) or write to me at [contact@urzil.com](mailto:contact@urzil.com). A phone picture of a rug is already a good start.

This is small for now. I hope it grows the way the culture did, from one hand to the next.

## What's inside

- **Tattoos** from the Ait Yusi, Ait Nder and Ait Sadden in Morocco, and the Chaouia of the Aurès in Algeria
- **Textiles** from the Middle, High and Anti-Atlas (yes, home gets a mention), the Eastern Rif, and Tamezret in Tunisia
- **Pottery** from Kabylia and the Rif, including the marks of the Beni Urriaguel, plus a vase from Tiddis in Algeria that is about 2,300 years old
- **Doors, walls and a minbar** from the Anti-Atlas and Kabylia
- **Jewelry, leather and metalwork**, including the Agadez cross and Tuareg shield designs from Niger, and fibulae from Tiznit and Haha
- **Tifinagh**, all 33 letters of the standard alphabet by [IRCAM](https://www.ircam.ma), the Royal Institute of Amazigh Culture in Morocco

Some figures show up in more than one place. When I could check it, the symbol's page says where else, with the source for each place.

## How to use it

**In the browser.** Pick a symbol, play with the color and the stroke, then copy it as SVG, Vue or React. There's also a Pattern mode that gives you a tile that repeats with no visible seam. That one is my favorite kind of rabbit hole.

**In your code.** The package is [`@loom-icons/core`](https://www.npmjs.com/package/@loom-icons/core) on npm:

```sh
npm install @loom-icons/core
```

```jsx
import { AgadesCross, Yaz } from '@loom-icons/core/react' // or /vue, or /astro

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

I redrew everything from books and museum pieces, so the drawings are simpler than the originals. Each symbol links to its source, so you can compare. If yours is different, I trust you more than the book, to be honest.

And a lot is still missing: the Mozabites, Siwa, Djerba, the Nafusa mountains, the Canary Islands, Tuareg Tifinagh and more. [CONTRIBUTING.md](CONTRIBUTING.md) explains how to add one.

## License

Free to use in anything you make, paid work too. Just don't sell the symbols themselves. The full text is in the [LICENSE](LICENSE).

Made by [Urzil](https://urzil.com), from the Atlas.
