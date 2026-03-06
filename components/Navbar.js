'use client'

import { useEffect, useState } from 'react'

export default function Navbar({ onMenuClick }) {
  const [user, setUser] = useState(null)

  useEffect(() => {
    const userData = localStorage.getItem('user')
    if (userData) setUser(JSON.parse(userData))
  }, [])

  const handleLogout = () => {
    localStorage.removeItem('user')
    window.location.replace('/login')
  }

  return (
    <header className="bg-white border-b border-slate-100 px-6 py-4 flex items-center justify-between">
      <div className="flex items-center gap-4">
        <button
          onClick={onMenuClick}
          className="lg:hidden w-9 h-9 flex items-center justify-center rounded-xl bg-slate-50 hover:bg-sky-50 text-slate-500 hover:text-sky-500 transition text-lg"
        >
          ☰
        </button>
        <div>
          <h2 className="text-sm font-semibold text-slate-700">
            {new Date().toLocaleDateString('en-US', {
              weekday: 'long',
              year: 'numeric',
              month: 'long',
              day: 'numeric',
            })}
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">Have a great day at work!</p>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <button className="relative w-9 h-9 flex items-center justify-center rounded-xl bg-slate-50 hover:bg-sky-50 text-slate-500 hover:text-sky-500 transition">
          <span className="text-base">🔔</span>
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-400 rounded-full border-2 border-white"></span>
        </button>

        <div className="w-px h-8 bg-slate-100"></div>

        {user && (
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-sky-500 flex items-center justify-center shadow-sm shadow-sky-200">
              <span className="text-white font-bold text-sm">
                {user.name?.charAt(0).toUpperCase()}
              </span>
            </div>
            <div className="hidden sm:block">
              <p className="text-sm font-semibold text-slate-700 leading-tight">{user.name}</p>
              <p className="text-xs text-sky-400 font-medium">{user.role}</p>
            </div>
          </div>
        )}

        <button
          onClick={handleLogout}
          className="flex items-center gap-2 bg-red-50 hover:bg-red-100 text-red-400 text-xs font-semibold px-4 py-2 rounded-xl transition"
        >
          <span>↩</span>
          <span className="hidden sm:inline">Logout</span>
        </button>
      </div>
    </header>
  )
}