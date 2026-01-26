import type { HeroStat } from '../../../../types/helmetPro'

interface HeroStatItemProps {
  stat: HeroStat
}

export const HeroStatItem = ({ stat }: HeroStatItemProps) => {
  return (
    <div className="group w-[45%] sm:w-auto lg:w-full">
      <span className="block font-poppins font-light group-hover:text-highlight transition-colors duration-300 text-2xl lg:text-5xl text-white/20 tracking-tighter">
        {stat.value}
      </span>
      <span className="font-poppins text-[10px] uppercase block group-hover:border-highlight transition-all text-white/20 tracking-widest border-transparent border-l-2 mt-2 pl-2">
        {stat.label}
      </span>
    </div>
  )
}
