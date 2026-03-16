import { CombineRulesProps, CommonValidationProps } from '@/types/form.types'
import type { FieldValues, Validate } from 'react-hook-form'
import { CommonValidationFunction } from './CommonValidationFunction'

export const combineRules = ({ rules = {}, validateRule }: CombineRulesProps) => {
  const newRules = { ...rules }
  const safeValidateRule = validateRule || ({ name: '' } as CommonValidationProps)

  // create common  validation rules
  let customValidate = newRules.validate
  if (typeof customValidate === 'function') {
    customValidate = { custom: customValidate }
  }

  const validate = {
    ...CommonValidationFunction(safeValidateRule),
    ...((customValidate as Record<string, Validate<FieldValues, FieldValues>>) ?? {}),
  }
  newRules.validate = validate

  return newRules
}
