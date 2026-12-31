import { ref } from 'vue'
import type { SymbolMetadata } from './types/symbol'

export const toast = ref<{ id: number; symbol: SymbolMetadata; message: string; failed: boolean }>()
let id = 0
let timer = 0

export function showToast(symbol: SymbolMetadata, message: string, failed = false) {
  toast.value = { id: ++id, symbol, message, failed }
  clearTimeout(timer)
  timer = window.setTimeout(() => { toast.value = undefined }, failed ? 5000 : 2600)
}
