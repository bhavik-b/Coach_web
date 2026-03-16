import { calendlyBooking } from '@/lib/utils/apis'
import { CALENDLY_BOOKING_QUERY_KEY } from '@/lib/utils/constant'
import { CalendlyBookingPayload } from '@/types/coachAccessModule'
import { useMutation } from '@tanstack/react-query'
import { AxiosError } from 'axios'

export function useCalendlyBookingMutation() {
  return useMutation({
    mutationKey: CALENDLY_BOOKING_QUERY_KEY,
    mutationFn: (payload: CalendlyBookingPayload) => calendlyBooking(payload),
    onError(error: AxiosError) {
      return error
    },
    retry: false,
    networkMode: 'always',
  })
}
