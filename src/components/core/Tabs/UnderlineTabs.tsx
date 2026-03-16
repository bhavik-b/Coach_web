export interface UnderlineTabItem<T extends string = string> {
  id: T
  label: string
}

interface UnderlineTabsProps<T extends string = string> {
  tabs: UnderlineTabItem<T>[]
  activeTab: T
  onChange: (tabId: T) => void
  className?: string
}

const UnderlineTabs = <T extends string = string>({ tabs, activeTab, onChange, className = '' }: UnderlineTabsProps<T>) => {
  return (
    <div className={`flex border-b border-gray-100 overflow-x-auto scrollbar-hide scroll-smooth px-6 ${className}`}>
      {tabs.map((tab) => {
        const isActive = activeTab === tab.id
        return (
          <button
            key={tab.id}
            onClick={() => onChange(tab.id)}
            className={`px-6 py-4 fs-14 font-bold transition-all duration-200 cursor-pointer whitespace-nowrap ${
              isActive ? 'text-gray-900 border-b-2 border-gray-900' : 'text-gray-400 hover:text-gray-600 border-b-2 border-transparent'
            }`}
          >
            {tab.label}
          </button>
        )
      })}
    </div>
  )
}

export default UnderlineTabs
