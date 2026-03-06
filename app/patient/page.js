'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'

export default function PatientDashboard() {
  const [user, setUser] = useState(null)
  const [appointments, setAppointments] = useState([])
  const [sessions, setSessions] = useState([])
  const [bills, setBills] = useState({ totalPaid: 0, totalDue: 0 })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const userData = localStorage.getItem('user')
      if (userData) {
        try {
          const u = JSON.parse(userData)
          setUser(u)
          if (u._id) fetchData(u._id)
        } catch (err) {
          console.error('Error parsing user data:', err)
          setLoading(false)
        }
      } else {
        setLoading(false)
      }
    }
  }, [])

  async function fetchData(userId) {
    try {
      const headers = { userId }
      const [appRes, sesRes, billRes] = await Promise.all([
        fetch('/api/patient/appointments', { headers }),
        fetch('/api/patient/sessions', { headers }),
        fetch('/api/patient/bills', { headers }),
      ])
      const [appData, sesData, billData] = await Promise.all([
        appRes.json(), sesRes.json(), billRes.json()
      ])
      if (appData.success) setAppointments(appData.appointments || [])
      if (sesData.success) setSessions(sesData.sessions || [])
      if (billData.success) setBills({ 
        totalPaid: billData.totalPaid || 0, 
        totalDue: billData.totalDue || 0 
      })
    } catch (err) {
      console.error('Error fetching data:', err)
    } finally {
      setLoading(false)
    }
  }

  const upcomingAppointments = appointments.filter(a => a.status === 'PENDING' || a.status === 'CONFIRMED')
  const completedSessions = sessions.filter(s => s.status === 'COMPLETED')

  const statusColors = {
    PENDING: 'bg-yellow-50 text-yellow-600 border-yellow-100',
    CONFIRMED: 'bg-green-50 text-green-600 border-green-100',
    CANCELLED: 'bg-red-50 text-red-500 border-red-100',
    COMPLETED: 'bg-sky-50 text-sky-600 border-sky-100',
  }

  return (
    <div className="space-y-6">

      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-sky-500 to-blue-600 rounded-2xl p-6 text-white shadow-lg shadow-sky-200">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sky-100 text-sm font-medium mb-1">Welcome back,</p>
            <h1 className="text-2xl font-bold">{user?.name || 'Patient'} 👋</h1>
            <p className="text-sky-100 text-sm mt-1">Manage your dental health journey</p>
          </div>
          <div className="hidden sm:block">
            <div className="w-16 h-16 bg-white bg-opacity-20 rounded-2xl flex items-center justify-center text-4xl">
              🦷
            </div>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Upcoming', value: upcomingAppointments.length, icon: '📅', bg: 'bg-sky-50', color: 'text-sky-600', href: '/patient/appointments' },
          { label: 'Sessions Done', value: completedSessions.length, icon: '🦷', bg: 'bg-blue-50', color: 'text-blue-600', href: '/patient/sessions' },
          { label: 'Total Paid', value: '৳' + (bills.totalPaid || 0).toLocaleString(), icon: '💰', bg: 'bg-green-50', color: 'text-green-600', href: '/patient/bills' },
          { label: 'Total Due', value: '৳' + (bills.totalDue || 0).toLocaleString(), icon: '⚠️', bg: 'bg-red-50', color: 'text-red-500', href: '/patient/bills' },
        ].map((stat, i) => (
          <Link 
            key={i} 
            href={stat.href} 
            className={`${stat.bg} rounded-2xl p-4 border border-white shadow-sm hover:shadow-md transition`}
          >
            <div className="flex items-center gap-3">
              <span className="text-2xl">{stat.icon}</span>
              <div>
                {loading ? (
                  <div className="w-10 h-5 bg-slate-200 rounded animate-pulse mb-1"></div>
                ) : (
                  <p className={`text-xl font-bold ${stat.color}`}>{stat.value}</p>
                )}
                <p className="text-xs text-slate-400 font-medium">{stat.label}</p>
              </div>
            </div>
          </Link>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm">
        <h2 className="text-base font-bold text-slate-700 mb-4">Quick Actions</h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[
            { label: 'Book Appointment', icon: '📅', href: '/patient/appointments', color: 'bg-sky-500' },
            { label: 'View Sessions', icon: '🦷', href: '/patient/sessions', color: 'bg-blue-500' },
            { label: 'My Bills', icon: '💰', href: '/patient/bills', color: 'bg-green-500' },
            { label: 'Edit Profile', icon: '👤', href: '/patient/profile', color: 'bg-indigo-500' },
          ].map((link, i) => (
            <Link
              key={i}
              href={link.href}
              className="flex flex-col items-center gap-2 p-4 rounded-xl bg-slate-50 hover:bg-sky-50 border border-transparent hover:border-sky-100 transition"
            >
              <div className={`${link.color} w-10 h-10 rounded-xl flex items-center justify-center text-xl shadow-sm text-white`}>
                <span>{link.icon}</span>
              </div>
              <span className="text-xs font-semibold text-slate-600 text-center">{link.label}</span>
            </Link>
          ))}
        </div>
      </div>

      {/* Two Column */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

        {/* Upcoming Appointments */}
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
          <div className="flex items-center justify-between p-5 border-b border-slate-100">
            <h2 className="text-base font-bold text-slate-700">Upcoming Appointments</h2>
            <Link href="/patient/appointments" className="text-xs text-sky-500 font-semibold hover:underline">
              View all
            </Link>
          </div>
          {loading ? (
            <div className="flex items-center justify-center py-10">
              <div className="w-7 h-7 border-4 border-sky-500 border-t-transparent rounded-full animate-spin"></div>
            </div>
          ) : upcomingAppointments.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-10 text-center px-4">
              <span className="text-4xl mb-3">📅</span>
              <p className="text-sm font-semibold text-slate-500">No upcoming appointments</p>
              <Link href="/patient/appointments" className="mt-3 text-xs text-sky-500 font-bold hover:underline">
                Book one now →
              </Link>
            </div>
          ) : (
            <div className="divide-y divide-slate-50">
              {upcomingAppointments.slice(0, 3).map(apt => (
                <div key={apt._id} className="flex items-center justify-between p-4 hover:bg-slate-50 transition">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-sky-50 rounded-xl flex items-center justify-center">
                      <span>👨‍⚕️</span>
                    </div>
                    <div>
                      <p className="text-sm font-bold text-slate-700">{apt.doctorId?.userId?.name || 'Doctor'}</p>
                      <p className="text-xs text-slate-400">
                        {apt.date ? new Date(apt.date).toLocaleDateString() : 'Date TBD'} • {apt.timeSlot || 'Time TBD'}
                      </p>
                    </div>
                  </div>
                  <span className={`text-xs font-semibold px-2.5 py-1 rounded-lg border ${statusColors[apt.status] || 'bg-slate-50 text-slate-500'}`}>
                    {apt.status || 'UNKNOWN'}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Recent Sessions */}
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
          <div className="flex items-center justify-between p-5 border-b border-slate-100">
            <h2 className="text-base font-bold text-slate-700">Recent Sessions</h2>
            <Link href="/patient/sessions" className="text-xs text-sky-500 font-semibold hover:underline">
              View all
            </Link>
          </div>
          {loading ? (
            <div className="flex items-center justify-center py-10">
              <div className="w-7 h-7 border-4 border-sky-500 border-t-transparent rounded-full animate-spin"></div>
            </div>
          ) : completedSessions.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-10 text-center px-4">
              <span className="text-4xl mb-3">🦷</span>
              <p className="text-sm font-semibold text-slate-500">No sessions yet</p>
            </div>
          ) : (
            <div className="divide-y divide-slate-50">
              {completedSessions.slice(0, 3).map(ses => (
                <div key={ses._id} className="flex items-center justify-between p-4 hover:bg-slate-50 transition">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-green-50 rounded-xl flex items-center justify-center">
                      <span>🦷</span>
                    </div>
                    <div>
                      <p className="text-sm font-bold text-slate-700">{ses.appointmentId?.doctorId?.userId?.name || 'Doctor'}</p>
                      <p className="text-xs text-slate-400">
                        {ses.createdAt ? new Date(ses.createdAt).toLocaleDateString() : 'Date TBD'}
                      </p>
                    </div>
                  </div>
                  <p className="text-sm font-bold text-sky-600">৳{ses.totalAmount || 0}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}