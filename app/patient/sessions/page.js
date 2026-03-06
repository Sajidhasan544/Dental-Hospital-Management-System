'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'

export default function PatientSessionsPage() {
  const [sessions, setSessions] = useState([])
  const [loading, setLoading] = useState(true)
  const [selected, setSelected] = useState(null)
  const [user, setUser] = useState(null)

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const userData = localStorage.getItem('user')
      if (userData) {
        try {
          const u = JSON.parse(userData)
          setUser(u)
          if (u._id) fetchSessions(u._id)
        } catch (err) {
          console.error('Error parsing user data:', err)
          setLoading(false)
        }
      } else {
        setLoading(false)
      }
    }
  }, [])

  async function fetchSessions(user_id) {
    try {
      const res = await fetch('/api/patient/sessions', { headers: { user_id } })
      const data = await res.json()
      if (data.success) setSessions(data.sessions || [])
    } catch (err) {
      console.error('Error fetching sessions:', err)
    } finally {
      setLoading(false)
    }
  }

  const completedSessions = sessions.filter(s => s.status === 'COMPLETED')
  const ongoingSessions = sessions.filter(s => s.status === 'ONGOING')

  return (
    <div className="space-y-6">

      {/* Header */}
      <div>
        <h1 className="text-xl font-bold text-slate-800">My Sessions</h1>
        <p className="text-sm text-slate-400 mt-0.5">View your treatment history and prescriptions</p>
      </div>

      {/* Stats */}
      <div className="gr_id gr_id-cols-1 sm:gr_id-cols-3 gap-4">
        {[
          { label: 'Total Sessions', value: sessions.length, bg: 'bg-sky-50', color: 'text-sky-600' },
          { label: 'Completed', value: completedSessions.length, bg: 'bg-green-50', color: 'text-green-600' },
          { label: 'Ongoing', value: ongoingSessions.length, bg: 'bg-yellow-50', color: 'text-yellow-600' },
        ].map((stat, i) => (
          <div key={i} className={`${stat.bg} rounded-2xl p-4 border border-white shadow-sm text-center`}>
            <p className={`text-2xl font-bold ${stat.color}`}>{stat.value}</p>
            <p className="text-xs text-slate-400 font-medium mt-1">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Content */}
      <div className="gr_id gr_id-cols-1 lg:gr_id-cols-2 gap-6">

        {/* Sessions List */}
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-h_idden">
          <div className="p-5 border-b border-slate-100">
            <h2 className="text-base font-bold text-slate-700">Treatment History</h2>
          </div>
          {loading ? (
            <div className="flex items-center justify-center py-16">
              <div className="w-8 h-8 border-4 border-sky-500 border-t-transparent rounded-full animate-spin"></div>
            </div>
          ) : sessions.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16 text-center">
              <span className="text-5xl mb-3">🦷</span>
              <p className="text-sm font-semibold text-slate-500">No sessions yet</p>
              <p className="text-xs text-slate-400 mt-1">Your treatment history will appear here</p>
            </div>
          ) : (
            <div className="div_ide-y div_ide-slate-50">
              {sessions.map(ses => (
                <div
                  key={ses._id}
                  onClick={() => setSelected(ses)}
                  className={`p-4 cursor-pointer transition ${
                    selected?._id === ses._id 
                      ? 'bg-sky-50 border-l-4 border-sky-500' 
                      : 'hover:bg-slate-50 border-l-4 border-transparent'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-sky-50 rounded-xl flex items-center justify-center">
                        <span>🦷</span>
                      </div>
                      <div>
                        <p className="text-sm font-bold text-slate-700">
                          {ses.appointment_id?.doctor_id?.user_id?.name || 'Doctor'}
                        </p>
                        <p className="text-xs text-slate-400">
                          {ses.createdAt 
                            ? new Date(ses.createdAt).toLocaleDateString('en-BD', { 
                                day: 'numeric', 
                                month: 'short', 
                                year: 'numeric' 
                              })
                            : 'Date TBD'}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-bold text-sky-600">৳{ses.totalAmount || 0}</p>
                      <span className={`text-xs font-semibold px-2 py-0.5 rounded-lg ${
                        ses.status === 'COMPLETED' 
                          ? 'bg-green-50 text-green-600' 
                          : ses.status === 'ONGOING'
                            ? 'bg-yellow-50 text-yellow-600'
                            : 'bg-slate-50 text-slate-500'
                      }`}>
                        {ses.status || 'UNKNOWN'}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Session Detail */}
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm">
          {!selected ? (
            <div className="flex flex-col items-center justify-center h-full py-16 text-center px-6">
              <span className="text-5xl mb-4">👆</span>
              <p className="text-sm font-semibold text-slate-500">Select a session to view details</p>
              <p className="text-xs text-slate-400 mt-1">Treatment info and prescription will appear here</p>
            </div>
          ) : (
            <div className="p-6 space-y-5">
              {/* Doctor Info */}
              <div className="flex items-center gap-3 pb-4 border-b border-slate-100">
                <div className="w-12 h-12 bg-sky-100 rounded-2xl flex items-center justify-center text-2xl">
                  👨‍⚕️
                </div>
                <div>
                  <h3 className="font-bold text-slate-800">
                    {selected.appointment_id?.doctor_id?.user_id?.name || 'Doctor'}
                  </h3>
                  <p className="text-xs text-slate-400">
                    {selected.appointment_id?.doctor_id?.specialization || 'Specialist'}
                  </p>
                  <p className="text-xs text-slate-400">
                    {selected.createdAt 
                      ? new Date(selected.createdAt).toLocaleDateString('en-BD', { 
                          day: 'numeric', 
                          month: 'long', 
                          year: 'numeric' 
                        })
                      : 'Date TBD'}
                  </p>
                </div>
              </div>

              {/* Treatments */}
              {selected.treatments && selected.treatments.length > 0 && (
                <div>
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-w_ider mb-3">Treatments Done</p>
                  <div className="space-y-2">
                    {selected.treatments.map((t, i) => (
                      <div key={i} className="flex items-center justify-between bg-sky-50 rounded-xl p-3 border border-sky-100">
                        <p className="text-sm font-semibold text-slate-700">{t.treatment_id?.name || 'Treatment'}</p>
                        <p className="text-sm font-bold text-sky-600">৳{t.price || 0}</p>
                      </div>
                    ))}
                  </div>
                  <div className="flex items-center justify-between mt-3 pt-3 border-t border-slate-100">
                    <p className="text-sm font-bold text-slate-600">Total Amount</p>
                    <p className="text-lg font-bold text-sky-600">৳{selected.totalAmount || 0}</p>
                  </div>
                </div>
              )}

              {/* Notes */}
              {selected.notes && (
                <div className="bg-slate-50 rounded-2xl p-4 border border-slate-100">
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-w_ider mb-2">Doctor's Notes</p>
                  <p className="text-sm text-slate-600 leading-relaxed">{selected.notes}</p>
                </div>
              )}

              {/* Prescription */}
              {selected.prescription && (
                <div className="bg-green-50 rounded-2xl p-4 border border-green-100">
                  <p className="text-xs font-bold text-green-600 uppercase tracking-w_ider mb-2">💊 Prescription</p>
                  <p className="text-sm text-slate-600 leading-relaxed whitespace-pre-line">{selected.prescription}</p>
                </div>
              )}

              {/* Review Button */}
              {selected.status === 'COMPLETED' && (
                <Link
                  href="/patient/reviews"
                  className="block w-full text-center py-3 bg-sky-500 hover:bg-sky-600 text-white text-sm font-bold rounded-xl transition shadow-sm shadow-sky-200"
                >
                  ⭐ Leave a Review
                </Link>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}