import React, { ButtonHTMLAttributes } from 'react'

export type ButtonVariant = 'primary' | 'secondary' | 'success' | 'info' | 'danger' | 'warning' | 'orange' | 'light' | 'dark' | 'text' | 'social-google' | 'social-apple'

export type ButtonSize = 'sm' | 'md' | 'lg'

export type ButtonClassOptions = {
  variant: ButtonVariant
  size: ButtonSize
  outline: boolean
  rounded: boolean
  iconOnly: boolean
}

export type ButtonProps = {
  variant?: ButtonVariant
  size?: ButtonSize
  outline?: boolean
  rounded?: boolean
  startIcon?: React.ReactNode
  endIcon?: React.ReactNode
  iconOnly?: boolean
  isLoading?: boolean
  className?: string
  children?: React.ReactNode
} & Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'className' | 'children'>

export interface ModalProps {
  open: boolean
  onClose?: () => void
  children: React.ReactNode
  title?: string
  className?: string
  overlayClassName?: string
  bodyClassName?: string
  showBackButton?: boolean
  showCloseButton?: boolean
}

export interface OptionType {
  value: string | number
  label: string
}

export interface SelectProps {
  value: string | number
  onChange: (value: string | number) => void
  options: OptionType[]
  onBlur?: React.FocusEventHandler<HTMLElement>
  placeholder?: string
  [key: string]: unknown
}

export interface DropdownProps {
  placement?: string
  offset?: [number, number]
  btnClassName?: string
  button: React.ReactNode
  children: React.ReactNode
}

export interface DropdownHandle {
  close: () => void
}
export interface BreadCrumbItem {
  name: string
  link?: string
}

export interface ModuleBreadCrumbProps {
  pageTitle: string
  breadCrumbs?: BreadCrumbItem[]
  children?: React.ReactNode
}
