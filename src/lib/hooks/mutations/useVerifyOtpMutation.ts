import { VERIFY_OTP_QUERY_KEY } from '@/lib/utils/constant'
import { VerifyOtpPayload } from '@/types/sendOtp.types'
import { useMutation } from '@tanstack/react-query'
import { AxiosError } from 'axios'

export function useVerifyOtpMutation() {
  return useMutation({
    mutationKey: VERIFY_OTP_QUERY_KEY,
    mutationFn: async (payload: VerifyOtpPayload) => {
      // Mocking the API call with a delay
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
