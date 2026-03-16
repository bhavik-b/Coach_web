import { Button } from '@/components/core/Button/Button'
import InformationCard from '@/components/core/Cards/InformationCard'
import { useCoachBookings } from '@/lib/hooks/useCoachBookings.hook'
import { appRoutes } from '@/lib/utils/routes'
import { translation } from '@/lib/utils/translations'
import { Info, ShieldAlert } from 'lucide-react'
import { Navigate } from 'react-router-dom'

const CoachStatus = () => {
  const { getRedirectRoute, isLoading: isBookingsLoading } = useCoachBookings()

  if (!isBookingsLoading && getRedirectRoute() !== appRoutes.coachStatus) {
    return <Navigate to={getRedirectRoute()} replace />
  }

  return (
    <div className="flex items-center justify-center min-h-screen p-4" style={{ background: 'linear-gradient(0deg, #F6F7F6, #F6F7F6), linear-gradient(0deg, #E9ECEB, #E9ECEB)' }}>
      <div className="bg-white p-8 md:p-12 rounded-2xl w-full max-w-[560px] text-center" style={{ boxShadow: '0px 2px 4px -1px #00000008, 0px 4px 6px -1px #0000000D' }}>
        <div className="flex justify-center mb-8">
          <div className="w-16 h-16 bg-red-50 rounded-full flex items-center justify-center">
            <ShieldAlert className="w-8 h-8 text-red-500" />
          </div>
        </div>

        <h1 className="fs-32 font-bold text-gray-900 mb-4">{translation.APPLICATION_NOT_APPROVED}</h1>
        <p className="fs-16 font-normal text-icon-secondary-disabled mb-10 leading-6 px-4">{translation.APPLICATION_NOT_APPROVED_DESC}</p>

        <InformationCard icon={<Info className="w-5 h-5 text-gray-400" />} title={translation.WHY_WAS_I_NOT_APPROVED} description={translation.WHY_NOT_APPROVED_DESC} className="mb-10" />

        <div className="flex flex-col sm:flex-row gap-4">
          <Button variant="light" className="flex-1 py-3 font-semibold fs-15 border border-gray-200" title={translation.READ_OUR_GUIDELINES} />
          <Button variant="dark" className="flex-1 py-3 font-semibold fs-15" title={translation.CONTACT_SUPPORT} />
        </div>
      </div>
    </div>
  )
}

export default CoachStatus
