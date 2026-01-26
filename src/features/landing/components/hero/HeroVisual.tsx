interface HeroVisualProps {
  src: string
  alt: string
}

export const HeroVisual = ({ src, alt }: HeroVisualProps) => {
  return (
    <div className="lg:col-span-5 flex animate-on-scroll [animation:fadeSlideIn_0.8s_ease-out_0.8s_both] h-[400px] lg:h-auto relative items-center justify-center">
      <div className="relative z-10 w-full max-w-md aspect-[4/5] bg-bgSecondary border border-white/10 shadow-2xl floating-card transform rotate-[-2deg] overflow-hidden group">
        <img
          src={src}
          alt={alt}
          className="w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-all duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-bgMain/80 via-transparent to-transparent"></div>
      </div>
      
    </div>
    
  )
}
