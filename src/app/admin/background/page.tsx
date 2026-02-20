'use client'

import { useState, useEffect, useRef } from 'react'
import { PhotoIcon, SwatchIcon, CheckIcon } from '@heroicons/react/24/outline'

interface BackgroundSettings {
  type: 'image' | 'color'
  value: string
}

const presetColors = [
  '#ffffff', '#f3f4f6', '#e5e7eb', '#d1d5db',
  '#fef3c7', '#fde68a', '#fcd34d', '#fbbf24',
  '#dbeafe', '#bfdbfe', '#93c5fd', '#60a5fa',
  '#d1fae5', '#a7f3d0', '#6ee7b7', '#34d399',
  '#fce7f3', '#fbcfe8', '#f9a8d4', '#f472b6',
  '#e9d5ff', '#d8b4fe', '#c084fc', '#a855f7',
  '#fed7aa', '#fdba74', '#fb923c', '#f97316'
]

export default function BackgroundManagement() {
  const [settings, setSettings] = useState<BackgroundSettings>({
    type: 'color',
    value: '#ffffff'
  })
  const [uploading, setUploading] = useState(false)
  const [previewUrl, setPreviewUrl] = useState<string>('')
  const fileInputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    fetchBackgroundSettings()
  }, [])

  const fetchBackgroundSettings = async () => {
    try {
      const response = await fetch('/api/settings/background')
      if (response.ok) {
        const data = await response.json()
        setSettings(data)
        if (data.type === 'image') {
          setPreviewUrl(data.value)
        }
      }
    } catch (error) {
      console.error('Error fetching background settings:', error)
    }
  }

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    setUploading(true)

    try {
      const formData = new FormData()
      formData.append('file', file)

      const response = await fetch('/api/upload', {
        method: 'POST',
        body: formData
      })

      if (response.ok) {
        const data = await response.json()
        setSettings({ ...settings, type: 'image', value: data.imageUrl })
        setPreviewUrl(data.imageUrl)
      } else {
        alert('อัพโหลดรูปภาพไม่สำเร็จ กรุณาลองใหม่')
      }
    } catch (error) {
      console.error('Error uploading image:', error)
      alert('เกิดข้อผิดพลาดในการอัพโหลดรูปภาพ')
    } finally {
      setUploading(false)
    }
  }

  const handleColorSelect = (color: string) => {
    setSettings({ ...settings, type: 'color', value: color })
    setPreviewUrl('')
  }

  const handleSave = async () => {
    try {
      const response = await fetch('/api/settings/background', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(settings)
      })

      if (response.ok) {
        alert('บันทึกการตั้งค่าพื้นหลังเรียบร้อย')
      } else {
        alert('บันทึกการตั้งค่าไม่สำเร็จ กรุณาลองใหม่')
      }
    } catch (error) {
      console.error('Error saving background settings:', error)
      alert('เกิดข้อผิดพลาดในการบันทึกข้อมูล')
    }
  }

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">จัดการพื้นหลัง</h1>
        <p className="text-gray-600 mt-1">เลือกรูปภาพหรือสีพื้นหลังสำหรับหน้าแรก</p>
      </div>

      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        {/* Type Selection */}
        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-3">ประเภทพื้นหลัง</label>
          <div className="flex gap-4">
            <button
              onClick={() => setSettings({ ...settings, type: 'color', value: '#ffffff' })}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg border-2 transition-colors ${
                settings.type === 'color'
                  ? 'border-blue-500 bg-blue-50 text-blue-700'
                  : 'border-gray-300 hover:border-gray-400'
              }`}
            >
              <SwatchIcon className="h-5 w-5" />
              สีพื้นหลัง
            </button>
            <button
              onClick={() => setSettings({ ...settings, type: 'image', value: '' })}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg border-2 transition-colors ${
                settings.type === 'image'
                  ? 'border-blue-500 bg-blue-50 text-blue-700'
                  : 'border-gray-300 hover:border-gray-400'
              }`}
            >
              <PhotoIcon className="h-5 w-5" />
              รูปภาพพื้นหลัง
            </button>
          </div>
        </div>

        {/* Color Selection */}
        {settings.type === 'color' && (
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-3">เลือกสีพื้นหลัง</label>
            <div className="grid grid-cols-8 gap-2 mb-4">
              {presetColors.map((color) => (
                <button
                  key={color}
                  onClick={() => handleColorSelect(color)}
                  className={`h-12 w-full rounded-lg border-2 transition-all hover:scale-105 ${
                    settings.type === 'color' && settings.value === color
                      ? 'border-blue-500 shadow-lg'
                      : 'border-gray-300'
                  }`}
                  style={{ backgroundColor: color }}
                >
                  {settings.type === 'color' && settings.value === color && (
                    <CheckIcon className="h-6 w-6 mx-auto text-white drop-shadow-lg" />
                  )}
                </button>
              ))}
            </div>
            <div className="flex items-center gap-3">
              <label className="text-sm text-gray-600">สีกำหนดเอง:</label>
              <input
                type="color"
                value={settings.type === 'color' ? settings.value : '#ffffff'}
                onChange={(e) => handleColorSelect(e.target.value)}
                className="h-10 w-20 border border-gray-300 rounded cursor-pointer"
              />
              <input
                type="text"
                value={settings.type === 'color' ? settings.value : '#ffffff'}
                onChange={(e) => handleColorSelect(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-lg text-sm"
                placeholder="#ffffff"
              />
            </div>
          </div>
        )}

        {/* Image Upload */}
        {settings.type === 'image' && (
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-3">อัพโหลดรูปภาพพื้นหลัง</label>
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="hidden"
                />
                <button
                  onClick={() => fileInputRef.current?.click()}
                  disabled={uploading}
                  className="bg-gray-100 text-gray-700 px-4 py-2 rounded-md hover:bg-gray-200 transition-colors flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {uploading ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-gray-600"></div>
                      กำลังอัพโหลด...
                    </>
                  ) : (
                    <>
                      <PhotoIcon className="h-5 w-5" />
                      อัพโหลดรูปภาพ
                    </>
                  )}
                </button>
                {settings.value && (
                  <span className="text-sm text-green-600 flex items-center gap-1">
                    <CheckIcon className="h-4 w-4" />
                    มีรูปภาพแล้ว
                  </span>
                )}
              </div>

              {/* Preview */}
              {(previewUrl || settings.value) && (
                <div className="mt-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2">พรีวิว</label>
                  <div className="border-2 border-gray-300 rounded-lg overflow-hidden">
                    <img
                      src={previewUrl || settings.value}
                      alt="Background preview"
                      className="w-full h-48 object-cover"
                      onError={(e) => {
                        e.currentTarget.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzIiIGhlaWdodD0iMzIiIHZpZXdCb3g9IjAgMCAzMiAzMiIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHJlY3Qgd2lkdGg9IjMyIiBoZWlnaHQ9IjMyIiBmaWxsPSIjRjNGNEY2Ii8+CjxwYXRoIGQ9Ik0xNiAyMkMxOS4zMTM3IDIyIDIyIDE5LjMxMzcgMjIgMTZDMjIgMTIuNjg2MyAxOS4zMTM3IDEwIDE2IDEwQzEyLjY4NjMgMTAgMTAgMTIuNjg2MyAxMCAxNkMxMCAxOS4zMTM3IDEyLjY4NjMgMjIgMTYgMjJaIiBmaWxsPSIjOUNBM0FGIi8+Cjwvc3ZnPgo='
                        e.currentTarget.alt = 'Image failed to load'
                      }}
                    />
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Save Button */}
        <div className="flex justify-end">
          <button
            onClick={handleSave}
            className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
          >
            บันทึกการตั้งค่า
          </button>
        </div>
      </div>
    </div>
  )
}
