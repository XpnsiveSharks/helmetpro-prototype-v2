import type { NavItem } from '../../../../types/helmetPro'
import { Button } from './Button'

interface NavigationProps {
  brand: {
    primary: string
    secondary: string
  }
  navItems: NavItem[]
  activeHref: string
  isScrolled: boolean
  ctaLabel: string
  ctaHref: string
  onOpenMobileMenu: () => void
}

export const Navigation = ({
  brand,
  navItems,
  activeHref,
  isScrolled,
  ctaLabel,
  ctaHref,
  onOpenMobileMenu,
}: NavigationProps) => {
  const navClassName = `fixed top-0 left-0 w-full z-50 px-6 lg:px-12 transition-all duration-300 flex items-center justify-between ${
    isScrolled
      ? 'bg-[#030712]/80 backdrop-blur-md border-b border-white/10 py-4'
      : 'py-6'
  }`

  return (
    <nav id="main-header" className={navClassName}>
      <a
        href="#"
        className="flex items-center gap-2 font-obviously font-bold text-2xl tracking-tighter"
      >
        <span className="text-highlight">{brand.primary}</span>
        <span>{brand.secondary}</span>
      </a>

      <div className="hidden md:flex items-center gap-8 font-poppins font-semibold text-sm">
        {navItems.map((item) => (
          <a
            key={item.href}
            href={item.href}
            className={`nav-link text-textSecondary hover:text-highlight transition-all duration-300 py-1 ${
              activeHref === item.href ? 'active' : ''
            }`}
          >
            {item.label}
          </a>
        ))}
      </div>

      <button
        type="button"
        onClick={onOpenMobileMenu}
        className="md:hidden text-textPrimary hover:text-highlight transition-colors"
        aria-label="Open menu"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="32"
          height="32"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <line x1="4" x2="20" y1="12" y2="12"></line>
          <line x1="4" x2="20" y1="6" y2="6"></line>
          <line x1="4" x2="20" y1="18" y2="18"></line>
        </svg>
      </button>

      <div className="hidden md:flex items-center gap-6]">
        <Button href={ctaHref} variant="cyber" className='py-2'>
          {ctaLabel}
        </Button>
      </div>
    </nav>
  )
}
