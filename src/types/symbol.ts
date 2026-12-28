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
  amazighName?: string
  tifinagh?: string
  referenceImage?: string
}
