'use client'

import { useEffect, useState } from 'react'

const specializations = ['All', 'General Dentist', 'Orthodontist', 'Periodontist', 'Endodontist', 'Oral Surgeon', 'Prosthodontist', 'Pediatric Dentist']

export default function DoctorsPage() {
  const [doctors, setDoctors] = useState([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState('All')
  const [search, setSearch] = useState('')

  useEffect(() => { fetchDoctors() }, [])

  async function fetchDoctors() {
    try {
      const res = await fetch('/api/doctors')
      const data = await res.json()
      if (data.success) setDoctors(data.doctors)
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  const filtered = doctors.filter(d => {
    const matchSearch = d.userId?.name?.toLowerCase().includes(search.toLowerCase())
    const matchFilter = filter === 'All' || d.specialization === filter
    return matchSearch && matchFilter
  })

  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-br from-sky-50 to-blue-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-block bg-sky-100 text-sky-600 text-xs font-bold px-4 py-2 rounded-full mb-4">Our Team</span>
          <h1 className="text-4xl font-bold text-slate-800 mb-4">Meet Our Expert Doctors</h1>
          <p className="text-slate-500 max-w-xl mx-auto">Our team of experienced dental specialists are committed to providing you with the best possible care.</p>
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
                placeholder="Search doctors..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-9 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-sky-400 focus:border-transparent transition text-black"
              />
            </div>
            <div className="flex gap-2 flex-wrap">
              {specializations.map(s => (
                <button
                  key={s}
                  onClick={() => setFilter(s)}
                  className={`px-3 py-2 rounded-xl text-xs font-semibold transition ${
                    filter === s
                      ? 'bg-sky-500 text-white shadow-sm shadow-sky-200'
                      : 'bg-slate-50 text-slate-500 hover:bg-sky-50 hover:text-sky-600 border border-slate-200'
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Doctors Grid */}
      <section className="py-12 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {loading ? (
            <div className="flex items-center justify-center py-16">
              <div className="w-10 h-10 border-4 border-sky-500 border-t-transparent rounded-full animate-spin"></div>
            </div>
          ) : filtered.length === 0 ? (
            <div className="text-center py-16">
              <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center text-3xl mx-auto mb-4 shadow-sm">👨‍⚕️</div>
              <p className="text-slate-500 font-semibold">No doctors found</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filtered.map((doctor) => (
                <a
                  key={doctor._id}
                  href={'/doctors/' + doctor._id}
                  className="bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-md hover:border-sky-100 transition group overflow-hidden"
                >
                  {/* Avatar */}
                  <div className="bg-gradient-to-br from-sky-50 to-blue-50 p-8 flex items-center justify-center">
                    <div className="w-20 h-20 bg-sky-500 rounded-2xl flex items-center justify-center shadow-lg shadow-sky-200 group-hover:scale-105 transition">
                      <span className="text-white font-bold text-3xl">
                        {doctor.userId?.name?.charAt(0).toUpperCase()}
                      </span>
                    </div>
                  </div>

                  {/* Info */}
                  <div className="p-5">
                    <h3 className="font-bold text-slate-800 text-base">{doctor.userId?.name}</h3>
                    <span className="inline-block mt-1 text-xs font-semibold bg-sky-50 text-sky-600 px-2.5 py-1 rounded-lg border border-sky-100">
                      {doctor.specialization}
                    </span>
                    {doctor.bio && (
                      <p className="text-slate-400 text-xs mt-2 leading-relaxed line-clamp-2">{doctor.bio}</p>
                    )}
                    <div className="flex items-center justify-between mt-4 pt-4 border-t border-slate-50">
                      <div>
                        <p className="text-xs text-slate-400">Consultation Fee</p>
                        <p className="text-sm font-bold text-sky-600">৳{doctor.consultationFee}</p>
                      </div>
                      <span className="text-xs font-semibold bg-green-50 text-green-500 px-2.5 py-1 rounded-lg border border-green-100">
                        ● Available
                      </span>
                    </div>
                  </div>
                </a>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl font-bold text-slate-800 mb-3">Ready to Book an Appointment?</h2>
          <p className="text-slate-400 mb-6">Choose your preferred doctor and book your appointment today.</p>
          <a href="/register" className="inline-block bg-sky-500 hover:bg-sky-600 text-white font-bold px-8 py-3 rounded-2xl transition shadow-sm shadow-sky-200">
            Book Appointment 📅
          </a>
        </div>
      </section>
    </div>
  )
}