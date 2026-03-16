import { AlertCircle, CheckCircle, Clock, XCircle } from 'lucide-react'
import React from 'react'
import { twMerge } from 'tailwind-merge'

export type StatusVariant = 'success' | 'warning' | 'danger' | 'info'

interface StatusBadgeProps {
  variant?: StatusVariant
  label: string
  icon?: React.ReactNode
  className?: string
}

const statusConfig = {
  success: {
    bg: 'bg-[#E8FFF3]',
    text: 'text-[#15803D]',
    icon: <CheckCircle className="w-3.5 h-3.5" />,
  },
  warning: {
    bg: 'bg-[#FFF9E5]',
    text: 'text-[#B28200]',
    icon: <Clock className="w-3.5 h-3.5" />,
  },
  danger: {
    bg: 'bg-[#FFF0F0]',
    text: 'text-[#D12E2E]',
    icon: <XCircle className="w-3.5 h-3.5" />,
  },
  info: {
    bg: 'bg-[#E0F2FE]',
    text: 'text-[#0369A1]',
    icon: <AlertCircle className="w-3.5 h-3.5" />,
  },
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({ variant = 'success', label, icon, className }) => {
  const config = statusConfig[variant]

  return (
    <div className={twMerge('inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full fs-12 font-bold mb-8', config.bg, config.text, className)}>
      {icon || config.icon}
      {label}
    </div>
  )
}
