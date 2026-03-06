'use client'

import { useEffect, useState } from 'react'

const statusColors = {
  ONGOING: 'bg-yellow-50 text-yellow-600 border-yellow-100',
  COMPLETED: 'bg-green-50 text-green-600 border-green-100',
  CANCELLED: 'bg-red-50 text-red-600 border-red-100',
}

export default function SessionsPage() {
  const [sessions, setSessions] = useState([])
  const [appointments, setAppointments] = useState([])
  const [treatments, setTreatments] = useState([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [filterStatus, setFilterStatus] = useState('ALL')
  const [showModal, setShowModal] = useState(false)
  const [showCompleteModal, setShowCompleteModal] = useState(false)
  const [selectedSession, setSelectedSession] = useState(null)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')
  const [formData, setFormData] = useState({
    appointmentId: '', notes: '', selectedTreatments: []
  })
  const [completeData, setCompleteData] = useState({
    notes: '', prescription: '', selectedTreatments: []
  })

  useEffect(() => { fetchAll() }, [])

  async function fetchAll() {
    try {
      const [sRes, aRes, tRes] = await Promise.all([
        fetch('/api/sessions'),
        fetch('/api/appointments'),
        fetch('/api/treatments'),
      ])
      const [sData, aData, tData] = await Promise.all([
        sRes.json(), aRes.json(), tRes.json()
      ])
      if (sData.success) setSessions(sData.sessions)
      if (aData.success) setAppointments(aData.appointments.filter(a => a.status === 'CONFIRMED'))
      if (tData.success) setTreatments(tData.treatments.filter(t => t.isActive))
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  function addTreatment(list, setList) {
    setList([...list, { treatmentId: '', name: '', price: 0, quantity: 1 }])
  }

  function updateTreatment(list, setList, index, treatmentId) {
    const found = treatments.find(t => t._id === treatmentId)
    if (!found) return
    const updated = [...list]
    updated[index] = { treatmentId: found._id, name: found.name, price: found.price, quantity: 1 }
    setList(updated)
  }

  function removeTreatment(list, setList, index) {
    setList(list.filter((_, i) => i !== index))
  }

  async function handleStartSession(e) {
    e.preventDefault()
    setSubmitting(true)
    setError('')
    try {
      const apt = appointments.find(a => a._id === formData.appointmentId)
      const res = await fetch('/api/sessions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          appointmentId: formData.appointmentId,
          doctorId: apt?.doctorId?._id,
          treatments: formData.selectedTreatments,
          notes: formData.notes,
        }),
      })
      const data = await res.json()
      if (data.success) {
        setSessions([data.session, ...sessions])
        setShowModal(false)
        setFormData({ appointmentId: '', notes: '', selectedTreatments: [] })
        fetchAll()
      } else {
        setError(data.error)
      }
    } catch (err) {
      setError('Something went wrong')
    } finally {
      setSubmitting(false)
    }
  }

  async function handleComplete(e) {
    e.preventDefault()
    setSubmitting(true)
    setError('')
    try {
      const res = await fetch('/api/sessions/' + selectedSession._id, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          status: 'COMPLETED',
          notes: completeData.notes,
          prescription: completeData.prescription,
          treatments: completeData.selectedTreatments,
        }),
      })
      const data = await res.json()
      if (data.success) {
        setSessions(sessions.map(s => s._id === selectedSession._id ? data.session : s))
        setShowCompleteModal(false)
        setSelectedSession(null)
        setError('')
      } else {
        setError(data.error)
      }
    } catch (err) {
      setError('Something went wrong: ' + err.message)
    } finally {
      setSubmitting(false)
    }
  }

  const filtered = sessions.filter(s => {
    const matchSearch =
      s.appointmentId?.patientId?.userId?.name?.toLowerCase().includes(search.toLowerCase()) ||
      s.appointmentId?.doctorId?.userId?.name?.toLowerCase().includes(search.toLowerCase())
    const matchStatus = filterStatus === 'ALL' || s.status === filterStatus
    return matchSearch && matchStatus
  })

  return (
    <div className="space-y-6">

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-slate-800">Sessions</h1>
          <p className="text-sm text-slate-400 mt-0.5">Manage treatment sessions</p>
        </div>
        <button
          onClick={() => { setError(''); setShowModal(true) }}
          className="flex items-center gap-2 bg-sky-500 hover:bg-sky-600 text-white text-sm font-semibold px-5 py-2.5 rounded-xl transition shadow-sm shadow-sky-200"
        >
          <span>+</span> Start Session
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
        {[
          { label: 'Total Sessions', value: sessions.length, icon: '🦷', color: 'text-sky-600', bg: 'bg-sky-50' },
          { label: 'Ongoing', value: sessions.filter(s => s.status === 'ONGOING').length, icon: '⏳', color: 'text-yellow-600', bg: 'bg-yellow-50' },
          { label: 'Completed', value: sessions.filter(s => s.status === 'COMPLETED').length, icon: '✅', color: 'text-green-600', bg: 'bg-green-50' },
        ].map((stat, i) => (
          <div key={i} className={stat.bg + ' rounded-2xl p-4 border border-white shadow-sm'}>
            <div className="flex items-center gap-3">
              <span className="text-2xl">{stat.icon}</span>
              <div>
                <p className={'text-xl font-bold ' + stat.color}>{stat.value}</p>
                <p className="text-xs text-slate-400 font-medium">{stat.label}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
        <div className="p-5 border-b border-slate-100 flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-sm">🔍</span>
            <input
              type="text"
              placeholder="Search by patient or doctor..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-700 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-400 focus:border-transparent transition"
            />
          </div>
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-sky-400 transition"
          >
            <option value="ALL">All Status</option>
            <option value="ONGOING">Ongoing</option>
            <option value="COMPLETED">Completed</option>
            <option value="CANCELLED">Cancelled</option>
          </select>
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-16">
            <div className="w-8 h-8 border-4 border-sky-500 border-t-transparent rounded-full animate-spin"></div>
          </div>
        ) : filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <div className="w-14 h-14 bg-slate-50 rounded-2xl flex items-center justify-center text-3xl mb-3">🦷</div>
            <p className="text-sm font-semibold text-slate-500">No sessions found</p>
            <p className="text-xs text-slate-400 mt-1">Start a session from a confirmed appointment</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-100">
                  <th className="text-left text-xs font-semibold text-slate-400 uppercase tracking-wider px-5 py-3">#</th>
                  <th className="text-left text-xs font-semibold text-slate-400 uppercase tracking-wider px-5 py-3">Patient</th>
                  <th className="text-left text-xs font-semibold text-slate-400 uppercase tracking-wider px-5 py-3">Doctor</th>
                  <th className="text-left text-xs font-semibold text-slate-400 uppercase tracking-wider px-5 py-3">Treatments</th>
                  <th className="text-left text-xs font-semibold text-slate-400 uppercase tracking-wider px-5 py-3">Total</th>
                  <th className="text-left text-xs font-semibold text-slate-400 uppercase tracking-wider px-5 py-3">Status</th>
                  <th className="text-left text-xs font-semibold text-slate-400 uppercase tracking-wider px-5 py-3">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {filtered.map((session, i) => (
                  <tr key={session._id} className="hover:bg-slate-50 transition">
                    <td className="px-5 py-4 text-sm text-slate-400 font-medium">{i + 1}</td>
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-xl bg-sky-100 flex items-center justify-center">
                          <span className="text-sky-600 font-bold text-sm">
                            {session.appointmentId?.patientId?.userId?.name?.charAt(0).toUpperCase()}
                          </span>
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-slate-700">{session.appointmentId?.patientId?.userId?.name}</p>
                          <p className="text-xs text-slate-400">{session.appointmentId?.patientId?.userId?.phone}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-4">
                      <p className="text-sm font-semibold text-slate-700">{session.appointmentId?.doctorId?.userId?.name}</p>
                    </td>
                    <td className="px-5 py-4">
                      <p className="text-sm text-slate-600">{session.treatments?.length || 0} treatment(s)</p>
                    </td>
                    <td className="px-5 py-4 text-sm font-bold text-slate-700">৳{session.totalAmount}</td>
                    <td className="px-5 py-4">
                      <span className={'text-xs font-semibold px-2.5 py-1 rounded-lg border ' + (statusColors[session.status] || '')}>
                        {session.status}
                      </span>
                    </td>
                    <td className="px-5 py-4">
                      {session.status === 'ONGOING' && (
                        <button
                          onClick={() => {
                            setError('')
                            setSelectedSession(session)
                            setCompleteData({
                              notes: session.notes || '',
                              prescription: session.prescription || '',
                              selectedTreatments: session.treatments || []
                            })
                            setShowCompleteModal(true)
                          }}
                          className="text-xs font-semibold bg-green-50 text-green-600 hover:bg-green-100 px-3 py-1.5 rounded-lg border border-green-100 transition"
                        >
                          Complete
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Start Session Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between p-6 border-b border-slate-100">
              <div>
                <h2 className="text-lg font-bold text-slate-800">Start Session</h2>
                <p className="text-xs text-slate-400 mt-0.5">Select a confirmed appointment</p>
              </div>
              <button onClick={() => setShowModal(false)} className="w-8 h-8 flex items-center justify-center rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-500 transition">✕</button>
            </div>

            <form onSubmit={handleStartSession} className="p-6 space-y-4">
              {error && <div className="bg-red-50 border border-red-100 text-red-500 px-4 py-3 rounded-xl text-sm font-medium">⚠️ {error}</div>}

              <div>
                <label className="block text-xs font-bold text-slate-600 mb-2">Appointment *</label>
                <select required value={formData.appointmentId}
                  onChange={(e) => setFormData({ ...formData, appointmentId: e.target.value })}
                  className="w-full px-4 py-3 bg-white border-2 border-slate-200 rounded-xl text-sm text-slate-800 font-medium focus:outline-none focus:border-sky-400 transition">
                  <option value="">Select confirmed appointment</option>
                  {appointments.map(a => (
                    <option key={a._id} value={a._id}>
                      {a.patientId?.userId?.name} — {a.timeSlot} — {new Date(a.date).toLocaleDateString()}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="text-xs font-bold text-slate-600">Treatments</label>
                  <button type="button"
                    onClick={() => addTreatment(formData.selectedTreatments, (t) => setFormData({ ...formData, selectedTreatments: t }))}
                    className="text-xs font-semibold text-sky-500 hover:text-sky-600">
                    + Add
                  </button>
                </div>
                {formData.selectedTreatments.map((t, i) => (
                  <div key={i} className="flex gap-2 mb-2">
                    <select value={t.treatmentId}
                      onChange={(e) => updateTreatment(formData.selectedTreatments, (updated) => setFormData({ ...formData, selectedTreatments: updated }), i, e.target.value)}
                      className="flex-1 px-3 py-2 bg-white border-2 border-slate-200 rounded-xl text-sm text-slate-800 focus:outline-none focus:border-sky-400 transition">
                      <option value="">Select treatment</option>
                      {treatments.map(tr => <option key={tr._id} value={tr._id}>{tr.name} — ৳{tr.price}</option>)}
                    </select>
                    <button type="button"
                      onClick={() => removeTreatment(formData.selectedTreatments, (updated) => setFormData({ ...formData, selectedTreatments: updated }), i)}
                      className="w-9 h-9 flex items-center justify-center rounded-xl bg-red-50 text-red-500 hover:bg-red-100 transition">✕</button>
                  </div>
                ))}
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-600 mb-2">Notes</label>
                <textarea value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  className="w-full px-4 py-3 bg-white border-2 border-slate-200 rounded-xl text-sm text-slate-800 placeholder-slate-300 focus:outline-none focus:border-sky-400 transition resize-none"
                  placeholder="Session notes..." rows={3} />
              </div>

              <div className="flex gap-3 pt-2">
                <button type="button" onClick={() => setShowModal(false)}
                  className="flex-1 py-3 rounded-xl border-2 border-slate-200 text-sm font-bold text-slate-500 hover:bg-slate-50 transition">
                  Cancel
                </button>
                <button type="submit" disabled={submitting}
                  className="flex-1 py-3 rounded-xl bg-sky-500 hover:bg-sky-600 text-white text-sm font-bold transition shadow-sm shadow-sky-200 disabled:opacity-60">
                  {submitting ? 'Starting...' : 'Start Session'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Complete Session Modal */}
      {showCompleteModal && selectedSession && (
        <div className="fixed inset-0 bg-black bg-opacity-40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between p-6 border-b border-slate-100">
              <div>
                <h2 className="text-lg font-bold text-slate-800">Complete Session</h2>
                <p className="text-xs text-slate-400 mt-0.5">
                  {selectedSession?.appointmentId?.patientId?.userId?.name || 'Patient'}
                </p>
              </div>
              <button onClick={() => { setShowCompleteModal(false); setSelectedSession(null) }} className="w-8 h-8 flex items-center justify-center rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-500 transition">✕</button>
            </div>

            <form onSubmit={handleComplete} className="p-6 space-y-4">
              {error && <div className="bg-red-50 border border-red-100 text-red-500 px-4 py-3 rounded-xl text-sm font-medium">⚠️ {error}</div>}

              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="text-xs font-bold text-slate-600">Treatments</label>
                  <button type="button"
                    onClick={() => addTreatment(completeData.selectedTreatments, (t) => setCompleteData({ ...completeData, selectedTreatments: t }))}
                    className="text-xs font-semibold text-sky-500 hover:text-sky-600">
                    + Add
                  </button>
                </div>
                {completeData.selectedTreatments.map((t, i) => (
                  <div key={i} className="flex gap-2 mb-2">
                    <select value={t.treatmentId}
                      onChange={(e) => updateTreatment(completeData.selectedTreatments, (updated) => setCompleteData({ ...completeData, selectedTreatments: updated }), i, e.target.value)}
                      className="flex-1 px-3 py-2 bg-white border-2 border-slate-200 rounded-xl text-sm text-slate-800 focus:outline-none focus:border-sky-400 transition">
                      <option value="">Select treatment</option>
                      {treatments.map(tr => <option key={tr._id} value={tr._id}>{tr.name} — ৳{tr.price}</option>)}
                    </select>
                    <button type="button"
                      onClick={() => removeTreatment(completeData.selectedTreatments, (updated) => setCompleteData({ ...completeData, selectedTreatments: updated }), i)}
                      className="w-9 h-9 flex items-center justify-center rounded-xl bg-red-50 text-red-500 hover:bg-red-100 transition">✕</button>
                  </div>
                ))}
                <div className="bg-sky-50 rounded-xl px-4 py-3 mt-2 border border-sky-100">
                  <p className="text-sm font-bold text-sky-600">
                    Total: ৳{completeData.selectedTreatments.reduce((sum, t) => sum + (t.price * t.quantity), 0)}
                  </p>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-600 mb-2">Notes</label>
                <textarea value={completeData.notes}
                  onChange={(e) => setCompleteData({ ...completeData, notes: e.target.value })}
                  className="w-full px-4 py-3 bg-white border-2 border-slate-200 rounded-xl text-sm text-slate-800 placeholder-slate-300 focus:outline-none focus:border-sky-400 transition resize-none"
                  placeholder="Treatment notes..." rows={2} />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-600 mb-2">Prescription</label>
                <textarea value={completeData.prescription}
                  onChange={(e) => setCompleteData({ ...completeData, prescription: e.target.value })}
                  className="w-full px-4 py-3 bg-white border-2 border-slate-200 rounded-xl text-sm text-slate-800 placeholder-slate-300 focus:outline-none focus:border-sky-400 transition resize-none"
                  placeholder="Prescription details..." rows={3} />
              </div>

              <div className="flex gap-3 pt-2">
                <button type="button" onClick={() => { setShowCompleteModal(false); setSelectedSession(null) }}
                  className="flex-1 py-3 rounded-xl border-2 border-slate-200 text-sm font-bold text-slate-500 hover:bg-slate-50 transition">
                  Cancel
                </button>
                <button type="submit" disabled={submitting}
                  className="flex-1 py-3 rounded-xl bg-green-500 hover:bg-green-600 text-white text-sm font-bold transition shadow-sm shadow-green-200 disabled:opacity-60">
                  {submitting ? 'Completing...' : 'Complete Session'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}