import { translation } from '@/lib/utils/translations'
import { ArrowLeft, CheckCircle, Share2 } from 'lucide-react'
import React from 'react'
import { Button } from '../Button/Button'
import CommonDetailCard from '../Cards/CommonDetailCard'
import { Modal } from './Modal'

interface WithdrawModalProps {
  open: boolean
  onClose: () => void
  totalCredits?: number
  onContactSupport?: () => void
}

export const WithdrawModal: React.FC<WithdrawModalProps> = ({ open, onClose, totalCredits = 100, onContactSupport }) => {
  const aedAmount = (totalCredits / 10).toFixed(2)

  const generalInfoItems = [
    { label: translation?.TICKET_ID || 'Ticket ID', value: '#1043' },
    { label: translation?.REQUEST_TYPE || 'Request type', value: translation?.WITHDRAW_TO_BANK || 'Withdraw to bank' },
    { label: translation?.STATUS || 'Status', value: translation?.COMPLETED || 'Completed' },
    { label: translation?.PAYMENT_REFERENCE || 'Payment reference', value: 'MOLT-TRF-2024-10-1043' },
  ]

  const destinationItems = [
    { label: translation?.TRANSFER_METHOD || 'Transfer method', value: translation?.MANUAL_BANK_TRANSFER || 'Manual bank transfer' },
    { label: translation?.ACCOUNT_HOLDER || 'Account holder', value: 'Sarah Thompson' },
    { label: translation?.BANK || 'Bank', value: 'HDFC Bank b7 **** 4821' },
    { label: translation?.PROCESSING_BY || 'Processing by', value: 'Molt Finance Team' },
  ]

  return (
    <Modal open={open} onClose={onClose} className="max-w-[900px] w-[95vw]" bodyClassName="bg-surface-default flex flex-col !p-0 overflow-hidden rounded-2xl">
      {/* Header */}
      <div className="shrink-0 bg-white px-5 sm:px-8 py-5 border-b border-gray-100 flex items-center justify-between gap-4">
        <div className="flex items-center gap-4 min-w-0">
          <button onClick={onClose} className="w-8 h-8 rounded-full border border-gray-100 shrink-0 flex items-center justify-center hover:bg-gray-50 transition-colors shadow-sm cursor-pointer">
            <ArrowLeft className="w-4 h-4 text-gray-400" />
          </button>
          <div className="min-w-0">
            <h2 className="fs-16 sm:fs-18 font-extrabold text-[#0F172A] leading-tight truncate">{translation?.TRANSACTION_DETAILS || 'Transaction details'}</h2>
            <p className="fs-12 font-medium text-[#64748B] mt-0.5 truncate">{translation?.TICKET || 'Ticket'} #1043 &bull; Placed on Oct 10, 2024</p>
          </div>
        </div>
        <button className="shrink-0 flex items-center gap-2 px-4 py-2 rounded-lg border border-[#E2E8F0] bg-white hover:bg-gray-50 transition-colors shadow-sm">
          <Share2 className="w-4 h-4 text-[#64748B]" />
          <span className="fs-13 font-bold text-[#0F172A]">{translation?.SHARE || 'Share'}</span>
        </button>
      </div>

      {/* Body — Two Column Layout */}
      <div className="flex-1 overflow-y-auto custom-scrollbar p-4 sm:p-6">
        <div className="flex flex-col lg:flex-row gap-4 sm:gap-6 h-full">
          {/* Left Column: Info Cards */}
          <div className="flex flex-col gap-4 sm:gap-6 lg:w-[45%]">
            <CommonDetailCard title={translation?.GENERAL_INFORMATION || 'General Information'} items={generalInfoItems} className="border-[#E2E8F0] shadow-sm" />
            <CommonDetailCard title={translation?.DESTINATION || 'Destination'} items={destinationItems} className="border-[#E2E8F0] shadow-sm" />
          </div>

          {/* Right Column: Credits Summary */}
          <div className="lg:flex-1 bg-white border border-[#E2E8F0] shadow-sm p-6 flex flex-col gap-6">
            {/* Amount Header */}
            <div className="space-y-3">
              <div className="flex items-center gap-3 flex-wrap">
                <span className="fs-28 sm:fs-32 font-bold text-[#0F172A]">{totalCredits} Credits</span>
                <div className="flex items-center gap-1.5 bg-[#ECFDF5] px-3 py-1 rounded-full">
                  <CheckCircle className="w-3.5 h-3.5 text-[#16A34A]" />
                  <span className="fs-12 font-bold text-[#16A34A]">{translation?.COMPLETED || 'Completed'}</span>
                </div>
              </div>
              <div className="inline-flex items-center bg-[#F1F5F9] px-3 py-1.5 rounded-lg">
                <span className="fs-13 font-bold text-[#0F172A]">= {aedAmount} AED</span>
              </div>
            </div>

            {/* Divider */}
            <div className="border-t border-[#F1F5F9]" />

            {/* Amount Breakdown */}
            <div className="space-y-4">
              <div className="flex items-center gap-3 flex-wrap">
                <h3 className="fs-14 font-extrabold text-[#0F172A]">{translation?.AMOUNT_BREAKDOWN || 'Amount breakdown'}</h3>
                <span className="px-2.5 py-1 bg-[#EFF6FF] text-[#1D4ED8] fs-11 font-bold rounded-md">Tier 2 60% encashable</span>
              </div>

              <div className="space-y-3">
                {[
                  { label: translation?.CREDITS_REQUESTED || 'Credits requested', value: `${totalCredits} Credits` },
                  { label: translation?.PROCESSING_FEE || 'Processing fee', value: '0 Credits' },
                  { label: translation?.NET_TRANSFERRED || 'Net transferred', value: `${Math.round(totalCredits * 0.6)} Credits` },
                ].map((row, i) => (
                  <div key={i} className="flex items-center justify-between">
                    <span className="fs-13 font-medium text-[#64748B]">{row.label}</span>
                    <span className="fs-13 font-bold text-[#0F172A]">{row.value}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Divider */}
            <div className="border-t border-[#F1F5F9]" />

            {/* Note */}
            <p className="fs-12 font-medium text-[#64748B] leading-relaxed">
              {translation?.TIER_ENCASHMENT_NOTE || 'Based on your current tier, 60% of your available, Molt credits can be transferred to your bank account for this request.'}
            </p>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="shrink-0 bg-white border-t border-[#F1F5F9] px-5 sm:px-8 py-4 sm:py-5 flex justify-end gap-3">
        <Button
          variant="light"
          outline
          className="px-5 sm:px-6 py-2.5 rounded-lg font-bold text-[#475569] border-[#E2E8F0] bg-white fs-14 h-auto hover:bg-gray-50"
          onClick={onContactSupport ?? (() => console.log('contact support'))}
          type="button"
        >
          {translation?.CONTACT_SUPPORT || 'Contact Support'}
        </Button>
        <Button variant="primary" className="px-5 sm:px-8 py-2.5 rounded-lg font-bold bg-[#0F172A] text-white fs-14 h-auto hover:opacity-90" onClick={onClose} type="button">
          {translation?.BACK_TO_EARNINGS || 'Back to Earnings'}
        </Button>
      </div>
    </Modal>
  )
}
