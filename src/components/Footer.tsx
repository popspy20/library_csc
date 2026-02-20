'use client'

import { 
  PhoneIcon,
  EnvelopeIcon,
  MapPinIcon,
  GlobeAltIcon
} from '@heroicons/react/24/outline'

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Location */}
          <div>
            <h3 className="text-lg font-semibold mb-4">ที่อยู่</h3>
            <div className="flex items-start space-x-2">
              <MapPinIcon className="h-5 w-5 mt-1 flex-shrink-0" />
              <p className="text-sm">
                123 ถนนเส้นม<br />
                แขวงเวียง 10330<br />
                ประเทศไทย
              </p>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-semibold mb-4">ติดต่อ</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-2">
                <PhoneIcon className="h-5 w-5 flex-shrink-0" />
                <p className="text-sm">02-123-4567</p>
              </div>
              <div className="flex items-center space-x-2">
                <EnvelopeIcon className="h-5 w-5 flex-shrink-0" />
                <p className="text-sm">info@library.ac.th</p>
              </div>
            </div>
          </div>

          {/* Opening Hours */}
          <div>
            <h3 className="text-lg font-semibold mb-4">เวลาทำการ</h3>
            <p className="text-sm">
              จันทร์ - ศุกร์: 08:00 - 20:00<br />
              หยุดวัน: ปิด
            </p>
          </div>

          {/* Related Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">เว็บไซต์ที่เกี่ยวข้อง</h3>
            <div className="space-y-2">
              <a href="https://www.moe.go.th" className="text-sm hover:text-blue-400 transition-colors">
                <GlobeAltIcon className="inline h-4 w-4 mr-1" />
                กระทรวการศึกษาการ
              </a>
              <a href="https://www.go.th" className="text-sm hover:text-blue-400 transition-colors">
                <GlobeAltIcon className="inline h-4 w-4 mr-1" />
                องค์การส่งเสริมราชการ
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center">
          <p className="text-sm text-gray-400">
            © 2024 ห้องสมุดอิเทศบัญ. สงวนลิขสิทธิ์สิทธิ์
          </p>
        </div>
      </div>
    </footer>
  )
}
