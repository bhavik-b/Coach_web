import React, { useRef, useState } from 'react'
import { Upload } from 'lucide-react'
import { twMerge } from 'tailwind-merge'

export interface FileUploadZoneProps {
  accept?: string
  maxSizeBytes?: number
  onFileSelect: (file: File | null) => void
  selectedFile: File | null
  title?: string
  description?: string
  hint?: string
  className?: string
}

const DEFAULT_ACCEPT = '.xlsx,.csv'
const DEFAULT_MAX_BYTES = 5 * 1024 * 1024 // 5MB

/**
 * Reusable drag-and-drop file upload zone with optional file type/size validation.
 */
export const FileUploadZone: React.FC<FileUploadZoneProps> = ({
  accept = DEFAULT_ACCEPT,
  maxSizeBytes = DEFAULT_MAX_BYTES,
  onFileSelect,
  selectedFile,
  title = 'Upload file',
  description = 'Drag and drop your file here, or click to browse.',
  hint,
  className = '',
}) => {
  const [dragOver, setDragOver] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)

  const handleFile = (file: File | null) => {
    if (file != null && file.size > maxSizeBytes) return
    onFileSelect(file)
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setDragOver(false)
    const file = e.dataTransfer.files[0]
    if (file) handleFile(file)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    handleFile(file ?? null)
    e.target.value = ''
  }

  return (
    <div
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          inputRef.current?.click()
        }
      }}
      onDragOver={(e) => {
        e.preventDefault()
        setDragOver(true)
      }}
      onDragLeave={() => setDragOver(false)}
      onDrop={handleDrop}
      onClick={() => inputRef.current?.click()}
      className={twMerge(
        'bg-[#F8FAFC] rounded border p-5 flex flex-col cursor-pointer transition-colors',
        dragOver ? 'border-[#0F172A] bg-gray-50' : 'border-[#E2E8F0] hover:border-gray-400',
        className
      )}
    >
      <div className="w-10 h-10 rounded-full bg-white border border-[#E2E8F0] shadow-[0px_1px_2px_rgba(0,0,0,0.05)] flex items-center justify-center mb-3">
        <Upload className="w-4 h-4 text-[#0F172A]" />
      </div>
      <h3 className="text-[15px] font-bold text-[#0F172A] mb-1">{title}</h3>
      <p className="text-[13px] font-medium text-[#64748B] mb-2">{description}</p>
      {selectedFile ? (
        <p className="text-[13px] font-medium text-[#0F172A] mb-2 truncate" title={selectedFile.name}>
          {selectedFile.name}
        </p>
      ) : hint ? (
        <p className="text-[12px] font-medium text-[#94A3B8]">{hint}</p>
      ) : null}
      <input
        ref={inputRef}
        type="file"
        accept={accept}
        className="hidden"
        onChange={handleChange}
      />
    </div>
  )
}
