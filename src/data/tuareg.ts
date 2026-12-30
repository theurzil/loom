import type { SymbolMetadata } from '../types/symbol.ts'

const rodd = (plate: 22 | 36 | 37, figure: string) => ({
  source: `Francis Rodd, People of the Veil (1926), plate ${plate}, ${figure}`,
  sourceUrl: `https://www.gutenberg.org/cache/epub/74774/pg74774-images.html#i${plate}`,
})

const air = { region: 'Tuareg, Aïr, Niger' }

const shield = {
  kind: 'Symbol' as const,
  category: 'Leather',
  region: 'Tuareg, Niger',
  interpretation: 'Cut into the upper part of hide shields. Rodd thought the design symbolic and derived from a cross. No Tuareg explanation is recorded.',
}

export const tuareg: SymbolMetadata[] = [
  {
    ...air, ...rodd(37, 'no. 5'),
    id: 'agades-cross',
    name: 'Agadez cross',
    kind: 'Symbol',
    category: 'Jewelry',
    filePath: 'symbols/jewelry/agades-cross.svg',
    description: 'A four-pointed silver cross with curved sides and faceted tips, hung from a large ring.',
    interpretation: 'Rodd reports it was called the Ornament of the Nobles, worn by men and women. He could only guess at its origin.',
    certainty: 'The pendant is photographed in the source. Drawn here as a solid shape without engraving.',
    tags: ['silver', 'pendant', 'cross', 'agades', 'ring'],
  },
  {
    ...air, ...rodd(36, 'no. 1'),
    id: 'openwork-agades-cross',
    name: 'Openwork Agadez cross',
    kind: 'Symbol',
    category: 'Jewelry',
    filePath: 'symbols/jewelry/openwork-agades-cross.svg',
    description: 'The Agadez cross with a pierced centre and a crowned ring.',
    interpretation: 'Rodd reports it was called the Ornament of the Nobles, worn by men and women. He could only guess at its origin.',
    certainty: 'The pendant is drawn in the source. Four small triangular openings around the centre are omitted.',
    tags: ['silver', 'pendant', 'cross', 'agades', 'openwork'],
  },
  {
    ...air, ...rodd(37, 'no. 2'),
    id: 'talhakim',
    name: 'Talhakim',
    kind: 'Symbol',
    category: 'Jewelry',
    filePath: 'symbols/jewelry/talhakim.svg',
    description: 'A triangle hung from a thick ring with three small bosses.',
    interpretation: 'Worn as an ornament. Rodd was told the stone ones came to Aïr from the north, and found no explanation for the design.',
    certainty: 'The pendant is photographed and described in the source. Boss placement is editorial.',
    tags: ['pendant', 'agate', 'triangle', 'ring'],
    amazighName: 'talhakim',
  },
  {
    ...shield, ...rodd(22, 'no. 1'),
    id: 'shield-star',
    name: 'Shield star',
    filePath: 'symbols/leather/shield-star.svg',
    description: 'A long-stemmed cross with four diagonal arms.',
    certainty: 'The design is drawn in the source. Outlined bars are drawn solid and the small cuts around them are omitted.',
    tags: ['shield', 'hide', 'cross', 'star'],
  },
  {
    ...shield, ...rodd(22, 'no. 1'),
    id: 'shield-winged-cross',
    name: 'Winged shield cross',
    filePath: 'symbols/leather/shield-winged-cross.svg',
    description: 'A tall cross standing between two jagged wings.',
    certainty: 'The design is drawn in the source. The cross is drawn solid and the wings as outlines.',
    tags: ['shield', 'hide', 'cross', 'wings'],
  },
  {
    ...shield, ...rodd(22, 'no. 1'),
    id: 'shield-double-star',
    name: 'Double shield star',
    filePath: 'symbols/leather/shield-double-star.svg',
    description: 'Two stars joined by a short barred stem.',
    certainty: 'The design is drawn in the source. Outlined bars are drawn solid and the small cuts around them are omitted.',
    tags: ['shield', 'hide', 'cross', 'star'],
  },
  {
    ...shield, ...rodd(22, 'no. 1'),
    id: 'shield-stacked-cross',
    name: 'Stacked shield cross',
    filePath: 'symbols/leather/shield-stacked-cross.svg',
    description: 'A cross with stacked bars above a seven-armed star.',
    certainty: 'The design is drawn in the source. Outlined bars are drawn solid and the small cuts around them are omitted.',
    tags: ['shield', 'hide', 'cross', 'star', 'bars'],
  },
  {
    ...air, ...rodd(36, 'no. 7'),
    id: 'cross-and-ball',
    name: 'Cross and ball band',
    kind: 'Pattern',
    category: 'Architecture',
    region: 'Agadez, Niger',
    filePath: 'symbols/architecture/cross-and-ball.svg',
    description: 'Discs and crosses alternate between two lines, cut in a tin border around a house door.',
    interpretation: 'Unknown',
    certainty: 'The band is drawn in the source. Nail holes are omitted and spacing is made even so that it repeats.',
    tags: ['door', 'tin', 'cross', 'disc', 'border'],
  },
]
