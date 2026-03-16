import { Select } from '@/components/core/SelectInputField/Select'
import Switch from '@/components/core/Switch/Switch'
import { Input } from '@/components/core/TextInputField/Input'
import OtpInput from '@/components/core/TextInputField/OtpInput'
import { cn } from '@/lib/utils/utills'
import { SelectProps } from '@/types/components.types'
import { FormElementProps, FormFieldProps, InputType } from '@/types/form.types'
import { ErrorMessage } from '@hookform/error-message'
import React, { useId } from 'react'
import { Controller, useFormContext, useWatch } from 'react-hook-form'
import { combineRules } from './formValidationHelper'

export const FormField = ({ name, type = 'text', label, errorName, rules, validateRule, options, shouldUnregister, ...atr }: FormFieldProps) => {
  const formContextApi = useFormContext()
  const {
    register,
    control,
    formState: { errors },
  } = formContextApi

  // mix user and react hook form rules
  const newRules = combineRules({ rules, validateRule: { formContextApi, type: type as InputType, name: errorName ?? (typeof label === 'string' ? label : name) ?? name, ...validateRule } })

  // for element props
  const inputId = useId()
  const FormElementProps: FormElementProps = {
    type,
    name,
    newRules,
    register,
    control,
    inputId,
    atr,
    options,
    required: validateRule?.required,
    placeholder: typeof label == 'string' || errorName ? `${type == 'select' ? 'Select' : 'Enter'} ${label || errorName}` : undefined,
    shouldUnregister,
  }

  return (
    <div className="w-full">
      <Label label={label} inputId={inputId} />
      <FormElement {...{ ...FormElementProps }} />
      <ErrorMessage errors={errors} name={name} render={({ message }: { message: string }) => <p className="text-danger fs-12 mt-1 ms-1">{message}</p>} />
    </div>
  )
}

/************* form element ***************/

const FormElement = ({ type, name, newRules, register, control, inputId, required, placeholder, atr, options, shouldUnregister }: FormElementProps) => {
  if (!type || !name) return null

  const registerOptions = { ...newRules, ...(shouldUnregister !== undefined && { shouldUnregister }) }

  if (type == 'otp') {
    return (
      <Controller
        name={name}
        control={control}
        rules={newRules}
        render={({ field: { onChange, value } }) => (
          <OtpInput
            value={value}
            onChange={onChange}
            length={atr?.length || 6}
            inputClassName={atr?.className}
          />
        )}
      />
    )
  }

  if (type == 'textarea') {
    return (
      <textarea
        rows={4}
        {...register(name, registerOptions)}
        placeholder={placeholder}
        id={inputId}
        {...atr}
        className={cn('form-control form-input', required && 'required-border', atr?.className)}
      />
    )
  }

  if (type == 'select') {
    return (
      <Controller
        name={name}
        rules={registerOptions}
        control={control}
        render={({ field: { onChange, onBlur, value, ref } }) => (
          <Select
            {...({
              onChange: (val: string | number) => onChange(val),
              onBlur: onBlur,
              value: value as string | number,
              placeholder,
              ...atr,
              options: options || [],
              className: cn(required && 'required-border rounded-md', atr?.className),
            } as unknown as SelectProps)}
            ref={ref}
          />
        )}
      />
    )
  }

  if (type == 'switch') {
    return (
      <Controller
        name={name}
        rules={newRules}
        control={control}
        render={({ field: { onChange, value } }) => <Switch checked={!!value} onChange={onChange} disabled={atr?.disabled} className={atr?.className} />}
      />
    )
  }

  return (
    <Input
      {...register(name, registerOptions)}
      type={type}
      placeholder={placeholder}
      id={inputId}
      {...atr}
      className={cn('form-control', required && type !== 'checkbox' && 'required-border', type == 'checkbox' && 'form-switch', atr?.className)}
    />
  )
}

/********  Label Component ********/
const Label = ({ label: LabelComponent, inputId }: { label: React.ReactNode | React.ComponentType<{ inputId: string }> | undefined; inputId: string }) => {
  if (!LabelComponent) return null

  if (typeof LabelComponent == 'string' || React.isValidElement(LabelComponent)) {
    return (
      <label htmlFor={inputId} className="block mb-2 fs-14">
        {LabelComponent}
      </label>
    )
  }

  const Component = LabelComponent as React.ComponentType<{ inputId: string }>
  return <Component inputId={inputId} />
}

/******** Optional rending component ********/
export const OptionalFormField = ({ children, name, value }: { children: React.ReactNode; name: string; value: unknown }) => {
  const { control } = useFormContext()
  const fieldValues = useWatch({ control, name })

  if (fieldValues) {
    if (Array.isArray(value) && value.includes(fieldValues)) {
      return children as React.ReactElement
    } else if (value == fieldValues) {
      return children as React.ReactElement
    }
  }

  return null
}
