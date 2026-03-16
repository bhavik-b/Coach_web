import React from 'react'

export interface StatItemProps {
  label: string
  value: string | number
  labelColor?: string
  valueColor?: string
  isDark?: boolean
}

export const StatItem: React.FC<StatItemProps> = ({ label, value, labelColor, valueColor, isDark = false }) => {
  const defaultLabelColor = isDark ? 'text-white' : 'text-text-primary-hover'
  const defaultValueColor = isDark ? 'text-gray-300' : 'text-gray-400'

  return (
    <div className="flex flex-col gap-1.5">
      <span className={`fs-11 font-medium ${labelColor || defaultLabelColor}`}>{label}:</span>
      <span className={`fs-11 font-regular ${valueColor || defaultValueColor}`}>
        {value}
        {value !== '--' ? '%' : ''}
      </span>
    </div>
  )
}

export const StatusIndicator: React.FC<StatItemProps> = ({ label, value, labelColor, valueColor, isDark = false }) => {
  const defaultLabelColor = isDark ? 'text-white' : 'text-border-primary-active'
  const defaultValueColor = isDark ? 'text-gray-300' : 'text-gray-400'

  return (
    <div className="flex items-center gap-1.5">
      <span className={`w-2.5 h-2.5 rounded-full ${valueColor || defaultValueColor}`}></span>{' '}
      <span className={`fs-12 font-regular ${labelColor || defaultLabelColor}`}>
        {value} {label}
      </span>
    </div>
  )
}
