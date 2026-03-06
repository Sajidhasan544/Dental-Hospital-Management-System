'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'

export default function PatientNavbar({ onMenuClick }) {
  const [user, setUser] = useState(null)
  const [unread, setUnread] = useState(0)

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const userData = localStorage.getItem('user')
      if (userData) {
        try {
          const u = JSON.parse(userData)
          setUser(u)
          if (u._id) fetchUnread(u._id)
        } catch (err) {
          console.error('Error parsing user data:', err)
        }
      }
    }
  }, [])

  async function fetchUnread(userId) {
    try {
      const res = await fetch('/api/patient/notifications', {
        headers: { userId }
      })
      const data = await res.json()
      if (data.success) setUnread(data.unreadCount || 0)
    } catch (err) {
      console.error('Error fetching notifications:', err)
    }
  }

  return (
    <header className="bg-white border-b border-slate-100 px-4 sm:px-6 py-4 flex items-center justify-between sticky top-0 z-30 shadow-sm">

      {/* Left */}
      <div className="flex items-center gap-4">
        <button
          onClick={onMenuClick}
          className="lg:hidden w-10 h-10 flex items-center justify-center rounded-xl bg-slate-50 hover:bg-sky-50 text-slate-600 hover:text-sky-600 transition"
          type="button"
          aria-label="Toggle menu"
        >
          ☰
        </button>
        <div>
          <p className="text-sm font-bold text-slate-700">
            {new Date().toLocaleDateString('en-BD', { weekday: 'long', day: 'numeric', month: 'long' })}
          </p>
          <p className="text-xs text-slate-400">Patient Portal</p>
        </div>
      </div>

      {/* Right */}
      <div className="flex items-center gap-3">

        {/* Notifications */}
        <Link 
          href="/patient/notifications" 
          className="relative w-10 h-10 flex items-center justify-center rounded-xl bg-slate-50 hover:bg-sky-50 text-slate-600 hover:text-sky-600 transition"
        >
          <span className="text-lg">🔔</span>
          {unread > 0 && (
            <span className="absolute -top-1 -right-1 min-w-5 h-5 bg-red-500 text-white text-xs font-bold rounded-full flex items-center justify-center px-1">
              {unread > 9 ? '9+' : unread}
            </span>
          )}
        </Link>

        {/* Profile */}
        <Link 
          href="/patient/profile" 
          className="flex items-center gap-2 bg-sky-50 hover:bg-sky-100 border border-sky-100 px-3 py-2 rounded-xl transition"
        >
          <div className="w-7 h-7 bg-sky-500 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-xs">
              {user?.name?.charAt(0)?.toUpperCase() || 'U'}
            </span>
          </div>
          <span className="text-sm font-semibold text-slate-700 hidden sm:block">
            {user?.name || 'User'}
          </span>
        </Link>
      </div>
    </header>
  )
}