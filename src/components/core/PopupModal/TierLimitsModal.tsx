import { translation } from '@/lib/utils/translations'
import { X } from 'lucide-react'
import React from 'react'
import { Button } from '../Button/Button'
import TierCard from '../Cards/TierCard'
import { Modal } from './Modal'

interface TierLimitsModalProps {
  open: boolean
  onClose: () => void
  currentTier?: 'silver' | 'gold' | 'platinum'
}

export const TierLimitsModal: React.FC<TierLimitsModalProps> = ({ open, onClose, currentTier = 'gold' }) => {
  const [selectedTier, setSelectedTier] = React.useState(currentTier)

  React.useEffect(() => {
    if (open) {
      setSelectedTier(currentTier)
    }
  }, [open, currentTier])

  const tiers = [
    {
      id: 'silver',
      name: translation?.SILVER_TIER || 'Silver Tier',
      credits: '12k',
      limit: '20%',
      iconBg: 'bg-[#F1F5F9]',
    },
    {
      id: 'gold',
      name: translation?.GOLD_TIER || 'Gold Tier',
      credits: '22k',
      limit: '50%',
      iconBg: 'bg-[#FEF9C3]',
    },
    {
      id: 'platinum',
      name: translation?.PLATINUM_TIER || 'Platinum Tier',
      credits: '32k',
      limit: '80%',
      iconBg: 'bg-[#EFF6FF]',
    },
  ]

  return (
    <Modal open={open} onClose={onClose} className="max-w-[550px] w-[95vw]" bodyClassName="bg-white flex flex-col !p-0 overflow-hidden rounded-2xl">
      {/* Header */}
      <div className="shrink-0 p-5 sm:p-8 flex justify-between items-start gap-4">
        <div className="space-y-1.5">
          <h2 className="fs-20 sm:fs-24 font-bold text-[#0F172A]">{translation?.TIER_LIMITS || 'Tier Limits'}</h2>
          <p className="fs-13 sm:fs-14 font-medium text-[#64748B] leading-relaxed">
            {translation?.TIER_LIMITS_DESCRIPTION || 'Tiers are based on the number of clients you have linked to your profile on the app.'}
          </p>
        </div>
        <button onClick={onClose} className="w-8 h-8 rounded-full bg-[#F1F5F9] flex items-center justify-center hover:bg-gray-200 transition-colors">
          <X className="w-4 h-4 text-[#64748B]" />
        </button>
      </div>

      {/* Tiers List */}
      <div className="flex-1 px-4 sm:px-8 pb-4 space-y-3 sm:space-y-4 overflow-y-auto custom-scrollbar">
        {tiers.map((tier) => (
          <TierCard
            key={tier.id}
            name={tier.name}
            credits={tier.credits}
            limit={tier.limit}
            iconBg={tier.iconBg}
            isCurrent={tier.id === selectedTier}
            onClick={() => setSelectedTier(tier.id as 'silver' | 'gold' | 'platinum')}
          />
        ))}
      </div>

      {/* Footer Divider */}
      <div className="px-4 sm:px-8 mt-2">
        <div className="border-t border-[#F1F5F9] w-full" />
      </div>

      {/* Footer */}
      <div className="shrink-0 p-5 sm:p-8 flex justify-end">
        <Button variant="primary" className="px-8 py-2.5 rounded-lg font-bold bg-text-primary-hover text-white hover:opacity-90 min-w-[100px] h-auto fs-14" onClick={onClose}>
          {translation?.GOT_IT || 'Got it'}
        </Button>
      </div>
    </Modal>
  )
}
