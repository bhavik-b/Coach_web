export interface CoachAccessRequestPayload {
  fullName: string
  email: string
  phoneNumber: string
}

export interface CalendlyBookingPayload {
  email: string
  phone_number: string
  name: string
}

export interface CalendlyBookingItem {
  /** Present in API responses; not sent or used by app */
  coach_id?: string
  email: string
  phone_number: string
  name: string
  status: string
  url?: string
  _id: string
  createdAt: string
  updatedAt: string
  __v: number
}

export interface CoachBookingCoach {
  _id: string
  /** Present when user authenticated with email */
  email?: string
  /** Present when user authenticated with phone */
  phone_number?: string
  country_code?: string
  first_name?: string
  is_verified: boolean
  is_request_access: boolean
  is_booking_confirmed: boolean
  createdAt: string
  updatedAt: string
  __v: number
}

export interface CoachBookingsData {
  coach: CoachBookingCoach
  bookings: CalendlyBookingItem[]
}

export interface CalendlyBookingResponse {
  status: boolean
  message: string
  /**
   * GET coach/bookings: `{ coach, bookings }`.
   * POST calendly-booking/store: `CalendlyBookingItem[]` (created booking(s)).
   */
  data: CoachBookingsData | CalendlyBookingItem[]
}

export interface CalendlyBookingSingleResponse {
  status: boolean
  message: string
  data: CalendlyBookingItem
}

export interface UpdateCalendlyBookingPayload {
  email?: string
  name?: string
  phone_number?: string
  event_uuid?: string
  invitee_uuid?: string
  status?: string
}

export interface UpdateBookingVariables {
  id: string
  payload: UpdateCalendlyBookingPayload
}
