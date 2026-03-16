import { Button } from '@/components/core/Button/Button'
import React from 'react'

export interface TabItem<T extends string = string> {
  id: T
  label: React.ReactNode
}

export interface TabListProps<T extends string = string> {
  tabs: TabItem<T>[]
  activeTab: T
  onChange: (tabId: T) => void
  outerClassName?: string
  buttonClassName?: string
  activeButtonClassName?: string
  inactiveButtonClassName?: string
  disabled?: boolean
}

export const TabList = <T extends string = string>({
  tabs,
  activeTab,
  onChange,
  outerClassName = '',
  buttonClassName = '',
  activeButtonClassName = '',
  inactiveButtonClassName = '',
  disabled = false,
}: TabListProps<T>) => {
  return (
    <div className={`flex items-center gap-3 overflow-x-auto pb-2 sm:pb-0 ${outerClassName}`}>
      {tabs.map((tab) => (
        <Button
          key={tab.id}
          variant={activeTab === tab.id ? 'dark' : 'light'}
          outline={activeTab !== tab.id}
          disabled={disabled}
          onClick={() => onChange(tab.id)}
          className={`flex-none shadow-none font-medium ${
            activeTab === tab.id
              ? `text-white ${activeButtonClassName}`
              : `text-border-primary-active border-gray-200 bg-white hover:bg-gray-50 ${inactiveButtonClassName}`
          } ${buttonClassName} ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
        >
          {tab.label}
        </Button>
      ))}
    </div>
  )
}
