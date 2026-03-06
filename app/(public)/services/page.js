'use client'

import { useEffect, useState } from 'react'

const categoryColors = {
  'Restorative': 'bg-blue-50 text-blue-600 border-blue-100',
  'Cosmetic': 'bg-pink-50 text-pink-600 border-pink-100',
  'Preventive': 'bg-green-50 text-green-600 border-green-100',
  'Orthodontic': 'bg-purple-50 text-purple-600 border-purple-100',
  'Surgical': 'bg-red-50 text-red-600 border-red-100',
  'Diagnostic': 'bg-yellow-50 text-yellow-600 border-yellow-100',
}

const categoryIcons = {
  'Restorative': '🔧',
  'Cosmetic': '✨',
  'Preventive': '🛡️',
  'Orthodontic': '📐',
  'Surgical': '⚕️',
  'Diagnostic': '🔬',
}

export default function ServicesPage() {
  const [treatments, setTreatments] = useState([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState('All')
  const [search, setSearch] = useState('')

  useEffect(() => { fetchTreatments() }, [])

  async function fetchTreatments() {
    try {
      const res = await fetch('/api/treatments')
      const data = await res.json()
      if (data.success) setTreatments(data.treatments.filter(t => t.isActive))
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  const categories = ['All', ...new Set(treatments.map(t => t.category))]

  const filtered = treatments.filter(t => {
    const matchSearch = t.name?.toLowerCase().includes(search.toLowerCase())
    const matchFilter = filter === 'All' || t.category === filter
    return matchSearch && matchFilter
  })

  return (
    <div>

      {/* Hero */}
      <section className="bg-gradient-to-br from-sky-50 to-blue-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-block bg-sky-100 text-sky-600 text-xs font-bold px-4 py-2 rounded-full mb-4">Our Services</span>
          <h1 className="text-4xl font-bold text-slate-800 mb-4">Treatments & Price List</h1>
          <p className="text-slate-500 max-w-xl mx-auto">Transparent pricing for all our dental services. No hidden fees, just quality care.</p>
        </div>
      </section>

      {/* Filters */}
      <section className="bg-white border-b border-slate-100 sticky top-16 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">🔍</span>
              <input
                type="text"
                placeholder="Search treatments..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-9 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-sky-400 focus:border-transparent transition text-black"
              />
            </div>
            <div className="flex gap-2 flex-wrap">
              {categories.map(c => (
                <button
                  key={c}
                  onClick={() => setFilter(c)}
                  className={c === filter
                    ? 'px-3 py-2 rounded-xl text-xs font-semibold bg-sky-500 text-white shadow-sm shadow-sky-200'
                    : 'px-3 py-2 rounded-xl text-xs font-semibold bg-slate-50 text-slate-500 hover:bg-sky-50 hover:text-sky-600 border border-slate-200 transition'
                  }
                >
                  {c}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Treatments */}
      <section className="py-12 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {loading ? (
            <div className="flex items-center justify-center py-16">
              <div className="w-10 h-10 border-4 border-sky-500 border-t-transparent rounded-full animate-spin"></div>
            </div>
          ) : filtered.length === 0 ? (
            <div className="text-center py-16">
              <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center text-3xl mx-auto mb-4 shadow-sm">🦷</div>
              <p className="text-slate-500 font-semibold">No treatments found</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((treatment) => (
                <div key={treatment._id} className="bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-md hover:border-sky-100 transition p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="w-12 h-12 bg-sky-50 rounded-2xl flex items-center justify-center text-2xl">
                      {categoryIcons[treatment.category] || '🦷'}
                    </div>
                    <span className={'text-xs font-semibold px-2.5 py-1 rounded-lg border ' + (categoryColors[treatment.category] || 'bg-slate-50 text-slate-500 border-slate-100')}>
                      {treatment.category}
                    </span>
                  </div>
                  <h3 className="font-bold text-slate-800 text-base mb-2">{treatment.name}</h3>
                  {treatment.description && (
                    <p className="text-slate-400 text-sm leading-relaxed mb-4">{treatment.description}</p>
                  )}
                  <div className="flex items-center justify-between pt-4 border-t border-slate-50">
                    <div>
                      <p className="text-xs text-slate-400">Price</p>
                      <p className="text-xl font-bold text-sky-600">৳{treatment.price}</p>
                    </div>
                    {treatment.duration && (
                      <div className="text-right">
                        <p className="text-xs text-slate-400">Duration</p>
                        <p className="text-sm font-semibold text-slate-600">{treatment.duration} min</p>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl font-bold text-slate-800 mb-3">Need a Treatment?</h2>
          <p className="text-slate-400 mb-6">Book an appointment with our expert dentists today.</p>
          <a href="/register" className="inline-block bg-sky-500 hover:bg-sky-600 text-white font-bold px-8 py-3 rounded-2xl transition shadow-sm shadow-sky-200">
            Book Appointment 📅
          </a>
        </div>
      </section>

    </div>
  )
}