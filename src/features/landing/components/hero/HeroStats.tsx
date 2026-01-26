import type { HeroStat } from '../../../../types/helmetPro'
import { HeroStatItem } from './HeroStatItem'

interface HeroStatsProps {
  stats: HeroStat[]
}

export const HeroStats = ({ stats }: HeroStatsProps) => {
  return (
    <div className="lg:col-span-2 flex flex-col z-20 lg:border-l lg:border-white/5 lg:pl-8 animate-on-scroll [animation:fadeSlideIn_0.8s_ease-out_1s_both] relative justify-center">
      <div className="hidden lg:block beam-border-v" style={{ left: '-1px' }}></div>

      <div className="flex flex-wrap gap-6 sm:gap-8 justify-between lg:flex-col lg:gap-10 h-full lg:justify-center">
        {stats.map((stat) => (
          <HeroStatItem key={stat.label} stat={stat} />
        ))}
      </div>
    </div>
  )
}
