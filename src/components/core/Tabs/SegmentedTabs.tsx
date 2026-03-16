import React from 'react'
import { twMerge } from 'tailwind-merge'

export interface SegmentedTabItem<T extends string = string> {
  id: T
  label: React.ReactNode
}

interface SegmentedTabsProps<T extends string = string> {
  tabs: SegmentedTabItem<T>[]
  activeTab: T
  onChange: (id: T) => void
  className?: string
}

/**
 * SegmentedTabs — iOS-style segmented control.
 * Gray container, white pill on active tab.
 * Use for modal/form tab selectors (e.g. Existing Client / Potential Lead).
 */
export const SegmentedTabs = <T extends string = string>({ tabs, activeTab, onChange, className }: SegmentedTabsProps<T>) => {
  return (
    <div className={twMerge('bg-[#F1F5F9] p-1 flex gap-1', className)}>
      {tabs.map((tab) => (
        <button
          key={tab.id}
          type="button"
          onClick={() => onChange(tab.id)}
          className={`cursor-pointer flex-1 py-2 px-4 rounded-sm fs-13 font-semibold transition-all ${
            activeTab === tab.id ? 'bg-white text-[#0F172A] shadow-sm' : 'text-[#64748B] hover:text-[#0F172A]'
          }`}
        >
          {tab.label}
        </button>
      ))}
    </div>
  )
}
