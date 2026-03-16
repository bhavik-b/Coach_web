import { Button } from '@/components/core/Button/Button'
import EarningStepCard from '@/components/core/Cards/EarningStepCard'
import { translation } from '@/lib/utils/translations'
import { UserPlus } from 'lucide-react'

export const EarningsEmptyState = () => {
  return (
    <div className="px-1 py-10 bg-[#F9FAFB] min-h-screen">
      <div className="flex justify-between items-center mb-10 sticky top-[-40px] z-10 bg-[#F9FAFB] py-6 px-4 -mx-4">
        <h2 className="fs-32 font-bold text-gray-900 leading-tight">Earnings</h2>
      </div>

      <div className="flex flex-col md:flex-row gap-10">
        {/* Main Content */}
        <div className="md:w-[62%] space-y-6">
          {/* Total Earnings Card */}
          <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm relative h-[240px] flex flex-col justify-between">
            <div className="flex justify-between items-start">
              <h3 className="fs-18 font-bold text-[#4B5563]">{translation.TOTAL_EARNINGS}</h3>
              <div className="fs-14 font-medium text-[#9CA3AF]">0 credit = 0 AED</div>
            </div>

            <div className="flex flex-col gap-4">
              <div className="flex items-baseline gap-2">
                <span className="fs-56 font-bold text-gray-900 leading-none">0</span>
                <span className="fs-16 font-bold text-[#9CA3AF] leading-none">Credits</span>
              </div>

              <div className="flex">
                <div className="bg-[#F3F4F6] px-4 py-2 rounded-lg fs-14 font-bold text-gray-900 border border-gray-200">= 0 AED</div>
              </div>
            </div>
          </div>

          {/* Empty State Card */}
          <div className="bg-white p-12 rounded-2xl border border-gray-100 shadow-sm flex flex-col items-center justify-center text-center min-h-[380px]">
            <h3 className="fs-24 font-bold text-gray-900 mb-4">{translation.NO_EARNINGS_YET}</h3>
            <p className="fs-16 font-medium text-[#6B7280] leading-normal max-w-[420px] mb-8">{translation.NO_EARNINGS_DESC}</p>
            <Button
              variant="dark"
              className="bg-text-primary-hover text-white px-8 py-3.5 font-bold fs-16 rounded-xl flex items-center gap-3 hover:bg-black transition-all"
              title={translation.INVITE_YOUR_FIRST_CLIENT}
              endIcon={<UserPlus className="w-5 h-5" />}
            />
          </div>
        </div>

        {/* Sidebar */}
        <div className="md:w-[38%]">
          <h3 className="fs-22 font-bold text-gray-900 mb-6">{translation.HOW_TO_START_EARNING}</h3>

          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
            <div className="divide-y divide-gray-100">
              <div className="p-8">
                <EarningStepCard stepNumber={1} title={translation.INVITE_CLIENTS_TITLE} description={translation.INVITE_CLIENTS_DESC} />
              </div>
              <div className="p-8">
                <EarningStepCard stepNumber={2} title={translation.CLIENTS_SUBSCRIBE_TITLE} description={translation.CLIENTS_SUBSCRIBE_DESC} />
              </div>
              <div className="p-8">
                <EarningStepCard stepNumber={3} title={translation.REDEEM_WITHDRAW_TITLE} description={translation.REDEEM_WITHDRAW_DESC} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
