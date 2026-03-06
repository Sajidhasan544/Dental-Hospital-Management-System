'use client'

import { useEffect, useState } from 'react'
import PatientSidebar from '@/components/PatientSidebar'
import PatientNavbar from '@/components/PatientNavbar'

export default function PatientLayout({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const userData = localStorage.getItem('user')
    if (!userData) {
      window.location.href = '/login'
      return
    }
    const user = JSON.parse(userData)
    if (user.role !== 'PATIENT') {
      window.location.href = '/dashboard'
      return
    }
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setLoading(false)
  }, [])

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50">
      <div className="w-10 h-10 border-4 border-sky-500 border-t-transparent rounded-full animate-spin"></div>
    </div>
  )

  return (
    <div className="min-h-screen bg-slate-50 flex">
      <PatientSidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <div className="flex-1 flex flex-col min-w-0">
        <PatientNavbar onMenuClick={() => setSidebarOpen(true)} />
        <main className="flex-1 p-4 sm:p-6">
          {children}
        </main>
      </div>
    </div>
  )
}