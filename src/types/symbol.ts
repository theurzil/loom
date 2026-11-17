export type SymbolCategory =
  | 'textiles'
  | 'pottery'
  | 'jewelry'
  | 'tattoos'
  | 'architecture'

export type VerificationStatus = 'unverified' | 'researching' | 'verified'

export interface SymbolMetadata {
  id: string
  name: string
  category: SymbolCategory
  filePath: string
  description: string
  region?: string
  historicalSourceUrl?: string
  verificationStatus: VerificationStatus
}
