import goldIcon from '@/assets/svg/gold.svg'
import { translation } from '@/lib/utils/translations'
import React from 'react'
import { twMerge } from 'tailwind-merge'

interface TierCardProps {
  name: string
  credits: string
  limit: string
  iconBg: string
  isCurrent?: boolean
  onClick?: () => void
}

const TierCard: React.FC<TierCardProps> = ({ name, credits, limit, iconBg, isCurrent = false, onClick }) => {
  return (
    <div
      className={twMerge('p-4 sm:p-6 rounded-[1px] border transition-all space-y-3 cursor-pointer', isCurrent ? 'border-[#0F172A] border-2 bg-white' : 'border-border-gray-00000014 bg-white')}
      onClick={onClick}
    >
      {/* Top Row: Icon + Name + Current Badge + Credit (wraps on small screens) */}
      <div className="flex items-center justify-between gap-2 flex-wrap">
        <div className="flex items-center gap-3 min-w-0">
          <div className={twMerge('w-10 h-10 sm:w-12 sm:h-12 rounded-full shrink-0 flex items-center justify-center', iconBg)}>
            <img src={goldIcon} alt={name} className="w-6 h-6 sm:w-7 sm:h-7 object-contain" style={{ filter: name.toLowerCase().includes('gold') ? 'none' : 'grayscale(1) opacity(0.3)' }} />
          </div>
          <div className="flex items-center gap-2 min-w-0 flex-wrap">
            <h3 className="fs-16 sm:fs-18 font-extrabold text-[#0F172A] whitespace-nowrap">{name}</h3>
            {!!isCurrent && (
              <span className="px-1.5 py-0.5 bg-[#0F172A] text-white fs-10 font-bold rounded uppercase tracking-tighter whitespace-nowrap shrink-0">{translation?.CURRENT || 'CURRENT'}</span>
            )}
          </div>
        </div>
        <span className="fs-12 font-medium text-[#64748B] whitespace-nowrap shrink-0">
          {translation?.MOLT_CREDIT || 'Molt credit'}: {credits}
        </span>
      </div>

      {/* Bottom Row: Limit Label + Percent Badge */}
      <div className="flex items-center justify-between">
        <span className="fs-13 sm:fs-14 font-medium text-[#475569]">{translation?.ENCASHMENT_LIMIT || 'Encashment limit'}</span>
        <div className="px-3 sm:px-3.5 py-1 sm:py-1.5 bg-[#F1F5F9] rounded-lg">
          <span className="fs-13 sm:fs-14 font-black text-[#0F172A]">{limit}</span>
        </div>
      </div>
    </div>
  )
}

export default TierCard
