'use client'

import { MagnifyingGlassIcon, ClockIcon } from '@heroicons/react/24/outline'

interface HeroSectionProps {
  searchTerm: string
  setSearchTerm: (term: string) => void
  background?: {
    type: 'image' | 'color'
    value: string
  }
}

export default function HeroSection({ 
  searchTerm, 
  setSearchTerm, 
  background
}: HeroSectionProps) {
  return (
    <section 
      className="py-16 relative"
      style={{
        backgroundColor: background?.type === 'color' ? background.value : 'transparent',
        backgroundImage: background?.type === 'image' ? `url(${background.value})` : 'none',
        backgroundSize: background?.type === 'image' ? 'cover' : 'auto',
        backgroundPosition: background?.type === 'image' ? 'center' : 'auto',
        backgroundRepeat: background?.type === 'image' ? 'no-repeat' : 'auto',
        minHeight: '500px'
      }}
    >
      {/* Overlay for better text visibility */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/20"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 drop-shadow-lg">
              ห้องสมุดอิเทศบัญ
            </h1>
            <p className="text-xl text-white/90 drop-shadow-md">
              ศูนย์รวมความรู้และการเรียนรู้แห่งใหม่
            </p>
          </div>
          
          <div className="space-y-8">
            {/* Full-width Search Box */}
            <div className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl p-8 shadow-2xl">
              <h2 className="text-xl font-semibold text-white mb-6 flex items-center">
                <MagnifyingGlassIcon className="h-6 w-6 mr-2" />
                ค้นหาข้อมูล
              </h2>
              <div className="relative">
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="ค้นหาหนังสือ, ข่าวสาร, หรือบริการ..."
                  className="w-full px-5 py-4 pl-12 border border-white/30 rounded-xl focus:ring-2 focus:ring-white/50 focus:border-transparent bg-white/10 backdrop-blur-sm text-white placeholder-white/70 text-lg"
                />
                <MagnifyingGlassIcon className="absolute left-4 top-4.5 h-6 w-6 text-white/70" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
