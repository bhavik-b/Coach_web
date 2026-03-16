export interface SendOtpPayload {
  identifier?: string
}

export interface VerifyOtpPayload {
  phone?: string
  otp?: string
  type?: 'customer'
  identifier?: string
}

export type AuthType = 'normal' | 'google_web' | 'google_mobile'

export interface AuthPayload {
  type: AuthType
  email: string
  phone_number: string
  country_code: string
  otp: string
  token: string
}

export interface AuthMutationPayload {
  type: 'normal' | 'google_web'
  email?: string
  phone_number?: string
  country_code?: string
  otp?: string
  token?: string
}

export interface AuthMutationResponse {
  status: boolean
  message: string
  token: string
  show_otp: boolean
  email?: string
  show_calendly?: boolean
}

export type PartialAuthPayload = Partial<AuthPayload>
