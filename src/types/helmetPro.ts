export interface NavItem {
  label: string
  href: string
}

export interface HeroStat {
  value: string
  label: string
}

export interface BusinessStep {
  step: string
  title: string
  description: string
}

export interface LocationCard {
  title: string
  description: string
  imageUrl: string
  imageAlt: string
}

export interface OperationItem {
  icon: string
  title: string
  description: string
}

export interface OperationBadge {
  label: string
  tone: 'highlight' | 'muted'
  showPulse?: boolean
}

export interface FaqItem {
  question: string
  answer: string
}

export interface FooterLink {
  label: string
  href: string
}

export interface HelmetProContent {
  brand: {
    primary: string
    secondary: string
  }
  navItems: NavItem[]
  mobileNavItems: NavItem[]
  hero: {
    heading: string
    headingHighlight: string
    subheading: string
    ctaPrimaryLabel: string
    ctaPrimaryHref: string
    ctaSecondaryLabel: string
    ctaSecondaryHref: string
    image: {
      src: string
      alt: string
    }
    stats: HeroStat[]
  }
  business: {
    heading: string
    headingHighlight: string
    steps: BusinessStep[]
  }
  locations: {
    heading: string
    headingHighlight: string
    description: string
    cards: LocationCard[]
  }
  operations: {
    heading: string
    headingHighlight: string
    features: OperationItem[]
    image: {
      src: string
      alt: string
      badges: OperationBadge[]
    }
  }
  faq: {
    heading: string
    items: FaqItem[]
  }
  footer: {
    heading: string
    subheading: string
    ctaPrimaryLabel: string
    ctaSecondaryLabel: string
    copyright: string
    links: FooterLink[]
  }
}
