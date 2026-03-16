import IconSearch from '@/assets/Icon/IconSearch'
import EscBtnIcon from '@/assets/svg/esc-btn.svg'
import { RecentSearchCard } from '@/components/core/Cards/RecentSearchCard'
import { SearchClientCard } from '@/components/core/Cards/SearchClientCard'
import { Modal } from '@/components/core/PopupModal/Modal'
import { TabList } from '@/components/core/Tabs/TabList'
import { Input } from '@/components/core/TextInputField/Input'
import { quickFilters, recentSearches, suggestedClients } from '@/lib/utils/constant'
import { useEffect, useRef, useState } from 'react'

interface SearchClientsModalProps {
  open: boolean
  onClose?: () => void
  className?: string
}

export const SearchClientsModal = ({ open, onClose, className }: SearchClientsModalProps) => {
  const [search, setSearch] = useState('')
  const [activeFilter, setActiveFilter] = useState(quickFilters[0])
  const inputRef = useRef<HTMLInputElement>(null)

  // Auto-focus the input when modal opens
  useEffect(() => {
    if (open) {
      setTimeout(() => {
        inputRef.current?.focus()
      }, 100)
    }
  }, [open])

  return (
    <Modal
      open={open}
      onClose={() => onClose && onClose()}
      title="Search"
      showBackButton
      showCloseButton={false}
      className={`max-w-[650px] ${className || ''}`}
      bodyClassName="p-0 sm:p-0 flex flex-col"
    >
      <div className="px-5 pt-5 pb-4 border-b border-gray-100 shrink-0">
        <Input
          ref={inputRef}
          type="text"
          placeholder="Search here"
          value={search}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSearch(e.target.value)}
          startIcon={<IconSearch className="w-5 h-5 text-gray-400" />}
          endIcon={<img src={EscBtnIcon} alt="Esc" className="m-0 cursor-pointer" />}
          className="w-full h-11 rounded-lg border border-gray-200 text-sm focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-shadow bg-white"
        />
      </div>

      {/* Recent Searches */}
      {!search && (
        <div className="px-5 py-4 border-b border-gray-100">
          <h6 className="text-xs font-semibold text-gray-400 mb-3 uppercase tracking-wider">Recent searches</h6>
          <div className="flex flex-col gap-1">
            {recentSearches.map((item) => (
              <RecentSearchCard key={item.id} text={item.text} />
            ))}
          </div>
        </div>
      )}

      {!search && (
        <div className="px-5 py-4">
          <h6 className="text-xs font-semibold text-gray-400 mb-3 uppercase tracking-wider">Quick filters</h6>
          <TabList
            tabs={quickFilters.map((filter) => ({ id: filter, label: filter }))}
            activeTab={activeFilter}
            onChange={(filter) => setActiveFilter(filter)}
            outerClassName="flex flex-wrap !gap-2 pb-0 sm:pb-0 h-auto"
            buttonClassName="px-4 py-1.5 h-auto text-xs font-semibold shadow-none focus:ring-0 rounded-full"
            inactiveButtonClassName="!bg-[#F2F4F6] hover:!bg-[#E2E4E6] !border-transparent"
          />
        </div>
      )}

      {/* Suggested Clients */}
      <div className="px-5 py-4 pb-6">
        <h6 className="text-xs font-semibold text-gray-400 mb-3 uppercase tracking-wider">{search ? 'Search results' : 'Suggested clients'}</h6>
        <div className="flex flex-col gap-2">
          {suggestedClients.map((client) => (
            <SearchClientCard key={client.id} {...client} />
          ))}
        </div>
      </div>
    </Modal>
  )
}
