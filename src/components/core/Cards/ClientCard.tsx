import IconBellBing from '@/assets/Icon/IconBellBing'
import { Button } from '@/components/core/Button/Button'
import { getInitials } from '@/lib/utils/functions'
import React from 'react'

export interface ClientCardTagProps {
  label: string
  variant: 'danger' | 'success' | 'warning'
}

export interface ClientCardProps {
  id: string
  name: string
  avatar: string
  score: number
  lastSynced: string
  goal: string
  sessionsLeft: number
  tags: ClientCardTagProps[]
  onNudge?: (id: string) => void
  onClick?: (id: string) => void
}

const Tag: React.FC<ClientCardTagProps> = ({ label, variant }) => {
  const bgColors = {
    danger: 'bg-warning-surface text-primary-second-text',
    success: 'bg-success-surface text-primary-second-text',
    warning: 'bg-warning-surface text-primary-second-text',
  }

  return <span className={`px-4 py-2 rounded-md font-medium fs-12 ${bgColors[variant]}`}>{label}</span>
}

export const ClientCard: React.FC<ClientCardProps> = ({ id, name, avatar, score, lastSynced, goal, sessionsLeft, tags, onNudge, onClick }) => {
  return (
    <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100 flex flex-col h-full cursor-pointer hover:shadow-md transition-shadow relative" onClick={() => onClick?.(id)}>
      {/* Top Section */}
      <div className="flex items-start gap-4 mb-5">
        <div className="relative flex-none">
          {avatar && !avatar.includes('user-profile.jpeg') ? (
            <img src={avatar} alt={name} className="w-12 h-12 rounded-full object-cover" />
          ) : (
            <div className="w-12 h-12 rounded-full bg-[#E2E8F0] flex items-center justify-center text-sm font-bold text-[#475569]">{getInitials(name)}</div>
          )}
          <span className="absolute -top-1 -left-1 bg-[#889abb] text-white w-4.5 h-4.5 rounded-full flex items-center justify-center border-2 border-white">
            <svg className="w-2.5 h-2.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z"
              />
            </svg>
          </span>
        </div>

        <div className="flex-1 min-w-0 flex flex-col pt-0.5">
          <div className="flex items-center gap-2 mb-1.5 flex-wrap">
            <h4 className="text-[#111624] font-bold text-base truncate">{name}</h4>
            <div className="bg-gray-100 text-gray-600 px-2.5 py-1.5 rounded fs-10 font-medium whitespace-nowrap">Molt score: {score}%</div>
            <button className="text-gray-400 hover:text-gray-600 flex-none ml-auto">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>

          <div className="fs-13 font-regular leading-5 text-[#889abb]">
            <div className="mb-0.5">Last synced {lastSynced}</div>
            <div>
              {goal} &middot; {sessionsLeft} sessions left
            </div>
          </div>
        </div>
      </div>

      {/* Tags */}
      <div className="flex flex-wrap gap-3 mb-6">
        {tags.map((tag, i) => (
          <Tag key={i} {...tag} />
        ))}
      </div>

      {/* Nudge Button */}
      <div className="mt-auto">
        <Button
          endIcon={<IconBellBing className="w-4 h-4" />}
          variant="light"
          outline
          className="w-full gap-2"
          onClick={(e: React.MouseEvent<HTMLButtonElement>) => {
            e.stopPropagation()
            onNudge?.(id)
          }}
          title="Nudge"
        />
      </div>
    </div>
  )
}
