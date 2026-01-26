import type { HeroStat } from '../../../../types/helmetPro'
import { HeroActions } from './HeroActions'
import { HeroBackground } from './HeroBackground'
import { HeroContent } from './HeroContent'
import { HeroStats } from './HeroStats'
import { HeroVisual } from './HeroVisual'

interface HeroSectionProps {
  heading: string
  headingHighlight: string
  subheading: string
  ctaPrimaryLabel: string
  ctaPrimaryHref: string
  ctaSecondaryLabel: string
  ctaSecondaryHref: string
  imageSrc: string
  imageAlt: string
  stats: HeroStat[]
}

export const HeroSection = ({
  heading,
  headingHighlight,
  subheading,
  ctaPrimaryLabel,
  ctaPrimaryHref,
  ctaSecondaryLabel,
  ctaSecondaryHref,
  imageSrc,
  imageAlt,
  stats,
}: HeroSectionProps) => {
  return (
    <main
      id="hero"
      className="flex-grow grid grid-cols-1 lg:grid-cols-12 lg:px-12 pt-32 lg:pt-40 pb-20 px-6 relative gap-x-12 gap-y-12 min-h-screen"
    >
      <HeroBackground />

      <HeroContent
        heading={heading}
        highlight={headingHighlight}
        subheading={subheading}

        actions={
          <HeroActions
            primaryLabel={ctaPrimaryLabel}
            primaryHref={ctaPrimaryHref}
            secondaryLabel={ctaSecondaryLabel}
            secondaryHref={ctaSecondaryHref}
          />
        }
      />

      <HeroVisual src={imageSrc} alt={imageAlt} />

      <HeroStats stats={stats} />
    </main>
  )
}
