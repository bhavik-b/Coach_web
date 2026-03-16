import { FormField, OptionalFormField } from '@/components/crud/commonHelper/formValidation/FormField'
import { translation } from '@/lib/utils/translations'
import { useFormContext, useWatch } from 'react-hook-form'
import Switch from '../core/Switch/Switch'
import TypeButton from './TypeButton'

export const SessionsSection = () => {
  const { control, setValue } = useFormContext()

  const mode = useWatch({ control, name: 'mode' })
  const modeChange = (v: 'Online' | 'Physical' | '') => setValue('mode', v)


  return (
    <div className="border border-states-outline p-5 rounded-md space-y-4">
      <div className="flex items-center justify-between">
        <span className="fs-14 font-bold text-[#0F172A]">{translation?.ADD_SESSIONS_PACKAGE || 'Add Sessions / Package'}</span>
        <Switch checked={!!mode} onChange={() => modeChange(mode ? '' : 'Online')} />
      </div>

      {mode ? (
        <>
          <div className="flex gap-2 flex-wrap">
            <TypeButton label={translation?.ONLINE || 'Online'} active={mode === 'Online'} onClick={() => modeChange('Online')} />
            <TypeButton label={translation?.PHYSICAL_IN_PERSON || 'Physical (In-person)'} active={mode === 'Physical'} onClick={() => modeChange('Physical')} />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <OptionalFormField name="mode" value={'Physical'}>
              <FormField name="total_sessions" label={translation?.TOTAL_SESSIONS || 'Total Sessions'} type="number" validateRule={{ required: true }} />
              <FormField name="sessions_left" label={translation?.SESSIONS_LEFT || 'Sessions Left'} type="number" validateRule={{ required: true }} />
            </OptionalFormField>
        
            <OptionalFormField name="mode" value={'Online'}>
              <FormField name="number_of_month" label={translation?.DURATION_MONTHS || 'Number of months'} type="number" validateRule={{ required: true }} />
              <FormField name="start_date" label={translation?.START_DATE || 'Start Date'} type="date" validateRule={{ required: true }} />
            </OptionalFormField>
          </div>
        </>
      ) : null}
    </div>
  )
}

// ─── Health & Fitness Section ─────────────────────────────────────────────

export const HealthSection = () => {
  const { control, setValue } = useFormContext()
  const sex = useWatch({ control, name: 'sex' })
  const setSex = (v: string) => setValue('sex', v)


  return (
    <div className="border border-states-outline p-4 space-y-4">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="fs-14 font-bold text-[#0F172A] mb-1">{translation?.ADD_HEALTH_FITNESS_DATA || 'Add health & fitness data'}</p>
          <p className="fs-12 font-medium text-[#64748B] mt-1 leading-relaxed">
            {translation?.HEALTH_FITNESS_DESCRIPTION || 'Fill now to generate the plan instantly, or let them fill it and review later.'}
          </p>
        </div>
        <Switch checked={sex} onChange={() => setSex(sex ? '' : 'Female')} />
      </div>

      {sex ? (
        <div className="space-y-4 pt-4 border-t border-states-outline border-dashed">
          {/* Sex */}
          <div className="space-y-2">
            <p className="fs-13 font-medium text-[#64748B] mb-2">{translation?.SEX || 'Sex'}</p>
            <div className="flex gap-2 flex-wrap">
              <TypeButton label={translation?.FEMALE || 'Female'} active={sex === 'Female'} onClick={() => setSex('Female')} className="rounded-full" />
              <TypeButton label={translation?.MALE || 'Male'} active={sex === 'Male'} onClick={() => setSex('Male')} className="rounded-full" />
              <TypeButton label={translation?.OTHER || 'Other'} active={sex === 'Other'} onClick={() => setSex('Other')} className="rounded-full" />
            </div>
          </div>

          {/* Date of Birth */}
          <FormField name="birth_date" label={translation?.DATE_OF_BIRTH || 'Date of Birth'} type="date" validateRule={{ required: true }} />

          {/* Height and Weight */}
          <div className="grid grid-cols-2 gap-4">
            <FormField
              name="height"
              label={translation?.HEIGHT || 'Height'}
              type="number"
              validateRule={{ required: true }}
              className="ltr:pr-12! rtl:pl-12!"
              endIcon={
                <div className="absolute right-0 top-1/2 -translate-y-1/2 w-12 flex items-center justify-center pointer-events-none">
                  <span className="fs-13 font-medium text-[#64748B]">cm</span>
                </div>
              }
            />
            <FormField
              name="weight"
              label={translation?.WEIGHT || 'Weight'}
              type="number"
              validateRule={{ required: true }}
              className="ltr:pr-12! rtl:pl-12!"
              endIcon={
                <div className="absolute right-0 top-1/2 -translate-y-1/2 w-12 flex items-center justify-center pointer-events-none">
                  <span className="fs-13 font-medium text-[#64748B]">kg</span>
                </div>
              }
            />
          </div>

          {/* Daily Activity */}
          <FormField
            name="daily_activity"
            label={translation?.DAILY_ACTIVITY || 'Daily Activity'}
            type="select"
            placeholder="Select Status"
            validateRule={{ required: true }}
            options={[
              { value: 'High Output', label: 'High Output' },
              { value: 'Get Stronger', label: 'Get Stronger' },
              { value: 'Moderate Activity', label: 'Moderate Activity' },
              { value: 'Sedentary', label: 'Sedentary' },
              { value: 'Lightly Active', label: 'Lightly Active' },
              { value: 'Athlete Mode', label: 'Athlete Mode' },
            ]}
          />

          {/* Primary Goal */}
          <FormField
            name="primary_goal"
            label={translation?.PRIMARY_GOAL || 'Primary Goal'}
            type="select"
            placeholder="Select Goal"
            validateRule={{ required: true }}
            options={[
              { value: 'Build Muscle', label: 'Build Muscle' },
              { value: 'Burn Fat', label: 'Burn Fat' },
              { value: 'Performance', label: 'Performance' },
              { value: 'Maintain', label: 'Maintain' },
            ]}
          />

          {/* Chronic Conditions */}
          <FormField name="chronic_condition" label={translation?.CHRONIC_CONDITIONS || 'Chronic Conditions'} type="textarea" rows={3} />
        </div>
      ) : null}
    </div>
  )
}
