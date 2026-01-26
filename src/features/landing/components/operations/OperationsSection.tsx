import type { OperationBadge, OperationItem } from '../../../../types/helmetPro'
import { OperationBadge as OperationBadgeItem } from './OperationBadge'
import { OperationItem as OperationItemComponent } from './OperationItem'

interface OperationsSectionProps {
  heading: string
  headingHighlight: string
  features: OperationItem[]
  imageSrc: string
  imageAlt: string
  badges: OperationBadge[]
}

export const OperationsSection = ({
  heading,
  headingHighlight,
  features,
  imageSrc,
  imageAlt,
  badges,
}: OperationsSectionProps) => {
  return (
    <section
      id="operations"
      className="w-full border-t border-white/5 bg-bgMain relative py-24 px-6 lg:px-12"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div className="order-2 lg:order-1">
          <h2 className="font-obviously text-4xl mb-8 text-textPrimary">
            {heading} <br />
            <span className="text-highlight">{headingHighlight}</span>
          </h2>

          <ul className="space-y-6">
            {features.map((feature) => (
              <OperationItemComponent key={feature.title} feature={feature} />
            ))}
          </ul>
        </div>

        <div className="order-1 lg:order-2 relative">
          <div className="absolute -inset-4 bg-highlight/20 blur-3xl rounded-full opacity-20"></div>
          <div
            className="relative bg-bgSecondary border border-white/10 rounded-xl p-2 shadow-2xl overflow-hidden"
            style={{ backgroundColor: 'rgba(17, 24, 39, 0.7)' }}
          >
            <img src={imageSrc} alt={imageAlt} className="w-full rounded-lg opacity-90" />

            <div className="absolute top-6 left-6 flex gap-3">
              {badges.map((badge) => (
                <OperationBadgeItem key={badge.label} badge={badge} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
