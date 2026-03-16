import { ACCESS_TOKEN } from '@/lib/utils/constant'
import { AuthMutationResponse } from '@/types/sendOtp.types'
import Cookies from 'js-cookie'

/**
 * Utility functions for common storage and application state management.
 */

export const setAuthData = (data: AuthMutationResponse) => {
  if (data.token) {
    Cookies.set(ACCESS_TOKEN, data.token)
  }
}

export const setInitialStorageState = () => {
  Cookies.remove(ACCESS_TOKEN)
  localStorage.clear()
  sessionStorage.clear()
}

export const getInitials = (name?: string): string => {
  if (!name) return '?'
  if (name.toLowerCase() === 'coach') return 'C'

  const parts = name.trim().split(/\s+/)
  if (parts.length === 1) return parts[0].charAt(0).toUpperCase()

  const first = parts[0].charAt(0).toUpperCase()
  const last = parts[parts.length - 1].charAt(0).toUpperCase()
  return `${first}${last}`
}
