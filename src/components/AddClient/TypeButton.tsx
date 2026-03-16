import React from 'react'

interface TypeButtonProps {
  label: string
  active: boolean
  onClick: () => void
  className?: string
}

const TypeButton: React.FC<TypeButtonProps> = ({ label, active, onClick, className = '' }) => (
  <button
    type="button"
    onClick={onClick}
    className={`px-4 py-1.5 rounded-md fs-13 font-semibold transition-all border ${
      active ? 'bg-white text-[#0F172A] border-[#0F172A]' : 'bg-white text-[#94A3B8] border-[#E2E8F0] hover:border-gray-300 hover:text-[#64748B]'
    } ${className}`}
  >
    {label}
  </button>
)

export default TypeButton
