import { Loader } from '@/components/Loader'
import { useCoachBookingsQuery } from '@/lib/hooks/queries/useCoachBookingsQuery'
import { appRoutes } from '@/lib/utils/routes'
import { ReactNode, useContext, useMemo } from 'react'
import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { CoachBookingsContext, CoachBookingsContextValue, getRedirectRouteForCoachState, parseCoachData } from './CoachBookingsContext.utils'

/**
 * COACH BOOKINGS CONTEXT – What it does
 * -------------------------------------
 * 1. Fetches coach data from API (GET /coach/bookings). Gives you: coach, bookings, isLoading, isError, errorMessage, refetch.
 *
 * 2. Onboarding flow (4 steps in order):
 *    Step 1: verify-user    (fill name, email, phone → request access)
 *    Step 2: booking-schedule (pick Calendly slot)
 *    Step 3: coach-status   (wait for approval)
 *    Step 4: home           (verified → can use app)
 *
 * 3. getRedirectRouteForCoachState(coach) tells you which step the user should be on:
 *    - No coach / not requested access  → send to verify-user
 *    - Requested but no booking         → send to booking-schedule
 *    - Booking done but not verified   → send to coach-status
 *    - Verified                       → home (can go to any app route)
 *
 * 4. CoachVerificationGuard (used in router):
 *    - While loading → show Loader
 *    - If user is on the wrong step → redirect to the correct step (e.g. verified but on verify-user → send to home)
 *    - If user is verified (step 4) → allow ANY route (/, /earnings, /user, etc.) so we never need to list all app routes
 *    - If user is on step 1–3 → allow only that exact step’s route
 */

/** True if current path is allowed: when verified (targetRoute === home) allow any path; else only exact match. */
function isPathAllowedForTarget(currentPath: string, targetRoute: string): boolean {
  if (targetRoute === appRoutes.home) return true
  return currentPath === targetRoute
}

function getErrorMessage(error: unknown): string | null {
  if (!error) return null
  const ax = error as { response?: { data?: { message?: string } } }
  const apiMessage = ax?.response?.data?.message
  if (apiMessage) return apiMessage
  if (error instanceof Error) return error.message
  return null
}

export function CoachBookingsProvider({ children }: { children: ReactNode }) {
  const query = useCoachBookingsQuery()
  const rawData = query.data
  const { coach, bookings } = useMemo(() => parseCoachData(rawData), [rawData])
  const getRedirectRoute = useMemo(() => () => getRedirectRouteForCoachState(coach), [coach])
  const errorMessage = useMemo(() => getErrorMessage(query.error), [query.error])

  const value = useMemo<CoachBookingsContextValue>(
    () => ({
      coach,
      bookings,
      rawData,
      isLoading: query.isLoading,
      isError: query.isError,
      errorMessage,
      refetch: query.refetch,
      getRedirectRoute,
    }),
    [coach, bookings, rawData, query.isLoading, query.isError, errorMessage, query.refetch, getRedirectRoute],
  )
  return <CoachBookingsContext.Provider value={value}>{children}</CoachBookingsContext.Provider>
}

/**
 * Guard for protected routes: if coach is not verified for current step, redirect to the correct onboarding step (verify-user → booking-schedule → coach-status → home).
 * Must be used inside CoachBookingsProvider.
 */
export function CoachVerificationGuard() {
  const ctx = useContext(CoachBookingsContext)
  const location = useLocation()

  if (!ctx) return <Outlet />

  const { getRedirectRoute, isLoading } = ctx
  const targetRoute = getRedirectRoute()

  if (isLoading) {
    return <Loader className="flex items-center justify-center min-h-[200px]" />
  }

  if (!isPathAllowedForTarget(location.pathname, targetRoute)) {
    return <Navigate to={targetRoute} replace />
  }

  return <Outlet />
}
