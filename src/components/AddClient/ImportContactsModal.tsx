import type { ImportedContact } from '@/components/AddClient/ImportedClientCard'
import { ImportFileError, parseImportFile } from '@/components/AddClient/parseImportFile'
import { SelectedContactsModal } from '@/components/AddClient/SelectedContactsModal'
import ErrorAlert from '@/components/core/Cards/ErrorAlert'
import { SectionCard } from '@/components/core/Cards/SectionCard'
import { FileUploadZone } from '@/components/core/FileUploadZone/FileUploadZone'
import { Modal } from '@/components/core/PopupModal/Modal'
import ModalFooter from '@/components/core/PopupModal/ModalFooter'
import { ModalHeaderWithSubtitle } from '@/components/core/PopupModal/ModalHeaderWithSubtitle'
import { translation } from '@/lib/utils/translations'
import { FileText } from 'lucide-react'
import React, { useState, useTransition } from 'react'

interface ImportContactsModalProps {
  open: boolean
  onClose: () => void
  onBack?: () => void
}

const REQUIRED_COLUMNS: { label: string; description: string }[] = [
  { label: 'Name', description: 'Full name of the client' },
  { label: 'Phone', description: 'Contact number with country code' },
]

export const ImportContactsModal: React.FC<ImportContactsModalProps> = ({ open, onClose, onBack }) => {
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const [showSelected, setShowSelected] = useState(false)
  const [parsedContacts, setParsedContacts] = useState<ImportedContact[]>([])
  const [parseError, setParseError] = useState<string | null>(null)
  const [isPending, startTransition] = useTransition()

  const handleFile = (file: File | null) => {
    setSelectedFile(file)
    setParseError(null)
  }

  const handleImport = () => {
    if (!selectedFile) return
    setParseError(null)
    startTransition(() => {
      parseImportFile(selectedFile)
        .then((contacts) => {
          setParsedContacts(contacts)
          setShowSelected(true)
        })
        .catch((err: unknown) => {
          const message = err instanceof ImportFileError ? err.message : 'Failed to read file. Please check the format.'
          setParseError(message)
        })
    })
  }

  const handleCloseSelected = () => {
    setShowSelected(false)
  }

  const handleInviteDone = () => {
    setShowSelected(false)
    setParsedContacts([])
    onClose()
  }

  const canImport = Boolean(selectedFile) && !isPending

  return (
    <>
      <Modal
        open={Boolean(open && !showSelected)}
        onClose={onClose}
        showCloseButton={false}
        className="max-w-[580px] w-[95vw] shadow-2xl !bg-[#F9FAFB]"
        bodyClassName="!p-0 overflow-hidden flex flex-col"
      >
        <ModalHeaderWithSubtitle
          title={translation?.IMPORT_FROM_CONTACTS || 'Import from Contacts'}
          subtitle={
            <>
              Upload an Excel file with client names and phone
              <br />
              numbers.
            </>
          }
          onClose={onClose}
          onBack={onBack}
          className="bg-transparent"
        />

        <div className="h-[1px] w-full bg-[#E2E8F0]" />

        <div className="flex-1 overflow-y-auto custom-scrollbar p-6 space-y-4">
          <FileUploadZone
            accept=".xlsx,.csv"
            onFileSelect={handleFile}
            selectedFile={selectedFile}
            title={translation?.UPLOAD_EXCEL_SHEET || 'Upload Excel sheet'}
            description="Drag and drop your .xlsx or .csv file here, or click to browse."
            hint="Max 5MB • One contact per row"
          />

          {parseError ? <ErrorAlert message={parseError} /> : null}

          <SectionCard
            title={translation?.REQUIRED_COLUMNS || 'Required columns'}
            items={REQUIRED_COLUMNS}
            icon={<FileText className="w-4 h-4 text-[#0F172A]" />}
          />
        </div>

        <div className="h-[1px] w-full bg-[#E2E8F0]" />

        <ModalFooter
          className="bg-transparent border-[#E2E8F0]"
          description={translation?.IMPORT_REVIEW_BEFORE_SAVE || 'You can review and edit imported clients before saving.'}
          cancelBtn={{ label: translation?.CANCEL || 'Cancel', onClick: onClose }}
          submitBtn={{
            label: isPending ? (translation?.IMPORTING || 'Importing…') : (translation?.IMPORT_CONTACTS || 'Import contacts'),
            onClick: handleImport,
            disabled: !canImport,
          }}
        />
      </Modal>

      <SelectedContactsModal
        open={showSelected}
        onClose={handleCloseSelected}
        contacts={parsedContacts}
        onInvite={handleInviteDone}
      />
    </>
  )
}
