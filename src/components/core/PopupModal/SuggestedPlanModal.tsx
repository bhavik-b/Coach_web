import { InviteLinkResponse } from '@/components/AddClient/types'
import { ChevronLeft } from 'lucide-react'
import React from 'react'
import { Button } from '../Button/Button'
import { Modal } from './Modal'

interface SuggestedPlanModalProps {
  open: boolean
  onClose: () => void
  onBack?: () => void
  clientName: string
  onSend?: () => void
  response?: InviteLinkResponse | null
}

export const SuggestedPlanModal: React.FC<SuggestedPlanModalProps> = ({ open, onClose, onBack, clientName, onSend, response }) => {
  const inviteData = response?.data?.[0]?.invite
  const onboardingResult = response?.data?.[0]?.onboardingResult
  const nutrients = onboardingResult?.nutrients

  const sessionPackage = inviteData?.session_package

  // Calculate macro data dynamically
  const protein = nutrients?.protein || 180
  const fat = nutrients?.fat || 180
  const carb = nutrients?.carb || 180
  const totalMacros = protein + fat + carb
  
  const proteinPercent = Math.round((protein / totalMacros) * 100) || 33
  const fatPercent = Math.round((fat / totalMacros) * 100) || 33
  const carbPercent = 100 - proteinPercent - fatPercent // ensure 100% total

  const macros = [
    { label: 'Protein', value: `${protein}g`, percentage: `${proteinPercent}%`, color: '#c0d8c4' },
    { label: 'Fat', value: `${fat}g`, percentage: `${fatPercent}%`, color: '#8fb2d2' },
    { label: 'Carb', value: `${carb}g`, percentage: `${carbPercent}%`, color: '#dfc9bf' },
  ]

  const lifestyleTargets = [
    { label: 'Water Intake', value: nutrients?.water_intake_liters ? `${nutrients.water_intake_liters} Liters` : '3.5 Liters' },
    { label: 'Steps', value: nutrients?.steps?.toLocaleString() || '12,500' },
    { label: 'Active calorie burn', value: nutrients?.active_calorie_burn ? `${nutrients.active_calorie_burn} kcal` : '250 kcal' },
  ]

  return (
    <Modal
      open={open}
      onClose={onClose}
      showCloseButton={false}
      className="max-w-[580px] w-[95vw] shadow-2xl bg-[#F9FAFB]!"
      bodyClassName="p-6 sm:!p-8 overflow-y-auto custom-scrollbar flex flex-col"
    >
      {/* Header */}
      <div className="mb-7">
        <button onClick={onBack} className="w-10 h-10 bg-[#F1F5F9] rounded-lg flex items-center justify-center hover:bg-gray-200 transition-colors mb-5 text-[#0F172A] cursor-pointer">
          <ChevronLeft className="w-5 h-5" />
        </button>
        <div>
          <h2 className="text-[28px] font-bold text-[#0F172A] leading-tight mb-1.5">Suggested Plan for {clientName}</h2>
          <p className="text-[15px] font-medium text-[#64748B]">Based on the client&apos;s metrics. You can customize before sending.</p>
        </div>
      </div>

      {/* Main Card */}
      <div className="bg-white border border-[#E2E8F0] shadow-sm rounded-xl overflow-hidden mb-6">
        {/* Daily Nutrition Target */}
        <div className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-[17px] font-bold text-[#0F172A]">Daily nutrition target</h3>
            <button className="text-[14px] font-medium text-[#0F172A] underline underline-offset-4 decoration-[#CBD5E1] hover:decoration-[#0F172A] transition-colors cursor-pointer">Fine-tune</button>
          </div>
          <div className="text-[28px] font-extrabold text-[#0F172A] mb-3 leading-none tracking-tight">
            {nutrients?.target_calories ? `${nutrients.target_calories} kcal` : sessionPackage?.total_sessions ? `${sessionPackage.total_sessions} Sessions` : '2,450 kcal'}
          </div>
          {!!sessionPackage?.sessions_left && !nutrients?.target_calories && (
            <div className="text-[14px] font-medium text-[#64748B] mb-3">
              {sessionPackage.sessions_left} Sessions Left
            </div>
          )}
          <div className="flex items-center gap-2.5">
            <span className="px-2.5 py-1 bg-success-surface text-success-border rounded fs-13 font-medium capitalize">
              {nutrients?.type || inviteData?.mode || 'High Protein'}
            </span>
            <span className="px-2.5 py-1 bg-success-surface text-success-border rounded fs-13 font-medium capitalize">
              {nutrients?.goal || inviteData?.type || 'Fat Loss Mode'}
            </span>
          </div>
        </div>

        <hr className="border-[#F1F5F9]" />

        {/* Macro Targets */}
        <div className="p-6">
          <h4 className="text-[14px] font-bold text-[#0F172A] mb-4">Macro targets</h4>
          <div className="grid grid-cols-3 gap-4 mb-4">
            {macros.map((macro, idx) => (
              <div key={idx} className="flex flex-col">
                <span className="text-[14px] text-[#64748B] mb-1">{macro.label}</span>
                <div className="flex items-baseline gap-1.5">
                  <span className="text-[16px] font-bold text-[#0F172A]">{macro.value}</span>
                  <span className="text-fs-size-13 font-medium text-[#94A3B8]">{macro.percentage}</span>
                </div>
              </div>
            ))}
          </div>
          {/* Progress Bar */}
          <div className="h-1.5 w-full bg-[#F1F5F9] rounded-full overflow-hidden flex">
            {macros.map((macro, idx) => (
              <div key={idx} style={{ width: macro.percentage, backgroundColor: macro.color }} className="h-full transition-all duration-500" />
            ))}
          </div>
        </div>

        <hr className="border-[#F1F5F9]" />

        {/* Lifestyle Targets */}
        <div className="p-6">
          <div className="flex items-center justify-between mb-5">
            <h3 className="text-[17px] font-bold text-[#0F172A]">Lifestyle targets</h3>
            <button className="text-[14px] font-medium text-[#0F172A] underline underline-offset-4 decoration-[#CBD5E1] hover:decoration-[#0F172A] transition-colors cursor-pointer">Fine-tune</button>
          </div>
          <div className="grid grid-cols-3 gap-4">
            {lifestyleTargets.map((target, idx) => (
              <div key={idx} className="flex flex-col">
                <span className="text-[14px] text-[#64748B] mb-1">{target.label}</span>
                <span className="text-[16px] font-bold text-[#0F172A]">{target.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Prediction Banner */}
      <div className="bg-white px-5 py-3 border border-[#E2E8F0] shadow-sm rounded-lg flex items-center gap-2 mb-2">
        <div className="w-2.5 h-2.5 bg-[#22C55E] rounded-full shrink-0" />
        <p className="text-[14px] font-medium text-[#0F172A]">This plan can help you lose 4.2 kg in 12 weeks.</p>
      </div>

      <div className="mt-4 flex justify-end">
        <Button onClick={onSend} className="bg-[#0F172A] text-white px-5 py-2.5 rounded-lg font-bold text-[14px] hover:opacity-90 flex items-center gap-2 cursor-pointer shadow-sm">
          Send Plan to Client
        </Button>
      </div>
    </Modal>
  )
}
