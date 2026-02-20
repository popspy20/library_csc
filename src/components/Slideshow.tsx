'use client'

import { useState, useEffect } from 'react'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation, Pagination, Autoplay } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'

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

interface SlideshowProps {
  slides: Slide[]
  background?: {
    type: 'image' | 'color'
    value: string
  }
}

export default function Slideshow({ slides, background }: SlideshowProps) {
  const handleSlideClick = (slide: Slide) => {
    if (slide.link_url) {
      if (slide.open_new_tab) {
        window.open(slide.link_url, '_blank')
      } else {
        window.location.href = slide.link_url
      }
    }
  }

  return (
    <div 
      className="py-12 relative"
      style={{
        backgroundColor: background?.type === 'color' ? background.value : 'transparent',
        backgroundImage: background?.type === 'image' ? `url(${background.value})` : 'none',
        backgroundSize: background?.type === 'image' ? 'cover' : 'auto',
        backgroundPosition: background?.type === 'image' ? 'center' : 'auto',
        backgroundRepeat: background?.type === 'image' ? 'no-repeat' : 'auto',
        minHeight: '400px'
      }}
    >
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          {slides.length > 0 ? (
            <Swiper
              modules={[Navigation, Pagination, Autoplay]}
              spaceBetween={30}
              slidesPerView={1}
              navigation
              pagination={{ clickable: true }}
              autoplay={{ delay: 5000, disableOnInteraction: false }}
              loop={true}
              className="rounded-xl overflow-hidden"
              style={{
                backgroundColor: 'transparent'
              }}
            >
              {slides.map((slide) => (
                <SwiperSlide key={slide.id}>
                  <div 
                    className="relative h-96 bg-transparent rounded-xl overflow-hidden cursor-pointer"
                    onClick={() => handleSlideClick(slide)}
                  >
                    <img
                      src={slide.image_url}
                      alt={slide.title}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        e.currentTarget.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTkyMCIgaGVpZ2h0PSIxMDgwIiB2aWV3Qm94PSIwIDAgMTkyMCAxMDgwIiBmaWxsPSIjZjNmNGY2IiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPgo8cmVjdCB3aWR0aD0iMTkyMCIgaGVpZ2h0PSIxMDgwIiBmaWxsPSIjZTBlMGUwIi8+CjxwYXRoIGQ9Ik05NjAgNTQwQzEwMDguOTkgNTQwIDEwNDAgNTY5LjAxIDEwNDAgNjAwQzEwNDAgNjMwLjk5IDEwMDguOTkgNjYwIDk2MCA2NjBDOTExLjAxIDY2MCA4ODAgNjMwLjk5IDg4MCA2MDBDODgwIDU2OS4wMSA5MTEuMDEgNTQwIDk2MCA1NDBaIiBmaWxsPSIjOUNBM0FGIi8+Cjx0ZXh0IHg9Ijk2MCIgeT0iNTQwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmb250LXNpemU9IjE2IiBmaWxsPSIjNjY3Njg2Ij5JbWFnZSBOb3QgRm91bmQ8L3RleHQ+Cjwvc3ZnPgo='
                        e.currentTarget.alt = 'Image not available'
                      }}
                    />
                    {slide.link_url && (
                      <div className="absolute bottom-4 left-4">
                        <div className="bg-black/50 text-white px-3 py-2 rounded-lg text-sm">
                          <span>คลิกเพื่อไปยังลิงก์</span>
                          {slide.open_new_tab && (
                            <span className="ml-2 bg-white/20 px-2 py-1 rounded text-xs">New Tab</span>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          ) : (
            <div className="h-96 bg-transparent rounded-xl flex items-center justify-center">
              <p className="text-gray-500">ไม่มีสไลด์โชว์</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
