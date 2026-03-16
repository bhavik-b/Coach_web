import { AddClientForm } from '@/components/AddClient/AddClientForm'
import { ImportContactsModal } from '@/components/AddClient/ImportContactsModal'
import { AddClientFormData, AddClientModalProps, InviteLinkResponse } from '@/components/AddClient/types'
import ImportFromContactsCard from '@/components/core/Cards/ImportFromContactsCard'
import ModalFooter from '@/components/core/PopupModal/ModalFooter'
import { SegmentedTabs } from '@/components/core/Tabs/SegmentedTabs'
import { useInviteCustomerSmsMutation } from '@/lib/hooks/mutations/useInviteClientMutation'
import { useStoreInviteLinkMutation } from '@/lib/hooks/mutations/useStoreInviteLinkMutation'
import { useGetClientsQuery } from '@/lib/hooks/queries/useGetClientsQuery'
import { translation } from '@/lib/utils/translations'
import { X } from 'lucide-react'
import React, { useState } from 'react'
import { FormProvider, useForm, useWatch } from 'react-hook-form'
import { Modal } from './Modal'
import { PlanGenerationModal } from './PlanGenerationModal'
import { PlanSentSuccessModal } from './PlanSentSuccessModal'
import { SendPlanConfirmationModal } from './SendPlanConfirmationModal'
import { SuggestedPlanModal } from './SuggestedPlanModal'

export const AddClientModal: React.FC<AddClientModalProps> = ({ onClose }) => {
  const [step, setStep] = useState<'form' | 'importContacts' | 'SuggestedPlan' | 'SendPlanClient' | 'SentSuccessfully'>('form')
  const [inviteResponse, setInviteResponse] = useState<InviteLinkResponse | null>(null)

  // All keys below must match AddClientForm + SessionsSection + HealthSection field names
  const methods = useForm<AddClientFormData>({
    defaultValues: {
      type: 'Client',
      name: '',
      phone_number: '',
      country_code: '+971',
      mode: 'Online',
      number_of_month: '',
      start_date: '',
      total_sessions: '',
      sessions_left: '',
      sex: 'Female',
      birth_date: '',
      height: '',
      height_unit: 'cm',
      weight: '',
      weight_unit: 'kg',
      daily_activity: '',
      primary_goal: '',
      chronic_condition: '',
    },
  })

  const activeTab = useWatch({ control: methods.control, name: 'type', defaultValue: 'Client' })
  const clientNameForModal = useWatch({ control: methods.control, name: 'name' })

  // handle submit
  const { mutateAsync: storeInviteLinkMutation, isPending: isSubmitting } = useStoreInviteLinkMutation()
  const { mutateAsync: inviteCustomerSmsMutation } = useInviteCustomerSmsMutation()
  const { refetch:refetchClientList} = useGetClientsQuery()
  const handleSubmit = methods.handleSubmit(async (data) => {
    // Clean up payload for Lead types
    let finalData = { ...data }
    if (data.type === 'Lead' && !data.mode) {
      const skipKeys = ['mode', 'number_of_month', 'start_date', 'total_sessions', 'sessions_left']
      finalData = Object.fromEntries(Object.entries(finalData).filter(([key]) => !skipKeys.includes(key))) as AddClientFormData
    }
    if (data.type === 'Lead' && !data.sex) {
      const skipKeys = [
        'sex',
        'birth_date',
        'height',
        'height_unit',
        'weight',
        'weight_unit',
        'daily_activity',
        'primary_goal',
        'chronic_condition',
      ]
      finalData = Object.fromEntries(Object.entries(finalData).filter(([key]) => !skipKeys.includes(key))) as AddClientFormData
    }

    await storeInviteLinkMutation(finalData)
      .then((res) => {
        setInviteResponse(res)
        setStep('SuggestedPlan')
      })
      .catch((error) => {
        // setStep('suggested')
        methods.reset(data)
        console.log('error', error)
      })
  })

  return (
    <>
      <Modal open={!isSubmitting && step === 'form'} onClose={onClose} className="max-w-[580px] w-[95vw]" bodyClassName="bg-[#f5f5f5] flex flex-col !p-0 overflow-hidden rounded-2xl">
        {/* Header */}
        <div className="shrink-0 bg-white px-6 py-5 border-b border-gray-100 flex items-center justify-between">
          <h2 className="fs-18 font-extrabold text-[#0F172A]">{translation?.ADD_CLIENT || 'Add client'}</h2>
          <button onClick={onClose} className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-gray-100 transition-colors cursor-pointer">
            <X className="w-5 h-5 text-gray-400" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto custom-scrollbar p-5 sm:p-6 space-y-5">
          <ImportFromContactsCard onClick={() => setStep('importContacts')} />

          {/* Divider */}
          <div className="flex items-center gap-3">
            <div className="flex-1 border-t border-[#E2E8F0]" />
            <span className="fs-11 font-bold text-[#94A3B8] uppercase tracking-widest whitespace-nowrap">{translation?.OR_ADD_INDIVIDUALLY}</span>
            <div className="flex-1 border-t border-[#E2E8F0]" />
          </div>

          {/* White card: tabs + form */}
          <div className="bg-white p-4 space-y-5">
            <SegmentedTabs
              tabs={[
                { id: 'Client', label: 'Client' },
                { id: 'Lead', label: 'Lead' },
              ]}
              activeTab={activeTab || 'Client'}
              onChange={(tab) => {
                methods.setValue('type', tab)
                methods.setValue('sex', 'Female')
                methods.setValue('mode', 'Online')
              }}
            />
            <FormProvider {...methods}>
              <AddClientForm />
            </FormProvider>
          </div>
        </div>

        <ModalFooter cancelBtn={{ label: translation?.CANCEL || 'Cancel', onClick: onClose }} submitBtn={{ label: translation?.SAVE_ATTENDANCE || 'Save Attendance', onClick: handleSubmit }} />
      </Modal>

      {/* Plan Generation Modal */}
      <PlanGenerationModal open={isSubmitting && step === 'form' ? true : false} onClose={onClose} clientName={clientNameForModal || 'You'} />

      {/* Suggested Plan Modal */}
      <SuggestedPlanModal
        open={step === 'SuggestedPlan'}
        clientName={clientNameForModal || ''}
        response={inviteResponse}
        onClose={onClose}
        onBack={() => {
          setStep('form')
        }}
        onSend={() => {
          setStep('SendPlanClient')
        }}
      />

      {/* Send Plan Confirmation Modal */}
      <SendPlanConfirmationModal
        open={step === 'SendPlanClient'}
        onClose={onClose}
        onBack={() => {
          setStep('SuggestedPlan')
        }}
        onConfirm={async () => {
          const phoneNumber = methods.getValues('phone_number')
          if (phoneNumber) {
            await inviteCustomerSmsMutation({
              phone_numbers: [phoneNumber],
              country_code: '971',
            },{
              onSuccess: () => {
                setStep('SentSuccessfully')
              },
            })
          }
        }}
      />

      {/* Plan Sent Success Modal */}
      <PlanSentSuccessModal
        open={step === 'SentSuccessfully'}
        onClose={onClose}
        onAddAnother={() => {
          setStep('form')
          methods.reset()
        }}
        onViewStatus={() => {
          refetchClientList()
          onClose()
        }}
      />

      {/* ================================= */}
      {/* Import Contacts Modal — stacked on top */}
      {/* ================================= */}
      <ImportContactsModal open={step === 'importContacts'} onClose={onClose} onBack={() => setStep('form')} />
    </>
  )
}
