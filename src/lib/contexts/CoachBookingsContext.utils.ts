import { appRoutes } from '@/lib/utils/routes'
import { CalendlyBookingItem, CalendlyBookingResponse, CoachBookingCoach } from '@/types/coachAccessModule'
import { createContext } from 'react'

/**
 * Returns the route the user should be on based on coach flags (step-by-step flow).
 * - is_request_access false → verify-user
 * - is_booking_confirmed false → booking-schedule
 * - is_verified false → coach-status
 * - else → home (verified: user can go to any route)
 */
export function getRedirectRouteForCoachState(coach: CoachBookingCoach | null | undefined): string {
  if (!coach) return appRoutes.login
  if (!coach.is_request_access) return appRoutes.verifyUser
  if (!coach.is_booking_confirmed) return appRoutes.bookingSchedule
  if (!coach.is_verified) return appRoutes.coachStatus
  return appRoutes.home
}

export interface CoachBookingsContextValue {
  coach: CoachBookingCoach | null
  bookings: CalendlyBookingItem[]
  rawData: CalendlyBookingResponse | undefined
  isLoading: boolean
  isError: boolean
  /** API error message when the request fails or returns status: false */
  errorMessage: string | null
  refetch: () => Promise<{ data: CalendlyBookingResponse | undefined }>
  getRedirectRoute: () => string
}

export const CoachBookingsContext = createContext<CoachBookingsContextValue | null>(null)

function parseData(raw: CoachBookingsContextValue['rawData']) {
  if (!raw?.data) return { coach: null, bookings: [] }
  const data = raw.data
  if (Array.isArray(data)) return { coach: null, bookings: data }
  return { coach: data.coach ?? null, bookings: data.bookings ?? [] }
}

/** Get coach from GET coach/bookings response (for use after refetch). */
export function getCoachFromResponse(raw: CalendlyBookingResponse | undefined): CoachBookingCoach | null {
  return parseData(raw).coach
}

/** Internal helper used by parsing logic */
export function parseCoachData(raw: CalendlyBookingResponse | undefined) {
  return parseData(raw)
}
