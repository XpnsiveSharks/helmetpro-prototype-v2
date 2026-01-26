import type { FooterLink } from "../../../types/helmetPro";
import { Button } from "../../landing/components/ui/Button";

interface FooterCtaProps {
  heading: string;
  subheading: string;
  ctaPrimaryLabel: string;
  ctaSecondaryLabel: string;
  copyright: string;
  links: FooterLink[];
}

export const FooterCta = ({
  heading,
  subheading,
  ctaPrimaryLabel,
  ctaSecondaryLabel,
  copyright,
  links,
}: FooterCtaProps) => {
  return (
    <footer
      id="contact"
      className="lg:pt-32 lg:pb-12 lg:px-12 overflow-hidden text-textPrimary bg-bgMain w-full border-white/5 border-t pt-20 pr-6 pb-12 pl-6 relative"
    >
      <div className="absolute left-1/2 -translate-x-1/2 top-0 w-[60%] h-32 bg-highlight/5 blur-[100px] pointer-events-none rounded-full"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="flex flex-col items-center text-center mb-24 max-w-2xl mx-auto">
          <h2 className="font-obviously text-3xl uppercase md:text-5xl font-bold tracking-tighter text-textPrimary mb-6">
            {heading}
          </h2>
          <p className="font-poppins font-light text-lg text-textSecondary mb-10 max-w-lg">
            {subheading}
          </p>

          <div className="flex flex-col sm:flex-row w-full gap-4 max-w-md justify-center">
            <Button variant="cyber" className="w-full sm:w-auto px-8 py-4">
              {ctaPrimaryLabel}
            </Button>
            <Button variant="ghost" className="w-full sm:w-auto px-8 py-4">
              {ctaSecondaryLabel}
            </Button>
          </div>
        </div>
        <div className="flex flex-col md:flex-row justify-between items-center border-t border-white/5 mt-16 pt-8 gap-4 font-poppins text-xs text-textSecondary">
          <p>{copyright}</p>
          <div className="flex gap-6 font-medium">
            {links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="hover:text-textPrimary transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};
