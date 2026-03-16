import type { ImportedContact } from '@/components/AddClient/ImportedClientCard'

const MAX_FILE_SIZE_BYTES = 5 * 1024 * 1024 // 5MB
const ACCEPTED_TYPES = ['.xlsx', '.csv']
const ACCEPTED_MIME = [
  'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  'text/csv',
  'application/csv',
  'text/plain',
]

export class ImportFileError extends Error {
  constructor(
    message: string,
    public code: 'SIZE' | 'TYPE' | 'PARSE' | 'COLUMNS'
  ) {
    super(message)
    this.name = 'ImportFileError'
  }
}

function getFileExtension(name: string): string {
  const i = name.lastIndexOf('.')
  return i >= 0 ? name.slice(i).toLowerCase() : ''
}

export function validateImportFile(file: File): void {
  if (file.size > MAX_FILE_SIZE_BYTES) {
    throw new ImportFileError('File must be 5MB or smaller.', 'SIZE')
  }
  const ext = getFileExtension(file.name)
  const okType = ACCEPTED_TYPES.some((t) => ext === t) || ACCEPTED_MIME.includes(file.type)
  if (!okType) {
    throw new ImportFileError('Please upload a .xlsx or .csv file.', 'TYPE')
  }
}

/** Parse a single CSV line handling quoted fields (e.g. "Smith, John") */
function parseCSVLine(line: string): string[] {
  const out: string[] = []
  let i = 0
  while (i < line.length) {
    if (line[i] === '"') {
      let end = i + 1
      const part: string[] = []
      while (end < line.length) {
        if (line[end] === '"') {
          if (line[end + 1] === '"') {
            part.push('"')
            end += 2
          } else {
            end += 1
            break
          }
        } else {
          part.push(line[end])
          end += 1
        }
      }
      out.push(part.join('').trim())
      i = end
      if (line[i] === ',') i += 1
    } else {
      const comma = line.indexOf(',', i)
      const value = (comma >= 0 ? line.slice(i, comma) : line.slice(i)).trim()
      out.push(value)
      i = comma >= 0 ? comma + 1 : line.length
    }
  }
  return out
}

function findColumnIndex(headers: string[], ...names: string[]): number {
  const lower = headers.map((h) => h.trim().toLowerCase())
  for (const name of names) {
    const idx = lower.indexOf(name.trim().toLowerCase())
    if (idx >= 0) return idx
  }
  return -1
}

/** Parse CSV text into rows with headers; map to ImportedContact using Name and Phone columns. */
function parseCSVText(text: string): ImportedContact[] {
  const lines = text.split(/\r?\n/).filter((line) => line.trim().length > 0)
  if (lines.length < 2) return []

  const headerRow = parseCSVLine(lines[0])
  const nameIdx = findColumnIndex(headerRow, 'name', 'full name', 'client name')
  const phoneIdx = findColumnIndex(headerRow, 'phone', 'phone number', 'contact', 'mobile', 'number')
  if (nameIdx < 0 || phoneIdx < 0) {
    throw new ImportFileError(
      'File must contain "Name" and "Phone" columns (headers in first row).',
      'COLUMNS'
    )
  }

  const contacts: ImportedContact[] = []
  for (let i = 1; i < lines.length; i++) {
    const row = parseCSVLine(lines[i])
    const name = (row[nameIdx] ?? '').trim()
    const phone = (row[phoneIdx] ?? '').trim()
    if (name || phone) {
      contacts.push({
        id: `import-${i}`,
        name: name || '—',
        phone: phone || '—',
      })
    }
  }
  return contacts
}

/** Parse CSV file (read as text). */
export function parseCSVFile(file: File): Promise<ImportedContact[]> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => {
      try {
        const text = (reader.result as string) ?? ''
        const contacts = parseCSVText(text)
        if (contacts.length === 0) {
          reject(new ImportFileError('No valid rows found. Ensure first row has headers and data has Name and Phone.', 'PARSE'))
        } else {
          resolve(contacts)
        }
      } catch (e) {
        reject(e instanceof ImportFileError ? e : new ImportFileError('Failed to parse CSV.', 'PARSE'))
      }
    }
    reader.onerror = () => reject(new ImportFileError('Failed to read file.', 'PARSE'))
    reader.readAsText(file, 'UTF-8')
  })
}

/** Parse XLSX file using dynamic import of xlsx. */
export async function parseXLSXFile(file: File): Promise<ImportedContact[]> {
  const { read, utils } = await import('xlsx')
  const data = await file.arrayBuffer()
  const wb = read(data, { type: 'array' })
  const firstSheet = wb.Sheets[wb.SheetNames[0]]
  if (!firstSheet) {
    throw new ImportFileError('No sheet found in the file.', 'PARSE')
  }
  const rows: string[][] = utils.sheet_to_json(firstSheet, { header: 1, defval: '' })
  if (rows.length < 2) {
    throw new ImportFileError('Sheet must have a header row and at least one data row.', 'PARSE')
  }

  const headers = rows[0].map((c) => String(c ?? '').trim())
  const nameIdx = findColumnIndex(headers, 'name', 'full name', 'client name')
  const phoneIdx = findColumnIndex(headers, 'phone', 'phone number', 'contact', 'mobile', 'number')
  if (nameIdx < 0 || phoneIdx < 0) {
    throw new ImportFileError(
      'Sheet must contain "Name" and "Phone" columns (in the first row).',
      'COLUMNS'
    )
  }

  const contacts: ImportedContact[] = []
  for (let i = 1; i < rows.length; i++) {
    const row = rows[i] ?? []
    const name = String(row[nameIdx] ?? '').trim()
    const phone = String(row[phoneIdx] ?? '').trim()
    if (name || phone) {
      contacts.push({
        id: `import-${i}`,
        name: name || '—',
        phone: phone || '—',
      })
    }
  }
  if (contacts.length === 0) {
    throw new ImportFileError('No valid rows found. Ensure data has Name and Phone values.', 'PARSE')
  }
  return contacts
}

export async function parseImportFile(file: File): Promise<ImportedContact[]> {
  validateImportFile(file)
  const ext = getFileExtension(file.name)
  if (ext === '.xlsx') {
    return parseXLSXFile(file)
  }
  return parseCSVFile(file)
}
