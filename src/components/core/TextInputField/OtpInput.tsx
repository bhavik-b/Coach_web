import { cn } from '@/lib/utils/utills'
import { OtpInputProps } from '@/types/form.types'
import React, { useRef, useState } from 'react'

const OtpInput: React.FC<OtpInputProps> = ({ length = 6, value = '', onChange, inputClassName }) => {
  // Initialize state from props
  const [otp, setOtp] = useState<string[]>(() => {
    const initialOtp = value.split('').slice(0, length)
    while (initialOtp.length < length) initialOtp.push('')
    return initialOtp
  })
  const [prevValue, setPrevValue] = useState(value)
  const inputRefs = useRef<(HTMLInputElement | null)[]>([])

  // Derived state: Update internal state if prop changes
  // This runs during render, not effect, avoiding the "setState in effect" warning
  // and ensuring the UI is consistent in the same pass.
  if (value !== prevValue) {
    setPrevValue(value)
    const newOtp = value.split('').slice(0, length)
    while (newOtp.length < length) newOtp.push('')
    setOtp(newOtp)
  }

  const handleChange = (element: HTMLInputElement, index: number) => {
    if (isNaN(Number(element.value))) return false

    const newOtp = [...otp]
    newOtp[index] = element.value
    setOtp(newOtp)
    onChange(newOtp.join(''))

    // Focus next input
    if (element.value && index < length - 1) {
      inputRefs.current[index + 1]?.focus()
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>, index: number) => {
    if (e.key === 'Backspace') {
      if (!otp[index] && index > 0) {
        inputRefs.current[index - 1]?.focus()
      }
    }
  }

  const handlePaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault()
    const pastedData = e.clipboardData.getData('text').slice(0, length)
    if (!/^\d+$/.test(pastedData)) return

    const newOtp = [...otp]
    pastedData.split('').forEach((char, i) => {
      if (i < length) newOtp[i] = char
    })
    setOtp(newOtp)
    onChange(newOtp.join(''))

    // Focus the last filled input or the first empty one
    const nextFocusIndex = Math.min(pastedData.length, length - 1)
    inputRefs.current[nextFocusIndex]?.focus()
  }

  return (
    <div className={cn('flex justify-between w-full max-w-[480px] bg-[#F8F9FA] border border-[#EEEEEE] rounded-lg p-3 sm:p-5 h-16 sm:h-20', inputClassName)}>
      {otp.map((data, index) => (
        <React.Fragment key={index}>
          <input
            type="text"
            maxLength={1}
            ref={(el) => {
              inputRefs.current[index] = el
            }}
            value={data}
            placeholder="-"
            onChange={(e) => handleChange(e.target, index)}
            onKeyDown={(e) => handleKeyDown(e, index)}
            onPaste={index === 0 ? handlePaste : undefined}
            onFocus={(e) => e.target.select()}
            className="w-full bg-transparent text-center fs-24 font-normal focus:outline-none transition-all placeholder:text-gray-900 text-gray-900 border-none shadow-none ring-0 focus:ring-0"
          />
        </React.Fragment>
      ))}
    </div>
  )
}

export default OtpInput
