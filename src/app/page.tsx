'use client'

import { useState, useEffect } from 'react'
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
import Slideshow from '@/components/Slideshow'
import QuickAccess from '@/components/QuickAccess'
import Footer from '@/components/Footer'
import HeroSection from '@/components/HeroSection'
import StatusBox from '@/components/StatusBox'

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

interface Slide {
  id: number
  title: string
  image_url: string
  link_url: string | null
  open_new_tab: boolean
  sort_order: number
  is_active: boolean
  created_at: string
  updated_at: string
}

interface BackgroundSettings {
  type: 'image' | 'color'
  value: string
}

export default function HomePage() {
  const [news, setNews] = useState<News[]>([])
  const [settings, setSettings] = useState<Setting[]>([])
  const [slides, setSlides] = useState<Slide[]>([])
  const [background, setBackground] = useState<BackgroundSettings>({
    type: 'color',
    value: '#ffffff'
  })
  const [isOpen, setIsOpen] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [newsRes, settingsRes, slidesRes, backgroundRes] = await Promise.all([
          fetch('/api/news'),
          fetch('/api/settings'),
          fetch('/api/slides'),
          fetch('/api/settings/background')
        ])

        const [newsData, settingsData, slidesData, backgroundData] = await Promise.all([
          newsRes.json(),
          settingsRes.json(),
          slidesRes.json(),
          backgroundRes.json()
        ])

        setNews(Array.isArray(newsData) ? newsData.slice(0, 6) : [])
        setSettings(Array.isArray(settingsData) ? settingsData : [])
        setSlides(Array.isArray(slidesData) ? slidesData.filter(s => s.is_active) : [])
        setBackground(backgroundData)
      } catch (error) {
        console.error('Error fetching data:', error)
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
        {/* Hero Section with Background and Search */}
        <HeroSection 
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          background={background}
        />

        {/* Slideshow and Status - Unified Container */}
        <div className="container mx-auto px-4">
          <div className="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden">
            <div className="grid lg:grid-cols-12 gap-0">
              {/* Slideshow - 10 columns */}
              <div className="lg:col-span-10 p-6">
                <Slideshow slides={slides} />
              </div>
              
              {/* Status Box - 2 columns */}
              <div className="lg:col-span-2 bg-gray-50 p-6 border-l border-gray-200">
                <StatusBox 
                  openTime={openTime}
                  currentTime={currentTime}
                  isOpen={isLibraryOpen()}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Quick Access */}
        <QuickAccess items={quickAccessItems} />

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
      <Footer />
    </div>
  )
}
