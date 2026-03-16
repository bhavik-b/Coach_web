import { Info } from 'lucide-react'
import React from 'react'

interface InfoAlertProps {
  message: string
  className?: string
}

export const InfoAlert: React.FC<InfoAlertProps> = ({ message, className = '' }) => {
  return (
    <div className={`bg-accent-teal-subtle p-4 flex items-start gap-4 border border-[#DCFCE7] shadow-sm ${className}`}>
      <Info className="w-5 h-5 text-[#16A34A] shrink-0 mt-0.5" />
      <p className="fs-12 font-medium text-[#166534] leading-relaxed">{message}</p>
    </div>
  )
}

export default InfoAlert
