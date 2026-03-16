import { Button } from '@/components/core/Button/Button'
import { ManageAccountsModal } from '@/components/core/PopupModal/ManageAccountsModal'
import { RedeemModal } from '@/components/core/PopupModal/RedeemModal'
import { RequestDetailsModal } from '@/components/core/PopupModal/RequestDetailsModal'
import { TierLimitsModal } from '@/components/core/PopupModal/TierLimitsModal'
import { Transaction, TransactionDetailModal } from '@/components/core/PopupModal/TransactionDetailModal'
import { WithdrawModal } from '@/components/core/PopupModal/WithdrawModal'
import UnderlineTabs from '@/components/core/Tabs/UnderlineTabs'
import TransactionItem from '@/components/Lists/TransactionItem'
import { translation } from '@/lib/utils/translations'
import { ArrowDownToLine, Download, Send, ShoppingBag, ShoppingCart, Users, Utensils } from 'lucide-react'
import React, { useState } from 'react'
import EarningsBreakdownCard from './EarningsBreakdownCard'
import QuickActionCard from './QuickActionCard'
import TierProgressCard from './TierProgressCard'
import TotalEarningsCard from './TotalEarningsCard'

export const EarningsSummary: React.FC<{ totalCredits: number }> = ({ totalCredits }) => {
  const [selectedTransaction, setSelectedTransaction] = useState<Transaction | null>(null)
  const [showRedeemModal, setShowRedeemModal] = useState(false)
  const [showWithdrawModal, setShowWithdrawModal] = useState(false)
  const [showRequestDetailsModal, setShowRequestDetailsModal] = useState(false)
  const [showTierLimitsModal, setShowTierLimitsModal] = useState(false)
  const [showManageAccountsModal, setShowManageAccountsModal] = useState(false)
  const [activeTab, setActiveTab] = useState('all')

  const transactionTabs = [
    { id: 'all', label: translation?.ALL_HISTORY || 'All History' },
    { id: 'referrals', label: translation?.REFERRALS || 'Referrals' },
    { id: 'meals', label: translation?.MOLT_MEALS || 'Molt Meals' },
    { id: 'self', label: translation?.SELF_PURCHASE || 'Self Purchase' },
  ]

  return (
    <div className="py-2 bg-[#F8FAFC] min-h-screen">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 sm:mb-8 sticky top-[-8px] z-10 bg-[#F8FAFC] py-4 sm:py-5 px-4 sm:px-6 -mx-4 sm:-mx-6 gap-4">
        <h2 className="fs-20 sm:fs-24 font-semibold text-gray-900">Total earning</h2>
        <Button
          variant="light"
          title={translation?.DOWNLOAD_REPORT}
          outline
          startIcon={<Download className="w-4 h-4 text-gray-600" />}
          className="rounded-lg border border-[#E2E8F0] shadow-sm font-bold w-full sm:w-auto"
        />
      </div>

      <div className="space-y-8">
        {/* Top Cards Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <TotalEarningsCard totalCredits={totalCredits} />

          {/* Tier progress Card */}
          <TierProgressCard
            currentTier={translation?.GOLD_TIER}
            limitDescription="50% Encashment Limit"
            moltCredits="32k"
            progressPercent={60}
            nextTierInfo="24K more to reach Platinum (80% limit)"
            onClick={() => setShowTierLimitsModal(true)}
          />
        </div>

        {/* Quick Actions Section */}
        <section className="space-y-4">
          <h3 className="fs-20 font-bold text-gray-900">{translation?.QUICK_ACTIONS}</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <QuickActionCard icon={<ShoppingBag className="w-7 h-7" />} label={translation?.REDEEM} onClick={() => setShowRedeemModal(true)} />
            <QuickActionCard icon={<ArrowDownToLine className="w-7 h-7" />} label={translation?.WITHDRAW} onClick={() => setShowWithdrawModal(true)} />
            <QuickActionCard icon={<Send className="w-7 h-7" />} label={translation?.TRANSFER_TO_CLIENT} onClick={() => {}} />
          </div>
        </section>

        {/* Earnings Breakdown Section */}
        <section className="space-y-4">
          <h3 className="fs-20 font-bold text-gray-900">{translation?.EARNINGS_BREAKDOWN}</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <EarningsBreakdownCard icon={<Users className="w-5 h-5" />} title={translation?.REFERRALS} credits={850} amount={45.0} />
            <EarningsBreakdownCard icon={<Utensils className="w-5 h-5" />} title={translation?.MOLT_MEALS} credits={850} amount={45.0} />
            <EarningsBreakdownCard icon={<ShoppingCart className="w-5 h-5" />} title={translation?.SELF_PURCHASE} credits={850} amount={45.0} />
          </div>
        </section>

        {/* Recent Transactions Section */}
        <section className="space-y-6 pt-4">
          <h3 className="fs-18 sm:fs-20 font-bold text-gray-900 px-1">{translation?.RECENT_TRANSACTIONS}</h3>

          <div className="bg-white rounded-2xl border border-[#E2E8F0] overflow-hidden shadow-sm mx-[-4px] sm:mx-0">
            <UnderlineTabs tabs={transactionTabs} activeTab={activeTab} onChange={setActiveTab} />

            <div className="p-6 space-y-0 divide-y divide-gray-50">
              <TransactionItem
                title={translation?.TRANSFER_REQUEST}
                date="Feb 18, 2026"
                credits={-100}
                amount={45}
                onClick={() => setSelectedTransaction({ id: 'TRX-101', title: 'Transfer request', date: 'Feb 18, 2026', credits: -100 })}
              />
              <TransactionItem
                title={translation?.REFERRAL_BONUS}
                date="Feb 18, 2026"
                credits={500.0}
                amount={50}
                onClick={() => setSelectedTransaction({ id: 'TRX-102', title: 'Referral bonus', date: 'Feb 18, 2026', credits: 500 })}
              />
              <TransactionItem
                title={translation?.MEAL_REFERRAL}
                date="Feb 15, 2026"
                credits={150.0}
                amount={50}
                onClick={() => setSelectedTransaction({ id: 'TRX-103', title: 'Meal referral', date: 'Feb 15, 2026', credits: 150 })}
              />
              <TransactionItem
                title={translation?.REDEEMED}
                date="Feb 10, 2026"
                credits={-200}
                amount={50}
                onClick={() => setSelectedTransaction({ id: 'TRX-104', title: 'Redeemed', date: 'Feb 10, 2026', credits: -200 })}
              />
            </div>
          </div>
        </section>
      </div>
      <TransactionDetailModal open={!!selectedTransaction} onClose={() => setSelectedTransaction(null)} transaction={selectedTransaction} onReport={() => console.log('Report issue')} />
      <RedeemModal
        open={showRedeemModal}
        onClose={() => setShowRedeemModal(false)}
        totalCredits={totalCredits}
        onManageAccounts={() => {
          setShowRedeemModal(false)
          setShowManageAccountsModal(true)
        }}
        onRequestSubmitted={() => {
          setShowRedeemModal(false)
          setShowRequestDetailsModal(true)
        }}
      />
      <ManageAccountsModal
        open={showManageAccountsModal}
        onClose={() => {
          setShowManageAccountsModal(false)
          setShowRedeemModal(true)
        }}
        onSave={(id) => {
          console.log('Selected account:', id)
          setShowManageAccountsModal(false)
          setShowRedeemModal(true)
        }}
      />
      <RequestDetailsModal open={showRequestDetailsModal} onClose={() => setShowRequestDetailsModal(false)} />
      <TierLimitsModal open={showTierLimitsModal} onClose={() => setShowTierLimitsModal(false)} currentTier="gold" />
      <WithdrawModal open={showWithdrawModal} onClose={() => setShowWithdrawModal(false)} totalCredits={totalCredits} />
    </div>
  )
}
