import { ArrowLeft, X } from 'lucide-react'
import React from 'react'
import { twMerge } from 'tailwind-merge'

export interface ModalHeaderWithSubtitleProps {
  title: string
  subtitle?: React.ReactNode
  onClose: () => void
  /** When provided, back button calls this; otherwise calls onClose */
  onBack?: () => void
  className?: string
}

/**
 * Reusable modal header with optional back button, title, subtitle, and close button.
 * Use when modal needs both back + close and a description under the title.
 */
export const ModalHeaderWithSubtitle: React.FC<ModalHeaderWithSubtitleProps> = ({
  title,
  subtitle,
  onClose,
  onBack,
  className = '',
}) => {
  const handleBack = () => (onBack != null ? onBack() : onClose())

  return (
    <div
      className={twMerge(
        'shrink-0 flex items-start justify-between gap-3 px-6 pt-5 pb-4',
        className
      )}
    >
      <div className="flex items-start gap-3 min-w-0 flex-1">
        <button
          type="button"
          onClick={handleBack}
          className="mt-0.5 text-[#0F172A] hover:bg-gray-100 transition-colors cursor-pointer rounded p-1 -ml-1 shrink-0"
          aria-label="Back"
        >
          <ArrowLeft className="w-[18px] h-[18px] stroke-[2.5]" />
        </button>
        <div className="min-w-0">
          <h2 className="text-[18px] font-bold text-[#0F172A] leading-tight mb-1.5">
            {title}
          </h2>
          {subtitle != null ? (
            <p className="text-[13px] font-medium text-[#64748B] leading-[1.35]">
              {subtitle}
            </p>
          ) : null}
        </div>
      </div>
      <button
        type="button"
        onClick={onClose}
        className="mt-0.5 text-[#0F172A] hover:bg-gray-100 transition-colors cursor-pointer rounded p-1 -mr-1 shrink-0"
        aria-label="Close"
      >
        <X className="w-[18px] h-[18px] stroke-[2.5]" />
      </button>
    </div>
  )
}
