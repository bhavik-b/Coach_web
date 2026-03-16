import { Building2, MoreVertical } from 'lucide-react'
import React, { useEffect, useRef, useState } from 'react'

interface AccountCardProps {
  name: string
  last4: string
  isPrimary?: boolean
  onSetPrimary?: () => void
  onRemove?: () => void
}

const AccountCard: React.FC<AccountCardProps> = ({ name, last4, isPrimary = false, onSetPrimary, onRemove }) => {
  const [showMenu, setShowMenu] = useState(false)
  const menuRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setShowMenu(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  return (
    <div className="p-4 rounded-xl border border-[#F1F5F9] bg-white flex items-center justify-between relative group hover:border-[#E2E8F0] transition-all">
      <div className="flex items-center gap-4">
        <div className="w-10 h-10 rounded-lg bg-[#F1F5F9] flex items-center justify-center shrink-0">
          <Building2 className="w-5 h-5 text-[#0F172A]" />
        </div>
        <div>
          <div className="flex items-center gap-2 mb-1">
            <h4 className="fs-14 font-bold text-[#0F172A]">{name}</h4>
            {!!isPrimary && <span className="px-2 py-0.5 bg-[#E8FFF3] text-[#16A34A] fs-10 font-bold rounded uppercase tracking-wider">PRIMARY</span>}
          </div>
          <p className="fs-12 text-[#64748B] font-medium tracking-wider">**** **** **** {last4}</p>
        </div>
      </div>

      <div className="relative" ref={menuRef}>
        <button onClick={() => setShowMenu(!showMenu)} className="p-2 hover:bg-gray-100 rounded-full transition-colors cursor-pointer">
          <MoreVertical className="w-4 h-4 text-[#64748B]" />
        </button>

        {!!showMenu && (
          <div className="absolute right-0 top-full mt-1 w-48 bg-white rounded-lg shadow-lg border border-gray-100 py-1 z-50">
            <button
              onClick={() => {
                onSetPrimary?.()
                setShowMenu(false)
              }}
              className="w-full px-4 py-2 text-left fs-12 font-medium text-[#0F172A] hover:bg-gray-50 transition-colors"
            >
              Set as Primary Account
            </button>
            <button
              onClick={() => {
                onRemove?.()
                setShowMenu(false)
              }}
              className="w-full px-4 py-2 text-left fs-12 font-medium text-[#EF4444] hover:bg-gray-50 transition-colors"
            >
              Remove Account
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

export default AccountCard
