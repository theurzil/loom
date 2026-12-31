export interface SymbolSighting {
  category: string
  region: string
  source: string
  sourceUrl: string
}

export interface SymbolMetadata {
  id: string
  name: string
  kind: 'Letter' | 'Symbol' | 'Pattern'
  category: string
  region: string
  filePath: string
  description: string
  interpretation: string
  source: string
  sourceUrl: string
  certainty: string
  tags: string[]
  /** Other places where the same figure is documented, each with its own source. */
  alsoFoundIn?: SymbolSighting[]
  amazighName?: string
  tifinagh?: string
  referenceImage?: string
}
