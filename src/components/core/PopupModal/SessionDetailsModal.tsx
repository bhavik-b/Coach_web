import { InvitedClient } from '@/components/AddClient/types'
import { FormField } from '@/components/crud/commonHelper/formValidation/FormField'
import { useUpdateClientMutation } from '@/lib/hooks/queries/useUpdateClientMutation'
import { translation } from '@/lib/utils/translations'
import { Calendar, X } from 'lucide-react'
import React, { useState } from 'react'
import { FormProvider, useForm } from 'react-hook-form'
import { Button } from '../Button/Button'
import { SegmentedTabs } from '../Tabs/SegmentedTabs'
import { Modal } from './Modal'

export type SessionType = 'online' | 'physical'

const SESSION_TABS = [
  { id: 'online' as SessionType, label: 'Online' },
  { id: 'physical' as SessionType, label: 'Physical (In-person)' },
]

export interface SessionDetailsModalProps {
  open: boolean
  onClose: () => void
  clientName: string
  initialData?: {
    type: SessionType
    durationMonths?: string
    startDate?: string
    totalSessions?: string
    sessionsLeft?: string
  }
  onUpdate?: (data: Record<string, unknown>) => void
  client?: InvitedClient
}

export const SessionDetailsModal: React.FC<SessionDetailsModalProps> = ({ open, onClose, clientName, initialData, onUpdate, client }) => {
  const [sessionType, setSessionType] = useState<SessionType>(initialData?.type || 'online')
  const { mutate, isPending } = useUpdateClientMutation()

  const methods = useForm({
    defaultValues: {
      durationMonths: initialData?.durationMonths || '4',
      startDate: initialData?.startDate || '24 Feb',
      totalSessions: initialData?.totalSessions || '',
      sessionsLeft: initialData?.sessionsLeft || '',
    },
    shouldUnregister: false,
  })

  const handleUpdate = methods.handleSubmit((data) => {
    if (!client?._id) return

    const mode = sessionType === 'online' ? 'Online' : 'Physical'
    const payload: Record<string, unknown> = { mode }

    if (sessionType === 'online') {
      payload.number_of_month = Number(data.durationMonths)
      payload.start_date = data.startDate
    } else {
      payload.total_sessions = Number(data.totalSessions)
      payload.sessions_left = Number(data.sessionsLeft)
    }

    mutate(
      { id: client._id, payload: payload as import('@/components/AddClient/types').UpdateClientPayload },
      {
        onSuccess: () => {
          onUpdate?.({ ...data, type: sessionType })
          onClose()
        },
      }
    )
  })

  return (
    <Modal open={open} onClose={onClose} className="max-w-[480px] w-[95vw]" bodyClassName="bg-white flex flex-col !p-0 overflow-hidden rounded-2xl">
      {/* Header */}
      <div className="px-6 py-5 border-b border-gray-100 flex items-center justify-between">
        <div>
          <h2 className="fs-18 font-extrabold text-[#0F172A]">{clientName}</h2>
          <p className="fs-13 font-medium text-[#94A3B8] mt-0.5">{translation?.ADD_SESSIONS || 'Add sessions'}</p>
        </div>
        <button onClick={onClose} className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-gray-100 transition-colors cursor-pointer text-[#94A3B8]">
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Body */}
      <div className="p-6 space-y-6">
        {/* Session Type Tabs */}
        <SegmentedTabs tabs={SESSION_TABS} activeTab={sessionType} onChange={setSessionType} className="rounded-xl" />

        <FormProvider {...methods}>
          <div className="grid grid-cols-2 gap-4">
            <div className={sessionType !== 'online' ? 'hidden' : 'contents'}>
              <FormField name="durationMonths" label={translation?.NUMBER_OF_MONTHS || 'Number of months'} placeholder="4" className="bg-white" />
              <div className="relative">
                <FormField name="startDate" label={translation?.START_DATE || 'Start Date'} placeholder="24 Feb" className="bg-white" />
                <Calendar className="absolute right-3 bottom-3 w-4 h-4 text-[#94A3B8]" />
              </div>
            </div>

            <div className={sessionType !== 'physical' ? 'hidden' : 'contents'}>
              <FormField name="totalSessions" label={translation?.TOTAL_SESSIONS || 'Total Sessions'} placeholder="12" type="number" className="bg-white" />
              <FormField name="sessionsLeft" label={translation?.SESSIONS_LEFT || 'Sessions Left'} placeholder="3" type="number" className="bg-white" />
            </div>
          </div>
        </FormProvider>
      </div>

      {/* Footer */}
      <div className="px-6 py-4 bg-[#F8FAFC] border-t border-[#F1F5F9] flex justify-end">
        <Button variant="primary" onClick={handleUpdate} isLoading={isPending} className="bg-[#0F172A] text-white px-8 py-2.5 rounded-lg font-bold fs-14 hover:opacity-90">
          {translation?.UPDATE || 'Update'}
        </Button>
      </div>
    </Modal>
  )
}
