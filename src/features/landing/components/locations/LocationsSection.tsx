import type { LocationCard } from '../../../../types/helmetPro'
import { CarouselControls } from './CarouselControls'
import { LocationCard as LocationCardItem } from './LocationCard'
import { SectionHeader } from './SectionHeader'

interface LocationsSectionProps {
  heading: string
  headingHighlight: string
  description: string
  cards: LocationCard[]
  currentIndex: number
  onPrev: () => void
  onNext: () => void
}

export const LocationsSection = ({
  heading,
  headingHighlight,
  description,
  cards,
  currentIndex,
  onPrev,
  onNext,
}: LocationsSectionProps) => {
  return (
    <section
      id="locations"
      className="overflow-hidden bg-bgMain w-full border-white/5 border-t pt-24 pb-24 relative"
    >
      <SectionHeader
        heading={heading}
        highlight={headingHighlight}
        description={description}
      />

      <section className="py-2 relative">
        <div className="sm:px-6 lg:px-8 max-w-7xl mx-auto pr-4 pl-4 relative">
          <div
            className="flex mt-8 relative items-center justify-center flex-col lg:flex-row"
            style={{ perspective: '1200px' }}
          >
            <CarouselControls direction="prev" variant="desktop" onClick={onPrev} />

            <div className="relative w-full max-w-md h-[400px] flex items-center justify-center">
              <div
                className="flex transition-transform duration-500 ease-out absolute top-0 right-0 bottom-0 left-0 items-center justify-center transform-style-3d"
                id="carouselTrack"
              >
                {cards.map((card, index) => {
                  return (
                    <LocationCardItem
                      key={card.title}
                      card={card}
                      index={index}
                      currentIndex={currentIndex}
                      onPrev={onPrev}
                      onNext={onNext}
                    />
                  )
                })}
              </div>
            </div>

            <CarouselControls direction="next" variant="desktop" onClick={onNext} />

            <div className="flex lg:hidden gap-4 justify-center mt-8 z-20 w-full px-6 md:px-10">
              <CarouselControls direction="prev" variant="mobile" onClick={onPrev} />
              <CarouselControls direction="next" variant="mobile" onClick={onNext} />
            </div>
          </div>
        </div>
      </section>
    </section>
  )
}
