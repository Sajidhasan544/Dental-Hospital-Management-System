'use client'

import { useEffect, useState } from 'react'

const timeSlots = [
  '09:00 AM', '09:30 AM', '10:00 AM', '10:30 AM',
  '11:00 AM', '11:30 AM', '12:00 PM', '02:00 PM',
  '02:30 PM', '03:00 PM', '03:30 PM', '04:00 PM',
  '04:30 PM', '05:00 PM'
]

const statusColors = {
  PENDING: 'bg-yellow-50 text-yellow-600 border-yellow-100',
  CONFIRMED: 'bg-green-50 text-green-600 border-green-100',
  CANCELLED: 'bg-red-50 text-red-600 border-red-100',
  COMPLETED: 'bg-blue-50 text-blue-600 border-blue-100',
}

export default function AppointmentsPage() {
  const [appointments, setAppointments] = useState([])
  const [patients, setPatients] = useState([])
  const [doctors, setDoctors] = useState([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [filterStatus, setFilterStatus] = useState('ALL')
  const [filterDate, setFilterDate] = useState('')
  const [showModal, setShowModal] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')
  const [formData, setFormData] = useState({
    patientId: '', doctorId: '', date: '', timeSlot: '', notes: ''
  })

  useEffect(() => { fetchAll() }, [])

  async function fetchAll() {
    try {
      const [aRes, pRes, dRes] = await Promise.all([
        fetch('/api/appointments'),
        fetch('/api/patients'),
        fetch('/api/doctors'),
      ])
      const [aData, pData, dData] = await Promise.all([
        aRes.json(), pRes.json(), dRes.json()
      ])
      if (aData.success) setAppointments(aData.appointments)
      if (pData.success) setPatients(pData.patients)
      if (dData.success) setDoctors(dData.doctors)
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setSubmitting(true)
    setError('')
    try {
      const res = await fetch('/api/appointments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })
      const data = await res.json()
      if (data.success) {
        setAppointments([data.appointment, ...appointments])
        setShowModal(false)
        setFormData({ patientId: '', doctorId: '', date: '', timeSlot: '', notes: '' })
      } else {
        setError(data.error)
      }
    } catch (err) {
      setError('Something went wrong')
    } finally {
      setSubmitting(false)
    }
  }

  async function updateStatus(id, status) {
    try {
      const res = await fetch('/api/appointments/' + id, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status }),
      })
      const data = await res.json()
      if (data.success) {
        setAppointments(appointments.map(a => a._id === id ? { ...a, status } : a))
      }
    } catch (err) {
      console.error(err)
    }
  }

  const filtered = appointments.filter(a => {
    const matchSearch =
      a.patientId?.userId?.name?.toLowerCase().includes(search.toLowerCase()) ||
      a.doctorId?.userId?.name?.toLowerCase().includes(search.toLowerCase()) ||
      a.patientId?.userId?.phone?.includes(search)
    const matchStatus = filterStatus === 'ALL' || a.status === filterStatus
    const matchDate = !filterDate || new Date(a.date).toISOString().split('T')[0] === filterDate
    return matchSearch && matchStatus && matchDate
  })

  const todayCount = appointments.filter(a =>
    new Date(a.date).toDateString() === new Date().toDateString()
  ).length

  return (
    <div className="space-y-6">

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-slate-800">Appointments</h1>
          <p className="text-sm text-slate-400 mt-0.5">Manage all patient appointments</p>
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="flex items-center gap-2 bg-sky-500 hover:bg-sky-600 text-white text-sm font-semibold px-5 py-2.5 rounded-xl transition shadow-sm shadow-sky-200"
        >
          <span>+</span> New Appointment
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: 'Total', value: appointments.length, icon: '📅', color: 'text-sky-600', bg: 'bg-sky-50' },
          { label: 'Today', value: todayCount, icon: '🗓️', color: 'text-blue-600', bg: 'bg-blue-50' },
          { label: 'Pending', value: appointments.filter(a => a.status === 'PENDING').length, icon: '⏳', color: 'text-yellow-600', bg: 'bg-yellow-50' },
          { label: 'Completed', value: appointments.filter(a => a.status === 'COMPLETED').length, icon: '✅', color: 'text-green-600', bg: 'bg-green-50' },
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

        {/* Filters */}
        <div className="p-5 border-b border-slate-100 flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-sm">🔍</span>
            <input
              type="text"
              placeholder="Search by patient name or phone..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-700 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-400 focus:border-transparent transition"
            />
          </div>
          <input
            type="date"
            value={filterDate}
            onChange={(e) => setFilterDate(e.target.value)}
            className="px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-sky-400 focus:border-transparent transition"
          />
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-sky-400 focus:border-transparent transition"
          >
            <option value="ALL">All Status</option>
            <option value="PENDING">Pending</option>
            <option value="CONFIRMED">Confirmed</option>
            <option value="COMPLETED">Completed</option>
            <option value="CANCELLED">Cancelled</option>
          </select>
          {(search || filterDate || filterStatus !== 'ALL') && (
            <button
              onClick={() => { setSearch(''); setFilterDate(''); setFilterStatus('ALL') }}
              className="px-4 py-2.5 bg-red-50 text-red-500 text-sm font-semibold rounded-xl border border-red-100 hover:bg-red-100 transition"
            >
              Clear
            </button>
          )}
        </div>

        <div className="px-5 py-2 text-xs text-slate-400 font-medium border-b border-slate-50">
          {filtered.length} appointments found
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-16">
            <div className="w-8 h-8 border-4 border-sky-500 border-t-transparent rounded-full animate-spin"></div>
          </div>
        ) : filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <div className="w-14 h-14 bg-slate-50 rounded-2xl flex items-center justify-center text-3xl mb-3">📅</div>
            <p className="text-sm font-semibold text-slate-500">No appointments found</p>
            <p className="text-xs text-slate-400 mt-1">Try changing filters or create a new appointment</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-100">
                  <th className="text-left text-xs font-semibold text-slate-400 uppercase tracking-wider px-5 py-3">#</th>
                  <th className="text-left text-xs font-semibold text-slate-400 uppercase tracking-wider px-5 py-3">Patient</th>
                  <th className="text-left text-xs font-semibold text-slate-400 uppercase tracking-wider px-5 py-3">Doctor</th>
                  <th className="text-left text-xs font-semibold text-slate-400 uppercase tracking-wider px-5 py-3">Date & Time</th>
                  <th className="text-left text-xs font-semibold text-slate-400 uppercase tracking-wider px-5 py-3">Status</th>
                  <th className="text-left text-xs font-semibold text-slate-400 uppercase tracking-wider px-5 py-3">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {filtered.map((apt, i) => (
                  <tr key={apt._id} className="hover:bg-slate-50 transition">
                    <td className="px-5 py-4 text-sm text-slate-400 font-medium">{i + 1}</td>
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-xl bg-sky-100 flex items-center justify-center">
                          <span className="text-sky-600 font-bold text-sm">
                            {apt.patientId?.userId?.name?.charAt(0).toUpperCase()}
                          </span>
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-slate-700">{apt.patientId?.userId?.name}</p>
                          <p className="text-xs text-slate-400">{apt.patientId?.userId?.phone}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-4">
                      <p className="text-sm font-semibold text-slate-700">{apt.doctorId?.userId?.name}</p>
                      <p className="text-xs text-slate-400">{apt.doctorId?.specialization}</p>
                    </td>
                    <td className="px-5 py-4">
                      <p className="text-sm font-semibold text-slate-700">
                        {new Date(apt.date).toLocaleDateString('en-US', { day: 'numeric', month: 'short', year: 'numeric' })}
                      </p>
                      <p className="text-xs text-slate-400">{apt.timeSlot}</p>
                    </td>
                    <td className="px-5 py-4">
                      <span className={'text-xs font-semibold px-2.5 py-1 rounded-lg border ' + (statusColors[apt.status] || '')}>
                        {apt.status}
                      </span>
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-2">
                        {apt.status === 'PENDING' && (
                          <button
                            onClick={() => updateStatus(apt._id, 'CONFIRMED')}
                            className="text-xs font-semibold bg-green-50 text-green-600 hover:bg-green-100 px-3 py-1.5 rounded-lg border border-green-100 transition"
                          >
                            Confirm
                          </button>
                        )}
                        {apt.status !== 'CANCELLED' && apt.status !== 'COMPLETED' && (
                          <button
                            onClick={() => updateStatus(apt._id, 'CANCELLED')}
                            className="text-xs font-semibold bg-red-50 text-red-500 hover:bg-red-100 px-3 py-1.5 rounded-lg border border-red-100 transition"
                          >
                            Cancel
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between p-6 border-b border-slate-100">
              <div>
                <h2 className="text-lg font-bold text-slate-800">New Appointment</h2>
                <p className="text-xs text-slate-400 mt-0.5">Book a new appointment</p>
              </div>
              <button onClick={() => setShowModal(false)} className="w-8 h-8 flex items-center justify-center rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-500 transition">✕</button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              {error && (
                <div className="bg-red-50 border border-red-100 text-red-500 px-4 py-3 rounded-xl text-sm font-medium">⚠️ {error}</div>
              )}

              <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2">
                  <label className="block text-xs font-bold text-slate-600 mb-2">Patient *</label>
                  <select required value={formData.patientId}
                    onChange={(e) => setFormData({ ...formData, patientId: e.target.value })}
                    className="w-full px-4 py-3 bg-white border-2 border-slate-200 rounded-xl text-sm text-slate-800 font-medium focus:outline-none focus:border-sky-400 transition">
                    <option value="">Select patient</option>
                    {patients.map(p => (
                      <option key={p._id} value={p._id}>{p.userId?.name} — {p.userId?.phone}</option>
                    ))}
                  </select>
                </div>

                <div className="col-span-2">
                  <label className="block text-xs font-bold text-slate-600 mb-2">Doctor *</label>
                  <select required value={formData.doctorId}
                    onChange={(e) => setFormData({ ...formData, doctorId: e.target.value })}
                    className="w-full px-4 py-3 bg-white border-2 border-slate-200 rounded-xl text-sm text-slate-800 font-medium focus:outline-none focus:border-sky-400 transition">
                    <option value="">Select doctor</option>
                    {doctors.map(d => (
                      <option key={d._id} value={d._id}>{d.userId?.name} — {d.specialization}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-2">Date *</label>
                  <input type="date" required value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    min={new Date().toISOString().split('T')[0]}
                    className="w-full px-4 py-3 bg-white border-2 border-slate-200 rounded-xl text-sm text-slate-800 font-medium focus:outline-none focus:border-sky-400 transition" />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-2">Time Slot *</label>
                  <select required value={formData.timeSlot}
                    onChange={(e) => setFormData({ ...formData, timeSlot: e.target.value })}
                    className="w-full px-4 py-3 bg-white border-2 border-slate-200 rounded-xl text-sm text-slate-800 font-medium focus:outline-none focus:border-sky-400 transition">
                    <option value="">Select time</option>
                    {timeSlots.map(t => <option key={t} value={t}>{t}</option>)}
                  </select>
                </div>

                <div className="col-span-2">
                  <label className="block text-xs font-bold text-slate-600 mb-2">Notes</label>
                  <textarea value={formData.notes}
                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                    className="w-full px-4 py-3 bg-white border-2 border-slate-200 rounded-xl text-sm text-slate-800 font-medium placeholder-slate-300 focus:outline-none focus:border-sky-400 transition resize-none"
                    placeholder="Any special notes..." rows={3} />
                </div>
              </div>

              <div className="flex gap-3 pt-2">
                <button type="button" onClick={() => setShowModal(false)}
                  className="flex-1 py-3 rounded-xl border-2 border-slate-200 text-sm font-bold text-slate-500 hover:bg-slate-50 transition">
                  Cancel
                </button>
                <button type="submit" disabled={submitting}
                  className="flex-1 py-3 rounded-xl bg-sky-500 hover:bg-sky-600 text-white text-sm font-bold transition shadow-sm shadow-sky-200 disabled:opacity-60">
                  {submitting ? 'Booking...' : 'Book Appointment'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}