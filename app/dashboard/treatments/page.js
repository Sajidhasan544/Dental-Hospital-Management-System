'use client'

import { useEffect, useState } from 'react'

const categories = ['Restorative', 'Cosmetic', 'Preventive', 'Orthodontic', 'Surgical', 'Diagnostic']

export default function TreatmentsPage() {
  const [treatments, setTreatments] = useState([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [showModal, setShowModal] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')
  const [formData, setFormData] = useState({
    name: '', description: '', price: '', duration: '', category: ''
  })

  useEffect(() => { fetchTreatments() }, [])

  async function fetchTreatments() {
    try {
      const res = await fetch('/api/treatments')
      const data = await res.json()
      if (data.success) setTreatments(data.treatments)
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
      const res = await fetch('/api/treatments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })
      const data = await res.json()
      if (data.success) {
        setTreatments([data.treatment, ...treatments])
        setShowModal(false)
        setFormData({ name: '', description: '', price: '', duration: '', category: '' })
      } else {
        setError(data.error)
      }
    } catch (err) {
      setError('Something went wrong')
    } finally {
      setSubmitting(false)
    }
  }

  const filtered = treatments.filter(t =>
    t.name?.toLowerCase().includes(search.toLowerCase()) ||
    t.category?.toLowerCase().includes(search.toLowerCase())
  )

  const categoryColors = {
    'Restorative': 'bg-blue-50 text-blue-600 border-blue-100',
    'Cosmetic': 'bg-pink-50 text-pink-600 border-pink-100',
    'Preventive': 'bg-green-50 text-green-600 border-green-100',
    'Orthodontic': 'bg-purple-50 text-purple-600 border-purple-100',
    'Surgical': 'bg-red-50 text-red-600 border-red-100',
    'Diagnostic': 'bg-yellow-50 text-yellow-600 border-yellow-100',
  }

  return (
    <div className="space-y-6">

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-slate-800">Treatments & Price List</h1>
          <p className="text-sm text-slate-400 mt-0.5">Manage all treatments and their prices</p>
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="flex items-center gap-2 bg-sky-500 hover:bg-sky-600 text-white text-sm font-semibold px-5 py-2.5 rounded-xl transition shadow-sm shadow-sky-200"
        >
          <span>+</span> Add Treatment
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: 'Total Treatments', value: treatments.length, icon: '🦷', color: 'text-sky-600', bg: 'bg-sky-50' },
          { label: 'Active', value: treatments.filter(t => t.isActive).length, icon: '✅', color: 'text-green-600', bg: 'bg-green-50' },
          { label: 'Categories', value: [...new Set(treatments.map(t => t.category))].length, icon: '📋', color: 'text-blue-600', bg: 'bg-blue-50' },
          { label: 'Avg Price', value: treatments.length ? '৳' + Math.round(treatments.reduce((a, t) => a + t.price, 0) / treatments.length) : '৳0', icon: '💰', color: 'text-indigo-600', bg: 'bg-indigo-50' },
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
              placeholder="Search treatments..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-700 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-400 focus:border-transparent transition"
            />
          </div>
          <span className="text-xs text-slate-400 font-medium self-center">{filtered.length} results</span>
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-16">
            <div className="w-8 h-8 border-4 border-sky-500 border-t-transparent rounded-full animate-spin"></div>
          </div>
        ) : filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <div className="w-14 h-14 bg-slate-50 rounded-2xl flex items-center justify-center text-3xl mb-3">🦷</div>
            <p className="text-sm font-semibold text-slate-500">No treatments found</p>
            <p className="text-xs text-slate-400 mt-1">Add a new treatment to get started</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-100">
                  <th className="text-left text-xs font-semibold text-slate-400 uppercase tracking-wider px-5 py-3">#</th>
                  <th className="text-left text-xs font-semibold text-slate-400 uppercase tracking-wider px-5 py-3">Treatment</th>
                  <th className="text-left text-xs font-semibold text-slate-400 uppercase tracking-wider px-5 py-3">Category</th>
                  <th className="text-left text-xs font-semibold text-slate-400 uppercase tracking-wider px-5 py-3">Duration</th>
                  <th className="text-left text-xs font-semibold text-slate-400 uppercase tracking-wider px-5 py-3">Price</th>
                  <th className="text-left text-xs font-semibold text-slate-400 uppercase tracking-wider px-5 py-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {filtered.map((treatment, i) => (
                  <tr key={treatment._id} className="hover:bg-slate-50 transition">
                    <td className="px-5 py-4 text-sm text-slate-400 font-medium">{i + 1}</td>
                    <td className="px-5 py-4">
                      <p className="text-sm font-semibold text-slate-700">{treatment.name}</p>
                      <p className="text-xs text-slate-400">{treatment.description || '—'}</p>
                    </td>
                    <td className="px-5 py-4">
                      <span className={'text-xs font-semibold px-2.5 py-1 rounded-lg border ' + (categoryColors[treatment.category] || 'bg-slate-50 text-slate-500 border-slate-100')}>
                        {treatment.category}
                      </span>
                    </td>
                    <td className="px-5 py-4 text-sm text-slate-600">
                      {treatment.duration ? treatment.duration + ' min' : '—'}
                    </td>
                    <td className="px-5 py-4 text-sm font-bold text-slate-700">৳{treatment.price}</td>
                    <td className="px-5 py-4">
                      <span className={treatment.isActive
                        ? 'text-xs font-semibold bg-green-50 text-green-500 px-2.5 py-1 rounded-lg border border-green-100'
                        : 'text-xs font-semibold bg-slate-50 text-slate-400 px-2.5 py-1 rounded-lg border border-slate-100'
                      }>
                        {treatment.isActive ? '● Active' : '● Inactive'}
                      </span>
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
                <h2 className="text-lg font-bold text-slate-800">Add New Treatment</h2>
                <p className="text-xs text-slate-400 mt-0.5">Fill in the treatment details</p>
              </div>
              <button onClick={() => setShowModal(false)} className="w-8 h-8 flex items-center justify-center rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-500 transition">✕</button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              {error && (
                <div className="bg-red-50 border border-red-100 text-red-500 px-4 py-3 rounded-xl text-sm font-medium">⚠️ {error}</div>
              )}

              <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2">
                  <label className="block text-xs font-bold text-slate-600 mb-2">Treatment Name *</label>
                  <input type="text" required value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 bg-white border-2 border-slate-200 rounded-xl text-sm text-slate-800 font-medium placeholder-slate-300 focus:outline-none focus:border-sky-400 transition"
                    placeholder="e.g. Tooth Filling" />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-2">Category *</label>
                  <select required value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="w-full px-4 py-3 bg-white border-2 border-slate-200 rounded-xl text-sm text-slate-800 font-medium focus:outline-none focus:border-sky-400 transition">
                    <option value="">Select category</option>
                    {categories.map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-2">Price (৳) *</label>
                  <input type="number" required value={formData.price}
                    onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                    className="w-full px-4 py-3 bg-white border-2 border-slate-200 rounded-xl text-sm text-slate-800 font-medium placeholder-slate-300 focus:outline-none focus:border-sky-400 transition"
                    placeholder="800" />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-2">Duration (minutes)</label>
                  <input type="number" value={formData.duration}
                    onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
                    className="w-full px-4 py-3 bg-white border-2 border-slate-200 rounded-xl text-sm text-slate-800 font-medium placeholder-slate-300 focus:outline-none focus:border-sky-400 transition"
                    placeholder="30" />
                </div>

                <div className="col-span-2">
                  <label className="block text-xs font-bold text-slate-600 mb-2">Description</label>
                  <textarea value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    className="w-full px-4 py-3 bg-white border-2 border-slate-200 rounded-xl text-sm text-slate-800 font-medium placeholder-slate-300 focus:outline-none focus:border-sky-400 transition resize-none"
                    placeholder="Short description" rows={3} />
                </div>
              </div>

              <div className="flex gap-3 pt-2">
                <button type="button" onClick={() => setShowModal(false)}
                  className="flex-1 py-3 rounded-xl border-2 border-slate-200 text-sm font-bold text-slate-500 hover:bg-slate-50 transition">
                  Cancel
                </button>
                <button type="submit" disabled={submitting}
                  className="flex-1 py-3 rounded-xl bg-sky-500 hover:bg-sky-600 text-white text-sm font-bold transition shadow-sm shadow-sky-200 disabled:opacity-60">
                  {submitting ? 'Adding...' : 'Add Treatment'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}