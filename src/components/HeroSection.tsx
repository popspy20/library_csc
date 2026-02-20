'use client'

import { useState } from 'react'
import { MagnifyingGlassIcon } from '@heroicons/react/24/outline'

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
  const [searchType, setSearchType] = useState<'ku' | 'one' | 'kuplus'>('ku')
  const [kuSearchType, setKuSearchType] = useState('X')
  const [kuSearchArg, setKuSearchArg] = useState('')
  const [oneSearchOption, setOneSearchOption] = useState('1')
  const [oneSearchTerm, setOneSearchTerm] = useState('')
  const [kuPlusOption, setKuPlusOption] = useState('1')
  const [kuPlusSearchTerm, setKuPlusSearchTerm] = useState('')

  const getSearchTypeText = () => {
    switch (searchType) {
      case 'ku':
        return 'การค้นหา: KU Library Catalog (OPAC)'
      case 'one':
        return 'การค้นหา: One Search'
      case 'kuplus':
        return 'การค้นหา: KU+ : Search Other Thai Libraries'
      default:
        return 'การค้นหา: KU Library Catalog (OPAC)'
    }
  }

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
              {/* Display current search type */}
              <div className="text-center mb-6">
                <h2 className="text-2xl font-semibold text-white px-4 py-2 rounded-lg inline-block">
                  {getSearchTypeText()}
                </h2>
              </div>

              {/* Search type selector */}
              <div className="mb-6">
                <div className="flex justify-center">
                  <div className="w-full max-w-md">
                    <label className="text-white text-sm mb-2 font-semibold px-3 py-1 rounded block text-center">เลือกการค้นหา:</label>
                    <select 
                      value={searchType}
                      onChange={(e) => setSearchType(e.target.value as 'ku' | 'one' | 'kuplus')}
                      className="w-full px-4 py-2 rounded-lg bg-white/90 border border-gray-400 text-gray-900 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    >
                      <option value="ku">🔵 KU Library Catalog (OPAC)</option>
                      <option value="one">🔍 One Search</option>
                      <option value="kuplus">🌐 KU+ : Search Other Thai Libraries</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* KU Library Catalog Form */}
              {searchType === 'ku' && (
                <form 
                  action="https://intanin.lib.ku.ac.th/search*thx" 
                  method="post" 
                  target="_blank"
                  className="space-y-4"
                >
                  <div className="flex flex-col md:flex-row gap-4 items-end">
                    <div className="md:w-[30%]">
                      <label className="text-white text-sm mb-2 font-semibold px-3 py-1 rounded block">ประเภทการค้นหา:</label>
                      <select 
                        value={kuSearchType}
                        onChange={(e) => setKuSearchType(e.target.value)}
                        className="w-full px-4 py-3 rounded-lg bg-white/90 border border-blue-400 text-gray-900 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      >
                        <option value="a">👤 ผู้แต่ง</option>
                        <option value="t">📖 ชื่อเรื่อง</option>
                        <option value="d">🏷️ หัวเรื่อง</option>
                        <option value="X">🔑 คำสำคัญ</option>
                        <option value="e">🏢 สำนักพิมพ์</option>
                        <option value="i">📚 ISBN/ISSN</option>
                        <option value="c">📋 เลขหมู่ LC</option>
                        <option value="v">🏥 เลขหมู่ NLM</option>
                        <option value="f">📊 เลขหมู่ Dewey</option>
                        <option value="h">📁 เลขหมู่ระบบอื่น</option>
                      </select>
                    </div>
                    
                    <div className="flex-1">
                      <input 
                        type="hidden" 
                        name="SORT" 
                        value="D" 
                      />
                      
                      <input
                        type="text"
                        name="searcharg"
                        value={kuSearchArg}
                        onChange={(e) => setKuSearchArg(e.target.value)}
                        placeholder="ระบุคำค้นหา..."
                        className="w-full px-5 py-3 border border-gray-400 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white/90 text-gray-900 placeholder-gray-500"
                      />
                    </div>
                  </div>
                  
                  <div className="flex gap-4 justify-center">
                    <button 
                      type="submit"
                      value="Search"
                      className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors"
                    >
                      Search
                    </button>
                    <button 
                      type="button"
                      onClick={() => window.open('https://intanin.lib.ku.ac.th/search/X')}
                      className="px-6 py-3 bg-gray-600 hover:bg-gray-700 text-white rounded-lg font-medium transition-colors"
                    >
                      Advance search
                    </button>
                  </div>
                </form>
              )}

              {/* One Search Form */}
              {searchType === 'one' && (
                <form 
                  action="https://search.ebscohost.com/login.aspx" 
                  method="get" 
                  target="_blank"
                  className="space-y-4"
                >
                  <input type="hidden" name="direct" value="true" />
                  <input type="hidden" name="scope" value="site" />
                  <input type="hidden" name="site" value="eds-live" />
                  <input type="hidden" name="authtype" value="ip,guest" />
                  <input type="hidden" name="custid" value="s3145386" />
                  <input type="hidden" name="groupid" value="main" />
                  <input type="hidden" name="profile" value="eds" />
                  
                  <div className="flex flex-wrap gap-4 justify-center mb-4">
                    <label className="flex items-center text-gray-900 bg-white/90 px-3 py-2 rounded-lg border border-blue-400/50">
                      <input 
                        type="radio" 
                        name="option" 
                        value="1" 
                        checked={oneSearchOption === '1'}
                        onChange={(e) => setOneSearchOption(e.target.value)}
                        className="mr-2"
                      />
                      <span className="font-medium">🔑 คำสำคัญ</span>
                    </label>
                    <label className="flex items-center text-gray-900 bg-white/90 px-3 py-2 rounded-lg border border-green-400/50">
                      <input 
                        type="radio" 
                        name="option" 
                        value="2" 
                        checked={oneSearchOption === '2'}
                        onChange={(e) => setOneSearchOption(e.target.value)}
                        className="mr-2"
                      />
                      <span className="font-medium">📖 ชื่อเรื่อง</span>
                    </label>
                    <label className="flex items-center text-gray-900 bg-white/90 px-3 py-2 rounded-lg border border-purple-400/50">
                      <input 
                        type="radio" 
                        name="option" 
                        value="3" 
                        checked={oneSearchOption === '3'}
                        onChange={(e) => setOneSearchOption(e.target.value)}
                        className="mr-2"
                      />
                      <span className="font-medium">✍️ ผู้แต่ง</span>
                    </label>
                  </div>
                  
                  <div className="flex gap-4 items-center justify-center">
                    <input
                      type="text"
                      name="bquery"
                      value={oneSearchTerm}
                      onChange={(e) => setOneSearchTerm(e.target.value)}
                      placeholder="ระบุคำค้นหา..."
                      className="flex-1 max-w-md px-5 py-3 border border-gray-400 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white/90 text-gray-900 placeholder-gray-500"
                    />
                  </div>
                  
                  <div className="flex justify-center">
                    <button 
                      type="submit"
                      className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors"
                    >
                      Search
                    </button>
                  </div>
                </form>
              )}

              {/* KU+ Form */}
              {searchType === 'kuplus' && (
                <form 
                  action="https://search.ebscohost.com/login.aspx" 
                  method="get" 
                  target="_blank"
                  className="space-y-4"
                >
                  <input type="hidden" name="direct" value="true" />
                  <input type="hidden" name="scope" value="site" />
                  <input type="hidden" name="site" value="eds-live" />
                  <input type="hidden" name="authtype" value="ip,guest" />
                  <input type="hidden" name="custid" value="s3145386" />
                  <input type="hidden" name="groupid" value="main" />
                  <input type="hidden" name="profile" value="ill" />
                  
                  <div className="flex flex-wrap gap-4 justify-center mb-4">
                    <label className="flex items-center text-gray-900 bg-white/90 px-3 py-2 rounded-lg border border-orange-400/50">
                      <input 
                        type="radio" 
                        name="option" 
                        value="1" 
                        checked={kuPlusOption === '1'}
                        onChange={(e) => setKuPlusOption(e.target.value)}
                        className="mr-2"
                      />
                      <span className="font-medium">🔑 คำสำคัญ</span>
                    </label>
                    <label className="flex items-center text-gray-900 bg-white/90 px-3 py-2 rounded-lg border border-teal-400/50">
                      <input 
                        type="radio" 
                        name="option" 
                        value="2" 
                        checked={kuPlusOption === '2'}
                        onChange={(e) => setKuPlusOption(e.target.value)}
                        className="mr-2"
                      />
                      <span className="font-medium">📖 ชื่อเรื่อง</span>
                    </label>
                    <label className="flex items-center text-gray-900 bg-white/90 px-3 py-2 rounded-lg border border-pink-400/50">
                      <input 
                        type="radio" 
                        name="option" 
                        value="3" 
                        checked={kuPlusOption === '3'}
                        onChange={(e) => setKuPlusOption(e.target.value)}
                        className="mr-2"
                      />
                      <span className="font-medium">✍️ ผู้แต่ง</span>
                    </label>
                  </div>
                  
                  <div className="flex gap-4 items-center justify-center">
                    <input
                      type="text"
                      name="bquery"
                      value={kuPlusSearchTerm}
                      onChange={(e) => setKuPlusSearchTerm(e.target.value)}
                      placeholder="ระบุคำค้นหา..."
                      className="flex-1 max-w-md px-5 py-3 border border-gray-400 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 bg-white/90 text-gray-900 placeholder-gray-500"
                    />
                  </div>
                  
                  <div className="flex justify-center">
                    <button 
                      type="submit"
                      className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors"
                    >
                      Search
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
