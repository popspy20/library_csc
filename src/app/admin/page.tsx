'use client'

import { useState, useEffect } from 'react'
import { NewspaperIcon, BookOpenIcon, CogIcon } from '@heroicons/react/24/outline'

interface Stats {
  newsCount: number
  booksCount: number
  settingsCount: number
}

export default function AdminDashboard() {
  const [stats, setStats] = useState<Stats>({
    newsCount: 0,
    booksCount: 0,
    settingsCount: 0
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [newsRes, booksRes, settingsRes] = await Promise.all([
          fetch('/api/news'),
          fetch('/api/books'),
          fetch('/api/settings')
        ])

        const [newsData, booksData, settingsData] = await Promise.all([
          newsRes.json(),
          booksRes.json(),
          settingsRes.json()
        ])

        setStats({
          newsCount: Array.isArray(newsData) ? newsData.length : 0,
          booksCount: Array.isArray(booksData) ? booksData.length : 0,
          settingsCount: Array.isArray(settingsData) ? settingsData.length : 0
        })
      } catch (error) {
        console.error('Failed to fetch stats:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchStats()
  }, [])

  const statCards = [
    {
      name: 'ข่าวประชาสัมพันธ์',
      value: stats.newsCount,
      icon: NewspaperIcon,
      color: 'bg-blue-500',
      href: '/admin/news'
    },
    {
      name: 'หนังสือใหม่',
      value: stats.booksCount,
      icon: BookOpenIcon,
      color: 'bg-green-500',
      href: '/admin/books'
    },
    {
      name: 'ตั้งค่าระบบ',
      value: stats.settingsCount,
      icon: CogIcon,
      color: 'bg-purple-500',
      href: '/admin/settings'
    }
  ]

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <p className="mt-2 text-gray-600">ยินดีต้อนรับสู่ระบบจัดการห้องสมุด</p>
      </div>

      {loading ? (
        <div className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {statCards.map((stat) => (
            <a
              key={stat.name}
              href={stat.href}
              className="block transform transition-all duration-200 hover:scale-105"
            >
              <div className="overflow-hidden rounded-lg bg-white shadow hover:shadow-lg">
                <div className="p-6">
                  <div className="flex items-center">
                    <div className={`flex-shrink-0 rounded-md p-3 ${stat.color}`}>
                      <stat.icon className="h-6 w-6 text-white" />
                    </div>
                    <div className="ml-5 w-0 flex-1">
                      <dl>
                        <dt className="text-sm font-medium text-gray-500 truncate">
                          {stat.name}
                        </dt>
                        <dd className="text-lg font-semibold text-gray-900">
                          {stat.value}
                        </dd>
                      </dl>
                    </div>
                  </div>
                </div>
              </div>
            </a>
          ))}
        </div>
      )}

      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="bg-white shadow rounded-lg p-6">
          <h3 className="text-lg font-medium text-gray-900 mb-4">การใช้งานล่าสุด</h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between py-2 border-b">
              <span className="text-sm text-gray-600">ผู้ใช้งานทั้งหมด</span>
              <span className="text-sm font-medium text-gray-900">-</span>
            </div>
            <div className="flex items-center justify-between py-2 border-b">
              <span className="text-sm text-gray-600">การจองห้องวันนี้</span>
              <span className="text-sm font-medium text-gray-900">-</span>
            </div>
            <div className="flex items-center justify-between py-2">
              <span className="text-sm text-gray-600">ข่าวที่เผยแพร่</span>
              <span className="text-sm font-medium text-gray-900">{stats.newsCount}</span>
            </div>
          </div>
        </div>

        <div className="bg-white shadow rounded-lg p-6">
          <h3 className="text-lg font-medium text-gray-900 mb-4">ข้อมูลล่าสุด</h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between py-2 border-b">
              <span className="text-sm text-gray-600">หนังสือใหม่</span>
              <span className="text-sm font-medium text-gray-900">{stats.booksCount}</span>
            </div>
            <div className="flex items-center justify-between py-2 border-b">
              <span className="text-sm text-gray-600">การตั้งค่า</span>
              <span className="text-sm font-medium text-gray-900">{stats.settingsCount}</span>
            </div>
            <div className="flex items-center justify-between py-2">
              <span className="text-sm text-gray-600">สถานะระบบ</span>
              <span className="text-sm font-medium text-green-600">ปกติ</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
