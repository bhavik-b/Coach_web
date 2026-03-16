import { cn } from '@/lib/utils/utills'

export interface QuickNudgeCardProps {
  id: string
  text: string
  icon: React.ReactNode
  selected?: boolean
  onSelect?: (id: string) => void
}

export const QuickNudgeCard = ({ id, text, icon, selected, onSelect }: QuickNudgeCardProps) => {
  return (
    <div
      className={cn(
        'flex items-start gap-4 p-4 rounded-xl border cursor-pointer transition-colors w-full text-[#111624]',
        selected ? 'bg-[#F9FAFB] border-[#E2E4E6]' : 'bg-white border-gray-100 hover:border-gray-200',
      )}
      onClick={() => onSelect?.(id)}
    >
      <div className="flex-none pt-0.5 text-[#111624]">{icon}</div>
      <div className="flex-1 min-w-0 pr-4">
        <p className="text-sm font-medium leading-[1.4] m-0">{text}</p>
      </div>
      <div className="flex-none pt-0.5 relative flex items-center justify-center">
        <div className={cn('w-5 h-5 rounded-full border-2 flex items-center justify-center transition-colors', selected ? 'border-[#111624]' : 'border-gray-200')}>
          {selected ? <div className="w-2.5 h-2.5 rounded-full bg-[#111624]" /> : null}
        </div>
      </div>
    </div>
  )
}
