import { ReactNode } from 'react'
import { twMerge } from 'tailwind-merge'

interface ActionCardProps {
  title: string
  rightElement?: ReactNode
  children: ReactNode
  className?: string
}

const ActionCard = ({ title, rightElement, children, className }: ActionCardProps) => {
  return (
    <div className={twMerge('bg-white p-6 border border-[#E2E8F0] shadow-sm', className)}>
      <div className="flex justify-between items-center mb-6">
        <h3 className="fs-14 font-semibold text-primary-main">{title}</h3>
        {!!rightElement && (
          <div className="flex items-center">
            <h3 className="fs-12 font-normal text-primary-main">{rightElement}</h3>
          </div>
        )}
      </div>
      <div>{children}</div>
    </div>
  )
}

export default ActionCard
