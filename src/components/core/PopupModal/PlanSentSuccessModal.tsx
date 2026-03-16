import { Check, Info } from 'lucide-react'
import React from 'react'
import { Modal } from './Modal'
import ModalFooter from './ModalFooter'

interface PlanSentSuccessModalProps {
  open: boolean
  onClose: () => void
  onAddAnother: () => void
  onViewStatus: () => void
}

export const PlanSentSuccessModal: React.FC<PlanSentSuccessModalProps> = ({ open, onClose, onAddAnother, onViewStatus }) => {
  return (
    <Modal open={open} onClose={onClose} className="max-w-[500px] w-[95vw]" bodyClassName="bg-white flex flex-col !p-0 overflow-hidden rounded-2xl relative">
      {/* Content Area */}
      <div className="flex flex-col p-10 items-center text-center">
        {/* Large Green Check Circle */}
        <div className="w-20 h-20 bg-[#F0FDF4] rounded-full flex items-center justify-center mb-6">
          <div className="w-14 h-14 bg-[#DCFCE7] rounded-full flex items-center justify-center">
            <Check className="w-8 h-8 text-[#16A34A] stroke-3" />
          </div>
        </div>

        {/* Title */}
        <h2 className="fs-24 font-extrabold text-[#0F172A] mb-8">Plan Sent Successfully</h2>

        {/* Stepper */}
        <div className="w-full max-w-[320px] mb-12 relative pl-1">
          {/* Line backgrounds */}
          <div className="absolute left-[11px] top-6 bottom-[32px] w-[2.5px] bg-[#16A34A] -z-0"></div>
          {/* This second line will be light gray for the pending step */}
          <div className="absolute left-[11px] top-[88px] bottom-[2px] w-[2.5px] bg-[#F1F5F9] -z-0"></div>

          {/* Step 1: Invite Sent */}
          <div className="flex gap-4 mb-8 relative">
            <div className="relative z-10 w-6 h-6 rounded-full bg-[#16A34A] text-white flex items-center justify-center shrink-0">
              <Check className="w-3.5 h-3.5 stroke-3" />
            </div>
            <div className="flex flex-col text-left">
              <span className="fs-14 font-extrabold text-[#0F172A]">Invite Sent</span>
              <span className="fs-12 font-medium text-[#64748B]">Today, 10:48 AM</span>
            </div>
          </div>

          {/* Step 2: Profile Completed */}
          <div className="flex gap-4 mb-8 relative">
            <div className="relative z-10 w-6 h-6 rounded-full bg-[#16A34A] text-white flex items-center justify-center shrink-0">
              <Check className="w-3.5 h-3.5 stroke-3" />
            </div>
            <div className="flex flex-col text-left">
              <span className="fs-14 font-extrabold text-[#0F172A]">Profile Completed</span>
              <span className="fs-12 font-medium text-[#64748B]">Plan matches client&apos;s profile</span>
            </div>
          </div>

          {/* Step 3: Coach Approval */}
          <div className="flex gap-4 relative">
            <div className="relative z-10 w-6 h-6 rounded-full bg-white flex items-center justify-center shrink-0 border-2 border-[#E2E8F0]"></div>
            <div className="flex flex-col text-left">
              <span className="fs-14 font-bold text-[#94A3B8]">Coach Approval</span>
              <span className="fs-12 font-medium text-[#94A3B8]">Pending</span>
            </div>
          </div>
        </div>

        {/* Info Box */}
        <div className="w-full bg-[#F8FAFC] border border-[#F1F5F9] rounded-xl p-5 flex items-start gap-3 text-left">
          <Info className="w-5 h-5 text-[#94A3B8] shrink-0 mt-0.5" />
          <p className="fs-14 font-medium text-[#64748B] leading-relaxed">The client must download the app and approve you to activate coaching. We&apos;ll notify you when they&apos;re ready.</p>
        </div>
      </div>

      {/* Footer Area */}
      <ModalFooter
        submitBtn={{
          label: 'View Client Status',
          onClick: onViewStatus,
          className: 'flex-1 py-3 fs-14',
        }}
        cancelBtn={{
          label: 'Add Another Client',
          onClick: onAddAnother,
          className: 'flex-1 py-3 fs-14 bg-white border-[#E2E8F0] text-[#0F172A]',
        }}
        className="bg-[#F8FAFC] px-8 py-6 border-t border-[#F1F5F9]"
      />
    </Modal>
  )
}
