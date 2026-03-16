import { UpdateClientPayload } from '@/components/AddClient/types'
import { updateClient } from '@/lib/utils/apis'
import { GET_CLIENTS_QUERY_KEY } from '@/lib/utils/constant'
import { useMutation, useQueryClient } from '@tanstack/react-query'

export const useUpdateClientMutation = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ id, payload }: { id: string; payload: UpdateClientPayload }) => updateClient(id, payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: GET_CLIENTS_QUERY_KEY })
    },
  })
}
