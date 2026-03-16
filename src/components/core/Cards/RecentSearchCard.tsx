import { Clock, X } from 'lucide-react'

export interface RecentSearchCardProps {
  text: string
  onRemove?: () => void
  onClick?: () => void
}

export const RecentSearchCard = ({ text, onRemove, onClick }: RecentSearchCardProps) => {
  return (
    <div onClick={onClick} className="flex items-center justify-between group cursor-pointer hover:bg-gray-50 p-2 -mx-2 rounded-lg transition-colors">
      <div className="flex items-center gap-3 text-sm text-[#111624]">
        <Clock className="w-4 h-4 text-gray-400" />
        {text}
      </div>
      <button
        onClick={(e) => {
          e.stopPropagation()
          onRemove?.()
        }}
        className="text-gray-400 hover:text-gray-800 p-1 opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  )
}
