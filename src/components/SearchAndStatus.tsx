'use client'

import { MagnifyingGlassIcon, ClockIcon } from '@heroicons/react/24/outline'

interface SearchAndStatusProps {
  searchTerm: string
  setSearchTerm: (term: string) => void
  openTime: string
  currentTime: string
  isOpen: boolean
}

export default function SearchAndStatus({ 
  searchTerm, 
  setSearchTerm, 
  openTime, 
  currentTime, 
  isOpen 
}: SearchAndStatusProps) {
  return (
    <section className="py-8 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8">
            {/* Search Box */}
            <div className="bg-gray-50 rounded-lg p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">ค้นหาข้อมูล</h2>
              <div className="relative">
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="ค้นหาหนังสือ, ข่าวสาร, หรือบริการ..."
                  className="w-full px-4 py-3 pl-10 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                <MagnifyingGlassIcon className="absolute left-3 top-3.5 h-5 w-5 text-gray-400" />
              </div>
            </div>

            {/* Library Status */}
            <div className="bg-gray-50 rounded-lg p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">สถานะการเปิด-ปิด</h2>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">เวลาทำการ: {openTime}</p>
                  <p className="text-sm text-gray-600">เวลาปัจจุบัน: {currentTime}</p>
                </div>
                <div className={`px-4 py-2 rounded-full text-sm font-medium ${
                  isOpen 
                    ? 'bg-green-100 text-green-800' 
                    : 'bg-red-100 text-red-800'
                }`}>
                  {isOpen ? '🟢 เปิด' : '🔴 ปิด'}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
