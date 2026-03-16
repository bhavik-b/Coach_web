import { Contact } from 'lucide-react'
import React from 'react'

interface ImportFromContactsCardProps {
  onClick?: () => void
}

const ImportFromContactsCard: React.FC<ImportFromContactsCardProps> = ({ onClick }) => {
  return (
    <button
      type="button"
      onClick={onClick}
      className="w-full flex items-center gap-4 p-4 bg-white border border-[#E2E8F0] hover:bg-gray-50 hover:border-gray-300 transition-all cursor-pointer group text-left"
    >
      <div className="w-10 h-10 rounded-lg bg-[#F1F5F9] flex items-center justify-center shrink-0 group-hover:bg-[#E2E8F0] transition-colors">
        <Contact className="w-5 h-5 text-[#0F172A]" />
      </div>
      <div className="flex-1 min-w-0">
        <p className="fs-14 font-bold text-[#0F172A] leading-tight">Import from Contacts</p>
        <p className="fs-12 font-medium text-[#64748B] mt-0.5">Add multiple existing clients at once</p>
      </div>
    </button>
  )
}

export default ImportFromContactsCard
