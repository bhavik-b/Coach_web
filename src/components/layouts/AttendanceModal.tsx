import IconCalendar from '@/assets/Icon/IconCalendar'
import IconSearch from '@/assets/Icon/IconSearch'
import { AttendanceUserCard } from '@/components/core/Cards/AttendanceUserCard'
import { Modal } from '@/components/core/PopupModal/Modal'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useState } from 'react'

interface AttendanceModalProps {
  open: boolean
  onClose: () => void
}

const attendanceRequests = [
  { id: 1, name: 'Michael Chang', image: 'https://i.pravatar.cc/150?u=1' },
  { id: 2, name: 'Emma Wilson', image: 'https://i.pravatar.cc/150?u=2' },
  { id: 3, name: 'James Smith', image: 'https://i.pravatar.cc/150?u=3' },
]

const checkedIn = [{ id: 4, name: 'Michael Chang', time: '9:00 AM', image: 'https://i.pravatar.cc/150?u=4' }]

const AttendanceModal = ({ open, onClose }: AttendanceModalProps) => {
  const [search, setSearch] = useState('')

  return (
    <Modal open={open} onClose={onClose} title="Daily Attendance" className="sm:max-w-[500px] w-full max-h-[90vh]">
      <div className="flex flex-col gap-5">
        {/* Date Selector */}
        <div className="flex items-center justify-between border border-gray-100 bg-gray-50 p-3 rounded-lg">
          <div className="flex items-center gap-2 text-sm font-semibold text-[#111624] cursor-pointer">
            <IconCalendar className="w-4 h-4 text-gray-400" />
            <span>Today, 24 Oct</span>
          </div>
          <div className="flex items-center gap-3 text-gray-400">
            <button className="hover:text-[#111624] transition-colors cursor-pointer">
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button className="hover:text-[#111624] transition-colors cursor-pointer">
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Search Input */}
        <div className="relative">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
            <IconSearch className="w-5 h-5" />
          </span>
          <input
            type="text"
            placeholder="Search by name or client ID"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full h-11 pl-10 pr-4 rounded-lg border border-gray-200 text-sm focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-shadow bg-white"
          />
        </div>

        {/* Attendance Request list */}
        <div>
          <h4 className="font-bold text-[#111624] text-sm mb-4">Attendance request</h4>
          <div className="flex flex-col gap-3">
            {attendanceRequests.map((person) => (
              <AttendanceUserCard key={person.id} name={person.name} image={person.image} />
            ))}
          </div>
        </div>

        <div className="h-px bg-gray-100 mt-2 mb-2"></div>

        {/* Already checked-in list */}
        <div>
          <h4 className="font-bold text-[#111624] text-sm mb-4">Already checked-in today</h4>
          <div className="flex flex-col gap-3">
            {checkedIn.map((person) => (
              <AttendanceUserCard key={person.id} name={person.name} image={person.image} isCheckedIn={true} time={person.time} />
            ))}
          </div>
        </div>
      </div>
    </Modal>
  )
}

export default AttendanceModal
