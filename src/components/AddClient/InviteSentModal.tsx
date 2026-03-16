import { Button } from '@/components/core/Button/Button'
import { Modal } from '@/components/core/PopupModal/Modal'
import { translation } from '@/lib/utils/translations'
import { Check, Info } from 'lucide-react'
import React from 'react'

interface InviteSentModalProps {
  open: boolean
  onClose: () => void
  onAddMoreClients?: () => void
  onGoToHomepage?: () => void
}

export const InviteSentModal: React.FC<InviteSentModalProps> = ({ open, onClose, onAddMoreClients, onGoToHomepage }) => (
  <Modal open={open} onClose={onClose} className="max-w-[440px] w-[95vw]" bodyClassName="bg-white flex flex-col !p-0 overflow-hidden rounded-2xl">
    {/* Main content */}
    <div className="px-8 pt-10 pb-6 flex flex-col items-center text-center gap-5">
      {/* Green check circle */}
      <div className="w-[72px] h-[72px] rounded-full bg-[#22C55E] flex items-center justify-center shadow-lg">
        <Check className="w-8 h-8 text-white stroke-[2.5]" />
      </div>

      {/* Title + subtitle */}
      <div className="space-y-2">
        <h2 className="fs-20 font-extrabold text-[#0F172A]">{translation?.INVITE_SENT || 'Invite Sent'}</h2>
        <p className="fs-13 font-medium text-[#64748B] leading-relaxed max-w-[300px]">
          {translation?.INVITE_SENT_DESCRIPTION || 'Your invitations have been successfully sent to the selected contacts.'}
        </p>
      </div>

      {/* Info note */}
      <div className="w-full bg-[#F8FAFC] rounded-xl px-4 py-3.5 flex items-start gap-3 text-left border border-[#E2E8F0]">
        <Info className="w-4 h-4 text-[#64748B] shrink-0 mt-0.5" />
        <p className="fs-12 font-medium text-[#475569] leading-relaxed">
          {translation?.INVITE_TRACKING_NOTE || 'If you want to track the progress, you can check on the Homepage as well as the Add Client page.'}
        </p>
      </div>
    </div>

    {/* Footer */}
    <div className="px-8 pb-8 flex gap-3 justify-center">
      <Button
        variant="light"
        outline
        type="button"
        className="flex-1 py-2.5 rounded-lg font-bold text-[#475569] border-[#E2E8F0] bg-white fs-13 h-auto hover:bg-gray-50"
        onClick={() => {
          onAddMoreClients?.()
          onClose()
        }}
      >
        {translation?.ADD_MORE_CLIENTS || 'Add More Clients'}
      </Button>
      <Button
        variant="primary"
        type="button"
        className="flex-1 py-2.5 rounded-lg font-bold bg-[#0F172A] text-white fs-13 h-auto hover:opacity-90"
        onClick={() => {
          onGoToHomepage?.()
          onClose()
        }}
      >
        {translation?.GO_TO_HOMEPAGE || 'Go to Homepage'}
      </Button>
    </div>
  </Modal>
)
