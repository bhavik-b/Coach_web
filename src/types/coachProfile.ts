export interface CoachProfile {
  _id: string
  email: string
  first_name?: string
  last_name?: string
  is_verified: boolean
  is_request_access: boolean
  is_booking_confirmed: boolean
  createdAt: string
  updatedAt: string
  __v: number
  referral_code: string
}

export interface CoachProfileResponse {
  status: boolean
  message: string
  code: number
  data: CoachProfile
}
