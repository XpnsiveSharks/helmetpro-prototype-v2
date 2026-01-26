import { useEffect, useState } from 'react'

interface HeaderState {
  isScrolled: boolean
  activeSection: string
}

export const useHeaderState = (sectionIds: string[], offset = 300): HeaderState => {
  const [isScrolled, setIsScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState(sectionIds[0] ?? '')

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)

      let current = sectionIds[0] ?? ''
      sectionIds.forEach((id) => {
        const section = document.getElementById(id)
        if (!section) return
        if (window.scrollY >= section.offsetTop - offset) {
          current = id
        }
      })

      setActiveSection((prev) => (prev === current ? prev : current))
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })

    return () => window.removeEventListener('scroll', handleScroll)
  }, [sectionIds, offset])

  return { isScrolled, activeSection }
}
