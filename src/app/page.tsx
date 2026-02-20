'use client'

import { useState, useEffect } from 'react'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation, Pagination, Autoplay } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'
import { 
  MagnifyingGlassIcon, 
  ClockIcon, 
  BookOpenIcon, 
  NewspaperIcon,
  CalendarIcon,
  UserGroupIcon,
  PhoneIcon,
  EnvelopeIcon,
  MapPinIcon,
  GlobeAltIcon
} from '@heroicons/react/24/outline'

interface News {
  id: number
  title: string
  content: string
  image_url: string | null
  created_at: string
}

interface Setting {
  id: number
  key: string
  value: string
}

export default function HomePage() {
  const [news, setNews] = useState<News[]>([])
  const [settings, setSettings] = useState<Setting[]>([])
  const [isOpen, setIsOpen] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [newsRes, settingsRes] = await Promise.all([
          fetch('/api/news'),
          fetch('/api/settings')
        ])

        const [newsData, settingsData] = await Promise.all([
          newsRes.json(),
          settingsRes.json()
        ])

        setNews(Array.isArray(newsData) ? newsData.slice(0, 6) : [])
        setSettings(Array.isArray(settingsData) ? settingsData : [])
      } catch (error) {
        console.error('Failed to fetch data:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [])

  const openTime = settings.find(s => s.key === 'open_time')?.value || '08:00 - 20:00'
  const currentTime = new Date().toLocaleTimeString('th-TH', { 
    hour: '2-digit', 
    minute: '2-digit' 
  })
  
  const isLibraryOpen = () => {
    const [openHour, openMinute] = openTime.split(':')[0].split('-')[0].trim().split(':')
    const [closeHour, closeMinute] = openTime.split('-')[1].trim().split(':')
    
    const now = new Date()
    const currentHour = now.getHours()
    const currentMinute = now.getMinutes()
    
    const openTimeInMinutes = parseInt(openHour) * 60 + parseInt(openMinute)
    const closeTimeInMinutes = parseInt(closeHour) * 60 + parseInt(closeMinute)
    const currentTimeInMinutes = currentHour * 60 + currentMinute
    
    return currentTimeInMinutes >= openTimeInMinutes && currentTimeInMinutes <= closeTimeInMinutes
  }

  const quickAccessItems = [
    { icon: BookOpenIcon, label: 'ค้นหาหนังสือ', color: 'bg-blue-500' },
    { icon: CalendarIcon, label: 'จองห้อง', color: 'bg-green-500' },
    { icon: NewspaperIcon, label: 'ข่าวสาร', color: 'bg-purple-500' },
    { icon: UserGroupIcon, label: 'บริการสมาชิก', color: 'bg-orange-500' },
    { icon: ClockIcon, label: 'ประวัติการใช้', color: 'bg-red-500' },
    { icon: MagnifyingGlassIcon, label: 'ค้นหา', color: 'bg-indigo-500' }
  ]

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-md sticky top-0 z-50">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                <BookOpenIcon className="h-6 w-6 text-white" />
              </div>
              <h1 className="text-xl font-bold text-gray-900">ห้องสมุดอิเทศบัญ</h1>
            </div>

            {/* Main Menu */}
            <nav className="hidden md:flex space-x-8">
              <a href="#home" className="text-gray-700 hover:text-blue-600 px-3 py-2 rounded-md text-sm font-medium transition-colors">หน้าแรก</a>
              <a href="#services" className="text-gray-700 hover:text-blue-600 px-3 py-2 rounded-md text-sm font-medium transition-colors">บริการ</a>
              <a href="#news" className="text-gray-700 hover:text-blue-600 px-3 py-2 rounded-md text-sm font-medium transition-colors">ข่าวสาร</a>
              <a href="#contact" className="text-gray-700 hover:text-blue-600 px-3 py-2 rounded-md text-sm font-medium transition-colors">ติดต่อ</a>
            </nav>

            {/* Mobile menu button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-blue-500"
            >
              <span className="sr-only">Open main menu</span>
              {!isOpen ? (
                <svg className="block h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="block h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {isOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1">
              <a href="#home" className="text-gray-700 hover:text-blue-600 block px-3 py-2 rounded-md text-base font-medium">หน้าแรก</a>
              <a href="#services" className="text-gray-700 hover:text-blue-600 block px-3 py-2 rounded-md text-base font-medium">บริการ</a>
              <a href="#news" className="text-gray-700 hover:text-blue-600 block px-3 py-2 rounded-md text-base font-medium">ข่าวสาร</a>
              <a href="#contact" className="text-gray-700 hover:text-blue-600 block px-3 py-2 rounded-md text-base font-medium">ติดต่อ</a>
            </div>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main>
        {/* News Slideshow */}
        <section className="bg-gradient-to-r from-blue-600 to-purple-600 py-12">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              {news.length > 0 ? (
                <Swiper
                  modules={[Navigation, Pagination, Autoplay]}
                  spaceBetween={30}
                  slidesPerView={1}
                  navigation
                  pagination={{ clickable: true }}
                  autoplay={{ delay: 5000, disableOnInteraction: false }}
                  loop={true}
                  className="rounded-xl overflow-hidden"
                >
                  {news.map((item) => (
                    <SwiperSlide key={item.id}>
                      <div className="relative h-96 bg-white rounded-xl overflow-hidden">
                        {item.image_url && (
                          <img
                            src={item.image_url}
                            alt={item.title}
                            className="w-full h-full object-cover"
                          />
                        )}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end">
                          <div className="p-6 text-white">
                            <h3 className="text-2xl font-bold mb-2">{item.title}</h3>
                            <p className="text-sm opacity-90 line-clamp-2">{item.content}</p>
                          </div>
                        </div>
                      </div>
                    </SwiperSlide>
                  ))}
                </Swiper>
              ) : (
                <div className="h-96 bg-white rounded-xl flex items-center justify-center">
                  <p className="text-gray-500">ไม่มีข่าวประชาสัมพันธ์</p>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Search and Status */}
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
                      isLibraryOpen() 
                        ? 'bg-green-100 text-green-800' 
                        : 'bg-red-100 text-red-800'
                    }`}>
                      {isLibraryOpen() ? '🟢 เปิด' : '🔴 ปิด'}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Quick Access */}
        <section className="py-12 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <h2 className="text-2xl font-bold text-center text-gray-900 mb-8">เข้าถึงอย่างรวด</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
                {quickAccessItems.map((item, index) => {
                  const Icon = item.icon
                  return (
                    <a
                      key={index}
                      href="#"
                      className={`${item.color} hover:opacity-90 transition-all duration-200 transform hover:scale-105 rounded-xl p-6 text-white text-center shadow-lg`}
                    >
                      <Icon className="h-8 w-8 mx-auto mb-3" />
                      <p className="text-sm font-medium">{item.label}</p>
                    </a>
                  )
                })}
              </div>
            </div>
          </div>
        </section>

        {/* News and Facebook Feeds */}
        <section id="news" className="py-12 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <div className="grid lg:grid-cols-10 gap-8">
                {/* News Feed - 70% */}
                <div className="lg:col-span-7">
                  <h2 className="text-2xl font-bold text-gray-900 mb-8">ข่าวประชาสัมพันธ์</h2>
                  <div className="grid md:grid-cols-2 gap-6">
                    {news.length > 0 ? (
                      news.map((item) => (
                        <div key={item.id} className="bg-gray-50 rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow duration-200">
                          {item.image_url && (
                            <img
                              src={item.image_url}
                              alt={item.title}
                              className="w-full h-48 object-cover"
                            />
                          )}
                          <div className="p-6">
                            <h3 className="text-lg font-semibold text-gray-900 mb-2">{item.title}</h3>
                            <p className="text-gray-600 text-sm line-clamp-3 mb-4">{item.content}</p>
                            <div className="flex items-center justify-between">
                              <span className="text-xs text-gray-500">
                                {new Date(item.created_at).toLocaleDateString('th-TH', {
                                  year: 'numeric',
                                  month: 'long',
                                  day: 'numeric'
                                })}
                              </span>
                              <a
                                href="#"
                                className="text-blue-600 hover:text-blue-800 text-sm font-medium"
                              >
                                อ่านต่อ...
                              </a>
                            </div>
                          </div>
                        </div>
                      ))
                    ) : (
                      <div className="col-span-2 text-center py-12">
                        <p className="text-gray-500">ไม่มีข่าวให้แสดง</p>
                      </div>
                    )}
                  </div>
                </div>

                {/* Facebook Feed - 30% */}
                <div className="lg:col-span-3">
                  <h2 className="text-xl font-bold text-gray-900 mb-6">Facebook Feed</h2>
                  <div className="bg-white rounded-lg shadow-md p-4 sticky top-20">
                    <div className="aspect-w-16 aspect-h-9 bg-gray-200 rounded-lg flex items-center justify-center min-h-[400px]">
                      <p className="text-gray-500">Facebook Feed จะแสดงที่นี่</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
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
                จันทร์ - ศุกร์: {openTime}<br />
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
    </div>
  )
}
