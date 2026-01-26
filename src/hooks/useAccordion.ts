import { useCallback, useState } from 'react'

interface AccordionState {
  openItems: Set<number>
  toggleItem: (index: number) => void
}

export const useAccordion = (): AccordionState => {
  const [openItems, setOpenItems] = useState<Set<number>>(new Set())

  const toggleItem = useCallback((index: number) => {
    setOpenItems((prev) => {
      const next = new Set(prev)
      if (next.has(index)) {
        next.delete(index)
      } else {
        next.add(index)
      }
      return next
    })
  }, [])

  return { openItems, toggleItem }
}
