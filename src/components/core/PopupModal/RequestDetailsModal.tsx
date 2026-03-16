import { translation } from '@/lib/utils/translations'
import { ArrowLeft, Check, Clock } from 'lucide-react'
import React from 'react'
import { ConversionBadge } from '../Badge/ConversionBadge'
import { Button } from '../Button/Button'
import InfoAlert from '../Cards/InfoAlert'
import { Modal } from './Modal'

interface RequestDetailsModalProps {
  open: boolean
  onClose: () => void
  requestData?: unknown
}

export const RequestDetailsModal: React.FC<RequestDetailsModalProps> = ({ open, onClose }) => {
  return (
    <Modal open={open} onClose={onClose} className="max-w-[500px] w-[95vw]" bodyClassName="bg-[#F8FAFC] flex flex-col !p-0 overflow-hidden rounded-xl">
      {/* Header */}
      <div className="shrink-0 bg-white px-6 py-5 border-b border-gray-100 flex items-center justify-between rounded-t-xl">
        <div className="flex items-center gap-4">
          <button onClick={onClose} className="w-8 h-8 rounded-full border border-gray-100 flex items-center justify-center hover:bg-gray-50 transition-colors shadow-sm cursor-pointer shrink-0">
            <ArrowLeft className="w-4 h-4 text-gray-400" />
          </button>
          <div className="flex flex-col">
            <h2 className="fs-16 font-bold text-[#0F172A] leading-tight">{translation?.REQUEST_DETAILS || 'Request Details'}</h2>
            <span className="fs-12 font-medium text-[#64748B]">{translation?.TICKET || 'Ticket'} #1043</span>
          </div>
        </div>
      </div>

      <div className="flex-1 p-6 space-y-4 overflow-y-auto custom-scrollbar min-h-0">
        {/* Amount Card */}
        <div className="bg-white p-6 border border-[#E2E8F0] shadow-sm flex flex-col gap-4">
          <div className="flex justify-between items-start">
            <span className="fs-24 font-bold text-[#0F172A]">100 Credits</span>
            <div className="flex items-center gap-1.5 bg-[#FFF7ED] px-3 py-1.5 rounded-lg text-[#EA580C]">
              <Clock className="w-3.5 h-3.5" />
              <span className="fs-12 font-bold">{translation?.IN_PROGRESS || 'In Progress'}</span>
            </div>
          </div>
          <ConversionBadge amount={45} className="self-start py-1.5 px-3" />
        </div>

        {/* Tracking Progress Card */}
        <div className="bg-white p-6 border border-[#E2E8F0] shadow-sm flex flex-col gap-6">
          <h3 className="fs-14 font-extrabold text-[#0F172A]">{translation?.TRACKING_PROGRESS || 'Tracking Progress'}</h3>

          <div className="relative pl-1">
            {/* Step 1 */}
            <div className="flex gap-4 mb-8 relative">
              <div className="absolute left-[11px] top-6 bottom-[-32px] w-[2px] bg-[#0F172A]"></div>
              <div className="relative z-10 w-6 h-6 rounded-full bg-[#16A34A] text-white flex items-center justify-center shrink-0">
                <Check className="w-3.5 h-3.5 stroke-3" />
              </div>
              <div className="flex flex-col mt-0.5 gap-1">
                <span className="fs-14 font-bold text-[#0F172A]">{translation?.REQUEST_SUBMITTED || 'Request Submitted'}</span>
                <span className="fs-12 text-[#64748B]">Today, 10:48 AM</span>
              </div>
            </div>

            {/* Step 2 */}
            <div className="flex gap-4 mb-8 relative">
              <div className="absolute left-[11px] top-6 bottom-[-32px] w-[2px] bg-[#F1F5F9]"></div>
              <div className="relative z-10 w-6 h-6 rounded-full bg-white flex items-center justify-center shrink-0 border-2 border-[#0F172A]">
                <div className="w-2 h-2 rounded-full bg-[#0F172A]"></div>
              </div>
              <div className="flex flex-col mt-0.5 gap-1">
                <span className="fs-14 font-bold text-[#0F172A]">{translation?.IN_REVIEW_BY_TEAM || 'In Review by Team'}</span>
                <span className="fs-12 text-[#64748B] leading-relaxed pr-2">{translation?.REVIEW_MESSAGE || 'Our support team is reviewing your withdrawal request ticket.'}</span>
              </div>
            </div>

            {/* Step 3 */}
            <div className="flex gap-4 relative">
              <div className="relative z-10 w-6 h-6 rounded-full bg-white flex items-center justify-center shrink-0 border-2 border-[#E2E8F0]"></div>
              <div className="flex flex-col mt-0.5 gap-1">
                <span className="fs-14 font-medium text-[#94A3B8]">{translation?.TRANSFER_INITIATED || 'Transfer Initiated'}</span>
                <span className="fs-12 text-[#94A3B8]">{translation?.PENDING || 'Pending'}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Info Box */}
        <InfoAlert message={translation?.WITHDRAWAL_NOTICE} />
      </div>

      {/* Footer Buttons */}
      <div className="shrink-0 flex justify-end items-center gap-4 px-6 py-5 border-t border-[#F1F5F9] bg-[#F8FAFC] rounded-b-xl">
        <Button
          variant="light"
          outline
          className="px-6 py-2.5 rounded-lg font-bold text-[#475569] border-[#E2E8F0] bg-white h-auto fs-14 transition-all hover:bg-gray-50 flex items-center justify-center whitespace-nowrap"
          onClick={() => console.log('contact support')}
          type="button"
        >
          {translation?.CONTACT_SUPPORT || 'Contact Support'}
        </Button>
        <Button
          variant="primary"
          className="px-8 py-2.5 rounded-lg font-bold bg-[#0F172A] text-white h-auto fs-14 transition-all hover:opacity-90 flex items-center justify-center whitespace-nowrap"
          onClick={onClose}
          type="button"
        >
          {translation?.GO_TO_HOME || 'Go to home'}
        </Button>
      </div>
    </Modal>
  )
}
