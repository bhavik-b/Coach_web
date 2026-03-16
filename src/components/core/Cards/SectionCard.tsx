import React from 'react'
import { twMerge } from 'tailwind-merge'

export interface SectionCardItem {
  label: string
  description: string
}

export interface SectionCardProps {
  title: string
  items: SectionCardItem[]
  icon?: React.ReactNode
  className?: string
}

/**
 * Reusable card with icon, title, and list of label/description pairs (e.g. "Required columns").
 */
export const SectionCard: React.FC<SectionCardProps> = ({
  title,
  items,
  icon,
  className = '',
}) => (
  <div
    className={twMerge(
      'bg-white rounded border border-[#E2E8F0] p-5 shadow-sm space-y-4',
      className
    )}
  >
    <div className="flex items-center gap-2">
      {icon != null ? (
        <span className="text-[#0F172A] shrink-0">{icon}</span>
      ) : null}
      <span className="text-[14px] font-bold text-[#0F172A]">{title}</span>
    </div>
    <div className="space-y-3">
      {items.map((item) => (
        <div key={item.label}>
          <p className="text-[13px] font-bold text-[#0F172A] mb-0.5">{item.label}</p>
          <p className="text-[12px] font-medium text-[#64748B]">{item.description}</p>
        </div>
      ))}
    </div>
  </div>
)
