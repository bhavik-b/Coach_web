import { translation } from '@/lib/utils/translations'
import { ArrowLeft, Plus } from 'lucide-react'
import React, { useState } from 'react'
import { Button } from '../Button/Button'
import AccountCard from '../Cards/AccountCard'
import { AddAccountFormModal } from './AddAccountFormModal'
import { Modal } from './Modal'

interface ManageAccountsModalProps {
  open: boolean
  onClose: () => void
  onSave?: (selectedAccountId: string) => void
}

export const ManageAccountsModal: React.FC<ManageAccountsModalProps> = ({ open, onClose, onSave }) => {
  const [showAddAccountModal, setShowAddAccountModal] = useState(false)
  const [accounts, setAccounts] = useState([
    { id: 'acc-1', name: 'Emirates NBD', last4: '4321', isPrimary: true },
    { id: 'acc-2', name: 'Abu Dhabi Commercial Bank', last4: '8765', isPrimary: false },
    { id: 'acc-3', name: 'Dubai Islamic Bank', last4: '1092', isPrimary: false },
  ])

  const [selectedId, setSelectedId] = useState('acc-1')

  const handleSetPrimary = (id: string) => {
    setAccounts(
      accounts.map((acc) => ({
        ...acc,
        isPrimary: acc.id === id,
      })),
    )
  }

  const handleRemove = (id: string) => {
    setAccounts(accounts.filter((acc) => acc.id !== id))
  }

  const handleAddAccount = (data: Record<string, string>) => {
    const newAccount = {
      id: `acc-${Date.now()}`,
      name: data.bankName || 'New Bank',
      last4: data.iban.slice(-4) || '0000',
      isPrimary: accounts.length === 0,
    }
    setAccounts([...accounts, newAccount])
  }

  return (
    <>
      <Modal open={!!(open && !showAddAccountModal)} onClose={onClose} className="max-w-[650px] w-[95vw]" bodyClassName="bg-surface-default flex flex-col !p-0 overflow-hidden rounded-xl">
        {/* Header */}
        <div className="shrink-0 bg-white px-6 py-5 border-b border-gray-100 flex items-center gap-4">
          <button onClick={onClose} className="w-8 h-8 rounded-full border border-gray-100 flex items-center justify-center hover:bg-gray-50 transition-colors shadow-sm cursor-pointer">
            <ArrowLeft className="w-4 h-4 text-gray-400" />
          </button>
          <h2 className="fs-18 font-extrabold text-[#0F172A]">{translation?.ADD_NEW_ACCOUNT || 'Add New Account'}</h2>
        </div>

        {/* Content */}
        <div className="flex-1 p-8 space-y-6 overflow-y-auto custom-scrollbar">
          <div className="space-y-4">
            <h3 className="fs-12 font-bold text-[#64748B] uppercase tracking-wider mb-2">{translation?.SAVED_ACCOUNTS || 'Saved Accounts'}</h3>

            <div className="space-y-3">
              {accounts.map((account) => (
                <div key={account.id} onClick={() => setSelectedId(account.id)} className="cursor-pointer">
                  <div className={selectedId === account.id ? 'ring-2 ring-[#0F172A] rounded-xl' : ''}>
                    <AccountCard name={account.name} last4={account.last4} isPrimary={account.isPrimary} onSetPrimary={() => handleSetPrimary(account.id)} onRemove={() => handleRemove(account.id)} />
                  </div>
                </div>
              ))}

              {/* Add account trigger card */}
              <button
                onClick={() => setShowAddAccountModal(true)}
                className="w-full h-auto p-4 rounded-xl border border-dashed border-[#CBD5E1] bg-white flex items-center gap-4 hover:bg-gray-50 transition-colors cursor-pointer group"
              >
                <div className="w-10 h-10 rounded-lg bg-[#F1F5F9] flex items-center justify-center shrink-0 group-hover:bg-[#E2E8F0]">
                  <Plus className="w-5 h-5 text-[#0F172A]" />
                </div>
                <span className="fs-14 font-bold text-[#0F172A]">{translation?.ADD_ACCOUNT || 'Add account'}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="shrink-0 p-6 flex justify-end gap-3 border-t border-[#F1F5F9] bg-[#F8FAFC]">
          <Button variant="light" outline className="px-8 py-2.5 rounded-lg font-bold text-[#475569] border-[#E2E8F0] bg-white fs-14 h-auto" onClick={onClose}>
            {translation?.CANCEL || 'Cancel'}
          </Button>
          <Button
            variant="primary"
            className="px-8 py-2.5 rounded-lg font-bold bg-[#0F172A] text-white fs-14 h-auto hover:opacity-90"
            onClick={() => {
              onSave?.(selectedId)
              onClose()
            }}
          >
            {translation?.SAVE || 'Save'}
          </Button>
        </div>
      </Modal>

      <AddAccountFormModal open={showAddAccountModal} onClose={() => setShowAddAccountModal(false)} onAdd={handleAddAccount} />
    </>
  )
}
