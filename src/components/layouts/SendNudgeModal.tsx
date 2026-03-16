import { Button } from '@/components/core/Button/Button'
import { QuickNudgeCard } from '@/components/core/Cards/QuickNudgeCard'
import { Modal } from '@/components/core/PopupModal/Modal'
import { mockNudgesData } from '@/lib/utils/constant'
import { useState } from 'react'

interface SendNudgeModalProps {
  open: boolean
  onClose: () => void
  clientId: string | null
  clientName: string
  clientAvatar: string
  tags: string[]
}

const NUDGE_ICONS = [
  <svg key="nudge-icon-1" width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-gray-500">
    <path d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z M12 7v5l3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>,
  <svg key="nudge-icon-2" width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-gray-500">
    <path
      d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7 M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>,
  <svg key="nudge-icon-3" width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-gray-500">
    <path
      d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>,
]

export const SendNudgeModal = ({ open, onClose, clientId, clientName, clientAvatar, tags }: SendNudgeModalProps) => {
  const [selectedNudgeId, setSelectedNudgeId] = useState<string>(mockNudgesData[0].id)

  if (!clientId) return null

  return (
    <Modal open={open} onClose={onClose} title="Send Nudge" showBackButton showCloseButton={false} className="max-w-[500px]" bodyClassName="p-0 flex flex-col">
      <div className="p-5 border-b border-gray-100">
        <div className="flex items-start gap-4 p-4 rounded-xl border border-gray-100">
          <img src={clientAvatar} alt={clientName} className="w-12 h-12 rounded flex-none object-cover" />
          <div className="flex flex-col gap-2">
            <h4 className="text-base font-bold text-[#111624] leading-none mb-1 mt-0.5">{clientName}</h4>
            <div className="flex flex-wrap gap-2">
              {tags.map((tag, idx) => {
                let colorClass = 'bg-[#F2F4F6] text-gray-700'
                if (tag.includes('not logged')) colorClass = 'bg-[#FDF2F2] text-[#E02424]'
                else if (tag.includes('Dropped') || tag.includes('Carb')) colorClass = 'bg-[#E3F9E5] text-[#03543F]'
                else if (tag.includes('Steps') || tag.includes('loss')) colorClass = 'bg-[#FDF2F2] text-gray-600' // pinkish
                return (
                  <span key={idx} className={`px-2 py-1 text-xs font-medium rounded ${colorClass}`}>
                    {tag}
                  </span>
                )
              })}
            </div>
          </div>
        </div>
      </div>

      <div className="p-5 flex-1 overflow-y-auto">
        <h6 className="text-[#889abb] text-xs font-semibold mb-3">Quick Nudges</h6>
        <div className="flex flex-col gap-3">
          {mockNudgesData.map((nudge, index) => (
            <QuickNudgeCard key={nudge.id} id={nudge.id} icon={NUDGE_ICONS[index % NUDGE_ICONS.length]} text={nudge.text} selected={selectedNudgeId === nudge.id} onSelect={setSelectedNudgeId} />
          ))}
        </div>
      </div>

      <div className="p-5 border-t border-gray-100 bg-white sticky bottom-0">
        <Button
          className="w-full bg-[#111624] text-white hover:bg-gray-800 rounded-lg py-2.5 shadow-sm text-sm font-semibold flex items-center justify-center gap-2"
          onClick={() => {
            console.log('Sending Nudge:', selectedNudgeId, 'to Client:', clientId)
            onClose()
          }}
          startIcon={
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-4.5 h-4.5">
              <path d="M22 2L11 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M22 2l-7 20-4-9-9-4 20-7z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          }
        >
          Send Nudge
        </Button>
      </div>
    </Modal>
  )
}
