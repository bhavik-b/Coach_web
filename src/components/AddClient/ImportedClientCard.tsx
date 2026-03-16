import { SegmentedTabs } from '@/components/core/Tabs/SegmentedTabs'
import { FormField } from '@/components/crud/commonHelper/formValidation/FormField'
import { translation } from '@/lib/utils/translations'
import React from 'react'
import { useFormContext, useWatch } from 'react-hook-form'
import TypeButton from './TypeButton'

// ─── Types ─────────────────────────────────────────────────────────────────

export interface ImportedContact {
  id: string
  name: string
  phone: string
  avatar?: string
}

interface ImportedClientCardProps {
  contact: ImportedContact
  index: number
}

const ROLE_TABS = [
  { id: 'Lead', label: 'Lead' },
  { id: 'Client', label: 'Client' },
]

// ─── Avatar ──────────────────────────────────────────────────────────────────

const Avatar: React.FC<{ name: string; src?: string }> = ({ name, src }) =>
  src ? (
    <img src={src} alt={name} className="w-10 h-10 rounded-full object-cover shrink-0" />
  ) : (
    <div className="w-10 h-10 rounded-full bg-[#E2E8F0] flex items-center justify-center shrink-0 fs-14 font-bold text-[#475569]">{name.charAt(0).toUpperCase()}</div>
  )

// ─── ImportedClientCard ──────────────────────────────────────────────────────

const ImportedClientCard: React.FC<ImportedClientCardProps> = ({ contact, index }) => {
  const { control, setValue } = useFormContext()

  const type = useWatch({ control, name: `items.${index}.type` })
  const mode = useWatch({ control, name: `items.${index}.mode` })

  const setType = (val: string) => setValue(`items.${index}.type`, val)
  const setMode = (val: string) => setValue(`items.${index}.mode`, val)

  const sessions_required = useWatch({ control, name: `items.${index}.sessions_required` })
  const isClient = type === 'Client'
  const isRequired = isClient || (type === 'Lead' && sessions_required)

  return (
    <div className="bg-white border border-border-gray-00000014 overflow-hidden rounded-xl">
      {/* Contact header */}
      <div className="flex items-center gap-3 px-4 py-3.5 border-b border-[#F1F5F9]">
        <Avatar name={contact.name} src={contact.avatar} />
        <div className="flex-1 min-w-0">
          <p className="fs-14 font-bold text-[#0F172A] truncate">{contact.name}</p>
          <p className="fs-12 font-medium text-[#64748B]">{contact.phone}</p>
        </div>
        {/* Lead / Client role selector — segmented control */}
        <SegmentedTabs tabs={ROLE_TABS} activeTab={type} onChange={setType} className="p-0.5! w-[140px] shrink-0" />
      </div>

      {/* Session fields */}
      <div className="px-4 py-4 space-y-4">
        {/* Type selector and Optional Lead Toggle */}
        <div className="flex items-center justify-between gap-4">
          <div className="flex gap-2 flex-wrap">
            <TypeButton label={translation?.ONLINE || 'Online'} active={mode === 'Online'} onClick={() => setMode('Online')} />
            <TypeButton label={translation?.PHYSICAL_IN_PERSON || 'Physical (In-person)'} active={mode === 'Physical'} onClick={() => setMode('Physical')} />
          </div>
          {!isClient && (
            <div className="flex items-center gap-2 shrink-0">
              <div className="w-[44px]">
                <FormField name={`items.${index}.sessions_required`} type="switch" label="" />
              </div>
            </div>
          )}
        </div>

        {/* mode-based fields - Conditionally shown */}
        {!!isRequired && (
          <div className="grid grid-cols-2 gap-3">
            {mode === 'Physical' ? (
              <>
                <FormField name={`items.${index}.total_sessions`} label={translation?.TOTAL_SESSIONS || 'Total Sessions'} placeholder="8" type="number" validateRule={{ required: true }} />
                <FormField name={`items.${index}.sessions_left`} label={translation?.SESSIONS_LEFT || 'Sessions Left'} placeholder="4" type="number" validateRule={{ required: true }} />
              </>
            ) : (
              <>
                <FormField name={`items.${index}.number_of_month`} label={translation?.NUMBER_OF_MONTHS || 'Number of months'} placeholder="4" type="number" validateRule={{ required: true }} />
                <FormField name={`items.${index}.start_date`} label={translation?.START_DATE || 'Start Date'} placeholder="24 Feb" type="date" validateRule={{ required: true }} />
              </>
            )}
          </div>
        )}
      </div>
    </div>
  )
}

export default ImportedClientCard
