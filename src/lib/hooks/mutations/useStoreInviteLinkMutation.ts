import type { AddClientFormData, InviteLinkResponse } from '@/components/AddClient/types'
import { storeInviteLink } from '@/lib/utils/apis'
import { INVITE_LINK_STORE_QUERY_KEY } from '@/lib/utils/constant'
import { useMutation } from '@tanstack/react-query'
import type { AxiosError } from 'axios'

export const useStoreInviteLinkMutation = () => {
  return useMutation<InviteLinkResponse, AxiosError, AddClientFormData>({
    mutationKey: INVITE_LINK_STORE_QUERY_KEY,
    mutationFn: (payload: AddClientFormData) => storeInviteLink(payload) as Promise<InviteLinkResponse>,
    onError(error: AxiosError) {
      return error
    },
    retry: false,
    networkMode: 'always',
  })
}

