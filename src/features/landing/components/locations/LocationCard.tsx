import { memo } from 'react'
import type { CSSProperties } from 'react'
import type { LocationCard as LocationCardData } from '../../../../types/helmetPro'

interface LocationCardProps {
  card: LocationCardData
  index: number
  currentIndex: number
}

const getCardStyle = (index: number, currentIndex: number): CSSProperties => {
  const relativePos = index - currentIndex
  const baseStyle: CSSProperties = {
    transform: '',
    opacity: 0,
    zIndex: 0,
    boxShadow: 'none',
  }

  if (relativePos === 0) {
    return {
      ...baseStyle,
      transform: 'translateX(0) scale(1) rotateY(0deg)',
      opacity: 1,
      zIndex: 10,
      filter: 'brightness(1)',
      boxShadow: '0 20px 60px rgba(56, 189, 248, 0.15)',
    }
  }

  if (relativePos === -1) {
    return {
      ...baseStyle,
      transform: 'translateX(-220px) scale(0.9) rotateY(10deg)',
      opacity: 0.5,
      zIndex: 5,
      filter: 'brightness(0.6)',
    }
  }

  if (relativePos === 1) {
    return {
      ...baseStyle,
      transform: 'translateX(220px) scale(0.9) rotateY(-10deg)',
      opacity: 0.5,
      zIndex: 5,
      filter: 'brightness(0.6)',
    }
  }

  if (relativePos === -2 || relativePos === 2) {
    return {
      ...baseStyle,
      transform:
        relativePos < 0
          ? 'translateX(-380px) scale(0.8) rotateY(20deg)'
          : 'translateX(380px) scale(0.8) rotateY(-20deg)',
      opacity: 0.2,
      zIndex: 2,
      filter: 'brightness(0.4)',
    }
  }

  return baseStyle
}

export const LocationCard = memo(({ card, index, currentIndex }: LocationCardProps) => {
  const isCenter = index - currentIndex === 0
  const ringClass = isCenter ? 'ring-2 ring-[#38bdf8]' : 'ring-1 ring-white/10'

  return (
    <div
      className={`carousel-card absolute w-72 h-[400px] rounded-2xl overflow-hidden transition-all duration-500 bg-bgSecondary ${ringClass}`}
      style={getCardStyle(index, currentIndex)}
    >
      <img
        src={card.imageUrl}
        alt={card.imageAlt}
        className="h-full w-full object-cover opacity-60"
      />
      <div className="bg-gradient-to-t from-bgMain via-bgMain/50 to-transparent absolute inset-0"></div>
      <div className="absolute bottom-6 left-6 right-6">
        <p className="font-poppins font-bold text-2xl text-textPrimary mb-1">{card.title}</p>
        <p className="font-poppins font-light text-xs text-textSecondary">
          {card.description}
        </p>
      </div>
    </div>
  )
})

LocationCard.displayName = 'LocationCard'
