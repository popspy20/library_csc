'use client'

import { useState, useEffect } from 'react'
import { PlusIcon, PencilIcon, TrashIcon, ClockIcon, ChatBubbleLeftRightIcon } from '@heroicons/react/24/outline'

interface Setting {
  id: number
  key: string
  value: string
}

const defaultSettings = [
  { key: 'open_time', label: 'เวลาทำการ', icon: ClockIcon, type: 'text' },
  { key: 'close_time', label: 'เวลาปิดทำการ', icon: ClockIcon, type: 'text' },
  { key: 'chatbot_prompt', label: 'คำสั่ง Chatbot', icon: ChatBubbleLeftRightIcon, type: 'textarea' },
]

export default function SettingsManagement() {
  const [settings, setSettings] = useState<Setting[]>([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [editingSetting, setEditingSetting] = useState<Setting | null>(null)
  const [formData, setFormData] = useState({
    key: '',
    value: ''
  })

  useEffect(() => {
    fetchSettings()
  }, [])

  const fetchSettings = async () => {
    try {
      const response = await fetch('/api/settings')
      const data = await response.json()
      setSettings(Array.isArray(data) ? data : [])
    } catch (error) {
      console.error('Failed to fetch settings:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    try {
      const url = editingSetting ? `/api/settings/${editingSetting.id}` : '/api/settings'
      const method = editingSetting ? 'PUT' : 'POST'
      
      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })

      if (response.ok) {
        await fetchSettings()
        resetForm()
      }
    } catch (error) {
      console.error('Failed to save setting:', error)
    }
  }

  const handleEdit = (item: Setting) => {
    setEditingSetting(item)
    setFormData({
      key: item.key,
      value: item.value
    })
    setShowForm(true)
  }

  const handleDelete = async (id: number) => {
    if (confirm('คุณต้องการลบการตั้งค่านี้ใช่หรือไม่?')) {
      try {
        const response = await fetch(`/api/settings/${id}`, {
          method: 'DELETE',
        })

        if (response.ok) {
          await fetchSettings()
        }
      } catch (error) {
        console.error('Failed to delete setting:', error)
      }
    }
  }

  const handleQuickEdit = async (key: string, value: string) => {
    try {
      const response = await fetch(`/api/settings/key/${key}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ value }),
      })

      if (response.ok) {
        await fetchSettings()
      }
    } catch (error) {
      console.error('Failed to update setting:', error)
    }
  }

  const resetForm = () => {
    setFormData({ key: '', value: '' })
    setEditingSetting(null)
    setShowForm(false)
  }

  const getSettingValue = (key: string) => {
    const setting = settings.find(s => s.key === key)
    return setting?.value || ''
  }

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  return (
    <div>
      <div className="mb-8 flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">ตั้งค่าระบบ</h1>
          <p className="mt-2 text-gray-600">จัดการการตั้งค่าต่างๆ ของระบบ</p>
        </div>
        <button
          onClick={() => setShowForm(true)}
          className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-purple-600 hover:bg-purple-700"
        >
          <PlusIcon className="h-5 w-5 mr-2" />
          เพิ่มตั้งค่าใหม่
        </button>
      </div>

      {/* Quick Settings */}
      <div className="mb-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
        {defaultSettings.map((setting) => {
          const Icon = setting.icon
          const currentValue = getSettingValue(setting.key)
          
          return (
            <div key={setting.key} className="bg-white shadow rounded-lg p-6">
              <div className="flex items-center mb-4">
                <Icon className="h-6 w-6 text-purple-600 mr-3" />
                <h3 className="text-lg font-medium text-gray-900">{setting.label}</h3>
              </div>
              
              {setting.type === 'textarea' ? (
                <textarea
                  rows={4}
                  value={currentValue}
                  onChange={(e) => handleQuickEdit(setting.key, e.target.value)}
                  placeholder={`กรอก${setting.label}...`}
                  className="w-full rounded-md border-gray-300 shadow-sm focus:border-purple-500 focus:ring-purple-500 sm:text-sm"
                />
              ) : (
                <input
                  type="text"
                  value={currentValue}
                  onChange={(e) => handleQuickEdit(setting.key, e.target.value)}
                  placeholder={`กรอก${setting.label}...`}
                  className="w-full rounded-md border-gray-300 shadow-sm focus:border-purple-500 focus:ring-purple-500 sm:text-sm"
                />
              )}
              
              <p className="mt-2 text-xs text-gray-500">Key: {setting.key}</p>
            </div>
          )
        })}
      </div>

      {/* All Settings Table */}
      <div className="bg-white shadow overflow-hidden sm:rounded-md">
        <div className="px-6 py-4 border-b border-gray-200">
          <h3 className="text-lg font-medium text-gray-900">การตั้งค่าทั้งหมด</h3>
        </div>
        <ul className="divide-y divide-gray-200">
          {settings.length === 0 ? (
            <li className="px-6 py-4 text-center text-gray-500">
              ไม่มีข้อมูลการตั้งค่า
            </li>
          ) : (
            settings.map((item) => (
              <li key={item.id} className="px-6 py-4">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <h3 className="text-sm font-medium text-gray-900">{item.key}</h3>
                    <p className="mt-1 text-sm text-gray-500 line-clamp-2">{item.value}</p>
                  </div>
                  <div className="flex items-center space-x-2 ml-4">
                    <button
                      onClick={() => handleEdit(item)}
                      className="p-2 text-blue-600 hover:text-blue-800"
                    >
                      <PencilIcon className="h-5 w-5" />
                    </button>
                    <button
                      onClick={() => handleDelete(item.id)}
                      className="p-2 text-red-600 hover:text-red-800"
                    >
                      <TrashIcon className="h-5 w-5" />
                    </button>
                  </div>
                </div>
              </li>
            ))
          )}
        </ul>
      </div>

      {showForm && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          <div className="flex items-end justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
            <div className="fixed inset-0 bg-gray-500 bg-opacity-75" onClick={resetForm}></div>
            
            <div className="inline-block align-bottom bg-white rounded-lg text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-lg sm:w-full">
              <form onSubmit={handleSubmit}>
                <div className="bg-white px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
                  <h3 className="text-lg font-medium text-gray-900 mb-4">
                    {editingSetting ? 'แก้ไขตั้งค่า' : 'เพิ่มตั้งค่าใหม่'}
                  </h3>
                  
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700">Key</label>
                      <input
                        type="text"
                        required
                        value={formData.key}
                        onChange={(e) => setFormData({...formData, key: e.target.value})}
                        placeholder="เช่น open_time, chatbot_prompt"
                        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-purple-500 focus:ring-purple-500 sm:text-sm"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700">Value</label>
                      <textarea
                        required
                        rows={4}
                        value={formData.value}
                        onChange={(e) => setFormData({...formData, value: e.target.value})}
                        placeholder="ค่าของตั้งค่า"
                        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-purple-500 focus:ring-purple-500 sm:text-sm"
                      />
                    </div>
                  </div>
                </div>
                
                <div className="bg-gray-50 px-4 py-3 sm:px-6 sm:flex sm:flex-row-reverse">
                  <button
                    type="submit"
                    className="w-full inline-flex justify-center rounded-md border border-transparent shadow-sm px-4 py-2 bg-purple-600 text-base font-medium text-white hover:bg-purple-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500 sm:ml-3 sm:w-auto sm:text-sm"
                  >
                    {editingSetting ? 'บันทึกการแก้ไข' : 'เพิ่มตั้งค่า'}
                  </button>
                  <button
                    type="button"
                    onClick={resetForm}
                    className="mt-3 w-full inline-flex justify-center rounded-md border border-gray-300 shadow-sm px-4 py-2 bg-white text-base font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 sm:mt-0 sm:ml-3 sm:w-auto sm:text-sm"
                  >
                    ยกเลิก
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
