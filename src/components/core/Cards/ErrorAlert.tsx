import { AlertCircle } from 'lucide-react'
import React from 'react'

interface ErrorAlertProps {
  message: string
  className?: string
}

export const ErrorAlert: React.FC<ErrorAlertProps> = ({ message, className = '' }) => {
  return (
    <div className={`rounded border border-red-200 bg-red-50 p-4 flex items-start gap-3 ${className}`}>
      <AlertCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
      <p className="text-[13px] font-medium text-red-800 leading-relaxed">{message}</p>
    </div>
  )
}

export default ErrorAlert
