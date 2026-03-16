import { ArrowLeft, X } from 'lucide-react'

export interface ModalHeaderProps {
  title: string
  onClose?: () => void
  showBackButton?: boolean
  showCloseButton?: boolean
  className?: string
}

export const ModalHeader = ({ title, onClose, showBackButton = false, showCloseButton = false, className = '' }: ModalHeaderProps) => {
  return (
    <div className={`p-4 sm:p-5 border-b border-gray-100 shrink-0 flex items-center justify-between ${className}`}>
      <div className="flex items-center gap-3">
        {showBackButton ? (
          <button onClick={onClose} className="p-2 border border-gray-200 rounded-full hover:bg-gray-50 transition-colors text-gray-500 shadow-sm cursor-pointer">
            <ArrowLeft className="w-4 h-4" />
          </button>
        ) : null}
        <h5 className={`font-bold text-[#111624] text-lg ${!showBackButton ? 'capitalize' : ''}`}>{title}</h5>
      </div>

      {showCloseButton ? (
        <button onClick={onClose} className="p-1 hover:bg-gray-100 rounded-md transition-colors text-gray-400 hover:text-gray-800 cursor-pointer">
          <X size={20} />
        </button>
      ) : null}
    </div>
  )
}
