import { Button } from '@/components/core/Button/Button'
import { FormField } from '@/components/crud/commonHelper/formValidation/FormField'
import { getCoachFromResponse, getRedirectRouteForCoachState } from '@/lib/contexts/CoachBookingsContext.utils'
import { useAuthMutation } from '@/lib/hooks/mutations/useAuthMutation'
import { getCoachBookings } from '@/lib/utils/apis'
import { setAuthData, setInitialStorageState } from '@/lib/utils/functions'
import { appRoutes } from '@/lib/utils/routes'
import { showToast } from '@/lib/utils/toast'
import { translation } from '@/lib/utils/translations'
import { AuthMutationPayload } from '@/types/sendOtp.types'
import { AxiosError } from 'axios'
import { useEffect, useMemo, useState } from 'react'
import { FormProvider, useForm } from 'react-hook-form'
import { Navigate, useLocation, useNavigate } from 'react-router-dom'

const Verification = () => {
  const navigate = useNavigate()
  const location = useLocation()
  const emailOrPhone = (location.state as { emailOrPhone?: string } | null)?.emailOrPhone?.trim() || ''
  const { mutate: authenticate, isPending } = useAuthMutation()
  const [secondsLeft, setSecondsLeft] = useState(5 * 60)
  const methods = useForm({
    defaultValues: {
      otp: '',
    },
    mode: 'onChange',
  })

  const { handleSubmit } = methods

  useEffect(() => {
    if (!emailOrPhone) return
    if (secondsLeft <= 0) return
    const id = window.setInterval(() => {
      setSecondsLeft((s) => (s > 0 ? s - 1 : 0))
    }, 1000)
    return () => window.clearInterval(id)
  }, [emailOrPhone, secondsLeft])

  const resendLabel = useMemo(() => {
    const minutes = Math.floor(secondsLeft / 60)
    const seconds = secondsLeft % 60
    return `${minutes}:${String(seconds).padStart(2, '0')}`
  }, [secondsLeft])

  if (!emailOrPhone) {
    setInitialStorageState()
    return <Navigate to={appRoutes.login} replace />
  }

  const buildPayload = (extras?: Partial<AuthMutationPayload>): AuthMutationPayload => {
    const value = emailOrPhone.trim()
    const emailRegex = /^([a-zA-Z0-9_+.@-])+@(([a-zA-Z0-9-])+\.)+([a-zA-Z0-9]{2,4})+$/

    const payload: AuthMutationPayload = { type: 'normal', ...extras }

    if (emailRegex.test(value)) {
      payload.email = value
    } else {
      payload.phone_number = value.replace(/^\+971/, '').replace(/\s+/g, '')
      payload.country_code = '+971'
    }

    return payload
  }

  const onResend = () => {
    authenticate(buildPayload(), {
      onSuccess: (response) => {
        if (!response.status) {
          showToast.error(response.message || 'Failed to resend code')
          return
        }
        setSecondsLeft(5 * 60)
      },
      onError: (error: AxiosError) => {
        const errorData = error?.response?.data as { message?: string }
        showToast.error(errorData?.message || 'Something went wrong')
      },
    })
  }

  const onSubmit = (data: { otp: string }) => {
    const payload = buildPayload({ otp: data.otp })
    authenticate(payload, {
      onSuccess: (response) => {
        if (!response.status) {
          showToast.error(response.message || 'Verification failed')
          return
        }

        setAuthData(response)

        getCoachBookings()
          .then((res) => {
            const coach = getCoachFromResponse(res)
            const route = getRedirectRouteForCoachState(coach)
            navigate(route, { replace: true })
          })
          .catch(() => {
            navigate(appRoutes.verifyUser, { replace: true })
          })
      },
      onError: (error: AxiosError) => {
        const errorData = error?.response?.data as { message?: string }
        showToast.error(errorData?.message || 'Something went wrong')
      },
    })
  }

  return (
    <div className="min-h-screen bg-white flex items-start sm:items-center justify-center p-5 pt-10 sm:p-4 font-inter">
      <div className="w-full max-w-[440px]">
        <div className="mb-6 sm:mb-10 text-left">
          <h1 className="fs-30 font-bold text-gray-900 leading-tight">{translation.ENTER_4_DIGIT_CODE}</h1>
          <div className="flex items-center justify-between w-full mt-4 text-gray-600 fs-15">
            <span>{emailOrPhone}</span>
            <button type="button" className="text-gray-900 font-bold underline hover:no-underline" onClick={() => navigate('/login', { state: { emailOrPhone } })}>
              {translation.CHANGE}
            </button>
          </div>
        </div>

        <div className="w-full">
          <FormProvider {...methods}>
            <form onSubmit={handleSubmit(onSubmit)} className="w-full flex flex-col items-center">
              <div className="mb-6 w-full">
                <FormField
                  name="otp"
                  type="otp"
                  validateRule={{ required: true }}
                  rules={{
                    validate: (value: string) => {
                      if (!/^\d{4}$/.test(value)) {
                        return 'Please enter a valid 4-digit code'
                      }
                      return true
                    },
                  }}
                  length={4}
                  className="w-full h-16 sm:h-20"
                />
              </div>

              <div className="text-center mb-6 sm:mb-10 w-full">
                <div className="flex items-center justify-center gap-2">
                  {secondsLeft > 0 ? (
                    <p className="text-gray-400 fs-14">
                      {translation.RESEND_IN} {resendLabel}
                    </p>
                  ) : (
                    <button
                      type="button"
                      className="text-gray-900 font-bold underline hover:no-underline disabled:opacity-40 disabled:cursor-not-allowed fs-14"
                      onClick={onResend}
                      disabled={isPending}
                    >
                      Resend
                    </button>
                  )}
                </div>
              </div>

              <Button
                variant="dark"
                className="w-full bg-black hover:bg-gray-800 text-white py-4 rounded-xl font-bold fs-16"
                title={translation.VERIFY_CODE}
                type="submit"
                isLoading={isPending}
                disabled={isPending}
              />
            </form>
          </FormProvider>
        </div>
      </div>
    </div>
  )
}

export default Verification
