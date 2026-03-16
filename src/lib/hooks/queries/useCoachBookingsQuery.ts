import { useQuery } from '@tanstack/react-query'
import { getCoachBookings } from '@/lib/utils/apis'
import { COACH_BOOKINGS_QUERY_KEY } from '@/lib/utils/constant'

export const useCoachBookingsQuery = () => {
  return useQuery({
    queryKey: COACH_BOOKINGS_QUERY_KEY,
    queryFn: () => getCoachBookings(),
    retry: false,
    networkMode: 'always',
  })
}
