import { ChevronRight } from 'lucide-react'

export interface SearchClientCardProps {
  name: string
  image: string
  programTag?: string
  statusMessage?: string
  statusColor?: 'green' | 'red' | 'gray' | 'yellow'
  onClick?: () => void
}

const colorMap = {
  green: 'bg-[#00AB55]',
  red: 'bg-[#E7515A]',
  gray: 'bg-gray-400',
  yellow: 'bg-yellow-400',
}

export const SearchClientCard = ({ name, image, programTag, statusMessage, statusColor = 'gray', onClick }: SearchClientCardProps) => {
  return (
    <div onClick={onClick} className="flex items-center justify-between bg-[#F9FAFB] hover:bg-gray-100 transition-colors cursor-pointer rounded-xl p-3">
      <div className="flex items-center gap-3">
        <img src={image} alt={name} className="w-10 h-10 rounded-full object-cover" />
        <div className="flex flex-col">
          <div className="flex items-center gap-2">
            <span className="font-semibold text-sm text-[#111624]">{name}</span>
            {programTag ? <span className="text-xs text-gray-400 font-medium">{programTag}</span> : null}
          </div>
          {statusMessage ? (
            <div className="flex items-center gap-1.5 mt-0.5">
              <span className={`w-2 h-2 rounded-full ${colorMap[statusColor]}`}></span>
              <span className="text-xs text-gray-500">{statusMessage}</span>
            </div>
          ) : null}
        </div>
      </div>

      <button className="text-gray-400 hover:text-[#111624] transition-colors p-1">
        <ChevronRight className="w-4 h-4" />
      </button>
    </div>
  )
}
