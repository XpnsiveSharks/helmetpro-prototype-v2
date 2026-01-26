import type { FaqItem } from '../../../types/helmetPro'

interface FaqSectionProps {
  heading: string
  items: FaqItem[]
  openItems: Set<number>
  onToggle: (index: number) => void
}

interface FaqItemProps {
  item: FaqItem
  isOpen: boolean
  onToggle: () => void
}

const FaqItemComponent = ({ item, isOpen, onToggle }: FaqItemProps) => {
  return (
    <div className="border-b border-white/10 pb-4">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        className="w-full flex justify-between items-center text-left py-2 hover:text-highlight transition-colors"
      >
        <span className="font-semibold text-lg">{item.question}</span>
        <span
          className={`iconify transition-transform duration-300 ${
            isOpen ? 'rotate-180' : ''
          }`}
          data-icon="solar:alt-arrow-down-linear"
        ></span>
      </button>
      <div
        role="region"
        className={`grid transition-all duration-300 ease-out ${
          isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
        }`}
      >
        <div className="overflow-hidden">
          <p className="pt-2 text-textSecondary font-light text-sm">{item.answer}</p>
        </div>
      </div>
    </div>
  )
}

export const FaqSection = ({ heading, items, openItems, onToggle }: FaqSectionProps) => {
  return (
    <section className="w-full border-t border-white/5 bg-bgMain py-20 px-6">
      <div className="max-w-3xl mx-auto">
        <h2 className="font-obviously text-3xl text-center mb-12">{heading}</h2>
        <div className="space-y-4">
          {items.map((item, index) => (
            <FaqItemComponent
              key={item.question}
              item={item}
              isOpen={openItems.has(index)}
              onToggle={() => onToggle(index)}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
