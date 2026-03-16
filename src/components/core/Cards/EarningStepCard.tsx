interface EarningStepCardProps {
  stepNumber: number
  title: string
  description: string
}

const EarningStepCard = ({ stepNumber, title, description }: EarningStepCardProps) => {
  return (
    <div className="flex items-start gap-5">
      <div className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center shrink-0 border border-gray-100/50">
        <span className="fs-14 font-bold text-gray-400">{stepNumber}</span>
      </div>
      <div>
        <h4 className="fs-17 font-bold text-gray-900 mb-2 leading-tight">{title}</h4>
        <p className="fs-14 font-normal text-gray-500 leading-relaxed">{description}</p>
      </div>
    </div>
  )
}

export default EarningStepCard
