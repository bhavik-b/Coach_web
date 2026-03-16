import { getInvitedCoachBooking } from '@/lib/utils/apis';
import { GET_CLIENTS_QUERY_KEY } from '@/lib/utils/constant';
import { useQuery } from '@tanstack/react-query';

export const useGetClientsQuery = (params?: { page: number; limit: number; type?: string }) => {
  return useQuery({
    queryKey: [...GET_CLIENTS_QUERY_KEY, params],
    queryFn: () => getInvitedCoachBooking(params),
    retry: false,
    networkMode: 'always',
  })
}
