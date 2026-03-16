import { getCalendlyBookingById } from '@/lib/utils/apis'
import { CALENDLY_BOOKING_BY_ID_QUERY_KEY } from '@/lib/utils/constant'
import { useQuery, UseQueryResult } from '@tanstack/react-query'
import { CalendlyBookingSingleResponse } from '@/types/coachAccessModule'

export function useCalendlyBookingByIdQuery(id: string): UseQueryResult<CalendlyBookingSingleResponse, Error> {
  return useQuery<CalendlyBookingSingleResponse, Error>({
    queryKey: [...CALENDLY_BOOKING_BY_ID_QUERY_KEY, id],
    queryFn: () => getCalendlyBookingById(id),
    enabled: !!id,
    retry: false,
    networkMode: 'always',
  })
}
