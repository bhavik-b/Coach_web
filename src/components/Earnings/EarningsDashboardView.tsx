import SummaryCard from '@/components/core/Cards/SummaryCard'
import TransactionItem from '@/components/Lists/TransactionItem'
import { ArrowDownToLine, Info, Send, ShoppingBag, ShoppingCart, Users, Utensils } from 'lucide-react'
import { ConversionBadge } from '../core/Badge/ConversionBadge'
import EarningsHeader from './EarningsHeader'

interface EarningsDashboardViewProps {
  totalCredits: number
}

const EarningsDashboardView = ({ totalCredits }: EarningsDashboardViewProps) => {
  return (
    <div className="p-8 bg-white min-h-screen">
      <EarningsHeader />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Main Content (Left 8 columns) */}
        <div className="lg:col-span-8 space-y-10">
          {/* Total Earnings Card */}
          <div className="flex flex-col md:flex-row justify-between items-start gap-8 bg-[#F8FAFC]/30 p-2 rounded-2xl">
            <div className="space-y-6 flex-1 py-4 px-2">
              <div className="space-y-1">
                <h3 className="fs-18 font-bold text-gray-900">Total Earnings (This Month)</h3>
                <span className="fs-14 font-medium text-gray-400 italic">10 credit = 1 AED</span>
              </div>

              <div className="flex items-center gap-5 mt-8">
                <span className="fs-64 font-bold text-gray-900 leading-none">{totalCredits}</span>
                <span className="fs-24 font-bold text-gray-900/40 uppercase tracking-tight self-end pb-1">Credits</span>
                <ConversionBadge amount={totalCredits / 10} className="ml-4 px-5 py-2.5 fs-16 border-[#CBD5E1]/50 shadow-sm" />
              </div>
            </div>

            <div className="flex gap-4 self-center md:self-start">
              <button className="flex flex-col items-center justify-center p-6 space-y-4 bg-[#F8FAFC] border border-[#E2E8F0] rounded-2xl w-36 aspect-square hover:bg-white hover:shadow-md transition-all group">
                <div className="w-14 h-14 rounded-xl bg-white flex items-center justify-center shadow-sm border border-[#E2E8F0] group-hover:border-[#CBD5E1]">
                  <ShoppingBag className="w-7 h-7 text-gray-900" />
                </div>
                <span className="fs-15 font-bold text-gray-900">Redeem</span>
              </button>
              <button className="flex flex-col items-center justify-center p-6 space-y-4 bg-[#F8FAFC] border border-[#E2E8F0] rounded-2xl w-36 aspect-square hover:bg-white hover:shadow-md transition-all group">
                <div className="w-14 h-14 rounded-xl bg-white flex items-center justify-center shadow-sm border border-[#E2E8F0] group-hover:border-[#CBD5E1]">
                  <ArrowDownToLine className="w-7 h-7 text-gray-900" />
                </div>
                <span className="fs-15 font-bold text-gray-900">Withdraw</span>
              </button>
              <button className="flex flex-col items-center justify-center p-6 space-y-4 bg-[#F8FAFC] border border-[#E2E8F0] rounded-2xl w-36 aspect-square hover:bg-white hover:shadow-md transition-all group">
                <div className="w-14 h-14 rounded-xl bg-white flex items-center justify-center shadow-sm border border-[#E2E8F0] group-hover:border-[#CBD5E1]">
                  <Send className="w-7 h-7 text-gray-900" />
                </div>
                <span className="fs-15 font-bold text-gray-900 text-center leading-tight">Transfer to client</span>
              </button>
            </div>
          </div>

          <div className="border-t border-gray-100 pt-10 grid grid-cols-1 gap-8">
            {/* Tier Progress Card */}
            <div className="bg-white p-8 rounded-2xl border border-[#E2E8F0] shadow-sm">
              <div className="flex justify-between items-start mb-8">
                <div className="flex gap-5 items-center">
                  <div className="w-14 h-14 rounded-full bg-[#FEF9C3] flex items-center justify-center border border-[#FDE047] shadow-sm">
                    <span className="text-3xl">🏅</span>
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="fs-22 font-bold text-gray-900">Gold Tier</h3>
                      <div className="p-0.5 rounded-full border border-gray-300">
                        <Info className="w-3 h-3 text-gray-400 cursor-pointer" />
                      </div>
                    </div>
                    <p className="fs-15 font-bold text-gray-400 mt-0.5">50% Encashment Limit</p>
                  </div>
                </div>
                <div className="bg-[#F1F5F9] px-5 py-3 rounded-xl border border-[#E2E8F0]">
                  <span className="fs-15 font-bold text-gray-900">Molt credit: 32k</span>
                </div>
              </div>

              <div className="space-y-6">
                <div className="w-full bg-gray-100 h-2.5 rounded-full overflow-hidden">
                  <div className="bg-[#15803D] h-full w-[60%] rounded-full shadow-[0_0_8px_rgba(21,128,61,0.3)]"></div>
                </div>
                <p className="fs-15 font-bold text-gray-400 leading-relaxed max-w-[420px]">24K more to reach Platinum (80% limit)</p>
              </div>
            </div>

            {/* Recent Transactions */}
            <div className="bg-[#F8FAFC]/50 p-8 rounded-2xl border border-[#E2E8F0] shadow-sm">
              <h3 className="fs-22 font-bold text-gray-900 mb-8 px-2">Recent transactions</h3>

              <div className="flex gap-3 mb-10 overflow-x-auto pb-1 scrollbar-hide px-2">
                <button className="bg-white px-7 py-3 rounded-lg fs-14 font-extrabold text-gray-900 border border-gray-900 shadow-sm whitespace-nowrap">All History</button>
                <button className="bg-white px-7 py-3 rounded-lg fs-14 font-bold text-gray-400 border border-[#E2E8F0] whitespace-nowrap hover:bg-[#F1F5F9] hover:text-gray-600 transition-all">
                  Referrals
                </button>
                <button className="bg-white px-7 py-3 rounded-lg fs-14 font-bold text-gray-400 border border-[#E2E8F0] whitespace-nowrap hover:bg-[#F1F5F9] hover:text-gray-600 transition-all">
                  Molt Meals
                </button>
                <button className="bg-white px-7 py-3 rounded-lg fs-14 font-bold text-gray-400 border border-[#E2E8F0] whitespace-nowrap hover:bg-[#F1F5F9] hover:text-gray-600 transition-all">
                  Self
                </button>
              </div>

              <div className="space-y-1 bg-white p-4 rounded-xl shadow-sm border border-[#E2E8F0]">
                <TransactionItem title="Referral bonus" date="Feb 18, 2026" credits={500} amount={50} />
                <TransactionItem title="Meal referral" date="Feb 15, 2026" credits={500} amount={50} />
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar (Right 4 columns) */}
        <div className="lg:col-span-4 space-y-8">
          <h3 className="fs-24 font-bold text-gray-900 ml-1">Summary</h3>
          <div className="space-y-6">
            <SummaryCard icon={<Users className="w-6 h-6" />} title="Referral" credits={850} amount={45} />
            <SummaryCard icon={<Utensils className="w-6 h-6" />} title="Molt meals" credits={850} amount={45} />
            <SummaryCard icon={<ShoppingCart className="w-6 h-6" />} title="Self purchase" credits={850} amount={45} />
          </div>
        </div>
      </div>
    </div>
  )
}

export default EarningsDashboardView
