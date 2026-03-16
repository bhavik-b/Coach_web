import { ACCESS_TOKEN } from '@/lib/utils/constant'
import { appRoutes } from '@/lib/utils/routes'
import Cookies from 'js-cookie'
import { Navigate, Outlet } from 'react-router-dom'

/**
 * GuestGuard prevents authenticated users from accessing public auth routes (login, signup).
 * If a token is present, it redirects to the home page.
 */
export const GuestGuard = () => {
  const token = Cookies.get(ACCESS_TOKEN)

  if (token) {
    return <Navigate to={appRoutes.home} replace />
  }

  return <Outlet />
}
