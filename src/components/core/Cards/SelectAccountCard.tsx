import { Building2 } from 'lucide-react'
import React from 'react'
import { twMerge } from 'tailwind-merge'

interface SelectAccountCardProps {
  name: string
  last4: string
  isSelected?: boolean
  onClick?: () => void
  disabled?: boolean
}

const SelectAccountCard: React.FC<SelectAccountCardProps> = ({ name, last4, isSelected = false, onClick, disabled = false }) => {
  return (
    <div
      onClick={!disabled ? onClick : undefined}
      className={twMerge(
        'p-4 border flex items-center justify-between transition-all bg-white relative',
        isSelected ? 'border-[#0F172A]' : 'border-[#E2E8F0]',
        disabled ? 'cursor-not-allowed opacity-60' : 'cursor-pointer',
      )}
    >
      <div className="flex items-center gap-4">
        <div className="w-12 h-12 rounded-lg bg-[#F1F5F9] flex items-center justify-center shrink-0">
          <Building2 className="w-6 h-6 text-[#0F172A]" />
        </div>
        <div>
          <p className="fs-16 font-bold text-[#0F172A] leading-tight mb-1">{name}</p>
          <p className="fs-14 text-[#64748B] font-medium tracking-tight">**** **** **** {last4}</p>
        </div>
      </div>
      <div className={twMerge('w-6 h-6 rounded-full border flex items-center justify-center transition-all', isSelected ? 'border-[#0F172A] bg-[#0F172A]' : 'border-[#CBD5E1] bg-white')}>
        {isSelected ? <div className="w-2 h-2 rounded-full bg-white" /> : null}
      </div>
    </div>
  )
}

export default SelectAccountCard
