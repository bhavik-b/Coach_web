import { EarningsEmptyState } from '@/pages/earnings/EarningsEmptyState'
import { EarningsSummary } from '@/pages/earnings/EarningsSummary'
const Earnings = () => {
  const totalCredits: number = 100

  if (totalCredits === 0) {
    return <EarningsEmptyState />
  }

  return <EarningsSummary totalCredits={totalCredits} />
}

export default Earnings
