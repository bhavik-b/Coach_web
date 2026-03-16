import loginImage from '@/assets/svg/login.svg'
import { Button } from '@/components/core/Button/Button'
import { FormField } from '@/components/crud/commonHelper/formValidation/FormField'
import SplitLayout from '@/components/layouts/SplitLayout'
import OneStepCloser from '@/components/onBoarding/right-sections/OneStepCloser'
import { getCoachFromResponse, getRedirectRouteForCoachState } from '@/lib/contexts/CoachBookingsContext.utils'
import { useAuthMutation } from '@/lib/hooks/mutations/useAuthMutation'
import { getCoachBookings } from '@/lib/utils/apis'
import { setAuthData, setInitialStorageState } from '@/lib/utils/functions'
import { appRoutes } from '@/lib/utils/routes'
import { showToast } from '@/lib/utils/toast'
import { translation } from '@/lib/utils/translations'
import { AuthMutationPayload } from '@/types/sendOtp.types'
import { useGoogleLogin } from '@react-oauth/google'
import { ArrowRight, User } from 'lucide-react'
import { FormProvider, useForm } from 'react-hook-form'
import { useLocation, useNavigate } from 'react-router-dom'

const LoginBoxed = () => {
  const location = useLocation()
  const navigate = useNavigate()
  const { emailOrPhone = '' } = location.state || {}
  const methods = useForm<{ emailOrPhone: string }>({
    defaultValues: {
      emailOrPhone: emailOrPhone,
    },
  })
  const { mutate: authenticate, isPending } = useAuthMutation()

  const onSubmit = (data: { emailOrPhone: string }) => {
    setInitialStorageState()
    const value = data.emailOrPhone.trim()
    const emailRegex = /^([a-zA-Z0-9_+.@-])+@(([a-zA-Z0-9-])+\.)+([a-zA-Z0-9]{2,4})+$/

    const payload: AuthMutationPayload = { type: 'normal' }

    if (emailRegex.test(value)) {
      payload.email = value
    } else {
      payload.phone_number = value.replace(/^\+971/, '').replace(/\s+/g, '') // Basic cleaning for UAE numbers as per example
      payload.country_code = '+971'
    }

    authenticate(payload, {
      onSuccess: (response) => {
        if (response.status) {
          navigate(appRoutes.accountVerification, { state: { emailOrPhone: value }, replace: true })
        }
      },
    })
  }

  const googleLogin = useGoogleLogin({
    onSuccess: (tokenResponse) => {
      console.log('check55',tokenResponse);
      
      setInitialStorageState()
      const payload: AuthMutationPayload = {
        type: 'google_web',
        token: tokenResponse.access_token,
      }

      authenticate(payload, {
        onSuccess: (response) => {
          if (response.status) {
            setAuthData(response)

            // Bypass OTP screen after google login
            getCoachBookings()
              .then((res) => {
                const coach = getCoachFromResponse(res)
                const route = getRedirectRouteForCoachState(coach)
                navigate(route, { replace: true })
              })
              .catch(() => {
                navigate(appRoutes.verifyUser, { replace: true })
              })
          } else {
            showToast.error(response.message || 'Verification failed')
          }
        },
        onError: () => {
          showToast.error('Google sign in failed')
        },
      })
    },
    onError: () => {
      showToast.error('Google login failed')
    },
  })

  return (
    <SplitLayout image={loginImage} className="bg-white" rightSection={<OneStepCloser />} showImageOnMobile={true} showLogo={false}>
      <div className="w-full h-full flex flex-col justify-start sm:justify-center pt-2 pb-5 px-5 sm:py-[64px] sm:px-[48px]">
        <div className="w-full max-w-[480px] mx-auto">
          <div className="mb-6 sm:mb-12">
            <h1 className="fs-36 font-bold">{translation.GET_STARTED}</h1>
            <p className="text-icon-secondary-disabled font-normal fs-14 max-w-[480px] mt-3">{translation?.LOGIN_DESCRIPTION}</p>
          </div>

          <FormProvider {...methods}>
            <form onSubmit={methods.handleSubmit(onSubmit)}>
              <div>
                <FormField
                  name="emailOrPhone"
                  type="text"
                  placeholder="name@example.com or +1 555 000 0000"
                  startIcon={<User className="w-5 h-5 text-gray-400" />}
                  className="w-full"
                  validateRule={{
                    required: true,
                  }}
                  rules={{
                    validate: (value: string) => {
                      const emailRegex = /^([a-zA-Z0-9_+.@-])+@(([a-zA-Z0-9-])+\.)+([a-zA-Z0-9]{2,4})+$/
                      const phoneRegex = /^\+?[0-9\s-]{10,15}$/
                      if (emailRegex.test(value)) return true
                      if (phoneRegex.test(value)) return true
                      return 'Please enter a valid email or phone number'
                    },
                  }}
                />
              </div>

              <Button
                className="w-full bg-black hover:bg-gray-800 text-white flex items-center justify-center gap-2 py-2.5 rounded-lg mt-4 mb-2"
                endIcon={<ArrowRight className="w-4 h-4" />}
                title={translation.CONTINUE_WITH_OTP}
                isLoading={isPending}
                disabled={isPending}
              />
            </form>
          </FormProvider>

          <div className="relative my-6 sm:my-12">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-200"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-2 bg-white text-gray-500">{translation.OR_CONTINUE_WITH}</span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-4 mt-8 sm:mt-12">
            <Button
              type="button"
              variant="social-google"
              className="w-full sm:flex-1 transition-all active:scale-[0.98] py-2.5"
              startIcon={<img src="https://www.svgrepo.com/show/475656/google-color.svg" alt="Google" className="w-5 h-5" />}
              title={translation.CONTINUE_WITH_GOOGLE}
              onClick={() => googleLogin()}
              disabled={isPending}
            />
            <Button
              type="button"
              variant="social-apple"
              className="w-full sm:flex-1 transition-all active:scale-[0.98] py-2.5"
              startIcon={<img src="https://www.svgrepo.com/show/511330/apple-173.svg" alt="Apple" className="w-5 h-5 invert" />}
              title={translation.CONTINUE_WITH_APPLE}
            />
          </div>

          <div className="mt-8 sm:mt-12 text-center text-gray-400">
            <p className="fs-14 leading-relaxed font-normal">
              {translation.BY_CONTINUING_AGREE} <span className="text-gray-900 font-semibold cursor-pointer hover:underline">{translation.TERMS_OF_SERVICE}</span> {translation.AND}{' '}
              <span className="text-gray-900 font-semibold cursor-pointer hover:underline">{translation.PRIVACY_POLICY}</span>.
            </p>
          </div>
        </div>
      </div>
    </SplitLayout>
  )
}

export default LoginBoxed
