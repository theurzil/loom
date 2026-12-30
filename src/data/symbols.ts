import type { SymbolMetadata } from '../types/symbol.ts'
import { chaouia } from './chaouia.ts'
import { letters } from './letters.ts'
import { motifs } from './motifs.ts'
import { tuareg } from './tuareg.ts'

export const symbols: SymbolMetadata[] = [...motifs, ...chaouia, ...tuareg, ...letters]
