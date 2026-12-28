import type { SymbolMetadata } from '../types/symbol'

const textile = {
  category: 'Textiles',
  region: 'Middle Atlas, Morocco',
  source: 'Dar Si Said, Middle Atlas wool rug, 19th century, exhibition catalogue p. 12',
  sourceUrl: 'https://fnm.ma/uploads/press-releases/brochurelessplendeursdelatlasvc_compressed_compressedcompressed-69002bf8b2366.pdf#page=12',
  interpretation: 'Unknown',
  certainty: 'Geometry documented. This drawing isolates a feature of the rug.',
  tags: ['weaving', 'wool', 'rug'],
}

export const symbols: SymbolMetadata[] = [
  {
    ...textile, id: 'lozenge', name: 'Woven lozenge', kind: 'Symbol',
    filePath: 'symbols/textiles/lozenge.svg',
    description: 'An isolated diamond outline from the vocabulary of the woven field.',
  },
  {
    ...textile, id: 'zigzag', name: 'Woven zigzag', kind: 'Pattern',
    filePath: 'symbols/textiles/zigzag.svg',
    description: 'A repeat of alternating diagonal strokes, simplified from the rug’s zigzags.',
  },
  {
    id: 'yan', name: 'Tifinagh letter Yan', amazighName: 'ⵢⴰⵏ', tifinagh: 'ⵏ',
    kind: 'Letter', category: 'Writing', region: 'Morocco',
    filePath: 'symbols/writing/yan.svg', description: 'A single upright stroke.',
    interpretation: 'Represents the consonant n in standard Moroccan Amazigh.',
    source: 'PNM 17.1.100, basic Tifinagh alphabet, annex p. 5',
    sourceUrl: 'https://unicode.org/wg2/docs/n2739-1.pdf#page=5',
    certainty: 'Modern alphabet use documented. Earliest origin unknown.',
    tags: ['alphabet', 'writing', 'n'],
  },
]
