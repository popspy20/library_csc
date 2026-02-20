'use client'

import { MagnifyingGlassIcon, ClockIcon } from '@heroicons/react/24/outline'

interface SearchAndStatusProps {
  searchTerm: string
  setSearchTerm: (term: string) => void
  openTime: string
  currentTime: string
  isOpen: boolean
  background?: {
    type: 'image' | 'color'
    value: string
  }
}

export default function SearchAndStatus({ 
  searchTerm, 
  setSearchTerm, 
  openTime, 
  currentTime, 
  isOpen,
  background
}: SearchAndStatusProps) {
  return (
    <section className="py-8 bg-transparent">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8">
            {/* Search Box */}
            <div className="backdrop-blur-md bg-white/20 border border-white/30 rounded-xl p-6 shadow-lg">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">ค้นหาข้อมูล</h2>
              <div className="relative">
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="ค้นหาหนังสือ, ข่าวสาร, หรือบริการ..."
                  className="w-full px-4 py-3 pl-10 border border-white/30 rounded-lg focus:ring-2 focus:ring-blue-500/50 focus:border-transparent bg-white/20 backdrop-blur-sm text-gray-900 placeholder-gray-600"
                />
                <MagnifyingGlassIcon className="absolute left-3 top-3.5 h-5 w-5 text-gray-600" />
              </div>
            </div>

            {/* Library Status */}
            <div className="backdrop-blur-md bg-white/20 border border-white/30 rounded-xl p-6 shadow-lg">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">สถานะการเปิด-ปิด</h2>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-700">เวลาทำการ: {openTime}</p>
                  <p className="text-sm text-gray-700">เวลาปัจจุบัน: {currentTime}</p>
                </div>
                <div className={`px-4 py-2 rounded-full text-sm font-medium ${
                  isOpen 
                    ? 'bg-green-500/30 text-green-800 border border-green-400/50' 
                    : 'bg-red-500/30 text-red-800 border border-red-400/50'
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
