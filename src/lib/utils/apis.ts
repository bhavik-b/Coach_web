import type { AddClientFormData, InviteBulkClientsPayload, InviteCustomerSmsPayload, InvitedClientsResponse, UpdateClientPayload } from '@/components/AddClient/types'
import networkClient from '@/lib/utils/NetworkClient'
import { CalendlyBookingPayload, CalendlyBookingResponse, CalendlyBookingSingleResponse, UpdateCalendlyBookingPayload } from '@/types/coachAccessModule'
import { CoachProfileResponse } from '@/types/coachProfile'
import { AuthMutationPayload, AuthMutationResponse, SendOtpPayload } from '@/types/sendOtp.types'

export const sendOtp = async (payload: SendOtpPayload) => {
  const url = 'api/v1/auth/send-otp'
  return networkClient.post(url, payload)
}

export const authApi = async (payload: AuthMutationPayload): Promise<AuthMutationResponse> => {
  const url = 'api/v1/coach/authenticate'
  return networkClient.post(url, payload).then((res) => res.data)
}

export const calendlyBooking = async (payload: CalendlyBookingPayload): Promise<CalendlyBookingResponse> => {
  const url = 'api/v1/coach/calendly-booking/store'
  return networkClient.post(url, payload).then((res) => res.data)
}

export const getCalendlyBookingById = async (id: string): Promise<CalendlyBookingSingleResponse> => {
  const url = `api/v1/coach/calendly-booking/fetch-booking/${id}`
  return networkClient.get(url).then((res) => res.data)
}

export const updateCalendlyBooking = async (id: string, payload: UpdateCalendlyBookingPayload) => {
  const url = `api/v1/coach/calendly-booking/update-booking/${id}`
  return networkClient.patch(url, payload).then((res) => res.data)
}

export const getCoachBookings = async (): Promise<CalendlyBookingResponse> => {
  const url = 'api/v1/coach/bookings'
  const data = await networkClient.get(url).then((res) => res.data)
  if (data && (data as { status?: boolean }).status === false) {
    const message = (data as { message?: string }).message ?? 'Request failed'
    throw new Error(message)
  }
  return data
}

const formatBirthDate = (value: string): string => {
  // Expecting incoming format 'YYYY-MM-DD', convert to 'DD/MM/YYYY'
  const parts = value.split('-')
  if (parts.length === 3) {
    const [year, month, day] = parts
    return `${day}/${month}/${year}`
  }
  return value
}

const buildInvitePayload = (payload: AddClientFormData): Partial<AddClientFormData> => {
  const filtered: Partial<AddClientFormData> = {}

  Object.entries(payload).forEach(([key, value]) => {
    if (value !== '' && value !== null && value !== undefined) {
      let finalValue: unknown = value

      if (key === 'birth_date' && typeof value === 'string') {
        finalValue = formatBirthDate(value)
      }

      ;(filtered as Record<string, unknown>)[key] = finalValue
    }
  })

  return filtered
}

export const storeInviteLink = async (payload: AddClientFormData) => {
  const url = 'api/v1/coach/invite-link/store'
  const filteredPayload = buildInvitePayload(payload)
  return networkClient.post(url, filteredPayload).then((res) => res.data)
}

export const InviteBulkClients = async (payload: InviteBulkClientsPayload) => {
  const url = 'api/v1/coach/invite-link/bulk'

  // Filter out empty strings from each item in the bulk payload
  const filteredItems = payload.items.map((item) => {
    return Object.fromEntries(Object.entries(item).filter(([, value]) => value !== ''))
  })

  return networkClient.post(url, { items: filteredItems }).then((res) => res.data)
}


export const getInvitedCoachBooking = async (params?: { page: number; limit: number; type?: string }): Promise<InvitedClientsResponse> => {
  const url = `api/v1/coach/invite-link/fetch-links`
  return networkClient.get(url, undefined, undefined, { params }).then((res) => res.data)
}

export const getAuthUserData = async (): Promise<CoachProfileResponse> => {
  const url = `api/v1/coach/profile`
  return networkClient.get(url).then((res) => res.data)
}

export const inviteCustomerSms = async (payload: InviteCustomerSmsPayload) => {
  const url = `api/v1/coach/invite-link/invite-customer-sms`
  return networkClient.post(url, payload).then((res) => res.data)
}

export const updateClient = async (id: string, payload: UpdateClientPayload) => {
  const url = `api/v1/coach/invite-link/update-link/${id}`
  return networkClient.patch(url, payload).then((res) => res.data)
}