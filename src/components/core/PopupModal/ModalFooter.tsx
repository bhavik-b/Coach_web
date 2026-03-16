import { Button } from '@/components/core/Button/Button'
import { Info } from 'lucide-react'
import React from 'react'
import { twMerge } from 'tailwind-merge'

interface ModalFooterAction {
  label: string
  onClick: () => void
  className?: string
  disabled?: boolean
}

interface ModalFooterProps {
  /** Primary/submit button */
  submitBtn: ModalFooterAction
  /** Cancel button (optional) */
  cancelBtn?: ModalFooterAction
  /** Info description shown on the left with an ℹ icon */
  description?: string
  className?: string
}

/**
 * ModalFooter — common sticky footer for all modals.
 *
 * Layout:
 * [ ℹ description (optional, left) ]   [ Cancel? ] [ Submit ]
 */
const ModalFooter: React.FC<ModalFooterProps> = ({ submitBtn, cancelBtn, description, className }) => (
  <div className={twMerge('shrink-0 bg-white border-t border-[#F1F5F9] px-6 py-4 flex items-center gap-4', className)}>
    {/* Left: optional info description */}
    {description ? (
      <div className="flex items-start gap-2 flex-1 min-w-0">
        <Info className="w-4 h-4 text-[#94A3B8] shrink-0 mt-0.5" />
        <p className="fs-12 font-medium text-[#64748B] leading-snug">{description}</p>
      </div>
    ) : null}

    {/* Right: buttons */}
    <div className={twMerge('flex gap-2 shrink-0', !description && 'ml-auto')}>
      {cancelBtn ? (
        <Button variant="light" outline type="button" className="px-5 py-2.5 rounded-lg font-bold text-[#475569] border-[#E2E8F0] bg-white fs-13 h-auto hover:bg-gray-50" onClick={cancelBtn.onClick}>
          {cancelBtn.label}
        </Button>
      ) : null}
      <Button
        variant="primary"
        type="button"
        disabled={submitBtn.disabled}
        className={twMerge('px-5 py-2.5 rounded-lg font-bold bg-[#0F172A] text-white fs-13 h-auto hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed', submitBtn.className)}
        onClick={submitBtn.onClick}
      >
        {submitBtn.label}
      </Button>
    </div>
  </div>
)

export default ModalFooter
