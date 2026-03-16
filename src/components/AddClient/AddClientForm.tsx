import { FormField } from '@/components/crud/commonHelper/formValidation/FormField'
import { translation } from '@/lib/utils/translations'
import { useFormContext, useWatch } from 'react-hook-form'
import { HealthSection, SessionsSection } from './SessionsSection'

export const AddClientForm = () => {
  const { control } = useFormContext()

  const type = useWatch({ control, name: 'type' })

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <FormField
          name="name"
          placeholder="Enter Your Name"
          label={type === 'Client' ? translation?.NAME || 'Name' : translation?.NAME_OPTIONAL || 'Name (Optional)'}
          validateRule={{ required: type === 'Client' }}
        />
        <FormField name="phone_number" label={translation?.PHONE_NUMBER || 'Phone Number'} validateRule={{ required: true }} />
      </div>
      <SessionsSection />
      <HealthSection />
    </div>
  )
}
