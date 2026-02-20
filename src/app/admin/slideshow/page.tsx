'use client'

import { useState, useEffect, useRef } from 'react'
import { 
  PhotoIcon, 
  PlusIcon, 
  TrashIcon, 
  PencilIcon,
  ArrowPathIcon,
  LinkIcon,
  ArrowUpTrayIcon,
  Bars3Icon,
  CheckIcon,
  XMarkIcon
} from '@heroicons/react/24/outline'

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

export default function SlideshowManagement() {
  const [slides, setSlides] = useState<Slide[]>([])
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [uploading, setUploading] = useState(false)
  const [editingSlide, setEditingSlide] = useState<Slide | null>(null)
  const [isAdding, setIsAdding] = useState(false)
  const [formData, setFormData] = useState({
    title: '',
    image_url: '',
    link_url: '',
    open_new_tab: true,
    sort_order: 0,
    is_active: true
  })
  const [draggedItem, setDraggedItem] = useState<number | null>(null)
  const [dragOverItem, setDragOverItem] = useState<number | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    fetchSlides()
  }, [])

  const fetchSlides = async () => {
    try {
      const response = await fetch('/api/slides')
      const data = await response.json()
      setSlides(Array.isArray(data) ? data : [])
    } catch (error) {
      console.error('Failed to fetch slides:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleAddSlide = async () => {
    if (!formData.image_url) {
      alert('กรุณาอัพโหลดรูปภาพหรือใส่ URL รูปภาพก่อนเพิ่มสไลด์')
      return
    }

    setSubmitting(true)
    
    try {
      const response = await fetch('/api/slides', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          title: `สไลด์ #${Date.now()}` // Generate auto title
        })
      })

      if (response.ok) {
        setFormData({
          title: '',
          image_url: '',
          link_url: '',
          open_new_tab: true,
          sort_order: 0,
          is_active: true
        })
        setIsAdding(false)
        fetchSlides()
      } else {
        const errorData = await response.json()
        alert(`เกิดข้อผิดพลาด: ${errorData.error || 'ไม่สามารถเพิ่มสไลด์ได้'}`)
      }
    } catch (error) {
      console.error('Failed to add slide:', error)
      alert('เกิดข้อผิดพลาดในการเชื่อมต่อ กรุณาลองใหม่')
    } finally {
      setSubmitting(false)
    }
  }

  const handleUpdateSlide = async () => {
    if (!editingSlide) return
    
    if (!formData.image_url) {
      alert('กรุณาอัพโหลดรูปภาพหรือใส่ URL รูปภาพก่อนบันทึก')
      return
    }

    setSubmitting(true)

    try {
      const response = await fetch(`/api/slides/${editingSlide.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      })

      if (response.ok) {
        setEditingSlide(null)
        setFormData({
          title: '',
          image_url: '',
          link_url: '',
          open_new_tab: true,
          sort_order: 0,
          is_active: true
        })
        fetchSlides()
      } else {
        const errorData = await response.json()
        alert(`เกิดข้อผิดพลาด: ${errorData.error || 'ไม่สามารถแก้ไขสไลด์ได้'}`)
      }
    } catch (error) {
      console.error('Failed to update slide:', error)
      alert('เกิดข้อผิดพลาดในการเชื่อมต่อ กรุณาลองใหม่')
    } finally {
      setSubmitting(false)
    }
  }

  const handleDeleteSlide = async (id: number) => {
    if (!confirm('คุณต้องการลบสไลด์นี้ใช่หรือไม่?')) return

    try {
      const response = await fetch(`/api/slides/${id}`, {
        method: 'DELETE'
      })
      
      if (response.ok) {
        fetchSlides()
      } else {
        const errorData = await response.json()
        alert(`ลบสไลด์ไม่สำเร็จ: ${errorData.error || 'Unknown error'}`)
      }
    } catch (error) {
      console.error('Failed to delete slide:', error)
      alert('เกิดข้อผิดพลาดในการเชื่อมต่อ กรุณาลองใหม่')
    }
  }

  const handleReorder = async (slideOrders: { id: number; sort_order: number }[]) => {
    try {
      const response = await fetch('/api/slides/reorder', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ slideOrders })
      })

      if (response.ok) {
        fetchSlides()
      }
    } catch (error) {
      console.error('Failed to reorder slides:', error)
    }
  }

  const handleDragStart = (e: React.DragEvent, index: number) => {
    setDraggedItem(index)
    e.dataTransfer.effectAllowed = 'move'
  }

  const handleDragOver = (e: React.DragEvent, index: number) => {
    e.preventDefault()
    e.dataTransfer.dropEffect = 'move'
    setDragOverItem(index)
  }

  const handleDrop = (e: React.DragEvent, dropIndex: number) => {
    e.preventDefault()
    
    if (draggedItem === null || draggedItem === dropIndex) return

    const draggedSlide = slides[draggedItem]
    const newSlides = [...slides]
    newSlides.splice(draggedItem, 1)
    newSlides.splice(dropIndex, 0, draggedSlide)

    const slideOrders = newSlides.map((slide, index) => ({
      id: slide.id,
      sort_order: index
    }))

    handleReorder(slideOrders)
    setDraggedItem(null)
    setDragOverItem(null)
  }

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    setUploading(true)

    try {
      const uploadFormData = new FormData()
      uploadFormData.append('file', file)

      const response = await fetch('/api/upload', {
        method: 'POST',
        body: uploadFormData
      })

      if (response.ok) {
        const data = await response.json()
        setFormData({ ...formData, image_url: data.imageUrl })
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

  const startEdit = (slide: Slide) => {
    setEditingSlide(slide)
    setFormData({
      title: slide.title,
      image_url: slide.image_url,
      link_url: slide.link_url || '',
      open_new_tab: slide.open_new_tab,
      sort_order: slide.sort_order,
      is_active: slide.is_active
    })
  }

  const cancelEdit = () => {
    setEditingSlide(null)
    setIsAdding(false)
    setFormData({
      title: '',
      image_url: '',
      link_url: '',
      open_new_tab: true,
      sort_order: 0,
      is_active: true
    })
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">จัดการสไลด์โชว์</h1>
        <p className="text-gray-600 mt-2">จัดการรูปภาพและลิงก์สำหรับแสดงในหน้าแรก</p>
      </div>

      {/* Add New Slide Button */}
      <div className="mb-6">
        <button
          onClick={() => setIsAdding(true)}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2"
        >
          <PlusIcon className="h-5 w-5" />
          เพิ่มสไลด์ใหม่
        </button>
      </div>

      {/* Add/Edit Form */}
      {(isAdding || editingSlide) && (
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <h3 className="text-lg font-semibold mb-4">
            {isAdding ? 'เพิ่มสไลด์ใหม่' : 'แก้ไขสไลด์'}
          </h3>
          
          <div className="grid grid-cols-1 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                รูปภาพ
              </label>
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
                      <ArrowUpTrayIcon className="h-5 w-5" />
                      อัพโหลดรูปภาพ
                    </>
                  )}
                </button>
                {formData.image_url && (
                  <span className="text-sm text-green-600 flex items-center gap-1">
                    <CheckIcon className="h-4 w-4" />
                    มีรูปภาพแล้ว
                  </span>
                )}
              </div>
              {formData.image_url && (
                <div className="mt-2">
                  <img
                    src={formData.image_url}
                    alt="Preview"
                    className="h-32 w-auto rounded-md border border-gray-200"
                    onError={(e) => {
                      e.currentTarget.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzIiIGhlaWdodD0iMzIiIHZpZXdCb3g9IjAgMCAzMiAzMiIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHJlY3Qgd2lkdGg9IjMyIiBoZWlnaHQ9IjMyIiBmaWxsPSIjRjNGNEY2Ii8+CjxwYXRoIGQ9Ik0xNiAyMkMxOS4zMTM3IDIyIDIyIDE5LjMxMzcgMjIgMTZDMjIgMTIuNjg2MyAxOS4zMTM3IDEwIDE2IDEwQzEyLjY4NjMgMTAgMTAgMTIuNjg2MyAxMCAxNkMxMCAxOS4zMTM3IDEyLjY4NjMgMjIgMTYgMjJaIiBmaWxsPSIjOUNBM0FGIi8+Cjwvc3ZnPgo='
                      e.currentTarget.alt = 'Image failed to load'
                    }}
                  />
                </div>
              )}
              <input
                type="text"
                value={formData.image_url}
                onChange={(e) => setFormData({ ...formData, image_url: e.target.value })}
                className="w-full mt-2 px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                placeholder="หรือใส่ URL รูปภาพโดยตรง"
              />
            </div>

            <div>
              <label className="flex items-center gap-2 text-gray-800 font-medium">
                <input
                  type="checkbox"
                  checked={formData.open_new_tab}
                  onChange={(e) => setFormData({ ...formData, open_new_tab: e.target.checked })}
                  className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                />
                <span>เปิดลิงก์ในแท็บใหม่ (ค่าเริ่มต้น)</span>
              </label>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-800 mb-2">
                ลิงก์ (ถ้ามี)
              </label>
              <input
                type="url"
                value={formData.link_url}
                onChange={(e) => setFormData({ ...formData, link_url: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500 text-gray-900"
                placeholder="https://example.com"
              />
            </div>
          </div>

          <div className="flex justify-end gap-2 mt-6">
            <button
              onClick={cancelEdit}
              disabled={submitting}
              className="bg-gray-200 text-gray-700 px-4 py-2 rounded-md hover:bg-gray-300 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              ยกเลิก
            </button>
            <button
              onClick={isAdding ? handleAddSlide : handleUpdateSlide}
              disabled={submitting || !formData.image_url}
              className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
            >
              {submitting ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                  {isAdding ? 'กำลังเพิ่ม...' : 'กำลังบันทึก...'}
                </>
              ) : (
                <>
                  {isAdding ? 'เพิ่มสไลด์' : 'บันทึกการแก้ไข'}
                </>
              )}
            </button>
          </div>
        </div>
      )}

      {/* Slides List */}
      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200">
          <h3 className="text-lg font-semibold">รายการสไลด์</h3>
        </div>
        
        {slides.length === 0 ? (
          <div className="p-8 text-center text-gray-500">
            <PhotoIcon className="h-12 w-12 mx-auto mb-4 text-gray-400" />
            <p>ยังไม่มีสไลด์ในระบบ</p>
            <p className="text-sm mt-2">คลิก "เพิ่มสไลด์ใหม่" เพื่อเริ่มต้น</p>
          </div>
        ) : (
          <div className="divide-y divide-gray-200">
            {slides.map((slide, index) => (
              <div
                key={slide.id}
                draggable
                onDragStart={(e) => handleDragStart(e, index)}
                onDragOver={(e) => handleDragOver(e, index)}
                onDrop={(e) => handleDrop(e, index)}
                className={`p-4 hover:bg-gray-50 transition-colors cursor-move ${
                  dragOverItem === index ? 'bg-blue-50 border-t-2 border-blue-400' : ''
                }`}
              >
                <div className="flex items-center gap-4">
                  <Bars3Icon className="h-5 w-5 text-gray-400 cursor-move" />
                  
                  <div className="flex-shrink-0">
                    <img
                      src={slide.image_url}
                      alt={slide.title}
                      className="h-16 w-24 object-cover rounded-md border border-gray-200"
                    />
                  </div>

                  <div className="flex-1">
                    <div className="flex items-center gap-4">
                      <span className="text-sm font-medium text-gray-900">สไลด์ #{slide.id}</span>
                      {!slide.is_active && (
                        <span className="text-red-600 font-medium text-sm">ปิดใช้งาน</span>
                      )}
                    </div>
                    {slide.link_url && (
                      <div className="flex items-center gap-1 text-sm text-blue-600 mt-1">
                        <LinkIcon className="h-4 w-4" />
                        <span>{slide.link_url}</span>
                        {slide.open_new_tab && (
                          <span className="text-xs bg-gray-100 px-2 py-1 rounded">New Tab</span>
                        )}
                      </div>
                    )}
                    <div className="flex items-center gap-4 mt-2 text-xs text-gray-500">
                      <span>ลำดับ: {slide.sort_order}</span>
                      <span>สร้าง: {new Date(slide.created_at).toLocaleDateString('th-TH')}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => startEdit(slide)}
                      className="p-2 text-blue-600 hover:bg-blue-50 rounded-md transition-colors"
                      title="แก้ไข"
                    >
                      <PencilIcon className="h-5 w-5" />
                    </button>
                    <button
                      onClick={() => handleDeleteSlide(slide.id)}
                      className="p-2 text-red-600 hover:bg-red-50 rounded-md transition-colors"
                      title="ลบ"
                    >
                      <TrashIcon className="h-5 w-5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {slides.length > 0 && (
        <div className="mt-4 text-sm text-gray-600 bg-blue-50 p-4 rounded-lg">
          <p className="font-medium mb-2">💡 คำแนะนำ:</p>
          <ul className="list-disc list-inside space-y-1">
            <li>ลากแถวเพื่อจัดลำดับสไลด์</li>
            <li>สไลด์จะแสดงตามลำดับที่กำหนด (จากน้อยไปมาก)</li>
            <li>ขนาดรูปภาพที่แนะนำ: 1920x1080 พิกเซล (16:9)</li>
            <li>รูปภาพควรมีขนาดไม่เกิน 2MB</li>
          </ul>
        </div>
      )}
    </div>
  )
}
