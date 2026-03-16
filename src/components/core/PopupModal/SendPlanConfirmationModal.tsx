import React from 'react'
import { Modal } from './Modal'
import ModalFooter from './ModalFooter'

interface SendPlanConfirmationModalProps {
  open: boolean
  onClose: () => void
  onConfirm: () => void
  onBack: () => void
}

export const SendPlanConfirmationModal: React.FC<SendPlanConfirmationModalProps> = ({ open, onClose, onConfirm, onBack }) => {
  return (
    <Modal open={open} onClose={onClose} className="max-w-[500px] w-[95vw]" bodyClassName="bg-white flex flex-col !p-0 overflow-hidden rounded-2xl relative">
      {/* Content Area */}
      <div className="flex flex-col p-10 items-center text-center">
        {/* Send Icon */}
        <div className="mb-6">
          <img src="/src/assets/svg/send-plan-icon..svg" alt="Send Plan" className="w-16 h-16" />
        </div>

        {/* Title */}
        <h2 className="fs-22 font-extrabold text-[#0F172A] mb-4">Send Plan to Client?</h2>

        {/* Description */}
        <p className="fs-14 font-medium text-[#64748B] mb-6 max-w-[340px] leading-relaxed">
          This will notify the client and lock this version of the plan. The client must approve you to activate coaching.
        </p>
      </div>

      {/* Footer Area */}
      <ModalFooter
        submitBtn={{
          label: 'Send & Notify Client',
          onClick: onConfirm,
        }}
        cancelBtn={{
          label: 'Go Back & Edit',
          onClick: onBack,
        }}
      />
    </Modal>
  )
}
