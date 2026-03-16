export type ClientTab = 'Client' | 'Lead'
export type SessionMode = 'Online' | 'Physical' | ''

/** Single form data type for Add Client form (Client + Lead, all session fields optional by context) */
export interface AddClientFormData {
  type?: ClientTab
  name?: string
  phone_number?: string
  country_code?: string
  mode?: SessionMode
  number_of_month?: string
  start_date?: string
  total_sessions?: string
  sessions_left?: string
  sex?: string
  birth_date?: string
  height?: string
  height_unit?: string
  weight?: string
  weight_unit?: string
  daily_activity?: string
  primary_goal?: string
  chronic_condition?: string
}

export interface AddClientModalProps {
  onClose: () => void
}

export interface InviteLinkResponse {
  status: boolean
  message: string
  code: number
  data: {
    invite: {
      inviter_id: string
      inviter_model: string
      invitee_id: string
      invitee_model: string
      type: string
      mode: string
      reward_receiver_id: string
      reward_model: string
      referral_code: string
      referral_id: string
      reward_status: string
      subscription?: {
        number_of_month: number
        start_date: string
      }
      session_package?: {
        total_sessions: number
        sessions_left: number
      }
      status: string
      _id: string
      createdAt: string
      updatedAt: string
      __v: number
    }
    onboardingResult?: {
      nutrients: {
        target_calories: number
        protein: number
        carb: number
        fat: number
        type: string
        goal: string
        water_intake_liters: number
        steps: number
        active_calorie_burn: number
      }
    }
  }[]
}

export interface ClientItem {
  type: string
  phone_number: string
  country_code: string
  mode: string
  total_sessions: number | string
  sessions_left: number | string
  number_of_month: number | string
  start_date: string
  name: string
  sessions_required?: boolean
}

export interface InviteBulkClientsPayload {
  items: ClientItem[]
}

export interface InvitedClient {
  _id: string
  inviter_id: string
  inviter_model: string
  invitee_id: string
  invitee_model: string
  type: string
  mode: string
  reward_receiver_id: string
  reward_model: string
  referral_code: string
  referral_id: string
  reward_status: string
  session_package?: {
    total_sessions: number
    sessions_left: number
  }
  subscription?: {
    number_of_month: number
    start_date: string
  }
  name?: string
  avatar?: string
  status: string
  createdAt: string
  updatedAt: string
  __v: number
  invitee?: {
    _id: string
    phone_number: string
    country_code: string
    first_name?: string
    last_name?: string
  }
}

export interface InvitedClientsResponse {
  status: boolean
  message: string
  code: number
  data: {
    list: InvitedClient[]
    totalItems: number
    currentPage: number
    totalPages: number
  }
}

export interface InviteCustomerSmsPayload {
  phone_numbers: string[]
  country_code: string
}

export interface UpdateClientPayload {
  inviter_id?: string
  invitee_id?: string
  type?: string
  referral_id?: string
  phone_number?: string
  country_code?: string
  referral_code?: string
  status?: string
  name?: string
  sex?: string
  birth_date?: string
  height?: number
  height_unit?: string
  weight?: number
  weight_unit?: string
  daily_activity?: string
  primary_goal?: string
  chronic_condition?: string
  enabled?: boolean
  mode?: string
  total_sessions?: number
  sessions_left?: number
  number_of_month?: number
  start_date?: string
}