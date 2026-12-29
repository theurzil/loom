import type { SymbolMetadata } from '../types/symbol.ts'
import { letters } from './letters.ts'
import { motifs } from './motifs.ts'

export const symbols: SymbolMetadata[] = [...motifs, ...letters]
