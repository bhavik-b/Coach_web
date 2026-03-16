import type { InviteBulkClientsPayload, InviteCustomerSmsPayload } from '@/components/AddClient/types'
import { InviteBulkClients, inviteCustomerSms } from '@/lib/utils/apis'
import { INVITE_BULK_CLIENTS_QUERY_KEY } from '@/lib/utils/constant'
import { useMutation } from '@tanstack/react-query'
import type { AxiosError } from 'axios'

export const useInviteClientMutation = () => {
  return useMutation<unknown, AxiosError, InviteBulkClientsPayload>({
    mutationKey: INVITE_BULK_CLIENTS_QUERY_KEY,
    mutationFn: (payload: InviteBulkClientsPayload) => InviteBulkClients(payload),
    onError(error: AxiosError) {
      return error
    },
    retry: false,
    networkMode: 'always',
  })
}

export const useInviteCustomerSmsMutation = () => {
  return useMutation<unknown, AxiosError, InviteCustomerSmsPayload>({
    mutationFn: (payload: InviteCustomerSmsPayload) => inviteCustomerSms(payload),
    onError(error: AxiosError) {
      return error
    },
    retry: false,
    networkMode: 'always',
  })
}

