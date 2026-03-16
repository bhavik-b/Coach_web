import verificationCall from '@/assets/png/verification-call.webp'
import { Button } from '@/components/core/Button/Button'
import StatusCard from '@/components/core/Cards/StatusCard'
import { FormField } from '@/components/crud/commonHelper/formValidation/FormField'
import SplitLayout from '@/components/layouts/SplitLayout'
import { useCoachBookings } from '@/lib/hooks/useCoachBookings.hook'
import { useCalendlyBookingMutation } from '@/lib/hooks/mutations/useCalendlyBookingMutation'
import { appRoutes } from '@/lib/utils/routes'
import { translation } from '@/lib/utils/translations'
import { CalendlyBookingPayload } from '@/types/coachAccessModule'
import { Calendar } from 'lucide-react'
import { useEffect } from 'react'
import { FormProvider, useForm } from 'react-hook-form'
import { Navigate } from 'react-router-dom'
import CoachQuote from '../right-sections/CoachQuote'

const VerifyUser = () => {
  const { coach, isLoading: isBookingsLoading, isError: isBookingsError, errorMessage: bookingsErrorMessage, getRedirectRoute, refetch } = useCoachBookings()
  const { mutate: calendlyBooking, isPending } = useCalendlyBookingMutation()

  const coachEmail = coach?.email ?? ''
  const coachPhone = coach?.phone_number ?? ''
  const coachFirstName = coach?.first_name ?? ''
  const methods = useForm<{ fullName: string; email: string; phoneNumber: string }>({
    defaultValues: {
      fullName: '',
      email: '',
      phoneNumber: '',
    },
  })

  useEffect(() => {
    methods.reset((current) => ({
      ...current,
      fullName: coachFirstName || current.fullName,
      email: coachEmail || current.email,
      phoneNumber: coachPhone || current.phoneNumber,
    }))
  }, [coachEmail, coachPhone, coachFirstName, methods])

  if (!isBookingsLoading && getRedirectRoute() !== appRoutes.verifyUser) {
    return <Navigate to={getRedirectRoute()} replace />
  }

  return (
    <SplitLayout
      image={verificationCall}
      className="bg-white"
      showImageOnMobile={true}
      overlayGradient="linear-gradient(180deg, rgba(0, 0, 0, 0.4) 0%, rgba(0, 0, 0, 0.8) 100%)"
      hideBottomGradient={true}
      showLogo={true}
      mobileLogoVariant={'black'}
      imageLogoVariant={'white'}
      rightSection={<CoachQuote quote={translation.COACH_TESTIMONIAL} author="Sarah Jenkins" title="Lead Coach" />}
      imageClassName="object-top"
    >
      <div className="w-full h-full flex items-center justify-center p-4 sm:p-0">
        <div className="w-full max-w-[600px] px-6 sm:px-20 py-16">
          <h1 className="fs-36 font-bold mb-3">{translation.REQUEST_ACCESS}</h1>
          <p className="fs-15 font-normal text-icon-secondary-disabled mb-8 leading-6">{translation.VERIFICATION_REQUIRED_DESCRIPTION}</p>

          {isBookingsError ? <p className="text-red-500 fs-14 mb-6">{bookingsErrorMessage ?? 'Failed to load your details. Please try again.'}</p> : null}

          <FormProvider {...methods}>
            <form
              onSubmit={methods.handleSubmit((data) => {
                const payload: CalendlyBookingPayload = {
                  email: data.email,
                  phone_number: data.phoneNumber,
                  name: data.fullName,
                }
                calendlyBooking(payload, {
                  onSuccess: () => {
                    refetch()
                  },
                })
              })}
            >
              <div className="flex flex-col gap-6">
                <FormField
                  name="fullName"
                  type="text"
                  label={<span className="font-bold text-gray-900">Full Name</span>}
                  placeholder="e.g. Sarah Miller"
                  validateRule={{ required: true }}
                  rules={{ minLength: { value: 2, message: 'Name is too short' } }}
                />
                <FormField
                  name="email"
                  type="email"
                  label={<span className="font-bold text-gray-900">Email</span>}
                  placeholder="name@example.com"
                  validateRule={{ required: true, validType: 'email' }}
                />
                <FormField
                  name="phoneNumber"
                  type="tel"
                  label={<span className="font-bold text-gray-900">Phone Number</span>}
                  placeholder="+1 (555) 000-0000"
                  validateRule={{ required: true, validType: 'phone' }}
                />
              </div>
              <StatusCard
                title={translation.ACCOUNT_STATUS_PENDING}
                description={translation.ACCOUNT_STATUS_PENDING_DESC}
                className="my-8"
                statusColor="#22C55E"
                dotShadowColor="rgba(34,197,94,0.2)"
              />

              <Button
                className="w-full bg-black hover:bg-gray-800 text-white py-4 rounded-xl font-bold fs-16"
                variant="primary"
                type="submit"
                title={translation.BOOK_VERIFICATION_CALL}
                startIcon={<Calendar className="w-5 h-5" />}
                isLoading={isPending || isBookingsLoading}
                disabled={isPending || isBookingsLoading}
              />
            </form>
          </FormProvider>
        </div>
      </div>
    </SplitLayout>
  )
}

export default VerifyUser
