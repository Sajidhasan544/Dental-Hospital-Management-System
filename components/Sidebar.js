'use client'

import { usePathname } from 'next/navigation'

const menuItems = [
  { icon: '🏠', label: 'Dashboard', href: '/dashboard' },
  { icon: '📅', label: 'Appointments', href: '/dashboard/appointments' },
  { icon: '👥', label: 'Patients', href: '/dashboard/patients' },
  { icon: '👨‍⚕️', label: 'Doctors', href: '/dashboard/doctors' },
  { icon: '🦷', label: 'Sessions', href: '/dashboard/sessions' },
  { icon: '💰', label: 'Earnings', href: '/dashboard/earnings' },
  { icon: '📦', label: 'Inventory', href: '/dashboard/inventory' },
  { icon: '⚙️', label: 'Settings', href: '/dashboard/settings' },
  { icon: '💊', label: 'Treatments', href: '/dashboard/treatments' },
  { icon: '💬', label: 'Messages', href: '/dashboard/messages' },
  { icon: '📝', label: 'Blog', href: '/dashboard/blog' },
  { icon: '🖼️', label: 'Gallery', href: '/dashboard/gallery' },
]

export default function Sidebar({ onClose, isOpen }) {
  const pathname = usePathname()

  const activeClass = 'flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium bg-sky-50 text-sky-600 border border-sky-100'
  const inactiveClass = 'flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium text-slate-500 hover:bg-slate-50 hover:text-slate-700 transition-all duration-150'

  const sidebarClass = isOpen
    ? 'fixed top-0 left-0 z-30 h-full w-64 bg-white flex flex-col border-r border-slate-100 shadow-lg translate-x-0 transition-transform duration-300 lg:static lg:shadow-none'
    : 'fixed top-0 left-0 z-30 h-full w-64 bg-white flex flex-col border-r border-slate-100 shadow-lg -translate-x-full transition-transform duration-300 lg:static lg:translate-x-0 lg:shadow-none'

  return (
    <div>
      {isOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-20 z-20 lg:hidden" onClick={onClose} />
      )}
      <div className={sidebarClass}>
        <div className="px-6 py-5 border-b border-slate-100">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-sky-500 flex items-center justify-center">
                <span className="text-xl">🦷</span>
              </div>
              <div>
                <h1 className="text-base font-bold text-slate-800">DentalCare</h1>
                <p className="text-xs text-slate-400">Hospital System</p>
              </div>
            </div>
            <button onClick={onClose} className="lg:hidden text-slate-400 text-lg">✕</button>
          </div>
        </div>

        <div className="px-6 pt-5 pb-2">
          <p className="text-xs font-semibold text-slate-400 uppercase tracking-widest">Main Menu</p>
        </div>

        <nav className="flex-1 px-3 space-y-0.5 overflow-y-auto">
          {menuItems.map((item) => {
            const isActive = pathname === item.href
            return (
              <a key={item.href} href={item.href} onClick={onClose} className={isActive ? activeClass : inactiveClass}>
                <span className="text-base w-5 text-center">{item.icon}</span>
                <span>{item.label}</span>
                {isActive && <span className="ml-auto w-2 h-2 rounded-full bg-sky-400"></span>}
              </a>
            )
          })}
        </nav>

        <div className="p-4 border-t border-slate-100">
          <div className="bg-sky-50 rounded-2xl px-4 py-3 flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-sky-500 flex items-center justify-center">
              <span className="text-white text-xs font-bold">DC</span>
            </div>
            <div>
              <p className="text-xs font-semibold text-slate-700">DentalCare</p>
              <p className="text-xs text-slate-400">v1.0.0</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}