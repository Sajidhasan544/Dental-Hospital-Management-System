'use client'

import { useEffect, useState } from 'react'

const typeIcons = {
  APPOINTMENT: '📅',
  SESSION: '🦷',
  BILL: '💰',
  GENERAL: '🔔',
}

const typeColors = {
  APPOINTMENT: 'bg-sky-50 border-sky-100',
  SESSION: 'bg-green-50 border-green-100',
  BILL: 'bg-yellow-50 border-yellow-100',
  GENERAL: 'bg-slate-50 border-slate-100',
}

export default function PatientNotificationsPage() {
  const [notifications, setNotifications] = useState([])
  const [loading, setLoading] = useState(true)
  const [user, setUser] = useState(null)
  const [marking, setMarking] = useState(false)

  useEffect(() => {
    const userData = localStorage.getItem('user')
    if (userData) {
      const u = JSON.parse(userData)
      setUser(u)
      fetchNotifications(u._id)
    }
  }, [])

  async function fetchNotifications(userId) {
    try {
      const res = await fetch('/api/patient/notifications', { headers: { userId } })
      const data = await res.json()
      if (data.success) setNotifications(data.notifications)
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  async function markAllRead() {
    if (!user) return
    setMarking(true)
    try {
      const res = await fetch('/api/patient/notifications', {
        method: 'PATCH',
        headers: { userId: user._id }
      })
      const data = await res.json()
      if (data.success) {
        setNotifications(notifications.map(n => ({ ...n, isRead: true })))
      }
    } catch (err) {
      console.error(err)
    } finally {
      setMarking(false)
    }
  }

  const unreadCount = notifications.filter(n => !n.isRead).length

  return (
    <div className="space-y-6">

      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-slate-800">Notifications</h1>
          <p className="text-sm text-slate-400 mt-0.5">Stay updated with your appointments and treatments</p>
        </div>
        {unreadCount > 0 && (
          <button
            onClick={markAllRead}
            disabled={marking}
            className="text-xs font-bold text-sky-500 hover:text-sky-600 bg-sky-50 hover:bg-sky-100 border border-sky-100 px-4 py-2 rounded-xl transition disabled:opacity-60"
          >
            {marking ? 'Marking...' : 'Mark all as read ✓'}
          </button>
        )}
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { label: 'Total', value: notifications.length, bg: 'bg-sky-50', color: 'text-sky-600' },
          { label: 'Unread', value: unreadCount, bg: 'bg-red-50', color: 'text-red-500' },
          { label: 'Read', value: notifications.filter(n => n.isRead).length, bg: 'bg-green-50', color: 'text-green-600' },
        ].map((stat, i) => (
          <div key={i} className={stat.bg + ' rounded-2xl p-4 border border-white shadow-sm text-center'}>
            <p className={'text-2xl font-bold ' + stat.color}>{stat.value}</p>
            <p className="text-xs text-slate-400 font-medium mt-1">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Notifications List */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
        {loading ? (
          <div className="flex items-center justify-center py-16">
            <div className="w-8 h-8 border-4 border-sky-500 border-t-transparent rounded-full animate-spin"></div>
          </div>
        ) : notifications.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <span className="text-5xl mb-3">🔔</span>
            <p className="text-sm font-semibold text-slate-500">No notifications yet</p>
            <p className="text-xs text-slate-400 mt-1">You will be notified about appointments and treatments</p>
          </div>
        ) : (
          <div className="divide-y divide-slate-50">
            {notifications.map(n => (
              <div
                key={n._id}
                className={'p-5 transition ' + (!n.isRead ? 'bg-sky-50 hover:bg-sky-100' : 'hover:bg-slate-50')}
              >
                <div className="flex items-start gap-4">
                  <div className={'w-12 h-12 rounded-2xl flex items-center justify-center text-2xl flex-shrink-0 border ' + (typeColors[n.type] || 'bg-slate-50 border-slate-100')}>
                    {typeIcons[n.type] || '🔔'}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <p className={'text-sm font-bold ' + (!n.isRead ? 'text-slate-800' : 'text-slate-600')}>
                        {n.title}
                      </p>
                      <div className="flex items-center gap-2 flex-shrink-0">
                        {!n.isRead && (
                          <span className="w-2 h-2 bg-sky-500 rounded-full"></span>
                        )}
                        <span className="text-xs text-slate-400">
                          {new Date(n.createdAt).toLocaleDateString('en-BD', { day: 'numeric', month: 'short' })}
                        </span>
                      </div>
                    </div>
                    <p className="text-xs text-slate-500 mt-1 leading-relaxed">{n.message}</p>
                    <p className="text-xs text-slate-300 mt-1">
                      {new Date(n.createdAt).toLocaleTimeString('en-BD', { hour: '2-digit', minute: '2-digit' })}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

    </div>
  )
}