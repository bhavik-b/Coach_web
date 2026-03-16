import { CoachBookingsContext } from '@/lib/contexts/CoachBookingsContext.utils'
import { useContext } from 'react'

export function useCoachBookings() {
  const ctx = useContext(CoachBookingsContext)
  if (!ctx) throw new Error('useCoachBookings must be used within CoachBookingsProvider')
  return ctx
}
