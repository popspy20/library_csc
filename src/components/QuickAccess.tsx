'use client'

import { 
  BookOpenIcon, 
  CalendarIcon,
  NewspaperIcon,
  UserGroupIcon,
  ClockIcon,
  MagnifyingGlassIcon
} from '@heroicons/react/24/outline'

interface QuickAccessItem {
  icon: React.ComponentType<any>
  label: string
  color: string
}

interface QuickAccessProps {
  items: QuickAccessItem[]
}

export default function QuickAccess({ items }: QuickAccessProps) {
  return (
    <section className="py-12 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl font-bold text-center text-gray-900 mb-8">เข้าถึงอย่างรวด</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {items.map((item, index) => {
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
  )
}
