import React from 'react'

interface InfoCardProps {
  label: string
  content: string
  className?: string
}

const InfoCard: React.FC<InfoCardProps> = ({ label, content, className = '' }) => {
  return (
    <div className={`bg-[var(--color-surface-soft)] p-6 rounded-xl space-y-3 border border-gray-100 ${className}`}>
      <span className="fs-12 font-bold text-[#64748B] uppercase tracking-wider">{label}</span>
      <p className="fs-14 font-medium text-[#1E293B] leading-relaxed">{content}</p>
    </div>
  )
}

export default InfoCard
