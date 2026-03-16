import React from 'react'

interface EarningsBreakdownCardProps {
  icon: React.ReactNode
  title: string
  credits: number
  amount: number
}

const EarningsBreakdownCard: React.FC<EarningsBreakdownCardProps> = ({ icon, title, credits, amount }) => {
  return (
    <div className="bg-white p-4 sm:p-6 rounded-lg border border-gray-100 flex flex-col min-h-[140px] sm:min-h-[160px]">
      <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-lg bg-[#F1F5F9] flex items-center justify-center mb-3 sm:mb-4 text-gray-900 shrink-0">
        <div className="w-4 h-4 sm:w-5 sm:h-5">{icon}</div>
      </div>

      <div className="mt-auto space-y-2">
        <span className="fs-12 sm:fs-14 font-bold text-gray-400 block">{title}</span>

        <div className="space-y-1">
          <div className="flex items-baseline gap-1.5 flex-wrap">
            <span className="fs-20 sm:fs-24 font-bold text-gray-900 uppercase leading-tight">{credits}</span>
            <span className="fs-12 sm:fs-14 font-medium text-gray-400">Credits</span>
          </div>
          <p className="fs-12 sm:fs-13 font-bold text-gray-400">= {amount.toFixed(2)} AED</p>
        </div>
      </div>
    </div>
  )
}

export default EarningsBreakdownCard
