import { translation } from '@/lib/utils/translations'
import { ArrowLeft, User, UserPlus } from 'lucide-react'
import React from 'react'
import { StatusBadge } from '../Badge/StatusBadge'
import { Button } from '../Button/Button'
import CommonDetailCard from '../Cards/CommonDetailCard'
import { Modal } from './Modal'

export interface Transaction {
  id: string
  title: string
  date: string
  credits: number
  amount?: number
  type?: string
}

interface TransactionDetailModalProps {
  open: boolean
  onClose: () => void
  transaction: Transaction | null
  onReport?: () => void
}

export const TransactionDetailModal: React.FC<TransactionDetailModalProps> = ({ open, onClose, transaction, onReport }) => {
  if (!transaction) return null

  const isPositive = transaction.credits > 0
  const amountStr = `${isPositive ? '+' : ''}${transaction.credits} MOLT`

  const detailItems = [
    {
      label: 'Transaction Type',
      value: transaction.title || 'Referral Bonus',
    },
    {
      label: 'From',
      value: 'Molt',
      icon: <User className="w-3.5 h-3.5 text-[#64748B]" />,
    },
    {
      label: 'Date & Time',
      value: `${transaction.date}, 10:42 AM`,
    },
  ]

  return (
    <Modal open={open} onClose={onClose} className="max-w-[500px]" bodyClassName="bg-surface-default p-0 sm:p-0 overflow-hidden">
      {/* Custom Header for Centering */}
      <div className="bg-white px-6 py-5 border-b border-gray-100 flex items-center justify-between rounded-t-xl">
        <button onClick={onClose} className="w-8 h-8 rounded-full border border-gray-100 flex items-center justify-center hover:bg-gray-50 transition-colors shadow-sm cursor-pointer">
          <ArrowLeft className="w-4 h-4 text-gray-400" />
        </button>
        <h2 className="fs-18 font-bold text-[#0F172A] flex-1 text-center pr-8">Transaction Details</h2>
      </div>

      <div className="flex flex-col items-center pt-8 pb-12 px-6">
        {/* Top Icon */}
        <div className="w-20 h-20 rounded-full bg-[#E2E8F0] flex items-center justify-center mb-6">
          <div className="w-16 h-16 rounded-full bg-[#F1F5F9] flex items-center justify-center">
            <UserPlus className="w-8 h-8 text-[#0F172A]" />
          </div>
        </div>

        {/* Amount */}
        <h2 className="fs-36 font-bold text-primary-main mb-2 tracking-tight">{amountStr}</h2>

        {/* Status Badge */}
        <StatusBadge label="Completed" variant="success" />

        {/* Details Card */}
        <div className="w-full">
          <CommonDetailCard
            title="Details"
            items={detailItems}
            noteLabel="Note"
            noteContent="Bonus credited for referring a new client who successfully downloaded the app and completed their profile."
            className="border-none shadow-sm"
          />
        </div>

        <div className="w-full mt-8">
          <Button variant="light" outline className="w-full text-[#D12E2E] border-[#E2E8F0] hover:bg-[#FEF2F2] py-4 rounded-xl font-bold fs-16" onClick={onReport}>
            {translation?.REPORT_AN_ISSUE}
          </Button>
        </div>
      </div>
    </Modal>
  )
}
