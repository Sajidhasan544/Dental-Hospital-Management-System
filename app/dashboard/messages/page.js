'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'

const statusColors = {
  UNREAD: 'bg-red-50 text-red-500 border-red-100',
  READ: 'bg-yellow-50 text-yellow-500 border-yellow-100',
  REPLIED: 'bg-green-50 text-green-500 border-green-100',
}

export default function MessagesPage() {
  const [messages, setMessages] = useState([])
  const [loading, setLoading] = useState(true)
  const [selected, setSelected] = useState(null)
  const [filter, setFilter] = useState('ALL')

  useEffect(() => { fetchMessages() }, [])

  async function fetchMessages() {
    try {
      const res = await fetch('/api/contact')
      const data = await res.json()
      if (data.success) setMessages(data.messages)
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  async function updateStatus(id, status) {
    try {
      const res = await fetch('/api/contact/' + id, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status }),
      })
      const data = await res.json()
      if (data.success) {
        setMessages(messages.map(m => m._id === id ? { ...m, status } : m))
        if (selected?._id === id) setSelected({ ...selected, status })
      }
    } catch (err) {
      console.error(err)
    }
  }

  const filtered = messages.filter(m => filter === 'ALL' || m.status === filter)
  const unreadCount = messages.filter(m => m.status === 'UNREAD').length

  return (
    <div className="space-y-6">

      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-slate-800">Messages</h1>
          <p className="text-sm text-slate-400 mt-0.5">Contact form messages from patients</p>
        </div>
        {unreadCount > 0 && (
          <span className="bg-red-500 text-white text-xs font-bold px-3 py-1.5 rounded-xl">
            {unreadCount} Unread
          </span>
        )}
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {[
          { label: 'Total', value: messages.length, color: 'text-sky-600', bg: 'bg-sky-50' },
          { label: 'Unread', value: messages.filter(m => m.status === 'UNREAD').length, color: 'text-red-500', bg: 'bg-red-50' },
          { label: 'Replied', value: messages.filter(m => m.status === 'REPLIED').length, color: 'text-green-500', bg: 'bg-green-50' },
        ].map((stat, i) => (
          <div key={i} className={`${stat.bg} rounded-2xl p-4 border border-white shadow-sm text-center`}>
            <p className={`text-2xl font-bold ${stat.color}`}>{stat.value}</p>
            <p className="text-xs text-slate-400 font-medium mt-1">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Filter */}
      <div className="flex flex-wrap gap-2">
        {['ALL', 'UNREAD', 'READ', 'REPLIED'].map(f => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={f === filter
              ? 'px-4 py-2 rounded-xl text-xs font-bold bg-sky-500 text-white shadow-sm shadow-sky-200'
              : 'px-4 py-2 rounded-xl text-xs font-bold bg-white text-slate-500 border border-slate-200 hover:bg-sky-50 hover:text-sky-600 transition'
            }
          >
            {f}
          </button>
        ))}
      </div>

      {/* Content */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

        {/* Messages List */}
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
          {loading ? (
            <div className="flex items-center justify-center py-16">
              <div className="w-8 h-8 border-4 border-sky-500 border-t-transparent rounded-full animate-spin"></div>
            </div>
          ) : filtered.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16">
              <div className="w-14 h-14 bg-slate-50 rounded-2xl flex items-center justify-center text-3xl mb-3">💬</div>
              <p className="text-sm font-semibold text-slate-500">No messages found</p>
            </div>
          ) : (
            <div className="divide-y divide-slate-50">
              {filtered.map(msg => (
                <div
                  key={msg._id}
                  onClick={() => {
                    setSelected(msg)
                    if (msg.status === 'UNREAD') updateStatus(msg._id, 'READ')
                  }}
                  className={`p-4 cursor-pointer transition ${selected?._id === msg._id ? 'bg-sky-50 border-l-4 border-sky-500' : 'hover:bg-slate-50 border-l-4 border-transparent'}`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3 flex-1 min-w-0">
                      <div className="w-10 h-10 bg-sky-100 rounded-xl flex items-center justify-center flex-shrink-0">
                        <span className="text-sky-600 font-bold">{msg.name?.charAt(0)?.toUpperCase() || '?'}</span>
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <p className={`text-sm font-bold ${msg.status === 'UNREAD' ? 'text-slate-800' : 'text-slate-600'}`}>{msg.name || 'Unknown'}</p>
                          {msg.status === 'UNREAD' && <span className="w-2 h-2 bg-red-500 rounded-full flex-shrink-0"></span>}
                        </div>
                        <p className="text-xs text-slate-500 font-medium truncate">{msg.subject || 'No subject'}</p>
                        <p className="text-xs text-slate-400 truncate mt-0.5">{msg.message || 'No message'}</p>
                      </div>
                    </div>
                    <span className={`text-xs font-semibold px-2 py-1 rounded-lg border flex-shrink-0 ${statusColors[msg.status] || 'bg-slate-50 text-slate-500'}`}>
                      {msg.status || 'UNKNOWN'}
                    </span>
                  </div>
                  <p className="text-xs text-slate-300 mt-2 ml-13">
                    {msg.createdAt ? new Date(msg.createdAt).toLocaleDateString('en-BD', { day: 'numeric', month: 'short', year: 'numeric' }) : 'Date unknown'}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Message Detail */}
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm">
          {!selected ? (
            <div className="flex flex-col items-center justify-center h-full py-16 text-center px-6">
              <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center text-3xl mb-4">👆</div>
              <p className="text-sm font-semibold text-slate-500">Select a message to view</p>
              <p className="text-xs text-slate-400 mt-1">Click on any message from the left</p>
            </div>
          ) : (
            <div className="p-6 space-y-5">
              {/* Detail Header */}
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-sky-100 rounded-2xl flex items-center justify-center">
                    <span className="text-sky-600 font-bold text-lg">{selected.name?.charAt(0)?.toUpperCase() || '?'}</span>
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-800">{selected.name || 'Unknown'}</h3>
                    <p className="text-xs text-slate-400">{selected.email || 'No email'}</p>
                    {selected.phone && <p className="text-xs text-slate-400">{selected.phone}</p>}
                  </div>
                </div>
                <span className={`text-xs font-semibold px-2.5 py-1 rounded-lg border ${statusColors[selected.status] || 'bg-slate-50 text-slate-500'}`}>
                  {selected.status || 'UNKNOWN'}
                </span>
              </div>

              <div className="bg-slate-50 rounded-2xl p-4 border border-slate-100">
                <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Subject</p>
                <p className="text-sm font-semibold text-slate-700">{selected.subject || 'No subject'}</p>
              </div>

              <div className="bg-slate-50 rounded-2xl p-4 border border-slate-100">
                <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Message</p>
                <p className="text-sm text-slate-600 leading-relaxed">{selected.message || 'No message'}</p>
              </div>

              <p className="text-xs text-slate-400">
                Received: {selected.createdAt ? new Date(selected.createdAt).toLocaleString('en-BD') : 'Date unknown'}
              </p>

              {/* Actions */}
              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <Link
                  href={`mailto:${selected.email}`}
                  className="flex-1 bg-sky-500 hover:bg-sky-600 text-white text-sm font-bold py-3 rounded-xl transition text-center"
                  onClick={() => {
                    if (selected.status !== 'REPLIED') {
                      updateStatus(selected._id, 'REPLIED')
                    }
                  }}
                >
                  Reply via Email 📧
                </Link>
                {selected.status !== 'REPLIED' && (
                  <button
                    onClick={() => updateStatus(selected._id, 'REPLIED')}
                    className="flex-1 sm:flex-none px-4 py-3 bg-green-50 hover:bg-green-100 text-green-600 text-sm font-bold rounded-xl transition border border-green-100"
                  >
                    ✓ Mark Replied
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}