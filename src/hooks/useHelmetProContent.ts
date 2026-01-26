import { useMemo } from 'react'
import { getHelmetProContent } from '../services/helmetProContentService'
import type { HelmetProContent } from '../types/helmetPro'

export const useHelmetProContent = (): HelmetProContent => {
  return useMemo(() => getHelmetProContent(), [])
}
