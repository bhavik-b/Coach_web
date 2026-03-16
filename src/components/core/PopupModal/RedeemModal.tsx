import { translation } from '@/lib/utils/translations'
import { ArrowLeft } from 'lucide-react'
import React, { useState } from 'react'
import { FormProvider, useForm } from 'react-hook-form'
import { FormField } from '../../crud/commonHelper/formValidation/FormField'
import { ConversionBadge } from '../Badge/ConversionBadge'
import { Button } from '../Button/Button'
import ActionCard from '../Cards/ActionCard'
import SelectAccountCard from '../Cards/SelectAccountCard'
import { Modal } from './Modal'

interface RedeemModalProps {
  open: boolean
  onClose: () => void
  totalCredits: number
  onRequestSubmitted?: () => void
  onManageAccounts?: () => void
}

export const RedeemModal: React.FC<RedeemModalProps> = ({ open, onClose, totalCredits, onRequestSubmitted, onManageAccounts }) => {
  const methods = useForm({
    defaultValues: {
      amount: '200',
      account: 'account-1',
    },
  })

  const [selectedAccount, setSelectedAccount] = useState('account-1')

  const accounts = [
    { id: 'account-1', name: 'Emirates NBD', last4: '4321' },
    { id: 'account-2', name: 'Emirates NBD', last4: '4321' },
  ]

  return (
    <Modal open={open} onClose={onClose} className="max-w-[700px] w-[95vw]" bodyClassName="bg-surface-default flex flex-col p-0 sm:p-0 overflow-hidden rounded-xl">
      {/* Centered Header with Back Button */}
      <div className="shrink-0 bg-white px-6 py-5 border-b border-gray-100 flex items-center justify-between rounded-t-xl">
        <button onClick={onClose} className="w-8 h-8 rounded-full border border-gray-100 flex items-center justify-center hover:bg-gray-50 transition-colors shadow-sm cursor-pointer">
          <ArrowLeft className="w-4 h-4 text-gray-400" />
        </button>
        <h2 className="fs-18 font-bold text-[#0F172A] flex-1 text-center pr-8">{translation?.ADD_NEW_ACCOUNT || 'Add New Account'}</h2>
      </div>

      <FormProvider {...methods}>
        <div className="flex-1 p-6 space-y-6 overflow-y-auto custom-scrollbar min-h-0">
          <div className="space-y-6">
            {/* Total Earnings Card */}
            <ActionCard title={translation?.TOTAL_EARNINGS || 'Total earnings'} rightElement={<span className="fs-12 text-[#475569] font-medium">10 credit = 1 AED</span>}>
              <div className="flex flex-col gap-3">
                <div className="flex items-baseline gap-1.5">
                  <span className="fs-24 font-bold text-primary-main">{totalCredits}</span>
                  <span className="fs-12 font-normal text-primary-main">Credits</span>
                </div>
                <ConversionBadge amount={totalCredits / 10} className="self-start" />
              </div>
            </ActionCard>

            <h3 className="fs-16 font-bold text-[#0F172A] mt-8 mb-4">Transfer Details</h3>

            {/* Transfer Details Card */}
            <div className="bg-white p-6 border border-[#E2E8F0] shadow-sm space-y-6">
              <div className="flex justify-between items-center">
                <h4 className="fs-14 font-bold text-[#0F172A]">{translation?.AMOUNT_CREDITS || 'Amount (Credits)'}</h4>
                <button type="button" className="fs-14 font-bold text-[#0F172A] hover:underline">
                  {translation?.WITHDRAW_ALL || 'Withdraw All'}
                </button>
              </div>

              <div className="relative">
                <FormField name="amount" label="" type="text" className="fs-32 font-bold py-6 px-4 bg-white border-[#E2E8F0] focus:ring-0" />
                <ConversionBadge amount={45} className="absolute right-4 top-1/2 -translate-y-1/2 py-2" />
              </div>

              {/* Info Bars */}
              <div className="bg-[#E8FFF3] p-3 rounded-lg flex items-center gap-3">
                <span className="fs-12 font-bold text-[#15803D]">{translation?.GOLD_TIER_LIMIT_APPLIED || 'Gold Tier limit applied (50% of 400 = 200)'}</span>
              </div>

              <div className="bg-[#F8FAFC] p-4 rounded-lg flex items-start gap-4 border border-[#F1F5F9]">
                <div className="w-2 h-2 rounded-full bg-[#16A34A] mt-2 shrink-0" />
                <p className="fs-12 font-medium text-[#475569] leading-relaxed">
                  {translation?.WITHDRAW_INFO || 'Withdrawal requests automatically raise a support ticket. Transfers take 2-3 business days to reach your bank.'}
                </p>
              </div>
            </div>

            <div className="flex justify-between items-center mb-4 mt-8">
              <h3 className="fs-16 font-bold text-[#0F172A]">{translation?.TRANSFER_TO || 'Transfer to'}</h3>
              <button type="button" className="fs-14 font-medium text-[#0F172A] underline cursor-pointer hover:opacity-80 transition-opacity" onClick={onManageAccounts}>
                {translation?.MANAGE_ACCOUNTS || 'Manage Accounts'}
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {accounts.map((acc) => (
                <SelectAccountCard key={acc.id} name={acc.name} last4={acc.last4} isSelected={selectedAccount === acc.id} onClick={() => setSelectedAccount(acc.id)} />
              ))}
            </div>

            {/* Summary Section */}
            <div className="bg-white p-6 border border-[#E2E8F0] shadow-sm space-y-4">
              <div className="flex justify-between items-center text-[#475569] fs-14 font-medium">
                <span>{translation?.CONVERSION_RATE || 'Conversion Rate'}</span>
                <span className="text-[#0F172A] font-bold">10 Credits = 1 AED</span>
              </div>
              <div className="flex justify-between items-center text-[#475569] fs-14 font-medium pb-2 border-b border-[#F1F5F9]">
                <span>{translation?.TRANSFER_FEE || 'Transfer Fee'}</span>
                <span className="text-[#0F172A] font-bold">{translation?.FREE || 'Free'}</span>
              </div>
              <div className="flex justify-between items-center pt-2">
                <span className="fs-16 font-extrabold text-[#0F172A]">{translation?.YOU_WILL_RECEIVE || 'You will receive'}</span>
                <span className="fs-18 font-extrabold text-[#0F172A]">20.00 AED</span>
              </div>
            </div>

            {/* Footer Buttons */}
            <div className="shrink-0 flex justify-end items-center gap-4 px-8 py-6 border-t border-[#F1F5F9] bg-white rounded-b-xl -mx-6 -mb-6 mt-6">
              <Button
                variant="light"
                outline
                className="px-8 py-2.5 rounded-lg font-bold text-[#475569] border-[#E2E8F0] bg-white h-auto fs-14 transition-all hover:bg-gray-50 flex items-center justify-center whitespace-nowrap"
                onClick={onClose}
                type="button"
              >
                {translation?.CANCEL || 'Cancel'}
              </Button>
              <Button
                variant="primary"
                className="px-8 py-2.5 rounded-lg font-bold bg-[#0F172A] text-white h-auto fs-14 transition-all hover:opacity-90 flex items-center justify-center whitespace-nowrap"
                onClick={methods.handleSubmit(() => {
                  if (onRequestSubmitted) {
                    onRequestSubmitted()
                  } else {
                    onClose()
                  }
                })}
                type="button"
              >
                {translation?.RAISE_REQUEST || 'Raise request'}
              </Button>
            </div>
          </div>
        </div>
      </FormProvider>
    </Modal>
  )
}
