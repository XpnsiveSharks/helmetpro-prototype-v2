import { useMemo } from 'react'
import { useAccordion } from '../../hooks/useAccordion'
import { useCarousel } from '../../hooks/useCarousel'
import { useHeaderState } from '../../hooks/useHeaderState'
import { useHelmetProContent } from '../../hooks/useHelmetProContent'
import { useMobileMenu } from '../../hooks/useMobileMenu'
import { BusinessSection } from './components/BusinessSection'
import { FaqSection } from './components/FaqSection'
import { FooterCta } from './components/FooterCta'
import { HeroSection } from './components/hero/HeroSection'
import { LocationsSection } from './components/locations/LocationsSection'
import { MobileMenu } from './components/ui/MobileMenu'
import { Navigation } from './components/ui/Navigation'
import { OperationsSection } from './components/operations'

export const HelmetProPage = () => {
  const content = useHelmetProContent()
  const sectionIds = useMemo(
    () => content.navItems.map((item) => item.href.replace('#', '')),
    [content.navItems],
  )
  const { isScrolled, activeSection } = useHeaderState(sectionIds)
  const { isMounted, isVisible, openMenu, closeMenu } = useMobileMenu()
  const { openItems, toggleItem } = useAccordion()
  const { currentIndex, goPrev, goNext } = useCarousel(1, content.locations.cards.length)

  return (
    <div className="min-h-screen flex flex-col overflow-x-hidden text-textPrimary bg-bgMain">
      <Navigation
        brand={content.brand}
        navItems={content.navItems}
        activeHref={activeSection ? `#${activeSection}` : ''}
        isScrolled={isScrolled}
        ctaLabel={content.hero.ctaPrimaryLabel}
        ctaHref={content.hero.ctaPrimaryHref}
        onOpenMobileMenu={openMenu}
      />
      <MobileMenu
        isMounted={isMounted}
        isVisible={isVisible}
        navItems={content.mobileNavItems}
        onClose={closeMenu}
      />
      <HeroSection
        heading={content.hero.heading}
        headingHighlight={content.hero.headingHighlight}
        subheading={content.hero.subheading}
        ctaPrimaryLabel={content.hero.ctaPrimaryLabel}
        ctaPrimaryHref={content.hero.ctaPrimaryHref}
        ctaSecondaryLabel={content.hero.ctaSecondaryLabel}
        ctaSecondaryHref={content.hero.ctaSecondaryHref}
        imageSrc={content.hero.image.src}
        imageAlt={content.hero.image.alt}
        stats={content.hero.stats}
      />
      <BusinessSection
        heading={content.business.heading}
        headingHighlight={content.business.headingHighlight}
        steps={content.business.steps}
      />
      <LocationsSection
        heading={content.locations.heading}
        headingHighlight={content.locations.headingHighlight}
        description={content.locations.description}
        cards={content.locations.cards}
        currentIndex={currentIndex}
        onPrev={goPrev}
        onNext={goNext}
      />
      <OperationsSection
        heading={content.operations.heading}
        headingHighlight={content.operations.headingHighlight}
        features={content.operations.features}
        imageSrc={content.operations.image.src}
        imageAlt={content.operations.image.alt}
        badges={content.operations.image.badges}
      />
      <FaqSection
        heading={content.faq.heading}
        items={content.faq.items}
        openItems={openItems}
        onToggle={toggleItem}
      />
      <FooterCta
        heading={content.footer.heading}
        subheading={content.footer.subheading}
        ctaPrimaryLabel={content.footer.ctaPrimaryLabel}
        ctaSecondaryLabel={content.footer.ctaSecondaryLabel}
        copyright={content.footer.copyright}
        links={content.footer.links}
      />
    </div>
  )
}
