import ImportedClientCard, { ImportedContact } from '@/components/AddClient/ImportedClientCard'
import { InviteSentModal } from '@/components/AddClient/InviteSentModal'
import { Modal } from '@/components/core/PopupModal/Modal'
import ModalFooter from '@/components/core/PopupModal/ModalFooter'
import { ModalHeaderWithSubtitle } from '@/components/core/PopupModal/ModalHeaderWithSubtitle'
import { useInviteClientMutation, useInviteCustomerSmsMutation } from '@/lib/hooks/mutations/useInviteClientMutation'
import { useGetClientsQuery } from '@/lib/hooks/queries/useGetClientsQuery'
import { translation } from '@/lib/utils/translations'
import React, { useMemo, useState } from 'react'
import { FormProvider, useForm } from 'react-hook-form'
import type { InviteBulkClientsPayload } from './types'

interface SelectedContactsModalProps {
  open: boolean
  onClose: () => void
  contacts: ImportedContact[]
  onInvite?: () => void
}

export const SelectedContactsModal: React.FC<SelectedContactsModalProps> = ({ open, onClose, contacts, onInvite }) => {
  const [showInviteSent, setShowInviteSent] = useState(false)
    const { refetch: refetchClients } = useGetClientsQuery()
  const { mutateAsync: inviteBulkClients, isPending } = useInviteClientMutation()
  const { mutateAsync: inviteCustomerSmsMutation } = useInviteCustomerSmsMutation()

  const initialValues: InviteBulkClientsPayload = useMemo(
    () => ({
      items: contacts.map((contact) => ({
        type: 'Client',
        phone_number: contact.phone,
        country_code: '+971',
        mode: 'Physical',
        total_sessions: '',
        sessions_left: '',
        number_of_month: '',
        start_date: '',
        name: contact.name,
        sessions_required: false,
      })),
    }),
    [contacts]
  )

  const methods = useForm<InviteBulkClientsPayload>({
    values: initialValues,
  })

  const handleInvite = methods.handleSubmit(
    async (data) => {
      // Clean up payload before sending
      const filteredItems = data.items.map((item) => {
        const { sessions_required, ...rest } = item
        
        // If it's a lead and sessions are NOT required, strip session-related fields
        if (item.type === 'Lead' && !sessions_required) {
          const skipKeys = ['mode', 'total_sessions', 'sessions_left', 'number_of_month', 'start_date']
          const leadRest = Object.fromEntries(Object.entries(rest).filter(([key]) => !skipKeys.includes(key)))
          return leadRest
        }
        
        return rest
      })

      await inviteBulkClients({ items: filteredItems as InviteBulkClientsPayload['items'] })
      
      // Call SMS mutation for all successfully invited clients
      const phoneNumbers = data.items.map((item) => item.phone_number).filter(Boolean) as string[]
      if (phoneNumbers.length > 0) {
        await inviteCustomerSmsMutation({
          phone_numbers: phoneNumbers,
          country_code: '971', // Updated from 971 to 91 per common pattern
        },{
          onSuccess: () => {
            onInvite?.()
            setShowInviteSent(true)
            refetchClients()
          }
        })
      }
      onInvite?.()
      setShowInviteSent(true)
    },
    (errors) => {
      console.log('Validation Errors:', errors)
    }
  )

  return (
    <>
      <Modal open={Boolean(open && !showInviteSent)} onClose={onClose} className="max-w-[580px] w-[95vw]" bodyClassName="bg-surface-subtle-disabled flex flex-col !p-0 overflow-hidden rounded-2xl">
        <form onSubmit={handleInvite} className="flex flex-col h-full overflow-hidden">
          <ModalHeaderWithSubtitle
            title={translation?.SELECTED_CONTACTS || 'Selected Contacts'}
            subtitle={translation?.SELECTED_CONTACTS_DESCRIPTION || 'Configure as leads or clients before sending requests.'}
            onClose={onClose}
            className="bg-white px-6 py-5 border-b border-gray-100"
          />

          {/* Body — scrollable list of cards */}
          <div className="flex-1 overflow-y-auto custom-scrollbar p-5 sm:p-6 space-y-4">
          <FormProvider {...methods}>
            {contacts.map((contact, index) => (
              <ImportedClientCard key={contact.id} contact={contact} index={index} />
            ))}
          </FormProvider>
        </div>

          <ModalFooter
            description={translation?.IMPORT_REVIEW_NOTE || 'You can review and edit imported clients before saving.'}
            cancelBtn={{ label: translation?.CANCEL || 'Cancel', onClick: onClose }}
            submitBtn={{
              label: isPending
                ? translation?.INVITING_CLIENTS || 'Inviting…'
                : `${translation?.INVITE || 'Invite'} ${contacts.length} ${contacts.length === 1 ? translation?.CLIENT || 'Client' : translation?.CLIENTS || 'Clients'}`,
              onClick: handleInvite,
              disabled: isPending || contacts.length === 0,
            }}
          />
        </form>
      </Modal>

      {/* InviteSent success modal — hides SelectedContactsModal */}
      <InviteSentModal
        open={showInviteSent}
        onClose={() => {
          setShowInviteSent(false)
          onClose()
        }}
        onAddMoreClients={() => {
          setShowInviteSent(false)
          onClose()
        }}
        onGoToHomepage={() => {
          setShowInviteSent(false)
          onClose()
        }}
      />
    </>
  )
}
