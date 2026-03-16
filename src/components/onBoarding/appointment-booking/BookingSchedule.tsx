import bookingScheduleImage from '@/assets/svg/booking-schedule.svg'
import SplitLayout from '@/components/layouts/SplitLayout'
import { Loader } from '@/components/Loader'
import CoachTestimonial from '@/components/onBoarding/right-sections/CoachTestimonial'
import { getCoachFromResponse, getRedirectRouteForCoachState } from '@/lib/contexts/CoachBookingsContext.utils'
import { useCoachBookings } from '@/lib/hooks/useCoachBookings.hook'
import { getEnv } from '@/lib/utils/config'
import { appRoutes } from '@/lib/utils/routes'
import { CalendlyBookingResponse } from '@/types/coachAccessModule'
import { Clock } from 'lucide-react'
import { useEffect, useState } from 'react'
import { InlineWidget, useCalendlyEventListener } from 'react-calendly'
import { Navigate, useNavigate } from 'react-router-dom'

const BookingSchedule = () => {
  const calendlyUrl = getEnv('VITE_CALENDLY_URL') || ''
  const [isLoading, setIsLoading] = useState(true)
  const navigate = useNavigate()
  const { coach, refetch, getRedirectRoute, isLoading: isBookingsLoading } = useCoachBookings()

  useCalendlyEventListener({
    onEventScheduled: () => {
      setTimeout(() => {
        refetch().then((result: { data?: CalendlyBookingResponse }) => {
          const coach = getCoachFromResponse(result.data)
          navigate(getRedirectRouteForCoachState(coach), { replace: true })
        })
      }, 3000)
    },
  })

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 2500)

    return () => clearTimeout(timer)
  }, [])

  if (!isBookingsLoading && getRedirectRoute() !== appRoutes.bookingSchedule) {
    return <Navigate to={getRedirectRoute()} replace />
  }

  return (
    <SplitLayout image={bookingScheduleImage} className="bg-white" rightSection={<CoachTestimonial />}>
      <div className="w-full grid grid-cols-12 px-4 h-full content-start">
        <div className="col-span-12 sm:col-span-10 sm:col-start-2 md:col-span-8 md:col-start-3 lg:col-span-10 lg:col-start-2 xl:col-span-8 xl:col-start-2">
          <div className="md:pb-12 pb-6">{/* <BackButton to={appRoutes.verifyUser} text="Back to status" /> */}</div>

          <div className="mb-4">
            <h1 className="fs-30 font-bold mb-3">Select a Date & Time</h1>
            <div className="flex items-center gap-3 text-icon-secondary-disabled fs-15">
              <div className="flex items-center gap-1.5 bg-gray-50 px-2.5 py-1 rounded-md text-gray-900 font-medium border border-gray-100">
                <Clock className="w-4 h-4" />
                <span>15 min</span>
              </div>
              <span className="text-gray-500">Video Verification Call</span>
            </div>
          </div>

          <div className="bg-white border border-border-gray-00000014 rounded-2xl shadow-sm max-w-[500px] overflow-hidden min-h-[550px]">
            <div className="w-full relative h-full">
              {isLoading ? <Loader className="absolute inset-0 z-10 bg-white flex items-center justify-center" /> : null}
              {calendlyUrl ? (
                <InlineWidget
                  prefill={{
                    name: coach?.first_name ?? '',
                    email: coach?.email ?? '',
                  }}
                  url={calendlyUrl}
                  styles={{
                    minWidth: '320px',
                    height: '600px',
                    overflow: 'hidden',
                  }}
                  iframeTitle="Hello"
                  pageSettings={{
                    backgroundColor: 'ffffff',
                    hideEventTypeDetails: true,
                    hideLandingPageDetails: true,
                    primaryColor: '0f766e',
                    textColor: '0e1013',
                  }}
                  // @ts-expect-error: onLoad is passed to the iframe but not in the types
                  onLoad={() => setIsLoading(false)}
                />
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </SplitLayout>
  )
}

export default BookingSchedule
