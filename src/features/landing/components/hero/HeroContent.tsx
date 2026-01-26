import type { ReactNode } from 'react'

interface HeroContentProps {
  heading: string
  highlight: string
  subheading: string
  actions: ReactNode
}

export const HeroContent = ({
  heading,
  highlight,
  subheading,
  actions,
}: HeroContentProps) => {
  return (
    <div className="lg:col-span-5 flex flex-col z-20 relative justify-center">
      <h1 className="font-obviously text-5xl lg:text-[4.5rem] leading-[1.0] uppercase animate-on-scroll [animation:fadeSlideIn_0.8s_ease-out_0.2s_both] text-textPrimary tracking-tight mb-8">
        {heading} <br />
        <span className="text-hero-gradient">{highlight}</span>
      </h1>

      <p className="font-poppins font-light leading-relaxed animate-on-scroll [animation:fadeSlideIn_0.8s_ease-out_0.4s_both] text-lg text-textSecondary max-w-md mb-10">
        {subheading}
      </p>

      {actions}

      
    </div>
  )
}
