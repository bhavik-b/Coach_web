import BlankLayout from '@/components/layouts/BlankLayout'
import DefaultLayout from '@/components/layouts/DefaultLayout'
import { CoachBookingsProvider, CoachVerificationGuard } from '@/lib/contexts/CoachBookingsContext'
import { HookExportProvider } from '@/lib/providers/HookExportProvider'
import { appRoutes } from '@/lib/utils/routes'
import { createBrowserRouter } from 'react-router-dom'
import { GuestGuard } from './guards/GuestGuard'
import { routes, type RouteConfig } from './routes'

// ----- Helpers -----

function wrapWithLayout(route: RouteConfig) {
  const wrapped = route.layout === 'blank' ? <BlankLayout>{route.element}</BlankLayout> : <DefaultLayout>{route.element}</DefaultLayout>
  return { path: route.path, element: wrapped }
}

/** Protected route as nested child: path without leading slash; home becomes index route */
function toProtectedChild(route: RouteConfig) {
  const element = route.layout === 'blank' ? <BlankLayout>{route.element}</BlankLayout> : <DefaultLayout>{route.element}</DefaultLayout>
  if (route.path === appRoutes.home) return { index: true, element }
  return { path: route.path.replace(/^\//, ''), element }
}

// ----- Split routes by type -----

const publicRoutes = routes.filter((r) => r.isPublic === true).map(wrapWithLayout)
const protectedRoutes = routes.filter((r) => r.isPublic !== true && r.path !== '*')
const notFoundRoute = routes.find((r) => r.path === '*')
const notFoundRouteWrapped = notFoundRoute ? wrapWithLayout(notFoundRoute) : null

// ----- Router: token check → then public OR (coach check + protected) OR 404 -----

const router = createBrowserRouter([
  {
    element: <HookExportProvider />,
    children: [
      {
        element: <GuestGuard />,
        children: publicRoutes,
      },
      {
        element: (
          <CoachBookingsProvider>
            <CoachVerificationGuard />
          </CoachBookingsProvider>
        ),
        children: protectedRoutes.map(toProtectedChild),
      },
      ...(notFoundRouteWrapped ? [notFoundRouteWrapped] : []),
    ],
  },
])

export default router
