import { translation } from '@/lib/utils/translations'
import { ChevronDown, X } from 'lucide-react'
import React from 'react'
import { FormProvider, useForm } from 'react-hook-form'
import { FormField } from '../../crud/commonHelper/formValidation/FormField'
import { Button } from '../Button/Button'
import { Modal } from './Modal'

interface AddAccountFormModalProps {
  open: boolean
  onClose: () => void
  onAdd?: (data: Record<string, string>) => void
}

export const AddAccountFormModal: React.FC<AddAccountFormModalProps> = ({ open, onClose, onAdd }) => {
  const methods = useForm({
    defaultValues: {
      bankName: '',
      accountHolderName: 'John Doe',
      iban: '',
    },
  })

  const onSubmit = (data: Record<string, string>) => {
    onAdd?.(data)
    onClose()
  }

  return (
    <Modal open={open} onClose={onClose} className="max-w-[500px] w-[95vw]" bodyClassName="bg-white flex flex-col p-0 overflow-hidden rounded-xl">
      {/* Header */}
      <div className="shrink-0 px-6 py-5 border-b border-gray-100 flex items-center justify-between">
        <h2 className="fs-18 font-extrabold text-[#0F172A]">{translation?.ADD_NEW_ACCOUNT || 'Add New Account'}</h2>
        <button onClick={onClose} className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-gray-100 transition-colors cursor-pointer">
          <X className="w-5 h-5 text-gray-400" />
        </button>
      </div>

      <FormProvider {...methods}>
        <form onSubmit={methods.handleSubmit(onSubmit)} className="flex-1 flex flex-col">
          {/* Content */}
          <div className="flex-1 p-8 space-y-6">
            <div className="space-y-1.5">
              <label className="fs-14 font-bold text-[#0F172A]">{translation?.BANK_NAME || 'Bank Name'}</label>
              <div className="relative">
                <select
                  {...methods.register('bankName')}
                  className="w-full h-12 px-4 bg-white border border-[#E2E8F0] rounded-lg fs-14 text-[#64748B] appearance-none focus:outline-none focus:ring-1 focus:ring-[#0F172A] transition-all cursor-pointer"
                >
                  <option value="" disabled>
                    {translation?.SELECT_YOUR_BANK || 'Select your bank'}
                  </option>
                  <option value="emirates-nbd">Emirates NBD</option>
                  <option value="adcb">Abu Dhabi Commercial Bank</option>
                  <option value="dib">Dubai Islamic Bank</option>
                </select>
                <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#64748B] pointer-events-none" />
              </div>
            </div>

            <FormField
              name="accountHolderName"
              label={translation?.ACCOUNT_HOLDER_NAME || 'Account Holder Name'}
              placeholder="John Doe"
              className="fs-14 py-3 px-4 border-[#E2E8F0] rounded-lg focus:ring-[#0F172A]"
            />

            <FormField
              name="iban"
              label={translation?.IBAN_ACCOUNT_NUMBER || 'IBAN / Account Number'}
              placeholder="e.g. AE00 0000 0000 0000 0000 00"
              className="fs-14 py-3 px-4 border-[#E2E8F0] rounded-lg focus:ring-[#0F172A]"
            />
          </div>

          {/* Footer */}
          <div className="shrink-0 p-6 flex justify-end gap-3 border-t border-[#F1F5F9] bg-[#F8FAFC]">
            <Button variant="light" outline className="px-8 py-2.5 rounded-lg font-bold text-[#475569] border-[#E2E8F0] bg-white fs-14 h-auto" onClick={onClose} type="button">
              {translation?.CANCEL || 'Cancel'}
            </Button>
            <Button variant="primary" className="px-8 py-2.5 rounded-lg font-bold bg-[#0F172A] text-white fs-14 h-auto hover:opacity-90" type="submit">
              {translation?.ADD_ACCOUNT || 'Add Account'}
            </Button>
          </div>
        </form>
      </FormProvider>
    </Modal>
  )
}
