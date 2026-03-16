import { COACH_ACCESS_REQUEST_QUERY_KEY } from '@/lib/utils/constant'
import { CoachAccessRequestPayload } from '@/types/coachAccessModule'
import { useMutation } from '@tanstack/react-query'
import { AxiosError } from 'axios'

export function useCoachAccessRequestMutation() {
  return useMutation({
    mutationKey: COACH_ACCESS_REQUEST_QUERY_KEY,
    mutationFn: async (payload: CoachAccessRequestPayload) => {
      console.log('Verifying OTP with payload:', payload)
      await new Promise((resolve) => setTimeout(resolve, 1000))
      return { success: true, message: 'OTP verified successfully' }
    },
    onError(error: AxiosError) {
      return error
    },
    retry: false,
    networkMode: 'always',
  })
}
