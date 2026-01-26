import type { OperationBadge as OperationBadgeType } from '../../../../types/helmetPro'

interface OperationBadgeProps {
  badge: OperationBadgeType
}

const badgeClassMap: Record<OperationBadgeType['tone'], string> = {
  highlight:
    'bg-bgMain/80 backdrop-blur border border-highlight/30 px-3 py-1 rounded text-xs text-highlight flex items-center gap-2',
  muted:
    'bg-bgMain/80 backdrop-blur border border-white/10 px-3 py-1 rounded text-xs text-white/70',
}

export const OperationBadge = ({ badge }: OperationBadgeProps) => {
  return (
    <div className={badgeClassMap[badge.tone]}>
      {badge.showPulse ? (
        <span className="w-2 h-2 bg-highlight rounded-full animate-pulse"></span>
      ) : null}
      {badge.label}
    </div>
  )
}
