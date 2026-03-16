import { updateCalendlyBooking } from '@/lib/utils/apis'
import { UpdateBookingVariables } from '@/types/coachAccessModule'
import { useMutation } from '@tanstack/react-query'

export const useUpdateCalendlyBookingMutation = () => {
  return useMutation({
    mutationFn: ({ id, payload }: UpdateBookingVariables) => updateCalendlyBooking(id, payload),
  })
}
