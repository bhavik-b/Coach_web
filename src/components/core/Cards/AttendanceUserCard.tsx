import { Button } from '@/components/core/Button/Button'
import { CheckCircle2 } from 'lucide-react'

export interface AttendanceUserCardProps {
  name: string
  image: string
  isCheckedIn?: boolean
  time?: string
  onCheckIn?: () => void
}

export const AttendanceUserCard = ({ name, image, isCheckedIn = false, time, onCheckIn }: AttendanceUserCardProps) => {
  return (
    <div className="flex items-center justify-between bg-white px-4 py-3 rounded-xl" style={{ boxShadow: '0px 2px 8px 0px #0000000A' }}>
      <div className="flex items-center gap-[14px]">
        <img src={image} alt={name} className="w-10 h-10 rounded-full object-cover" />
        <div className="flex flex-col">
          <span className="font-semibold text-sm text-[#111624]">{name}</span>
          {isCheckedIn && time ? <span className="text-xs text-gray-400 mt-0.5">Checked-in at {time}</span> : null}
        </div>
      </div>

      {isCheckedIn ? (
        <div className="w-8 h-8 flex items-center justify-center">
          <CheckCircle2 className="w-5 h-5 text-[#00AB55]" fill="#00AB55" stroke="white" strokeWidth={1.5} />
        </div>
      ) : (
        <Button className="text-white px-4 py-1.5 text-xs font-semibold h-10 shadow-sm" title="Check In" onClick={onCheckIn} />
      )}
    </div>
  )
}
