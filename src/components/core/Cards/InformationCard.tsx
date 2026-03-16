import { ReactNode } from 'react'
import { twMerge } from 'tailwind-merge'

interface InformationCardProps {
  title: string
  description: string
  icon?: ReactNode
  className?: string
}

const InformationCard = ({ title, description, icon, className }: InformationCardProps) => {
  return (
    <div className={twMerge('bg-white p-6 rounded-xl text-left border border-border-gray-00000014', className)}>
      <div className="flex items-center gap-2 mb-3">
        {!!icon && <div className="shrink-0">{icon}</div>}
        <h2 className="fs-16 font-bold text-gray-900">{title}</h2>
      </div>
      <p className="fs-14 font-normal text-icon-secondary-disabled leading-6">{description}</p>
    </div>
  )
}

export default InformationCard
