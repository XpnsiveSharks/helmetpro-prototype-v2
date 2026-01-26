import { useCallback, useEffect, useRef, useState } from 'react'

interface MobileMenuState {
  isMounted: boolean
  isVisible: boolean
  openMenu: () => void
  closeMenu: () => void
}

export const useMobileMenu = (): MobileMenuState => {
  const [isMounted, setIsMounted] = useState(false)
  const [isVisible, setIsVisible] = useState(false)
  const closeTimeout = useRef<number | null>(null)

  const openMenu = useCallback(() => {
    if (closeTimeout.current) {
      window.clearTimeout(closeTimeout.current)
      closeTimeout.current = null
    }
    setIsMounted(true)
    requestAnimationFrame(() => setIsVisible(true))
  }, [])

  const closeMenu = useCallback(() => {
    setIsVisible(false)
    closeTimeout.current = window.setTimeout(() => setIsMounted(false), 300)
  }, [])

  useEffect(() => {
    return () => {
      if (closeTimeout.current) {
        window.clearTimeout(closeTimeout.current)
      }
    }
  }, [])

  return {
    isMounted,
    isVisible,
    openMenu,
    closeMenu,
  }
}
