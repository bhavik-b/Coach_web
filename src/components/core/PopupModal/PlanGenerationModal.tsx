import { Calculator, X } from 'lucide-react'
import React, { useEffect, useState } from 'react'
import { Modal } from './Modal'

interface PlanGenerationModalProps {
  open: boolean
  onClose: () => void
  clientName: string
}

export const PlanGenerationModal: React.FC<PlanGenerationModalProps> = ({ open, onClose, clientName }) => {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    let timer: NodeJS.Timeout
    if (open) {
      // Simulate progress over time (2.5 seconds to reach 95%)
      const totalDuration = 2500
      const intervalTime = 20
      const step = 100 / (totalDuration / intervalTime)

      timer = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 95) {
            clearInterval(timer)
            return 95
          }
          return prev + step
        })
      }, intervalTime)
    } else {
      setTimeout(() => {
        setProgress(0)
      }, 0)
    }

    return () => {
      if (timer) clearInterval(timer)
    }
  }, [open])

  return (
    <Modal open={open} onClose={onClose} className="max-w-[500px] w-[95vw]" bodyClassName="bg-white flex flex-col p-8 sm:p-10 items-center text-center overflow-hidden rounded-2xl relative">
      {/* Close Button */}
      <button onClick={onClose} className="absolute right-6 top-6 w-8 h-8 rounded-full flex items-center justify-center hover:bg-gray-100 transition-colors cursor-pointer text-gray-400 z-10">
        <X className="w-5 h-5" />
      </button>

      <div className="w-full flex flex-col items-center">
        {/* Dynamic Client Name */}
        <h2 className="fs-24 font-extrabold text-[#0F172A] mb-2 leading-tight capitalize">{clientName}</h2>

        {/* Subtitle */}
        <p className="fs-14 font-medium text-[#64748B] mb-8 max-w-[280px]">Creating personalized plan based on provided metrics.</p>

        {/* Progress Bar Container */}
        <div className="w-full max-w-[320px] mb-2.5">
          <div className="w-full h-2 bg-[#F1F5F9] rounded-full overflow-hidden relative">
            {/* Animating inner bar */}
            <div className="absolute left-0 top-0 h-full bg-[#0F172A] rounded-full transition-all duration-75 ease-linear" style={{ width: `${progress}%` }} />
          </div>
        </div>

        {/* Estimated Time subtext */}
        <p className="fs-12 font-bold text-[#94A3B8] mb-10">Estimated time: 2–3 seconds</p>

        {/* Info Card - Calculation Details */}
        <div className="w-full bg-[#F8FAFC] p-4 rounded-xl flex items-start gap-3.5 text-left border border-[#F1F5F9]">
          <div className="w-10 h-10 bg-white rounded-lg border border-[#F1F5F9] flex items-center justify-center shrink-0 shadow-sm">
            <Calculator className="w-5 h-5 text-[#0F172A]" />
          </div>
          <p className="fs-13 font-semibold text-[#475569] leading-relaxed">We’re calculating calorie targets, macros, and lifestyle goals.</p>
        </div>
      </div>
    </Modal>
  )
}
