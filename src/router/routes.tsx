/* eslint-disable react-refresh/only-export-components */
import { appRoutes } from '@/lib/utils/routes'
import { lazy, type ReactNode } from 'react'
import { Navigate } from 'react-router-dom'

const BookingSchedule = lazy(() => import('@/components/onBoarding/appointment-booking/BookingSchedule'))
const AccountVerification = lazy(() => import('@/pages/onBoarding/account-verification/AccountVerification'))
const Signup = lazy(() => import('@/pages/onBoarding/register/Signup'))
const Login = lazy(() =>
  import('@/pages/onBoarding/signin/Login').then((module) => ({
    default: module.Login,
  })),
)
const VerifyUserPage = lazy(() => import('@/pages/onBoarding/verify-user/page'))
const CoachStatus = lazy(() => import('@/pages/onBoarding/CoachStatus/page'))
const User = lazy(() => import('../pages/(crud)/user/user.index'))
const Index = lazy(() => import('../pages/Index'))
const Earnings = lazy(() => import('../pages/earnings/page'))
const Event = lazy(() => import('../pages/(crud)/event/event.index'))
const Permissions = lazy(() => import('../pages/(crud)/permissions/permissions.index'))
const PermissionsPage = lazy(() => import('../pages/(crud)/permissions/PermissionsForm'))
const ComponentsShowcase = lazy(() => import('../pages/ComponentsShowcase/ComponentsShowcase'))

/** Single route config: path, element, layout, and whether it's public (no token/coach check) */
export type RouteConfig = {
  path: string
  element: ReactNode
  layout: 'blank' | 'default'
  isPublic?: boolean
}

/**
 * All app routes.
 * - isPublic: true → login, signup, account-verification (no coach check)
 * - isPublic: false/undefined → protected (need token + coach flow check)
 * - path: '*' → 404
 */
export const routes: RouteConfig[] = [
  { path: appRoutes.home, element: <Index />, layout: 'default' },
  { path: appRoutes.earnings, element: <Earnings />, layout: 'default' },
  { path: appRoutes.login, element: <Login />, layout: 'blank', isPublic: true },
  { path: appRoutes.coachStatus, element: <CoachStatus />, layout: 'blank' },
  { path: appRoutes.event, element: <Event />, layout: 'default' },
  { path: appRoutes.user, element: <User />, layout: 'default' },
  { path: appRoutes.permissions, element: <Permissions />, layout: 'default' },
  { path: appRoutes.addPermission, element: <PermissionsPage />, layout: 'default' },
  { path: appRoutes.showcase, element: <ComponentsShowcase />, layout: 'default' },
  { path: appRoutes.signup, element: <Signup />, layout: 'blank', isPublic: true },
  { path: appRoutes.verifyUser, element: <VerifyUserPage />, layout: 'blank' },
  { path: appRoutes.bookingSchedule, element: <BookingSchedule />, layout: 'blank' },
  { path: appRoutes.accountVerification, element: <AccountVerification />, layout: 'blank', isPublic: true },
  { path: '*', element: <Navigate to={appRoutes.home} replace />, layout: 'blank' },
]
