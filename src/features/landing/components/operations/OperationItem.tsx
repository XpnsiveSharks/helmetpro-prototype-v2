import type { OperationItem as OperationItemType } from '../../../../types/helmetPro'

interface OperationItemProps {
  feature: OperationItemType
}

export const OperationItem = ({ feature }: OperationItemProps) => {
  return (
    <li className="flex items-start gap-4 group">
      <div className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center text-highlight group-hover:bg-highlight group-hover:text-bgMain transition-all">
        <span className="iconify" data-icon={feature.icon}></span>
      </div>
      <div>
        <h4 className="text-lg font-bold text-textPrimary">{feature.title}</h4>
        <p className="text-sm text-textSecondary font-light">{feature.description}</p>
      </div>
    </li>
  )
}
