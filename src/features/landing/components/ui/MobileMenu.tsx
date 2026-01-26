import type { NavItem } from '../../../../types/helmetPro'

interface MobileMenuProps {
  isMounted: boolean
  isVisible: boolean
  navItems: NavItem[]
  onClose: () => void
}

export const MobileMenu = ({
  isMounted,
  isVisible,
  navItems,
  onClose,
}: MobileMenuProps) => {
  const overlayClasses = `fixed inset-0 z-[60] bg-bgMain/95 backdrop-blur-xl transition-opacity duration-300 flex flex-col justify-center items-center ${
    isMounted ? '' : 'hidden'
  } ${isVisible ? 'opacity-100' : 'opacity-0'}`

  return (
    <div id="mobile-menu" className={overlayClasses}>
      <button
        id="close-menu-btn"
        type="button"
        onClick={onClose}
        className="absolute top-8 right-8 text-textPrimary hover:text-highlight transition-colors"
        aria-label="Close menu"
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
          <path d="M18 6 6 18"></path>
          <path d="m6 6 12 12"></path>
        </svg>
      </button>
      <div className="flex flex-col gap-8 text-center font-obviously text-3xl font-bold">
        {navItems.map((item) => (
          <a
            key={item.href}
            href={item.href}
            onClick={onClose}
            className="text-textPrimary hover:text-highlight transition-colors"
          >
            {item.label}
          </a>
        ))}
      </div>
    </div>
  )
}
