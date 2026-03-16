import { ReactNode } from 'react'
import { twMerge } from 'tailwind-merge'

interface ConversionBadgeProps {
  amount?: number
  children?: ReactNode
  className?: string
}

export const ConversionBadge = ({ amount, children, className }: ConversionBadgeProps) => {
  return (
    <div className={twMerge('inline-flex items-center justify-center bg-[#F1F5F9] px-3 py-1.5 rounded-lg border border-[#E2E8F0] fs-14 font-bold text-[#0F172A]', className)}>
      {amount !== undefined ? `= ${amount.toFixed(2)} AED` : children}
    </div>
  )
}
