import { ArrowLeft, CheckCircle, Flag, HelpCircle, User, UserPlus } from 'lucide-react'
import React from 'react'
import { Button } from '../Button/Button'
import InfoCard from './InfoCard'

interface TransactionDetailCardProps {
  transactionId: string
  amount: string
  status: 'Completed' | 'Pending' | 'Rejected'
  transactionType: string
  from: {
    name: string
    icon?: React.ReactNode
  }
  dateTime: string
  note: string
  onBack?: () => void
  onReport?: () => void
}

const TransactionDetailCard: React.FC<TransactionDetailCardProps> = ({ transactionId, amount, status, transactionType, from, dateTime, note, onBack, onReport }) => {
  const getStatusColor = () => {
    switch (status) {
      case 'Completed':
        return 'bg-[#E8FFF3] text-[#15803D]'
      case 'Pending':
        return 'bg-[#FFF9E5] text-[#B28200]'
      case 'Rejected':
        return 'bg-[#FFF0F0] text-[#D12E2E]'
      default:
        return 'bg-gray-100 text-gray-600'
    }
  }

  return (
    <div className="w-full max-w-2xl mx-auto space-y-4">
      {/* Header with Back button and ID */}
      <div className="flex justify-between items-center text-[#64748B]">
        <button onClick={onBack} className="flex items-center gap-2 fs-14 font-medium hover:text-[#0F172A] transition-colors cursor-pointer">
          <ArrowLeft className="w-4 h-4" />
          Back to Transactions
        </button>
        <span className="fs-12 font-medium">ID: #{transactionId}</span>
      </div>

      {/* Main Card */}
      <div className="bg-white rounded-2xl border border-[#E2E8F0] shadow-sm overflow-hidden">
        {/* Top Section with Amount and Status - White Background */}
        <div className="px-8 py-12 text-center flex flex-col items-center bg-white">
          <div className="w-20 h-20 rounded-full bg-[#F1F5F9] flex items-center justify-center mb-6">
            <UserPlus className="w-10 h-10 text-[#0F172A]" />
          </div>
          <h1 className="fs-48 font-bold text-[#0F172A] mb-4 tracking-tight">{amount}</h1>
          <div className={`inline-flex items-center gap-1.5 px-4 py-1 rounded-full fs-14 font-bold ${getStatusColor()}`}>
            <CheckCircle className="w-4 h-4" />
            {status}
          </div>
        </div>

        {/* Details Section - Light Gray Background (#F8FAFC) */}
        <div className="bg-[#F8FAFC] border-t border-b border-[#E2E8F0]">
          <div className="p-8 space-y-8">
            <div>
              <h3 className="fs-18 font-bold text-[#0F172A] mb-6">Transaction Details</h3>
              <div className="space-y-0">
                <div className="flex justify-between items-center py-5 border-b border-gray-100">
                  <span className="fs-14 font-medium text-[#64748B]">Transaction Type</span>
                  <span className="fs-14 font-bold text-[#0F172A]">{transactionType}</span>
                </div>
                <div className="flex justify-between items-center py-5 border-b border-gray-100">
                  <span className="fs-14 font-medium text-[#64748B]">From</span>
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded-full bg-white flex items-center justify-center border border-gray-100">{from.icon || <User className="w-3.5 h-3.5 text-[#64748B]" />}</div>
                    <span className="fs-14 font-bold text-[#0F172A]">{from.name}</span>
                  </div>
                </div>
                <div className="flex justify-between items-center py-5">
                  <span className="fs-14 font-medium text-[#64748B]">Date & Time</span>
                  <span className="fs-14 font-bold text-[#0F172A]">{dateTime}</span>
                </div>
              </div>
            </div>

            {/* Note Section */}
            <InfoCard label="Note" content={note} />
          </div>
        </div>

        {/* Footer - White Background */}
        <div className="px-8 py-6 bg-white flex justify-between items-center">
          <div className="flex items-center gap-2 text-[#64748B]">
            <HelpCircle className="w-5 h-5" />
            <span className="fs-14 font-medium">Need help with this transaction?</span>
          </div>
          <Button variant="light" outline className="text-[#D12E2E] border-[#FEE2E2] hover:bg-[#FEF2F2] hover:text-[#D12E2E]" onClick={onReport} startIcon={<Flag className="w-4 h-4" />}>
            Report an Issue
          </Button>
        </div>
      </div>
    </div>
  )
}

export default TransactionDetailCard
