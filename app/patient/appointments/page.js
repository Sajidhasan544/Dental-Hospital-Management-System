'use client'

import { useEffect, useState } from 'react'

const timeSlots = [
  '09:00 AM', '09:30 AM', '10:00 AM', '10:30 AM',
  '11:00 AM', '11:30 AM', '12:00 PM', '12:30 PM',
  '02:00 PM', '02:30 PM', '03:00 PM', '03:30 PM',
  '04:00 PM', '04:30 PM', '05:00 PM',
]

const statusColors = {
  PENDING: 'bg-yellow-50 text-yellow-600 border-yellow-100',
  CONFIRMED: 'bg-green-50 text-green-600 border-green-100',
  CANCELLED: 'bg-red-50 text-red-500 border-red-100',
  COMPLETED: 'bg-sky-50 text-sky-600 border-sky-100',
}

export default function PatientAppointmentsPage() {
  const [appointments, setAppointments] = useState([])
  const [doctors, setDoctors] = useState([])
  const [loading, setLoading] = useState(true)
  const [showModal, setShowModal] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [filter, setFilter] = useState('ALL')
  const [user, setUser] = useState(null)
  const [formData, setFormData] = useState({
    doctorId: '', date: '', timeSlot: '', notes: ''
  })

  useEffect(() => {
    const userData = localStorage.getItem('user')
    if (userData) {
      const u = JSON.parse(userData)
      setUser(u)
      fetchAppointments(u._id)
      fetchDoctors()
    }
  }, [])

  async function fetchAppointments(userId) {
    try {
      const res = await fetch('/api/patient/appointments', { headers: { userId } })
      const data = await res.json()
      if (data.success) setAppointments(data.appointments)
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  async function fetchDoctors() {
    try {
      const res = await fetch('/api/doctors')
      const data = await res.json()
      if (data.success) setDoctors(data.doctors)
    } catch (err) {
      console.error(err)
    }
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setSubmitting(true)
    setError('')
    setSuccess('')
    try {
      const res = await fetch('/api/patient/appointments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', userId: user._id },
        body: JSON.stringify(formData),
      })
      const data = await res.json()
      if (data.success) {
        setSuccess('Appointment booked successfully! Please wait for confirmation.')
        setShowModal(false)
        setFormData({ doctorId: '', date: '', timeSlot: '', notes: '' })
        fetchAppointments(user._id)
      } else {
        setError(data.error)
      }
    } catch (err) {
      setError('Something went wrong')
    } finally {
      setSubmitting(false)
    }
  }

  const today = new Date().toISOString().split('T')[0]
  const filtered = filter === 'ALL' ? appointments : appointments.filter(a => a.status === filter)

  return (
    <div className="space-y-6">

      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-slate-800">My Appointments</h1>
          <p className="text-sm text-slate-400 mt-0.5">Manage your dental appointments</p>
        </div>
        <button
          onClick={() => { setError(''); setSuccess(''); setShowModal(true) }}
          className="flex items-center gap-2 bg-sky-500 hover:bg-sky-600 text-white text-sm font-semibold px-5 py-2.5 rounded-xl transition shadow-sm shadow-sky-200"
        >
          <span>+</span> Book Appointment
        </button>
      </div>

      {/* Success */}
      {success && (
        <div className="bg-green-50 border border-green-100 text-green-600 px-4 py-3 rounded-xl text-sm font-medium flex items-center gap-2">
          <span>✅</span> {success}
        </div>
      )}

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: 'Total', value: appointments.length, bg: 'bg-sky-50', color: 'text-sky-600' },
          { label: 'Pending', value: appointments.filter(a => a.status === 'PENDING').length, bg: 'bg-yellow-50', color: 'text-yellow-600' },
          { label: 'Confirmed', value: appointments.filter(a => a.status === 'CONFIRMED').length, bg: 'bg-green-50', color: 'text-green-600' },
          { label: 'Completed', value: appointments.filter(a => a.status === 'COMPLETED').length, bg: 'bg-blue-50', color: 'text-blue-600' },
        ].map((stat, i) => (
          <div key={i} className={stat.bg + ' rounded-2xl p-4 border border-white shadow-sm'}>
            <p className={'text-2xl font-bold ' + stat.color}>{stat.value}</p>
            <p className="text-xs text-slate-400 font-medium mt-1">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Filter */}
      <div className="flex gap-2 flex-wrap">
        {['ALL', 'PENDING', 'CONFIRMED', 'COMPLETED', 'CANCELLED'].map(f => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={f === filter
              ? 'px-4 py-2 rounded-xl text-xs font-bold bg-sky-500 text-white shadow-sm'
              : 'px-4 py-2 rounded-xl text-xs font-bold bg-white text-slate-500 border border-slate-200 hover:bg-sky-50 hover:text-sky-600 transition'
            }
          >
            {f}
          </button>
        ))}
      </div>

      {/* List */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
        {loading ? (
          <div className="flex items-center justify-center py-16">
            <div className="w-8 h-8 border-4 border-sky-500 border-t-transparent rounded-full animate-spin"></div>
          </div>
        ) : filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <span className="text-5xl mb-3">📅</span>
            <p className="text-sm font-semibold text-slate-500">No appointments found</p>
            <button
              onClick={() => setShowModal(true)}
              className="mt-4 text-xs text-sky-500 font-bold hover:underline"
            >
              Book your first appointment →
            </button>
          </div>
        ) : (
          <div className="divide-y divide-slate-50">
            {filtered.map(apt => (
              <div key={apt._id} className="p-5 hover:bg-slate-50 transition">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-sky-50 rounded-2xl flex items-center justify-center text-2xl flex-shrink-0">
                      👨‍⚕️
                    </div>
                    <div>
                      <p className="text-sm font-bold text-slate-800">{apt.doctorId?.userId?.name || 'Doctor'}</p>
                      <p className="text-xs text-sky-600 font-medium">{apt.doctorId?.specialization}</p>
                      <div className="flex items-center gap-3 mt-1">
                        <p className="text-xs text-slate-400">📅 {new Date(apt.date).toLocaleDateString('en-BD', { day: 'numeric', month: 'short', year: 'numeric' })}</p>
                        <p className="text-xs text-slate-400">🕐 {apt.timeSlot}</p>
                      </div>
                      {apt.notes && (
                        <p className="text-xs text-slate-400 mt-1">📝 {apt.notes}</p>
                      )}
                    </div>
                  </div>
                  <span className={'text-xs font-semibold px-2.5 py-1 rounded-lg border flex-shrink-0 ' + (statusColors[apt.status] || '')}>
                    {apt.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between p-6 border-b border-slate-100">
              <div>
                <h2 className="text-lg font-bold text-slate-800">Book Appointment</h2>
                <p className="text-xs text-slate-400 mt-0.5">Choose your doctor and time</p>
              </div>
              <button onClick={() => setShowModal(false)} className="w-8 h-8 flex items-center justify-center rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-500 transition">✕</button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              {error && (
                <div className="bg-red-50 border border-red-100 text-red-500 px-4 py-3 rounded-xl text-sm font-medium">⚠️ {error}</div>
              )}

              <div>
                <label className="block text-xs font-bold text-slate-600 mb-2">Select Doctor *</label>
                <select
                  required
                  value={formData.doctorId}
                  onChange={(e) => setFormData({ ...formData, doctorId: e.target.value })}
                  className="w-full px-4 py-3 bg-white border-2 border-slate-200 rounded-xl text-sm text-slate-800 font-medium focus:outline-none focus:border-sky-400 transition"
                >
                  <option value="">Choose a doctor</option>
                  {doctors.map(d => (
                    <option key={d._id} value={d._id}>
                      {d.userId?.name} — {d.specialization} (৳{d.consultationFee})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-600 mb-2">Date *</label>
                <input
                  type="date"
                  required
                  min={today}
                  value={formData.date}
                  onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                  className="w-full px-4 py-3 bg-white border-2 border-slate-200 rounded-xl text-sm text-slate-800 font-medium focus:outline-none focus:border-sky-400 transition"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-600 mb-2">Time Slot *</label>
                <div className="grid grid-cols-3 gap-2">
                  {timeSlots.map(slot => (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => setFormData({ ...formData, timeSlot: slot })}
                      className={'py-2 rounded-xl text-xs font-semibold transition ' + (formData.timeSlot === slot
                        ? 'bg-sky-500 text-white shadow-sm'
                        : 'bg-slate-50 text-slate-600 border border-slate-200 hover:bg-sky-50 hover:text-sky-600 hover:border-sky-200'
                      )}
                    >
                      {slot}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-600 mb-2">Notes (Optional)</label>
                <textarea
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  className="w-full px-4 py-3 bg-white border-2 border-slate-200 rounded-xl text-sm text-slate-800 font-medium placeholder-slate-300 focus:outline-none focus:border-sky-400 transition resize-none"
                  placeholder="Any symptoms or concerns..."
                  rows={3}
                />
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="flex-1 py-3 rounded-xl border-2 border-slate-200 text-sm font-bold text-slate-500 hover:bg-slate-50 transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting || !formData.timeSlot}
                  className="flex-1 py-3 rounded-xl bg-sky-500 hover:bg-sky-600 text-white text-sm font-bold transition shadow-sm shadow-sky-200 disabled:opacity-60"
                >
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