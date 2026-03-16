import React from 'react'
import { twMerge } from 'tailwind-merge'

export interface CommonBadgeProps {
  label: string
  className?: string
  variant?: 'default' | 'success' | 'danger' | 'warning' | 'info'
}

const variantStyles = {
  default: 'bg-[#F1F5F9] text-[#64748B]',
  success: 'bg-[#DCFCE7] text-[#16A34A]',
  danger: 'bg-[#FEE2E2] text-[#DC2626]',
  warning: 'bg-[#FEF9C3] text-[#A16207]',
  info: 'bg-[#E0F2FE] text-[#0369A1]',
}

export const CommonBadge: React.FC<CommonBadgeProps> = ({ label, className, variant = 'default' }) => {
  return <span className={twMerge('px-2 py-0.5 rounded-md fs-11 font-semibold whitespace-nowrap', variantStyles[variant], className)}>{label}</span>
}
