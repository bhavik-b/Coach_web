import { SEND_OTP_QUERY_KEY } from '@/lib/utils/constant'
import { SendOtpPayload } from '@/types/sendOtp.types'
import { useMutation } from '@tanstack/react-query'
import { AxiosError } from 'axios'

export function useSendOtpMutation() {
  return useMutation({
    mutationKey: SEND_OTP_QUERY_KEY,
    mutationFn: async (payload: SendOtpPayload) => {
      // Mocking the API call with a delay
      console.log('Sending OTP with payload:', payload)
      await new Promise((resolve) => setTimeout(resolve, 1000))
      return { success: true, message: 'OTP sent successfully' }
    },
    onError(error: AxiosError) {
      return error
    },
    retry: false,
    networkMode: 'always',
  })
}
