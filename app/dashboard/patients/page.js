'use client'

import { useEffect, useState } from 'react'

export default function PatientsPage() {
  const [patients, setPatients] = useState([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [showModal, setShowModal] = useState(false)
  const [formData, setFormData] = useState({
    name: '', email: '', phone: '', password: '',
    dateOfBirth: '', bloodGroup: '', allergies: '', address: '', emergencyContact: ''
  })
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    fetchPatients()
  }, [])

  async function fetchPatients() {
    try {
      const res = await fetch('/api/patients')
      const data = await res.json()
      if (data.success) setPatients(data.patients)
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
      const res = await fetch('/api/patients', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })
      const data = await res.json()

      if (data.success) {
        setPatients([data.patient, ...patients])
        setShowModal(false)
        setFormData({
          name: '', email: '', phone: '', password: '',
          dateOfBirth: '', bloodGroup: '', allergies: '', address: '', emergencyContact: ''
        })
      } else {
        setError(data.error)
      }
    } catch (err) {
      setError('Something went wrong')
    } finally {
      setSubmitting(false)
    }
  }

  const filtered = patients.filter(p =>
    p.userId?.name?.toLowerCase().includes(search.toLowerCase()) ||
    p.userId?.email?.toLowerCase().includes(search.toLowerCase()) ||
    p.userId?.phone?.includes(search)
  )

  const bloodGroups = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-']

  return (
    <div className="space-y-6">

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-slate-800">Patients</h1>
          <p className="text-sm text-slate-400 mt-0.5">Manage all registered patients</p>
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="flex items-center gap-2 bg-sky-500 hover:bg-sky-600 text-white text-sm font-semibold px-5 py-2.5 rounded-xl transition shadow-sm shadow-sky-200"
        >
          <span>+</span> Add Patient
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: 'Total Patients', value: patients.length, icon: '👥', color: 'text-sky-600', bg: 'bg-sky-50' },
          { label: 'Active', value: patients.filter(p => p.userId?.isActive).length, icon: '✅', color: 'text-green-600', bg: 'bg-green-50' },
          { label: 'This Month', value: patients.filter(p => new Date(p.createdAt).getMonth() === new Date().getMonth()).length, icon: '📅', color: 'text-blue-600', bg: 'bg-blue-50' },
          { label: 'Inactive', value: patients.filter(p => !p.userId?.isActive).length, icon: '⏸️', color: 'text-slate-600', bg: 'bg-slate-50' },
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

      {/* Table Card */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">

        {/* Search */}
        <div className="p-5 border-b border-slate-100 flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-sm">🔍</span>
            <input
              type="text"
              placeholder="Search by name, email or phone..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-700 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-400 focus:border-transparent transition"
            />
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs text-slate-400 font-medium">{filtered.length} results</span>
          </div>
        </div>

        {/* Table */}
        {loading ? (
          <div className="flex items-center justify-center py-16">
            <div className="w-8 h-8 border-4 border-sky-500 border-t-transparent rounded-full animate-spin"></div>
          </div>
        ) : filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <div className="w-14 h-14 bg-slate-50 rounded-2xl flex items-center justify-center text-3xl mb-3">👥</div>
            <p className="text-sm font-semibold text-slate-500">No patients found</p>
            <p className="text-xs text-slate-400 mt-1">Add a new patient to get started</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-100">
                  <th className="text-left text-xs font-semibold text-slate-400 uppercase tracking-wider px-5 py-3">#</th>
                  <th className="text-left text-xs font-semibold text-slate-400 uppercase tracking-wider px-5 py-3">Patient</th>
                  <th className="text-left text-xs font-semibold text-slate-400 uppercase tracking-wider px-5 py-3">Phone</th>
                  <th className="text-left text-xs font-semibold text-slate-400 uppercase tracking-wider px-5 py-3">Blood Group</th>
                  <th className="text-left text-xs font-semibold text-slate-400 uppercase tracking-wider px-5 py-3">Status</th>
                  <th className="text-left text-xs font-semibold text-slate-400 uppercase tracking-wider px-5 py-3">Joined</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {filtered.map((patient, i) => (
                  <tr key={patient._id} className="hover:bg-slate-50 transition">
                    <td className="px-5 py-4 text-sm text-slate-400 font-medium">{i + 1}</td>
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-xl bg-sky-100 flex items-center justify-center">
                          <span className="text-sky-600 font-bold text-sm">
                            {patient.userId?.name?.charAt(0).toUpperCase()}
                          </span>
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-slate-700">{patient.userId?.name}</p>
                          <p className="text-xs text-slate-400">{patient.userId?.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-4 text-sm text-slate-600">{patient.userId?.phone || '—'}</td>
                    <td className="px-5 py-4">
                      {patient.bloodGroup ? (
                        <span className="text-xs font-semibold bg-red-50 text-red-500 px-2.5 py-1 rounded-lg border border-red-100">
                          {patient.bloodGroup}
                        </span>
                      ) : '—'}
                    </td>
                    <td className="px-5 py-4">
                      <span className={patient.userId?.isActive
                        ? 'text-xs font-semibold bg-green-50 text-green-500 px-2.5 py-1 rounded-lg border border-green-100'
                        : 'text-xs font-semibold bg-slate-50 text-slate-400 px-2.5 py-1 rounded-lg border border-slate-100'
                      }>
                        {patient.userId?.isActive ? '● Active' : '● Inactive'}
                      </span>
                    </td>
                    <td className="px-5 py-4 text-sm text-slate-400">
                      {new Date(patient.createdAt).toLocaleDateString('en-US', { day: 'numeric', month: 'short', year: 'numeric' })}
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
          <h2 className="text-lg font-bold text-slate-800">Add New Patient</h2>
          <p className="text-xs text-slate-400 mt-0.5">Fill in the patient information</p>
        </div>
        <button
          onClick={() => setShowModal(false)}
          className="w-8 h-8 flex items-center justify-center rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-500 transition"
        >
          ✕
        </button>
      </div>

      <form onSubmit={handleSubmit} className="p-6 space-y-4">
        {error && (
          <div className="bg-red-50 border border-red-100 text-red-500 px-4 py-3 rounded-xl text-sm font-medium">
            ⚠️ {error}
          </div>
        )}

        <div className="grid grid-cols-2 gap-4">

          <div className="col-span-2">
            <label className="block text-xs font-bold text-slate-600 mb-2">Full Name *</label>
            <input
              type="text"
              required
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full px-4 py-3 bg-white border-2 border-slate-200 rounded-xl text-sm text-slate-800 font-medium placeholder-slate-300 focus:outline-none focus:border-sky-400 transition"
              placeholder="Patient full name"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-600 mb-2">Email Address *</label>
            <input
              type="email"
              required
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="w-full px-4 py-3 bg-white border-2 border-slate-200 rounded-xl text-sm text-slate-800 font-medium placeholder-slate-300 focus:outline-none focus:border-sky-400 transition"
              placeholder="email@example.com"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-600 mb-2">Phone Number *</label>
            <input
              type="text"
              required
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              className="w-full px-4 py-3 bg-white border-2 border-slate-200 rounded-xl text-sm text-slate-800 font-medium placeholder-slate-300 focus:outline-none focus:border-sky-400 transition"
              placeholder="01XXXXXXXXX"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-600 mb-2">Date of Birth</label>
            <input
              type="date"
              value={formData.dateOfBirth}
              onChange={(e) => setFormData({ ...formData, dateOfBirth: e.target.value })}
              className="w-full px-4 py-3 bg-white border-2 border-slate-200 rounded-xl text-sm text-slate-800 font-medium focus:outline-none focus:border-sky-400 transition"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-600 mb-2">Blood Group</label>
            <select
              value={formData.bloodGroup}
              onChange={(e) => setFormData({ ...formData, bloodGroup: e.target.value })}
              className="w-full px-4 py-3 bg-white border-2 border-slate-200 rounded-xl text-sm text-slate-800 font-medium focus:outline-none focus:border-sky-400 transition"
            >
              <option value="">Select blood group</option>
              {bloodGroups.map(bg => <option key={bg} value={bg}>{bg}</option>)}
            </select>
          </div>

          <div className="col-span-2">
            <label className="block text-xs font-bold text-slate-600 mb-2">Address</label>
            <input
              type="text"
              value={formData.address}
              onChange={(e) => setFormData({ ...formData, address: e.target.value })}
              className="w-full px-4 py-3 bg-white border-2 border-slate-200 rounded-xl text-sm text-slate-800 font-medium placeholder-slate-300 focus:outline-none focus:border-sky-400 transition"
              placeholder="Full address"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-600 mb-2">Emergency Contact</label>
            <input
              type="text"
              value={formData.emergencyContact}
              onChange={(e) => setFormData({ ...formData, emergencyContact: e.target.value })}
              className="w-full px-4 py-3 bg-white border-2 border-slate-200 rounded-xl text-sm text-slate-800 font-medium placeholder-slate-300 focus:outline-none focus:border-sky-400 transition"
              placeholder="Emergency number"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-600 mb-2">Allergies</label>
            <input
              type="text"
              value={formData.allergies}
              onChange={(e) => setFormData({ ...formData, allergies: e.target.value })}
              className="w-full px-4 py-3 bg-white border-2 border-slate-200 rounded-xl text-sm text-slate-800 font-medium placeholder-slate-300 focus:outline-none focus:border-sky-400 transition"
              placeholder="Any known allergies"
            />
          </div>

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
            disabled={submitting}
            className="flex-1 py-3 rounded-xl bg-sky-500 hover:bg-sky-600 text-white text-sm font-bold transition shadow-sm shadow-sky-200 disabled:opacity-60"
          >
            {submitting ? 'Adding...' : 'Add Patient'}
          </button>
        </div>
      </form>
    </div>
  </div>
)}

    </div>
  )
}