'use client'

import { useEffect, useState } from 'react'

const categoryColors = {
  'Clinic': 'bg-sky-50 text-sky-600 border-sky-100',
  'Equipment': 'bg-blue-50 text-blue-600 border-blue-100',
  'Team': 'bg-green-50 text-green-600 border-green-100',
  'Before & After': 'bg-purple-50 text-purple-600 border-purple-100',
}

export default function GalleryPage() {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState('All')

  useEffect(() => { fetchItems() }, [])

  async function fetchItems() {
    try {
      const res = await fetch('/api/gallery')
      const data = await res.json()
      if (data.success) setItems(data.items)
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  const categories = ['All', 'Clinic', 'Equipment', 'Team', 'Before & After']
  const filtered = filter === 'All' ? items : items.filter(i => i.category === filter)

  return (
    <div>

      {/* Hero */}
      <section className="bg-gradient-to-br from-sky-50 to-blue-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-block bg-sky-100 text-sky-600 text-xs font-bold px-4 py-2 rounded-full mb-4">Gallery</span>
          <h1 className="text-4xl font-bold text-slate-800 mb-4">Our Clinic Gallery</h1>
          <p className="text-slate-500 max-w-xl mx-auto">Take a look at our modern facilities, equipment, and team.</p>
        </div>
      </section>

      {/* Filter */}
      <section className="bg-white border-b border-slate-100 sticky top-16 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex gap-2 flex-wrap">
            {categories.map(c => (
              <button
                key={c}
                onClick={() => setFilter(c)}
                className={c === filter
                  ? 'px-4 py-2 rounded-xl text-xs font-bold bg-sky-500 text-white shadow-sm shadow-sky-200'
                  : 'px-4 py-2 rounded-xl text-xs font-bold bg-slate-50 text-slate-500 hover:bg-sky-50 hover:text-sky-600 border border-slate-200 transition'
                }
              >
                {c}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-12 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {loading ? (
            <div className="flex items-center justify-center py-16">
              <div className="w-10 h-10 border-4 border-sky-500 border-t-transparent rounded-full animate-spin"></div>
            </div>
          ) : filtered.length === 0 ? (
            <div className="text-center py-16">
              <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center text-3xl mx-auto mb-4 shadow-sm">🖼️</div>
              <p className="text-slate-500 font-semibold">No items found</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filtered.map((item) => (
                <div key={item._id} className="bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-md hover:border-sky-100 transition group overflow-hidden">
                  <div className="bg-gradient-to-br from-sky-50 to-blue-50 p-10 flex items-center justify-center">
                    <span className="text-6xl group-hover:scale-110 transition">{item.emoji}</span>
                  </div>
                  <div className="p-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className={'text-xs font-semibold px-2.5 py-1 rounded-lg border ' + (categoryColors[item.category] || 'bg-slate-50 text-slate-500 border-slate-100')}>
                        {item.category}
                      </span>
                    </div>
                    <h3 className="font-bold text-slate-800 text-sm">{item.title}</h3>
                    {item.description && (
                      <p className="text-slate-400 text-xs mt-1 leading-relaxed line-clamp-2">{item.description}</p>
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
          <h2 className="text-2xl font-bold text-slate-800 mb-3">Visit Us Today</h2>
          <p className="text-slate-400 mb-6">Experience our world-class facilities in person.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="/register" className="inline-block bg-sky-500 hover:bg-sky-600 text-white font-bold px-8 py-3 rounded-2xl transition shadow-sm shadow-sky-200">
              Book Appointment 📅
            </a>
            <a href="/contact" className="inline-block bg-white hover:bg-sky-50 text-slate-700 font-bold px-8 py-3 rounded-2xl transition border-2 border-slate-200 hover:border-sky-200">
              Get Directions 📍
            </a>
          </div>
        </div>
      </section>

    </div>
  )
}