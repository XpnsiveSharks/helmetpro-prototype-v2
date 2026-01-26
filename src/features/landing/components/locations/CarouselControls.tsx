import type { MouseEventHandler } from 'react'

interface CarouselControlsProps {
  direction: 'prev' | 'next'
  variant: 'desktop' | 'mobile'
  onClick: MouseEventHandler<HTMLButtonElement>
}

const iconByDirection = {
  prev: 'solar:arrow-left-linear',
  next: 'solar:arrow-right-linear',
} as const

const labelByDirection = {
  prev: 'Previous location',
  next: 'Next location',
} as const

export const CarouselControls = ({ direction, variant, onClick }: CarouselControlsProps) => {
  const baseClasses =
    'w-12 h-12 rounded-full border border-white/10 bg-bgSecondary/80 hover:bg-highlight hover:text-bgMain hover:border-highlight transition-all items-center justify-center backdrop-blur-sm'
  const positionClasses =
    direction === 'prev' ? 'left-4 xl:-left-12' : 'right-4 xl:-right-12'
  const variantClasses =
    variant === 'desktop'
      ? `hidden lg:flex absolute ${positionClasses} z-20 group`
      : 'flex active:scale-95'
  const iconClasses =
    variant === 'desktop'
      ? 'iconify group-hover:scale-110 transition-transform'
      : 'iconify'

  return (
    <button
      type="button"
      onClick={onClick}
      className={`${variantClasses} ${baseClasses}`}
      aria-label={labelByDirection[direction]}
    >
      <span
        className={iconClasses}
        data-icon={iconByDirection[direction]}
        style={{ width: 24, height: 24 }}
      ></span>
    </button>
  )
}
