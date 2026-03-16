import { ACCESS_TOKEN } from '@/lib/utils/constant'
import { privateHookStore } from '@/lib/utils/hookStore'
import { appRoutes } from '@/lib/utils/routes'
import { setInitialStorageState } from '@/lib/utils/functions'
import Cookies from 'js-cookie'
import { Navigate, Outlet, useLocation, useNavigate } from 'react-router-dom'

export const HookExportProvider = () => {
  // add navigate hook for outside use
  const navigate = useNavigate()
  const location = useLocation()

  // eslint-disable-next-line react-hooks/immutability
  privateHookStore.navigate = navigate

  const token = Cookies.get(ACCESS_TOKEN)
  const publicRoutes = new Set<string>([appRoutes.login, appRoutes.signup, appRoutes.accountVerification])
  const isPublicRoute = publicRoutes.has(location.pathname)

  if (!token && !isPublicRoute) {
    setInitialStorageState()
    return <Navigate to={appRoutes.login} replace />
  }

  return <Outlet />
}
