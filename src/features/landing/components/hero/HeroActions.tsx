import { Button } from '../ui/Button'

interface HeroActionsProps {
  primaryLabel: string
  primaryHref: string
  secondaryLabel: string
  secondaryHref: string
}

export const HeroActions = ({
  primaryLabel,
  primaryHref,
  secondaryLabel,
  secondaryHref,
}: HeroActionsProps) => {
  return (
    <div className="flex flex-col sm:flex-row gap-4 animate-on-scroll [animation:fadeSlideIn_0.8s_ease-out_0.6s_both] items-start">
      <Button href={primaryHref} variant="cyber">
        {primaryLabel}
        <span className="iconify" data-icon="solar:arrow-right-up-bold-duotone"></span>
      </Button>

      <Button href={secondaryHref} variant="ghost">
        {secondaryLabel}
      </Button>
    </div>
  )
}
