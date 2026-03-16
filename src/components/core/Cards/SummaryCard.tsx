import React from 'react'

interface SummaryCardProps {
  icon: React.ReactNode
  title: string
  credits: number
  amount: number
}

const SummaryCard = ({ icon, title, credits, amount }: SummaryCardProps) => {
  return (
    <div className="bg-[#F8FAFC] p-6 rounded-xl border border-[#E2E8F0] flex items-center justify-between">
      <div className="flex items-center gap-4">
        <div className="w-12 h-12 rounded-lg bg-white flex items-center justify-center shadow-sm border border-[#E2E8F0]">
          <div className="text-gray-900 w-6 h-6">{icon}</div>
        </div>
        <span className="fs-18 font-bold text-gray-900">{title}</span>
      </div>
      <div className="flex flex-col items-end">
        <div className="flex items-baseline gap-1">
          <span className="fs-24 font-bold text-gray-900">{credits}</span>
          <span className="fs-14 font-normal text-gray-400 capitalize">Credits</span>
        </div>
        <div className="mt-1">
          <span className="bg-[#E2E8F0] px-3 py-1 rounded-md fs-12 font-bold text-gray-900 border border-[#CBD5E1]">= {amount.toFixed(2)} AED</span>
        </div>
      </div>
    </div>
  )
}

export default SummaryCard
