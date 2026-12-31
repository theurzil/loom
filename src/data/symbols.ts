import type { SymbolMetadata } from '../types/symbol.ts'
import { atlas } from './atlas.ts'
import { chaouia } from './chaouia.ts'
import { letters } from './letters.ts'
import { motifs } from './motifs.ts'
import { rifPottery } from './rif.ts'
import { tuareg } from './tuareg.ts'

export const symbols: SymbolMetadata[] = [...motifs, ...atlas, ...rifPottery, ...chaouia, ...tuareg, ...letters]
