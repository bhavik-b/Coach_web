import React from 'react'

interface MacroTarget {
  label: string
  value: string
  percentage: string
  color: string
}

interface LifestyleTarget {
  label: string
  value: string
}

interface NutritionTargetCardProps {
  calories: string
  badges: string[]
  macros: MacroTarget[]
  lifestyle: LifestyleTarget[]
  onFineTune?: () => void
  title: string
}

export const NutritionTargetCard: React.FC<NutritionTargetCardProps> = ({ calories, badges, macros, lifestyle, onFineTune, title }) => {
  return (
    <div className="bg-white border border-[#F1F5F9] rounded-2xl overflow-hidden shadow-sm">
      <div className="p-6 space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <h3 className="fs-15 font-bold text-[#0F172A]">{title}</h3>
          {onFineTune ? (
            <button onClick={onFineTune} className="fs-13 font-bold text-[#64748B] hover:text-[#0F172A] underline underline-offset-4 decoration-gray-300 transition-colors cursor-pointer">
              Fine-tune
            </button>
          ) : null}
        </div>

        {title === 'Daily nutrition target' ? (
          <>
            {/* Calories and Badges */}
            <div className="space-y-4">
              <div className="fs-28 font-extrabold text-[#0F172A] leading-tight">{calories}</div>
              <div className="flex flex-wrap gap-2">
                {badges.map((badge, idx) => (
                  <span key={idx} className="px-3 py-1 bg-[#F0FDF4] text-[#16A34A] rounded-lg fs-12 font-bold border border-[#DCFCE7]">
                    {badge}
                  </span>
                ))}
              </div>
            </div>

            {/* Macro Targets */}
            <div className="space-y-4">
              <h4 className="fs-13 font-bold text-[#0F172A] uppercase tracking-wider">Macro targets</h4>
              <div className="grid grid-cols-3 gap-2">
                {macros.map((macro, idx) => (
                  <div key={idx}>
                    <p className="fs-12 font-medium text-[#94A3B8]">{macro.label}</p>
                    <p className="fs-14 font-extrabold text-[#0F172A]">
                      {macro.value} <span className="text-[#94A3B8] font-bold">{macro.percentage}</span>
                    </p>
                  </div>
                ))}
              </div>
              {/* Macro Progress Bar */}
              <div className="h-1.5 w-full bg-[#F1F5F9] rounded-full overflow-hidden flex">
                {macros.map((macro, idx) => (
                  <div
                    key={idx}
                    style={{
                      width: macro.percentage,
                      backgroundColor: macro.color,
                    }}
                    className="h-full"
                  />
                ))}
              </div>
            </div>
          </>
        ) : (
          /* Lifestyle Targets */
          <div className="grid grid-cols-3 gap-4">
            {lifestyle.map((item, idx) => (
              <div key={idx}>
                <p className="fs-12 font-medium text-[#94A3B8]">{item.label}</p>
                <p className="fs-15 font-extrabold text-[#0F172A] mt-0.5">{item.value}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
