import { ReactNode } from 'react'
import { twMerge } from 'tailwind-merge'

interface DetailItem {
  label: string
  value: ReactNode
  icon?: ReactNode
}

interface CommonDetailCardProps {
  title: string
  items: DetailItem[]
  noteLabel?: string
  noteContent?: string
  className?: string
}

const CommonDetailCard = ({ title, items, noteLabel, noteContent, className }: CommonDetailCardProps) => {
  return (
    <div className={twMerge('bg-white p-6 rounded-1xl border border-[#E2E8F0] shadow-sm', className)}>
      <h3 className="fs-18 font-bold text-text-primary-hover mb-6">{title}</h3>
      <div className="space-y-0">
        {items.map((item, index) => (
          <div key={index} className={twMerge('flex justify-between items-center py-4', (index !== items.length - 1 || noteContent) && 'border-b border-gray-100')}>
            <span className="fs-14 font-medium text-[#64748B]">{item.label}</span>
            <div className="flex items-center gap-2">
              {!!item.icon && <div className="w-6 h-6 rounded-full bg-white flex items-center justify-center border border-gray-100">{item.icon}</div>}
              <span className="fs-14 font-bold text-text-primary-hover">{item.value}</span>
            </div>
          </div>
        ))}
      </div>
      {!!(noteLabel && noteContent) && (
        <div className="mt-6 space-y-3">
          <span className="fs-14 font-medium text-[#64748B]">{noteLabel}</span>
          <p className="fs-14 font-normal text-[#1E293B] leading-relaxed">{noteContent}</p>
        </div>
      )}
    </div>
  )
}

export default CommonDetailCard
