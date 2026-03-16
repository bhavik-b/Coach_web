import React from 'react'
import { twMerge } from 'tailwind-merge'

interface SwitchProps {
  checked: boolean
  onChange: (v: boolean) => void
  disabled?: boolean
  className?: string
}

const Switch: React.FC<SwitchProps> = ({ checked, onChange, disabled = false, className }) => (
  <button
    type="button"
    role="switch"
    aria-checked={checked}
    disabled={disabled}
    onClick={() => !disabled && onChange(!checked)}
    className={twMerge(
      'relative inline-flex w-12 h-6 rounded-full transition-all shrink-0 outline-none',
      checked ? 'bg-[#0F172A]' : 'bg-[#CBD5E1]',
      disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer',
      className,
    )}
  >
    <span className={twMerge('inline-block w-5 h-5 bg-white rounded-full shadow-sm transition-transform mt-0.5', checked ? 'translate-x-6' : 'translate-x-0.5')} />
  </button>
)

export default Switch
