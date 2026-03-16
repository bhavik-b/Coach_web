import { ArrowDownLeft } from 'lucide-react'

interface TransactionItemProps {
  title: string
  date: string
  credits: number
  amount: number
  onClick?: () => void
}

const TransactionItem = ({ title, date, credits, amount, onClick }: TransactionItemProps) => {
  return (
    <div onClick={onClick} className="cursor-pointer flex items-center justify-between py-5 border-b border-gray-100 last:border-0 hover:bg-gray-50/50 transition-colors px-2 rounded-lg gap-4">
      <div className="flex items-center gap-3 sm:gap-4 min-w-0 flex-1">
        <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-[#E8FFF3] shrink-0 flex items-center justify-center text-[#15803D]">
          <ArrowDownLeft className="w-5 h-5 sm:w-6 sm:h-6 rotate-135" />
        </div>
        <div className="min-w-0">
          <h4 className="fs-16 sm:fs-18 font-bold text-gray-900 leading-tight truncate">{title}</h4>
          <p className="fs-12 sm:fs-14 font-normal text-gray-400 mt-1">{date}</p>
        </div>
      </div>
      <div className="text-right shrink-0">
        <div className={`fs-18 sm:fs-20 font-bold ${credits >= 0 ? 'text-[#15803D]' : 'text-error-primary'}`}>{credits >= 0 ? `+ ${credits.toFixed(2)}` : `- ${Math.abs(credits).toFixed(2)}`}</div>
        <div className="fs-12 sm:fs-14 font-normal text-gray-400 mt-1">{amount} AED</div>
      </div>
    </div>
  )
}

export default TransactionItem
