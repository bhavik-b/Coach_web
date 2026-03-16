import { Download } from 'lucide-react'

const EarningsHeader = () => {
  return (
    <>
      <div className="flex justify-between items-center mb-6 px-1">
        <h2 className="fs-28 font-bold text-gray-900">Total earning</h2>
        <button className="p-2.5 bg-white rounded-lg border border-[#E2E8F0] shadow-sm hover:bg-gray-50 transition-colors">
          <Download className="w-5 h-5 text-gray-600" />
        </button>
      </div>
      <div className="border-b border-gray-100 mb-8 -mx-8"></div>
    </>
  )
}

export default EarningsHeader
