import { Button } from '@/components/core/Button/Button'
import { useGetCoachProfileQuery } from '@/lib/hooks/queries/useGetCoachProfileQuery'
import { useThemeConfigStore } from '@/lib/hooks/useThemeConfig'
import { ACCESS_TOKEN } from '@/lib/utils/constant'
import { getInitials } from '@/lib/utils/functions'
import { appRoutes } from '@/lib/utils/routes'
import Cookies from 'js-cookie'
import { LogOut } from 'lucide-react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import IconBellBing from '../../assets/Icon/IconBellBing'
import IconMenu from '../../assets/Icon/IconMenu'
import CoinIcon from '../../assets/svg/coin.svg'
import { toggleSidebar } from '../../store/themeConfigSlice'
import AttendanceModal from './AttendanceModal'

const Header = () => {
  const themeConfig = useThemeConfigStore()
  const [isAttendanceModalOpen, setIsAttendanceModalOpen] = useState(false)
  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false)
  const navigate = useNavigate()
  const { data: profile } = useGetCoachProfileQuery()
  const coachData = profile?.data
  const coachName = coachData?.first_name ? `${coachData.first_name} ${coachData.last_name || ''}`.trim() : 'Coach'

  const handleLogout = () => {
    Cookies.remove(ACCESS_TOKEN)
    navigate(appRoutes.login)
  }

  return (
    <header className={`z-40 ${themeConfig.semidark && themeConfig.menu === 'horizontal' ? 'dark' : ''}`}>
      <div>
        <div className="relative bg-[#F9FAFB] flex w-full items-center px-5 py-3 dark:bg-black border-b border-gray-100">
          <div className="horizontal-logo flex items-center ltr:mr-2 rtl:ml-2 lg:hidden">
            <button
              type="button"
              className="collapse-icon flex-none dark:text-[#d0d2d6] hover:text-primary dark:hover:text-primary flex p-2 rounded-full bg-white-light/40 dark:bg-dark/40 hover:bg-white-light/90 dark:hover:bg-dark/60"
              onClick={() => {
                toggleSidebar()
              }}
            >
              <IconMenu className="w-5 h-5" />
            </button>
          </div>

          <div className="flex flex-col ml-0 lg:ml-2">
            <span className="text-fs-size-13 sm:text-sm text-[#889abb] font-medium leading-none mb-1">Good Morning,</span>
            <h1 className="text-lg sm:text-[22px] font-bold text-[#111624] leading-none">{coachName}</h1>
          </div>

          <div className="flex items-center space-x-3 sm:space-x-4 rtl:space-x-reverse ltr:ml-auto rtl:mr-auto">
            <Button
              title="Attendance"
              onClick={() => setIsAttendanceModalOpen(true)}
              className="bg-[#111624] text-white px-5 py-2.5 rounded-full text-fs-size-13 font-medium hover:bg-gray-800 transition-colors shadow-sm hidden sm:block opacity-50 pointer-events-none"
            />

            <Button
              variant="light"
              outline
              className="rounded-full px-3 sm:px-4 py-1.5 sm:py-2 text-sm font-bold text-[#111624] shadow-sm gap-2 border-gray-200 bg-white hover:bg-gray-50 opacity-50 pointer-events-none"
              startIcon={<img src={CoinIcon} alt="coin" className="w-4-5 h-4-5" />}
            >
             --
            </Button>

            <button className="relative w-10 h-10 border border-gray-200 bg-white rounded-full flex items-center justify-center hover:bg-gray-50 transition-colors shadow-sm text-[#111624] opacity-50 pointer-events-none">
              <IconBellBing />
              <span className="absolute top-[8px] right-[8px] flex w-[8px] h-[8px]">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-danger opacity-75"></span>
                <span className="relative inline-flex rounded-full w-[8px] h-[8px] bg-danger border-[1.5px] border-white"></span>
              </span>
            </button>

            <div className="relative">
              <div
                className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-primary flex items-center justify-center text-white font-bold text-sm sm:text-base shadow-sm shrink-0 cursor-pointer"
                onClick={() => setIsProfileMenuOpen(!isProfileMenuOpen)}
              >
                {getInitials(coachName)}
              </div>

              {!!isProfileMenuOpen && (
                <>
                  <div className="fixed inset-0 z-10" onClick={() => setIsProfileMenuOpen(false)}></div>
                  <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-[#1b2e4b] rounded-lg shadow-lg py-1 z-20 border border-gray-100 dark:border-gray-700">
                    <div className="px-4 py-3 border-b border-gray-100 dark:border-gray-700">
                      <p className="text-sm font-semibold text-gray-900 dark:text-white truncate">{coachName}</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400 truncate">{coachData?.email || 'coach@digiflux.io'}</p>
                    </div>
                    <button
                      onClick={handleLogout}
                      className="w-full text-left px-4 py-2 text-sm hover:bg-gray-100 dark:hover:bg-gray-800 flex items-center gap-2 transition-colors text-danger font-medium cursor-pointer"
                    >
                      <LogOut className="w-4 h-4" />
                      Logout
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
      <AttendanceModal open={isAttendanceModalOpen} onClose={() => setIsAttendanceModalOpen(false)} />
    </header>
  )
}

export default Header
