import { useCallback, useState } from 'react'

interface CarouselState {
  currentIndex: number
  goPrev: () => void
  goNext: () => void
}

export const useCarousel = (initialIndex: number, length: number): CarouselState => {
  const [currentIndex, setCurrentIndex] = useState(initialIndex)

  const goPrev = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + length) % length)
  }, [length])

  const goNext = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % length)
  }, [length])

  return { currentIndex, goPrev, goNext }
}
