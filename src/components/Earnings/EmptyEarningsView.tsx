import { Button } from '@/components/core/Button/Button'
import EarningStepCard from '@/components/core/Cards/EarningStepCard'
import { translation } from '@/lib/utils/translations'
import { UserPlus } from 'lucide-react'
import EarningsHeader from './EarningsHeader'

const EmptyEarningsView = () => {
  return (
    <div className="p-8 bg-white min-h-screen">
      <EarningsHeader />

      <div className="flex flex-col md:flex-row gap-8">
        {/* Main Content */}
        <div className="md:w-[65%] space-y-6">
          {/* Total Earnings Card */}
          <div className="bg-white p-10 rounded-2xl border border-[#E2E8F0] shadow-sm relative h-[260px] flex flex-col justify-between">
            <div className="flex justify-between items-start">
              <h3 className="fs-18 font-bold text-gray-400 uppercase tracking-tight">Total Earnings (This Month)</h3>
              <div className="fs-14 font-medium text-gray-400">10 credit = 1 AED</div>
            </div>

            <div className="flex items-baseline gap-3">
              <span className="fs-64 font-bold text-gray-900 leading-none">0</span>
              <span className="fs-24 font-normal text-gray-400 leading-none">Credits</span>
            </div>

            <div className="flex">
              <div className="bg-[#F1F5F9] px-4 py-2 rounded-lg fs-14 font-bold text-gray-900 border border-[#CBD5E1]">= 0.00 AED</div>
            </div>
          </div>

          {/* Empty State Card */}
          <div className="bg-white p-16 rounded-2xl border border-[#E2E8F0] shadow-sm flex flex-col items-center justify-center text-center min-h-[420px]">
            <h3 className="fs-24 font-bold text-gray-900 mb-4">{translation.NO_EARNINGS_YET}</h3>
            <p className="fs-16 font-normal text-gray-400 leading-7 max-w-[440px] mb-10">{translation.NO_EARNINGS_DESC}</p>
            <Button
              variant="dark"
              className="bg-black text-white px-8 py-4 font-bold fs-16 rounded-xl flex items-center gap-3 hover:bg-gray-800 transition-all"
              title={translation.INVITE_YOUR_FIRST_CLIENT}
              endIcon={<UserPlus className="w-5 h-5" />}
            />
          </div>
        </div>

        {/* Sidebar */}
        <div className="md:w-[35%]">
          <h3 className="fs-20 font-bold text-gray-900 mb-6">{translation.HOW_TO_START_EARNING}</h3>

          <div className="bg-white rounded-2xl border border-[#E2E8F0] shadow-sm overflow-hidden">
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

export default EmptyEarningsView
