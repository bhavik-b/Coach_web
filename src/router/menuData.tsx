import IconMenuInvoice from '@/assets/Icon/Menu/IconMenuInvoice'
import IconMenuUsers from '@/assets/Icon/Menu/IconMenuUsers'
import { Section } from '@/types/menu.types'
import IconMenuApps from '../assets/Icon/Menu/IconMenuApps'
import IconMenuTodo from '../assets/Icon/Menu/IconMenuTodo'

export const MENU_DATA: Section[] = [
  {
    // label: 'apps',
    icon: IconMenuApps,
    items: [
      { id: 'chat', label: 'Clients', icon: IconMenuUsers, path: '/' },
      { id: 'earnings', label: 'Earnings', icon: IconMenuInvoice, path: '/earnings' },
      { id: 'attendance', label: 'Attendance', icon: IconMenuTodo, path: '/apps/todolist' },
    ],
  },
]
