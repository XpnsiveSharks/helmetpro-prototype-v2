import type { HelmetProContent } from '../types/helmetPro'

const helmetProContent: HelmetProContent = {
  brand: {
    primary: 'HELMET',
    secondary: 'PRO',
  },
  navItems: [
    { label: 'Overview', href: '#hero' },
    { label: 'Business Model', href: '#business' },
    { label: 'Locations', href: '#locations' },
    { label: 'Operations', href: '#operations' },
  ],
  mobileNavItems: [
    { label: 'Overview', href: '#hero' },
    { label: 'Business Model', href: '#business' },
    { label: 'Locations', href: '#locations' },
    { label: 'Get Pricing', href: '#contact' },
  ],
  hero: {
    heading: 'Turn Idle Space Into',
    headingHighlight: 'Recurring Revenue.',
    subheading: 'Automated helmet cleaning vending machines. Installed in high-traffic locations.',
    ctaPrimaryLabel: 'Get Pricing',
    ctaPrimaryHref: '#contact',
    ctaSecondaryLabel: 'Estimate ROI',
    ctaSecondaryHref: '#',

    image: {
      src: 'https://placehold.co/600x800/0f172a/38bdf8?text=OUTDOOR+MACHINE\nINSTALLATION+PHOTO&font=montserrat',
      alt: 'HelmetPro Machine Outdoors',
    },
    stats: [
      { value: '45s', label: 'Cleaning cycle' },
      { value: '99.9%', label: 'System uptime' },
      { value: '<6mo', label: 'Average payback' },
      { value: 'IoT', label: 'Remote management' },
    ],
  },
  business: {
    heading: 'HOW IT',
    headingHighlight: 'EARNS.',
    steps: [
      {
        step: 'Step 01',
        title: 'Install',
        description: 'Place unit in a high-traffic location like malls or transit hubs.',
      },
      {
        step: 'Step 02',
        title: 'Clean',
        description: 'Riders pay per use for a 45-second sanitation cycle.',
      },
      {
        step: 'Step 03',
        title: 'Earn',
        description: 'You collect recurring revenue with zero staff required.',
      },
    ],
  },
  locations: {
    heading: 'DESIGNED FOR',
    headingHighlight: 'HIGH TRAFFIC.',
    description: 'Compact footprint designed to fit where riders already go.',
    cards: [
      {
        title: 'Transit Stations',
        description: 'High volume daily commuters.',
        imageUrl: 'https://placehold.co/400x600/0f172a/94a3b8?text=Transit+Station&font=montserrat',
        imageAlt: 'Transit',
      },
      {
        title: 'Malls',
        description: 'Captive audience, long dwell time.',
        imageUrl: 'https://placehold.co/400x600/0f172a/38bdf8?text=Mall+Entrance&font=montserrat',
        imageAlt: 'Mall',
      },
      {
        title: 'Moto Parking',
        description: 'Direct point of need.',
        imageUrl: 'https://placehold.co/400x600/0f172a/94a3b8?text=Motorcycle+Parking&font=montserrat',
        imageAlt: 'Parking',
      },
      {
        title: 'Delivery Hubs',
        description: 'Critical for fleet hygiene.',
        imageUrl: 'https://placehold.co/400x600/0f172a/94a3b8?text=Delivery+Hub&font=montserrat',
        imageAlt: 'Delivery',
      },
    ],
  },
  operations: {
    heading: 'RUNS WITHOUT',
    headingHighlight: 'FRICTION.',
    features: [
      {
        icon: 'solar:user-hand-up-linear',
        title: 'No staff required',
        description: 'Fully automated cleaning process.',
      },
      {
        icon: 'solar:settings-linear',
        title: 'Low maintenance',
        description: 'Self-cleaning internal components.',
      },
      {
        icon: 'solar:card-linear',
        title: 'Contactless payments',
        description: 'Accepts cards, mobile wallets, and QR.',
      },
    ],
    image: {
      src: 'https://placehold.co/800x600/0f172a/38bdf8?text=SYSTEM+DASHBOARD\nLive+Revenue+%7C+Active+Units&font=montserrat',
      alt: 'Dashboard',
      badges: [
        { label: 'Live Revenue', tone: 'highlight', showPulse: true },
        { label: 'Active Units: 12', tone: 'muted' },
      ],
    },
  },
  faq: {
    heading: 'FAQ',
    items: [
      {
        question: 'Power requirements?',
        answer: 'Standard 220V/110V outlet. Low power consumption in standby mode.',
      },
      {
        question: 'Maintenance frequency?',
        answer: 'Refill sanitizing solution once every 500 cycles. General checkup monthly.',
      },
      {
        question: 'Revenue split?',
        answer: 'You keep 100% of revenue after platform fees (if applicable) and location rent.',
      },
    ],
  },
  footer: {
    heading: 'Start with one location.',
    subheading: 'Turn idle space into profit today.',
    ctaPrimaryLabel: 'Get Pricing',
    ctaSecondaryLabel: 'Estimate ROI',
    copyright: '� 2026 HelmetPro Prototype-1.',
    links: [
      { label: 'Privacy', href: '#' },
      { label: 'Terms', href: '#' },
    ],
  },
}

export const getHelmetProContent = (): HelmetProContent => helmetProContent

