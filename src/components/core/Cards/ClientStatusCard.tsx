import { getInitials } from '@/lib/utils/functions'
import { Maximize2, MoreVertical, Pencil, RefreshCw } from 'lucide-react'
import React from 'react'
import { CommonBadge, CommonBadgeProps } from '../Badge/CommonBadge'

// ─── Types ──────────────────────────────────────────────────────────────────

export type ClientRole = 'Lead' | 'Client'
export type ClientStatus = 'invite_sent' | 'downloaded_app' | 'profile_created' | 'rejected' | 'pending'

export interface ClientStatusCardProps {
  id: string
  name: string
  avatar?: string
  role: ClientRole
  status: ClientStatus
  /** For Client role — e.g. "3 of 12 sessions left" */
  sessionsLabel?: string
  onMenuClick?: (id: string) => void
  onEditRow1?: (id: string) => void
  onActionRow2?: (id: string) => void
}

// ─── Status badge config ─────────────────────────────────────────────────────

const STATUS_CONFIG: Record<ClientStatus, { label: string; variant: CommonBadgeProps['variant'] }> = {
  invite_sent: { label: 'Invite sent', variant: 'default' },
  downloaded_app: { label: 'Downloaded app', variant: 'default' },
  profile_created: { label: 'Profile created', variant: 'success' },
  rejected: { label: 'Rejected', variant: 'danger' },
  pending: { label: 'Invite sent', variant: 'default' },
}

// ─── Avatar — square with rounded corners ────────────────────────────────────

const Avatar: React.FC<{ name: string; src?: string }> = ({ name, src }) =>
  src && !src.includes('user-profile.jpeg') ? (
    <img src={src} alt={name} className="w-14 h-14 rounded-xl object-cover shrink-0" />
  ) : (
    <div className="w-14 h-14 rounded-xl bg-[#E2E8F0] flex items-center justify-center shrink-0 text-xl font-bold text-[#475569]">{getInitials(name)}</div>
  )

// ─── Card row ────────────────────────────────────────────────────────────────

const CardRow: React.FC<{
  label: string
  icon: React.ReactNode
  muted?: boolean
  onClick?: () => void
}> = ({ label, icon, muted, onClick }) => (
  <div className="flex items-center justify-between px-3.5 py-3 cursor-pointer hover:bg-gray-50 transition-colors" onClick={onClick}>
    <span className={`fs-13 font-medium ${muted ? 'text-border-primary-active' : 'text-[#0F172A] font-semibold'}`}>{label}</span>
    <button type="button" className="text-border-primary-active hover:text-[#64748B] transition-colors cursor-pointer">
      {icon}
    </button>
  </div>
)

// ─── Body content (status × role) ────────────────────────────────────────────

type BodyProps = Pick<ClientStatusCardProps, 'role' | 'status' | 'sessionsLabel' | 'id' | 'onEditRow1' | 'onActionRow2'>

const CardBody: React.FC<BodyProps> = ({ role, status, sessionsLabel, id, onEditRow1, onActionRow2 }) => {
  const editIcon = <Pencil className="w-4 h-4" />
  const refreshIcon = <RefreshCw className="w-4 h-4" />
  const expandIcon = <Maximize2 className="w-4 h-4" />

  // ── Rejected ────────────────────────────────────────────────
  if (status === 'rejected') {
    return (
      <div className="bg-[#F8FAFC] rounded-xl border border-[#F1F5F9] px-3.5 py-3 flex items-center gap-2.5">
        <span className="w-2 h-2 rounded-full bg-[#22C55E] shrink-0" />
        <span className="fs-13 font-medium text-[#475569]">The client declined your invitation.</span>
      </div>
    )
  }

  // ── Row 1 label ─────────────────────────────────────────────
  const row1Label = role === 'Client' ? (sessionsLabel ?? '3 of 12 sessions left') : status === 'profile_created' ? 'Add session details' : 'Session not given'

  // ── Row 2 label + icon ──────────────────────────────────────
  const row2Label = status === 'profile_created' ? (role === 'Client' ? 'Plan approved' : 'Review meal plan') : 'Meal plan not generated'

  const row1Muted = status !== 'profile_created' && role !== 'Client'
  const row2Muted = status !== 'profile_created'
  const row2Icon = status === 'profile_created' ? expandIcon : refreshIcon

  // Both rows share one gray rounded container with a divider between them
  return (
    <div className="bg-[#F8FAFC] rounded-xl border border-[#F1F5F9] overflow-hidden">
      <CardRow label={row1Label} icon={editIcon} muted={row1Muted} onClick={() => onEditRow1?.(id)} />
      <div className="border-t border-[#F1F5F9]" />
      <CardRow label={row2Label} icon={row2Icon} muted={row2Muted} onClick={() => onActionRow2?.(id)} />
    </div>
  )
}

// ─── ClientStatusCard ────────────────────────────────────────────────────────

export const ClientStatusCard: React.FC<ClientStatusCardProps> = ({ id, name, avatar, role, status, sessionsLabel, onMenuClick, onEditRow1, onActionRow2 }) => {
  const { label: statusLabel, variant: statusVariant } = STATUS_CONFIG[status]

  return (
    <div className="bg-white rounded-2xl border border-[#E2E8F0] px-5 pt-5 pb-2 shadow-[0px_1px_3px_0px_rgba(0,0,0,0.06)]">
      {/* ── Header ── */}
      <div className="flex items-start gap-3 mb-1">
        <Avatar name={name} src={avatar} />

        <div className="flex-1 min-w-0 pt-0.5">
          <p className="fs-16 font-bold text-[#0F172A] leading-tight truncate">{name}</p>
          <div className="flex items-center gap-1.5 mt-1.5 flex-wrap">
            <CommonBadge label={role} className="text-border-primary-active" />
            <CommonBadge label={statusLabel} variant={statusVariant} />
          </div>
        </div>

        <button
          type="button"
          onClick={() => onMenuClick?.(id)}
          className="w-7 h-7 flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors text-[#94A3B8] cursor-pointer shrink-0"
        >
          <MoreVertical className="w-4 h-4" />
        </button>
      </div>

      {/* ── Body ── */}
      <div className="mt-3">
        <CardBody role={role} status={status} sessionsLabel={sessionsLabel} id={id} onEditRow1={onEditRow1} onActionRow2={onActionRow2} />
      </div>
    </div>
  )
}
