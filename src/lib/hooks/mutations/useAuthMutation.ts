import { authApi } from '@/lib/utils/apis'
import { AUTH_QUERY_KEY } from '@/lib/utils/constant'
import { AuthMutationPayload, AuthMutationResponse } from '@/types/sendOtp.types'
import { useMutation } from '@tanstack/react-query'
import { AxiosError } from 'axios'

export function useAuthMutation() {
  return useMutation<AuthMutationResponse, AxiosError, AuthMutationPayload>({
    mutationKey: AUTH_QUERY_KEY,
    mutationFn: (payload: AuthMutationPayload) => authApi(payload),
    onError(error: AxiosError) {
      return error
    },
    retry: false,
    networkMode: 'always',
  })
}
