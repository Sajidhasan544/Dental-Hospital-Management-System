'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

const menuItems = [
  { icon: '🏠', label: 'Dashboard', href: '/patient' },
  { icon: '📅', label: 'Appointments', href: '/patient/appointments' },
  { icon: '🦷', label: 'My Sessions', href: '/patient/sessions' },
  { icon: '💰', label: 'My Bills', href: '/patient/bills' },
  { icon: '🔔', label: 'Notifications', href: '/patient/notifications' },
  { icon: '⭐', label: 'Reviews', href: '/patient/reviews' },
  { icon: '👤', label: 'Profile', href: '/patient/profile' },
]

export default function PatientSidebar({ isOpen, onClose }) {
  const [user, setUser] = useState(null)
  const pathname = usePathname()

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const userData = localStorage.getItem('user')
      if (userData) setUser(JSON.parse(userData))
    }
  }, [])

  return (
    <>
      {/* Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-40 z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside className={`fixed top-0 left-0 h-full w-64 bg-white border-r border-slate-100 shadow-xl z-50 transform transition-transform duration-300 lg:translate-x-0 lg:static lg:shadow-none ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}>

        {/* Logo */}
        <div className="flex items-center gap-3 px-6 py-5 border-b border-slate-100">
          <div className="w-10 h-10 bg-sky-500 rounded-xl flex items-center justify-center shadow-md shadow-sky-200">
            <span className="text-xl">🦷</span>
          </div>
          <div>
            <h1 className="font-bold text-slate-800 text-sm">DentalCare</h1>
            <p className="text-xs text-sky-500 font-medium">Patient Portal</p>
          </div>
          <button 
            onClick={onClose} 
            className="lg:hidden ml-auto w-7 h-7 flex items-center justify-center rounded-lg bg-slate-100 text-slate-500 hover:bg-slate-200 transition"
            type="button"
          >
            ✕
          </button>
        </div>

        {/* User Info */}
        {user && (
          <div className="px-4 py-4 border-b border-slate-100">
            <div className="flex items-center gap-3 bg-sky-50 rounded-2xl p-3 border border-sky-100">
              <div className="w-10 h-10 bg-sky-500 rounded-xl flex items-center justify-center shadow-sm">
                <span className="text-white font-bold">{user.name?.charAt(0)?.toUpperCase() || 'U'}</span>
              </div>
              <div className="min-w-0">
                <p className="text-sm font-bold text-slate-700 truncate">{user.name || 'User'}</p>
                <p className="text-xs text-slate-400 truncate">{user.email || 'No email'}</p>
              </div>
            </div>
          </div>
        )}

        {/* Menu */}
        <nav className="p-4 space-y-1 flex-1 overflow-y-auto">
          {menuItems.map(item => (
            <Link
              key={item.href}
              href={item.href}
              onClick={onClose}
              className={`flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium transition ${
                pathname === item.href
                  ? 'bg-sky-50 text-sky-600 border border-sky-100'
                  : 'text-slate-500 hover:bg-slate-50 hover:text-slate-700'
              }`}
            >
              <span>{item.icon}</span>
              <span>{item.label}</span>
            </Link>
          ))}
        </nav>

        {/* Logout */}
        <div className="p-4 border-t border-slate-100">
          <button
            onClick={() => {
              if (typeof window !== 'undefined') {
                localStorage.removeItem('user')
                localStorage.removeItem('token')
                window.location.href = '/'
              }
            }}
            className="w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium text-red-500 hover:bg-red-50 transition"
            type="button"
          >
            <span>🚪</span>
            <span>Logout</span>
          </button>
        </div>
      </aside>
    </>
  )
}