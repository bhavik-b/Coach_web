export const SEND_OTP_QUERY_KEY = ['sendOtp']
export const VERIFY_OTP_QUERY_KEY = ['verifyOtp']
export const COACH_ACCESS_REQUEST_QUERY_KEY = ['coachAccessRequest']
export const AUTH_QUERY_KEY = ['auth']
export const CALENDLY_BOOKING_QUERY_KEY = ['calendlyBooking']
export const CALENDLY_BOOKING_BY_ID_QUERY_KEY = ['calendlyBookingById']
export const COACH_BOOKINGS_QUERY_KEY = ['coachBookings']
export const INVITE_LINK_STORE_QUERY_KEY = ['inviteLinkStore']
export const INVITE_BULK_CLIENTS_QUERY_KEY = ['inviteBulkClients']
export const GET_CLIENTS_QUERY_KEY = ['getClients']

export const ACCESS_TOKEN = 'accessToken'
export const COMMON_API_TIMEOUT = 60000
export const REVOKE_PATH = 'auth/revoke'
export const TRANSACTION_ERROR = 'Transaction error'
export const PAYMENT_TERMINAL_READ_CARD = 'payment/read-card'
export const PAYMENT_TERMINAL_SEND_CANCEL = 'payment/cancel'

export const data = [
  { id: 1, firstName: 'Caroline', lastName: 'Jensen', email: 'carolinejensen@zidant.com', phone: '+1 (821) 447-3782' },
  { id: 2, firstName: 'Celeste', lastName: 'Grant', email: 'celestegrant@polarax.com', phone: '+1 (838) 515-3408' },
  { id: 3, firstName: 'Tillman', lastName: 'Forbes', email: 'tillmanforbes@manglo.com', phone: '+1 (969) 496-2892' },
  { id: 4, firstName: 'Daisy', lastName: 'Whitley', email: 'daisywhitley@applideck.com', phone: '+1 (861) 564-2877' },
  { id: 5, firstName: 'Weber', lastName: 'Bowman', email: 'weberbowman@volax.com', phone: '+1 (962) 466-3483' },
  { id: 6, firstName: 'Buckley', lastName: 'Townsend', email: 'buckleytownsend@orbaxter.com', phone: '+1 (884) 595-2643' },
  { id: 7, firstName: 'Latoya', lastName: 'Bradshaw', email: 'latoyabradshaw@opportech.com', phone: '+1 (906) 474-3155' },
  { id: 8, firstName: 'Kate', lastName: 'Lindsay', email: 'katelindsay@gorganic.com', phone: '+1 (930) 546-2952' },
  { id: 9, firstName: 'Marva', lastName: 'Sandoval', email: 'marvasandoval@avit.com', phone: '+1 (927) 566-3600' },
  { id: 10, firstName: 'Decker', lastName: 'Russell', email: 'deckerrussell@quilch.com', phone: '+1 (846) 535-3283' },
]

export const MOCK_CLIENTS = [
  {
    id: '1',
    name: 'Maria Garcia',
    avatar: '/assets/images/user-profile.jpeg',
    score: 60,
    lastSynced: '30 min ago',
    goal: 'Fat Loss',
    sessionsLeft: 3,
    tags: [
      { label: 'Steps 20%', variant: 'danger' as const },
      { label: 'Carb > 20%', variant: 'success' as const },
      { label: 'Dropped 6 kgs', variant: 'success' as const },
      { label: 'Meals not logged', variant: 'danger' as const },
    ],
  },
  {
    id: '2',
    name: 'Maria Garcia',
    avatar: '/assets/images/user-profile.jpeg',
    score: 60,
    lastSynced: '30 min ago',
    goal: 'Fat Loss',
    sessionsLeft: 3,
    tags: [
      { label: 'Steps 20%', variant: 'danger' as const },
      { label: 'Carb > 20%', variant: 'success' as const },
      { label: 'Dropped 6 kgs', variant: 'success' as const },
      { label: 'Meals not logged', variant: 'danger' as const },
    ],
  },
  {
    id: '3',
    name: 'Maria Garcia',
    avatar: '/assets/images/user-profile.jpeg',
    score: 60,
    lastSynced: '30 min ago',
    goal: 'Fat Loss',
    sessionsLeft: 3,
    tags: [
      { label: 'Steps 20%', variant: 'danger' as const },
      { label: 'Carb > 20%', variant: 'success' as const },
      { label: 'Dropped 6 kgs', variant: 'success' as const },
      { label: 'Meals not logged', variant: 'danger' as const },
    ],
  },
]

export const recentSearches = [
  { id: 1, text: 'Maria Garcia' },
  { id: 2, text: 'Weight loss clients' },
]

export const quickFilters = ['Needs Attention', 'High Risk', 'New Leads', 'Inactive']

export const suggestedClients = [
  { id: 1, name: 'Maria Garcia', image: 'https://i.pravatar.cc/150?u=12', programTag: 'Fat loss', statusMessage: 'Active today', statusColor: 'green' as const },
  { id: 2, name: 'John Doe', image: 'https://i.pravatar.cc/150?u=15', programTag: 'Muscle gain', statusMessage: 'Inactive 2 days', statusColor: 'red' as const },
  { id: 3, name: 'Sarah Smith', image: 'https://i.pravatar.cc/150?u=22', programTag: 'Maintenance', statusMessage: 'Active 1h ago', statusColor: 'green' as const },
]

export const mockNudgesData = [
  {
    id: 'nudge-1',
    text: "Hey Maria! Noticed you're a bit behind on steps today. Try to fit in a quick 15-minute walk this evening!",
  },
  {
    id: 'nudge-2',
    text: 'Friendly reminder to log your meals! It helps us stay on track with your fat loss goal.',
  },
  {
    id: 'nudge-3',
    text: "You're doing great, just a gentle push to keep up the momentum for this week's plan.",
  },
]
