'use client'

import { ClockIcon } from '@heroicons/react/24/outline'

interface StatusBoxProps {
  openTime: string
  currentTime: string
  isOpen: boolean
}

export default function StatusBox({ openTime, currentTime, isOpen }: StatusBoxProps) {
  return (
    <div>
      <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
        <ClockIcon className="h-5 w-5 mr-2 text-blue-600" />
        สถานะการเปิด-ปิด
      </h2>
      <div className="space-y-3">
        <div className="flex justify-between items-center">
          <span className="text-gray-600 text-sm">เวลาทำการ:</span>
          <span className="text-gray-900 font-medium text-sm">{openTime}</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-gray-600 text-sm">เวลาปัจจุบัน:</span>
          <span className="text-gray-900 font-medium text-sm">{currentTime}</span>
        </div>
        <div className={`px-4 py-2 rounded-full text-sm font-medium text-center ${
          isOpen 
            ? 'bg-green-100 text-green-800 border border-green-200' 
            : 'bg-red-100 text-red-800 border border-red-200'
        }`}>
          {isOpen ? '🟢 เปิด' : '🔴 ปิด'}
        </div>
      </div>
    </div>
  )
}
