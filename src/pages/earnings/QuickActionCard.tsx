import React from 'react'

interface QuickActionCardProps {
  icon: React.ReactNode
  label: string
  onClick?: () => void
}

const QuickActionCard: React.FC<QuickActionCardProps> = ({ icon, label, onClick }) => {
  return (
    <button
      onClick={onClick}
      className="cursor-pointer flex flex-col items-center justify-center py-4 sm:py-5 px-4 sm:px-6 bg-white border border-gray-100 rounded-lg w-full hover:shadow-sm transition-all group min-h-[120px] sm:min-h-[140px]"
    >
      <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-[#F1F5F9] flex items-center justify-center group-hover:bg-[#E2E8F0] transition-colors mb-2 sm:mb-3">
        <div className="text-gray-900 w-5 h-5 sm:w-6 sm:h-6 flex items-center justify-center shrink-0">{icon}</div>
      </div>
      <span className="fs-13 sm:fs-15 font-bold text-gray-900">{label}</span>
    </button>
  )
}

export default QuickActionCard
