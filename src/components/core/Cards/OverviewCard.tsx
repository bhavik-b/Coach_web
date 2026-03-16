import { Button } from '@/components/core/Button/Button'
import { StatItem, StatusIndicator } from '@/components/core/Text/Texts'
import React from 'react'

export interface OverviewCardProps {
  title: string
  value: string | number
  subtitle?: string
  isDark?: boolean
  children?: React.ReactNode
}

export const OverviewCard: React.FC<OverviewCardProps> = ({ title, value, subtitle, isDark = false, children }) => {
  return (
    <div className={`p-6 rounded-md flex flex-col min-h-[180px] shadow-sm ${isDark ? 'bg-[#111624] text-white border-transparent' : 'bg-white text-gray-800 border-gray-100'} border`}>
      <div>
        <h4 className={`fs-13 font-regular ${isDark ? 'text-gray-400' : 'text-border-primary-active'} mb-2`}>{title}</h4>
        <div className={`fs-36 font-bold ${isDark ? 'text-white' : 'text-text-primary-hover'} mb-1`}>{value}</div>
        {subtitle ? <div className={`fs-12 font-regular mt-2 ${isDark ? 'text-gray-400' : 'text-text-primary-disabled'}`}>{subtitle}</div> : null}
      </div>
      {children ? <div className="mt-auto pt-5 text-xs">{children}</div> : null}
    </div>
  )
}

export interface PlanComplianceContentProps {
  stepsPercent: string | number
  foodPercent: string | number
  dataSyncPercent: string | number
}

export const PlanComplianceContent: React.FC<PlanComplianceContentProps> = ({ stepsPercent, foodPercent, dataSyncPercent }) => (
  <div className="flex justify-between items-center">
    <StatItem label="Steps" value={stepsPercent} />
    <StatItem label="Food" value={foodPercent} labelColor="text-orange-500" />
    <StatItem label="Data sync" value={dataSyncPercent} labelColor="text-[#111624]" />
  </div>
)

export interface GoalVelocityContentProps {
  needChangesCount: string | number
}

export const GoalVelocityContent: React.FC<GoalVelocityContentProps> = ({ needChangesCount }) => (
  <div className="text-orange-500 font-medium text-fs-size-13">{needChangesCount} need plan changes</div>
)

export interface ActiveClientsContentProps {
  activeCount: string | number
  inactiveCount: string | number
  leadsCount: string | number
}

export const ActiveClientsContent: React.FC<ActiveClientsContentProps> = ({ activeCount, inactiveCount, leadsCount }) => (
  <div className="flex flex-wrap gap-x-4 gap-y-2">
    <StatusIndicator label="Active" value={activeCount} valueColor="bg-[#111624]" />
    <StatusIndicator label="Inactive" value={inactiveCount} valueColor="bg-gray-400" />
    <StatusIndicator label="Leads" value={leadsCount} valueColor="bg-[#4285F4]" />
  </div>
)

export interface ClientsAtRiskContentProps {
  highRiskCount: string | number
  mediumRiskCount: string | number
  stableCount: string | number
}

export const ClientsAtRiskContent: React.FC<ClientsAtRiskContentProps> = ({ highRiskCount, mediumRiskCount, stableCount }) => (
  <div className="flex flex-col h-full justify-between gap-4">
    <div className="flex flex-wrap gap-x-3 gap-y-2 font-medium text-fs-size-11">
      <StatusIndicator label="High" value={highRiskCount} valueColor="bg-[#EA4335]" />
      <StatusIndicator label="Medium" value={mediumRiskCount} valueColor="bg-orange-400" />
      <StatusIndicator label="Stable" value={stableCount} valueColor="bg-gray-400" />
    </div>
    <Button variant="text" title="Review now" className="text-[#EA4335]! font-semibold text-fs-size-13 p-0 hover:text-red-700! transition-colors h-auto justify-start inline-flex w-auto mt-1" />
  </div>
)

export interface MoltEarningsContentProps {
  percentChange: string | number
}

export const MoltEarningsContent: React.FC<MoltEarningsContentProps> = ({ percentChange }) => (
  <div className="text-gray-400 font-medium text-xs">
    {typeof percentChange === 'number' ? (percentChange > 0 ? `+${percentChange}% MoM` : `${percentChange}% MoM`) : `${percentChange} MoM`}
  </div>
)
