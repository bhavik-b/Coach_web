import React from 'react'

interface TotalEarningsCardProps {
  totalCredits: number
}

const TotalEarningsCard: React.FC<TotalEarningsCardProps> = ({ totalCredits }) => {
  return (
    <div className="bg-white p-6 sm:p-8 rounded-2xl border border-[#E2E8F0] shadow-sm flex flex-col justify-between h-full">
      <div className="flex flex-col sm:flex-row justify-between items-start gap-4">
        <div>
          <h3 className="fs-14 sm:fs-16 font-medium text-[#64748B]">Total Earnings (This Month)</h3>
        </div>
        <div className="bg-[#F1F5F9] px-3 py-1 rounded-md shrink-0">
          <span className="fs-12 sm:fs-13 font-normal text-[#64748B]">10 credit = 1 AED</span>
        </div>
      </div>

      <div className="mt-6 sm:mt-8">
        <div className="flex items-baseline gap-2 flex-wrap">
          <span className="fs-36 sm:fs-48 font-bold text-[#0F172A] tracking-tighter leading-tight">{totalCredits}</span>
          <span className="fs-16 sm:fs-20 font-bold text-[#64748B]">Credits</span>
        </div>
        <div className="mt-3 sm:mt-4 inline-flex items-center bg-[#F1F5F9] px-3 sm:px-4 py-1.5 sm:py-2 rounded-lg fs-12 sm:fs-14 font-bold text-[#0F172A] border border-[#E2E8F0]">
          = {(totalCredits / 10).toFixed(2)} AED
        </div>
      </div>
    </div>
  )
}

export default TotalEarningsCard
