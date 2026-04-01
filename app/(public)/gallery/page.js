'use client'

import { useState } from 'react'
import Link from 'next/link'

const staticItems = [
  { _id: '1', img: '/images/img1.jpg', category: 'Clinic', title: 'Reception & Waiting Area', desc: 'A calm and welcoming environment designed for patient comfort.' },
  { _id: '2', img: '/images/img2.jpg', category: 'Equipment', title: 'Digital X-Ray Unit', desc: 'State-of-the-art digital radiography for precise diagnosis.' },
  { _id: '3', img: '/images/img3.jpg', category: 'Clinic', title: 'Treatment Room', desc: 'Modern treatment rooms equipped with the latest dental technology.' },
  { _id: '4', img: '/images/img4.jpg', category: 'Team', title: 'Our Specialist Team', desc: 'Board-certified dentists dedicated to exceptional patient care.' },
  { _id: '5', img: '/images/img5.jpg', category: 'Equipment', title: 'Sterilization Unit', desc: 'Hospital-grade sterilization ensuring complete hygiene and safety.' },
  { _id: '6', img: '/images/img6.jpg', category: 'Clinic', title: 'Consultation Room', desc: 'Private consultation rooms for thorough patient discussions.' },
  { _id: '7', img: '/images/img1.jpg', category: 'Before & After', title: 'Smile Transformation', desc: 'Remarkable smile makeover achieved through composite bonding.' },
  { _id: '8', img: '/images/img2.jpg', category: 'Before & After', title: 'Whitening Results', desc: 'Professional whitening delivering outstanding visible results.' },
  { _id: '9', img: '/images/img3.jpg', category: 'Team', title: 'Doctor Consultation', desc: 'Our doctors taking the time to understand every patient\'s needs.' },
  { _id: '10', img: '/images/img4.jpg', category: 'Clinic', title: 'Pediatric Room', desc: 'A friendly, colorful space designed to put young patients at ease.' },
  { _id: '11', img: '/images/img5.jpg', category: 'Equipment', title: '3D Cone Beam Scanner', desc: 'Advanced 3D imaging for implants, orthodontics, and complex cases.' },
  { _id: '12', img: '/images/img6.jpg', category: 'Before & After', title: 'Implant Result', desc: 'Full arch implant restoration delivering a natural-looking smile.' },
]

const categoryColors = {
  'Clinic': 'bg-sky-50 text-sky-600 border-sky-100',
  'Equipment': 'bg-blue-50 text-blue-600 border-blue-100',
  'Team': 'bg-green-50 text-green-600 border-green-100',
  'Before & After': 'bg-purple-50 text-purple-600 border-purple-100',
}

export default function GalleryPage() {
  const [filter, setFilter] = useState('All')
  const [selected, setSelected] = useState(null)

  const categories = ['All', 'Clinic', 'Equipment', 'Team', 'Before & After']
  const filtered = filter === 'All' ? staticItems : staticItems.filter(i => i.category === filter)

  return (
    <div className="bg-white text-gray-800">

      {/* Hero */}
      <section className="border-b border-gray-100 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-xs font-semibold text-sky-500 uppercase tracking-widest mb-5">Gallery</p>
              <h1 className="text-4xl lg:text-5xl text-gray-900 leading-tight mb-6" style={{fontWeight:300}}>
                A look inside
                <span className="block text-sky-500 mt-1">our clinic.</span>
              </h1>
              <p className="text-base text-gray-500 leading-relaxed mb-8 max-w-lg">
                Take a closer look at our modern facilities, advanced equipment, dedicated team, and real patient transformations.
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <Link href="/register" className="inline-flex items-center justify-center px-6 py-3 bg-sky-500 hover:bg-sky-600 text-white text-sm font-medium rounded-lg transition">
                  Book an Appointment
                </Link>
                <Link href="/contact" className="inline-flex items-center justify-center px-6 py-3 border border-gray-200 hover:border-sky-200 hover:bg-sky-50 text-gray-600 text-sm font-medium rounded-lg transition">
                  Get Directions
                </Link>
              </div>
            </div>

            {/* Right grid preview */}
            <div className="hidden lg:grid grid-cols-2 gap-3 h-[420px]">
              {staticItems.slice(0, 4).map((item, i) => (
                <div key={i} className="relative rounded-xl overflow-hidden border border-gray-100 shadow-sm group">
                  <img src={item.img} alt={item.title} className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <div className="bg-sky-50 border-b border-sky-100 py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-8">
            {[
              { value: '12+', label: 'Gallery Photos' },
              { value: '4', label: 'Categories' },
              { value: '10+', label: 'Years of Service' },
              { value: '5,000+', label: 'Patients Served' },
            ].map((s, i) => (
              <div key={i} className="text-center">
                <p className="text-lg font-semibold text-sky-500">{s.value}</p>
                <p className="text-xs text-gray-400 mt-0.5">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Filter */}
      <div className="sticky top-0 z-40 bg-white border-b border-gray-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex gap-2 flex-wrap">
            {categories.map(c => (
              <button key={c} onClick={() => setFilter(c)}
                className={`px-4 py-2 rounded-lg text-xs font-medium transition border ${
                  c === filter
                    ? 'bg-sky-500 text-white border-sky-500 shadow-sm'
                    : 'bg-white text-gray-500 border-gray-200 hover:border-sky-200 hover:text-sky-500'
                }`}>
                {c}
                <span className="ml-1.5 text-xs opacity-60">
                  {c === 'All' ? staticItems.length : staticItems.filter(i => i.category === c).length}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Gallery Grid */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {filtered.length === 0 ? (
            <div className="text-center py-20">
              <span className="text-5xl">🖼️</span>
              <p className="text-gray-500 font-medium mt-4">No items found</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
              {filtered.map((item) => (
                <div key={item._id} onClick={() => setSelected(item)}
                  className="bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md hover:border-sky-100 transition group overflow-hidden cursor-pointer">
                  <div className="relative h-52 overflow-hidden">
                    <img src={item.img} alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent"></div>
                    <span className={`absolute top-3 left-3 text-xs font-semibold px-2.5 py-1 rounded-lg border ${categoryColors[item.category] || 'bg-white text-gray-500 border-gray-100'}`}>
                      {item.category}
                    </span>
                    <div className="absolute inset-0 bg-opacity-0 group-hover:bg-opacity-10 transition flex items-center justify-center">
                      <span className="text-white text-2xl opacity-0 group-hover:opacity-100 transition">🔍</span>

                      
                    </div>
                  </div>
                  <div className="p-4">
                    <h3 className="text-sm font-semibold text-gray-800 mb-1">{item.title}</h3>
                    {/* <p className="text-xs text-gray-400 leading-relaxed line-clamp-2">{item.desc}</p> */}
                  </div>
                </div>
              ))}
            </div>
          )}
          <p className="text-center text-xs text-gray-400 mt-8">
            Showing {filtered.length} of {staticItems.length} photos
          </p>
        </div>
      </section>

      {/* Lightbox */}
      {selected && (
        <div className="fixed inset-0 bg-black bg-opacity-80 z-50 flex items-center justify-center p-4"
          onClick={() => setSelected(null)}>
          <div className="bg-white rounded-2xl overflow-hidden max-w-2xl w-full shadow-2xl"
            onClick={(e) => e.stopPropagation()}>
            <div className="relative h-72 sm:h-96">
              <img src={selected.img} alt={selected.title} className="w-full h-full object-cover" />
              <button onClick={() => setSelected(null)}
                className="absolute top-3 right-3 w-8 h-8 bg-white rounded-full flex items-center justify-center text-gray-600 shadow-sm hover:bg-gray-50 transition text-sm">✕</button>
              <span className={`absolute top-3 left-3 text-xs font-semibold px-2.5 py-1 rounded-lg border ${categoryColors[selected.category]}`}>
                {selected.category}
              </span>
            </div>
            <div className="p-5">
              <h3 className="text-base font-semibold text-gray-800 mb-1">{selected.title}</h3>
              <p className="text-sm text-gray-400 leading-relaxed">{selected.desc}</p>
              <div className="flex gap-3 mt-4">
                <button
                  onClick={() => {
                    const idx = filtered.findIndex(i => i._id === selected._id)
                    setSelected(filtered[(idx - 1 + filtered.length) % filtered.length])
                  }}
                  className="flex-1 py-2.5 border border-gray-200 rounded-lg text-sm text-gray-500 hover:border-sky-200 hover:text-sky-500 transition">
                  ‹ Previous
                </button>
                <button
                  onClick={() => {
                    const idx = filtered.findIndex(i => i._id === selected._id)
                    setSelected(filtered[(idx + 1) % filtered.length])
                  }}
                  className="flex-1 py-2.5 border border-gray-200 rounded-lg text-sm text-gray-500 hover:border-sky-200 hover:text-sky-500 transition">
                  Next ›
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* CTA */}
      <section className="bg-white border-t border-gray-100 py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-xs font-semibold text-sky-500 uppercase tracking-widest mb-4">Visit Us</p>
          <h2 className="text-3xl text-gray-900 mb-4" style={{fontWeight:300}}>Experience it in person</h2>
          <p className="text-gray-400 text-sm mb-8 leading-relaxed max-w-md mx-auto">
            Photos only tell part of the story. Visit our clinic and experience the warmth, care, and professionalism firsthand.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link href="/register" className="inline-flex justify-center items-center px-6 py-3 bg-sky-500 hover:bg-sky-600 text-white text-sm font-medium rounded-lg transition">
              Book an Appointment
            </Link>
            <Link href="/contact" className="inline-flex justify-center items-center px-6 py-3 border border-gray-200 hover:border-sky-200 text-gray-600 text-sm font-medium rounded-lg transition">
              Get Directions
            </Link>
          </div>
        </div>
      </section>

    </div>
  )
}