import { getAuthUserData } from '@/lib/utils/apis'
import { useQuery } from '@tanstack/react-query'

export const useGetCoachProfileQuery = () => {
  return useQuery({
    queryKey: ['coach-profile'],
    queryFn: getAuthUserData,
    staleTime: 5 * 60 * 1000, // 5 minutes
  })
}
