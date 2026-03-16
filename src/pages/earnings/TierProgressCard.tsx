import goldIcon from '@/assets/svg/gold.svg'
import { Info } from 'lucide-react'
import React from 'react'
import { ConversionBadge } from '../../components/core/Badge/ConversionBadge'

interface TierProgressCardProps {
  currentTier: string
  limitDescription: string
  moltCredits: string
  progressPercent: number
  nextTierInfo: string
  onClick?: () => void
}

const TierProgressCard: React.FC<TierProgressCardProps> = ({ currentTier, limitDescription, moltCredits, progressPercent, nextTierInfo, onClick }) => {
  return (
    <div className="bg-white p-6 sm:p-8 rounded-2xl border border-[#E2E8F0] shadow-sm cursor-pointer transition-all hover:border-[#CBD5E1] h-full" onClick={onClick}>
      <div className="flex flex-col sm:flex-row justify-between items-start gap-4 mb-6">
        <div className="flex gap-4 items-center">
          <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#FEF9C3] flex shrink-0 items-center justify-center border border-[#FDE047]">
            <img src={goldIcon} alt={`${currentTier} Icon`} className="w-8 h-8 sm:w-10 sm:h-10 object-contain" />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <h3 className="fs-16 sm:fs-18 font-bold text-gray-900 truncate">{currentTier}</h3>
              <Info className="w-3.5 h-3.5 text-gray-400 cursor-pointer shrink-0" />
            </div>
            <p className="fs-12 sm:fs-14 font-medium text-gray-400 truncate">{limitDescription}</p>
          </div>
        </div>
        <ConversionBadge className="px-3 sm:px-4 py-1.5 sm:py-2 bg-[#F1F5F9] border-[#E2E8F0] fs-12 sm:fs-14 shrink-0">Molt credit: {moltCredits}</ConversionBadge>
      </div>

      <div className="space-y-4 pt-4">
        <div className="w-full bg-gray-100 h-2 rounded-full overflow-hidden">
          <div className="bg-[#15803D] h-full rounded-full transition-all duration-500" style={{ width: `${progressPercent}%` }}></div>
        </div>
        <p className="fs-13 font-bold text-gray-400">{nextTierInfo}</p>
      </div>
    </div>
  )
}

export default TierProgressCard
