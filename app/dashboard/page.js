'use client'

import { useEffect, useState } from 'react'

const quickLinks = [
  { label: 'New Appointment', icon: '📅', href: '/dashboard/appointments', color: 'bg-sky-500' },
  { label: 'Add Patient', icon: '👥', href: '/dashboard/patients', color: 'bg-blue-500' },
  { label: 'View Sessions', icon: '🦷', href: '/dashboard/sessions', color: 'bg-teal-500' },
  { label: 'Check Inventory', icon: '📦', href: '/dashboard/inventory', color: 'bg-indigo-500' },
]

const systemInfo = [
  { label: 'System Version', value: 'v1.0.0' },
  { label: 'Database', value: 'MongoDB Atlas' },
  { label: 'Last Login', value: 'Just now' },
]

export default function DashboardPage() {
  const [user, setUser] = useState(null)
  const [stats, setStats] = useState({
    totalPatients: 0,
    todayAppointments: 0,
    activeSessions: 0,
    todayEarning: 0,
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const userData = localStorage.getItem('user')
    if (userData) setUser(JSON.parse(userData))
    fetchStats()
  }, [])

  async function fetchStats() {
    try {
      const res = await fetch('/api/dashboard')
      const data = await res.json()
      if (data.success) setStats(data.stats)
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  const statCards = [
    { label: 'Total Patients', value: stats.totalPatients, icon: '👥', bg: 'bg-blue-50', iconBg: 'bg-blue-100', text: 'text-blue-600', sub: 'Registered patients' },
    { label: "Today's Appointments", value: stats.todayAppointments, icon: '📅', bg: 'bg-sky-50', iconBg: 'bg-sky-100', text: 'text-sky-600', sub: 'Scheduled for today' },
    { label: 'Active Sessions', value: stats.activeSessions, icon: '🦷', bg: 'bg-teal-50', iconBg: 'bg-teal-100', text: 'text-teal-600', sub: 'Currently ongoing' },
    { label: "Today's Earning", value: '৳' + stats.todayEarning.toLocaleString(), icon: '💰', bg: 'bg-indigo-50', iconBg: 'bg-indigo-100', text: 'text-indigo-600', sub: 'Revenue today' },
  ]

  if (!user) return (
    <div className="flex items-center justify-center h-64">
      <div className="w-8 h-8 border-4 border-sky-500 border-t-transparent rounded-full animate-spin"></div>
    </div>
  )

  return (
    <div className="space-y-6">

      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-sky-500 to-blue-600 rounded-2xl p-6 text-white shadow-lg shadow-sky-200">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sky-100 text-sm font-medium mb-1">Welcome back,</p>
            <h1 className="text-2xl font-bold">{user.name} 👋</h1>
            <p className="text-sky-100 text-sm mt-1">
              {user.role === 'SUPER_ADMIN' ? 'Super Administrator' : user.role}
            </p>
          </div>
          <div className="hidden sm:block">
            <div className="w-16 h-16 bg-white bg-opacity-20 rounded-2xl flex items-center justify-center text-4xl">
              🦷
            </div>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {statCards.map((stat, i) => (
          <div key={i} className={stat.bg + ' rounded-2xl p-5 border border-white shadow-sm'}>
            <div className="flex items-center justify-between mb-4">
              <div className={stat.iconBg + ' w-11 h-11 rounded-xl flex items-center justify-center text-xl'}>
                {stat.icon}
              </div>
              <span className="text-xs text-slate-400 font-medium">Today</span>
            </div>
            {loading ? (
              <div className="w-12 h-6 bg-slate-200 rounded animate-pulse mb-1"></div>
            ) : (
              <p className={'text-2xl font-bold ' + stat.text}>{stat.value}</p>
            )}
            <p className="text-sm font-semibold text-slate-600 mt-1">{stat.label}</p>
            <p className="text-xs text-slate-400 mt-0.5">{stat.sub}</p>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm">
        <h2 className="text-base font-bold text-slate-700 mb-4">Quick Actions</h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {quickLinks.map((link, i) => (
            
             <a key={i}
              href={link.href}
              className="flex flex-col items-center gap-2 p-4 rounded-xl bg-slate-50 hover:bg-sky-50 border border-transparent hover:border-sky-100 transition-all duration-150"
            >
              <div className={link.color + ' w-10 h-10 rounded-xl flex items-center justify-center text-xl shadow-sm'}>
                {link.icon}
              </div>
              <span className="text-xs font-semibold text-slate-600 text-center">{link.label}</span>
            </a>
          ))}
        </div>
      </div>

      {/* Two Column */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">

        {/* Recent Appointments */}
        <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-base font-bold text-slate-700">Recent Appointments</h2>
            <a href="/dashboard/appointments" className="text-xs text-sky-500 font-semibold hover:underline">View all</a>
          </div>
          <div className="flex flex-col items-center justify-center py-8 text-center">
            <div className="w-12 h-12 bg-slate-50 rounded-2xl flex items-center justify-center text-2xl mb-3">📅</div>
            <p className="text-sm font-medium text-slate-500">No appointments yet</p>
            <p className="text-xs text-slate-400 mt-1">Appointments will appear here</p>
          </div>
        </div>

        {/* System Info */}
        <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-base font-bold text-slate-700">System Info</h2>
            <span className="text-xs bg-green-50 text-green-500 font-semibold px-3 py-1 rounded-full border border-green-100">● Online</span>
          </div>
          <div className="space-y-3">
            {systemInfo.map((info, i) => (
              <div key={i} className="flex items-center justify-between py-2 border-b border-slate-50 last:border-0">
                <span className="text-sm text-slate-400 font-medium">{info.label}</span>
                <span className="text-sm font-semibold text-slate-600">{info.value}</span>
              </div>
            ))}
            <div className="flex items-center justify-between py-2">
              <span className="text-sm text-slate-400 font-medium">Your Role</span>
              <span className="text-xs font-semibold text-sky-600 bg-sky-50 px-3 py-1 rounded-full">{user.role}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}