import type { AnchorHTMLAttributes, ReactNode } from 'react'

type ButtonVariant = 'cyber' | 'ghost'

interface ButtonProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  variant: ButtonVariant
  children: ReactNode
}

const variantClasses: Record<ButtonVariant, string> = {
  cyber:
    'btn-wrapper group relative inline-flex justify-center items-center p-4 border border-highlight hover:bg-highlight transition-colors duration-300 w-full sm:w-auto cursor-pointer',
  ghost:
    'inline-flex justify-center items-center p-4 text-textSecondary border-white/10 hover:text-textPrimary font-poppins text-sm border border-transparent hover:border-textPrimary transition-all w-full sm:w-auto cursor-pointer',
}

export const Button = ({
  variant,
  className,
  children,
  ...rest
}: ButtonProps) => {
  const mergedClassName = [variantClasses[variant], className]
    .filter(Boolean)
    .join(' ')

  if (variant === 'cyber') {
    return (
      <a {...rest} className={mergedClassName}>
        <span className="flex items-center justify-center gap-3 bg-transparent text-textPrimary font-poppins font-semibold uppercase tracking-wider text-sm relative z-10 w-full">
          {children}
        </span>
      </a>
    )
  }

  return (
    <a {...rest} className={mergedClassName}>
      {children}
    </a>
  )
}