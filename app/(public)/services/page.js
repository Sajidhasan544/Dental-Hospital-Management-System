'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'

const staticServices = [
  {
    img: '/images/img1.jpg',
    icon: '🦷',
    category: 'Preventive',
    name: 'General Checkup & Cleaning',
    desc: 'Comprehensive oral examination, professional cleaning, and personalized preventive care plan to maintain your dental health.',
    price: '500',
    duration: 45,
  },
  {
    img: '/images/img2.jpg',
    icon: '✨',
    category: 'Cosmetic',
    name: 'Teeth Whitening',
    desc: 'Professional-grade whitening treatment to remove stains and brighten your smile by several shades in a single session.',
    price: '3,500',
    duration: 60,
  },
  {
    img: '/images/img3.jpg',
    icon: '🔧',
    category: 'Restorative',
    name: 'Dental Implants',
    desc: 'Permanent titanium implants that replace missing teeth with natural-looking, fully functional prosthetics.',
    price: '25,000',
    duration: 120,
  },
  {
    img: '/images/img4.jpg',
    icon: '📐',
    category: 'Orthodontic',
    name: 'Braces & Aligners',
    desc: 'Modern orthodontic solutions including metal braces and clear aligners to straighten teeth and correct bite issues.',
    price: '15,000',
    duration: 90,
  },
  {
    img: '/images/img5.jpg',
    icon: '💉',
    category: 'Surgical',
    name: 'Root Canal Treatment',
    desc: 'Pain-free endodontic therapy to remove infected pulp, clean the canal, and preserve your natural tooth.',
    price: '4,000',
    duration: 90,
  },
  {
    img: '/images/img6.jpg',
    icon: '👶',
    category: 'Preventive',
    name: 'Pediatric Dentistry',
    desc: 'Gentle, child-friendly dental care including checkups, sealants, and fluoride treatments for children of all ages.',
    price: '600',
    duration: 30,
  },
  {
    img: '/images/img1.jpg',
    icon: '🔬',
    category: 'Diagnostic',
    name: 'Dental X-Ray & Scan',
    desc: 'Digital radiography and 3D cone beam CT scanning for precise diagnosis of hidden dental issues.',
    price: '800',
    duration: 20,
  },
  {
    img: '/images/img2.jpg',
    icon: '🛡️',
    category: 'Preventive',
    name: 'Gum Disease Treatment',
    desc: 'Deep cleaning, scaling, and root planing to treat periodontal disease and restore healthy gum tissue.',
    price: '2,500',
    duration: 60,
  },
  {
    img: '/images/img3.jpg',
    icon: '⚕️',
    category: 'Restorative',
    name: 'Dental Crown & Bridge',
    desc: 'Custom-crafted porcelain crowns and bridges to restore damaged or missing teeth with a natural appearance.',
    price: '8,000',
    duration: 75,
  },
]

const categoryColors = {
  'Restorative': 'bg-blue-50 text-blue-600 border-blue-100',
  'Cosmetic': 'bg-pink-50 text-pink-600 border-pink-100',
  'Preventive': 'bg-green-50 text-green-600 border-green-100',
  'Orthodontic': 'bg-purple-50 text-purple-600 border-purple-100',
  'Surgical': 'bg-red-50 text-red-600 border-red-100',
  'Diagnostic': 'bg-yellow-50 text-yellow-600 border-yellow-100',
}

export default function ServicesPage() {
  const [filter, setFilter] = useState('All')
  const [search, setSearch] = useState('')

  const categories = ['All', ...new Set(staticServices.map(t => t.category))]

  const filtered = staticServices.filter(t => {
    const matchSearch = t.name.toLowerCase().includes(search.toLowerCase())
    const matchFilter = filter === 'All' || t.category === filter
    return matchSearch && matchFilter
  })

  return (
    <div className="bg-white text-gray-800">

      {/* Hero */}
      <section className="border-b border-gray-100 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-xs font-semibold text-sky-500 uppercase tracking-widest mb-5">Our Services</p>
              <h1 className="text-4xl lg:text-5xl text-gray-900 leading-tight mb-6" style={{fontWeight:300}}>
                Treatments &
                <span className="block text-sky-500 mt-1">price list.</span>
              </h1>
              <p className="text-base text-gray-500 leading-relaxed mb-8 max-w-lg">
                Transparent pricing for all our dental services. From routine checkups to advanced procedures — no hidden fees, just quality care.
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <Link href="/register" className="inline-flex items-center justify-center px-6 py-3 bg-sky-500 hover:bg-sky-600 text-white text-sm font-medium rounded-lg transition">
                  Book an Appointment
                </Link>
                <Link href="/contact" className="inline-flex items-center justify-center px-6 py-3 border border-gray-200 hover:border-sky-200 hover:bg-sky-50 text-gray-600 text-sm font-medium rounded-lg transition">
                  Ask a Question
                </Link>
              </div>
            </div>

            {/* Right stats */}
            <div className="hidden lg:grid grid-cols-2 gap-4">
              {[
                { icon: '🦷', label: 'Treatments Available', value: '20+' },
                { icon: '💰', label: 'Starting From', value: '৳500' },
                { icon: '👨‍⚕️', label: 'Specialist Doctors', value: '15+' },
                { icon: '⭐', label: 'Patient Satisfaction', value: '98%' },
              ].map((item, i) => (
                <div key={i} className="p-5 border border-gray-100 rounded-xl hover:border-sky-100 hover:shadow-sm transition">
                  <div className="text-2xl mb-3">{item.icon}</div>
                  <p className="text-xl font-semibold text-sky-500">{item.value}</p>
                  <p className="text-xs text-gray-400 mt-1">{item.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Search & Filter */}
      <div className="sticky top-0 z-40 bg-white border-b border-gray-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1 max-w-sm">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm">🔍</span>
              <input
                type="text"
                placeholder="Search treatments..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-9 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm text-gray-800 focus:outline-none focus:border-sky-300 focus:bg-white transition"
              />
            </div>
            <div className="flex gap-2 flex-wrap">
              {categories.map(c => (
                <button key={c} onClick={() => setFilter(c)}
                  className={`px-4 py-2 rounded-lg text-xs font-medium transition border ${
                    c === filter
                      ? 'bg-sky-500 text-white border-sky-500 shadow-sm'
                      : 'bg-white text-gray-500 border-gray-200 hover:border-sky-200 hover:text-sky-500'
                  }`}>
                  {c}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Services Grid */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {filtered.length === 0 ? (
            <div className="text-center py-20">
              <span className="text-5xl">🦷</span>
              <p className="text-gray-500 font-medium mt-4">No treatments found</p>
              <button onClick={() => { setSearch(''); setFilter('All') }}
                className="mt-3 text-sky-500 text-sm font-medium hover:underline">Clear filters</button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((treatment, i) => (
                <div key={i} className="bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md hover:border-sky-100 transition overflow-hidden group">

                  {/* Image */}
                  <div className="relative h-48 overflow-hidden">
                    <img src={treatment.img} alt={treatment.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                    <span className={`absolute top-3 right-3 text-xs font-semibold px-2.5 py-1 rounded-lg border ${categoryColors[treatment.category] || 'bg-white text-gray-500 border-gray-100'}`}>
                      {treatment.category}
                    </span>
                  </div>

                  {/* Content */}
                  <div className="p-5">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-9 h-9 bg-sky-50 border border-sky-100 rounded-lg flex items-center justify-center text-lg flex-shrink-0">
                        {treatment.icon}
                      </div>
                      <h3 className="text-sm font-semibold text-gray-800">{treatment.name}</h3>
                    </div>
                    <p className="text-sm text-gray-400 leading-relaxed mb-4">{treatment.desc}</p>
                    <div className="flex items-center justify-between pt-4 border-t border-gray-50">
                      <div>
                        <p className="text-xs text-gray-400">Starting from</p>
                        <p className="text-lg font-bold text-sky-500">৳{treatment.price}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-xs text-gray-400">Duration</p>
                        <p className="text-sm font-semibold text-gray-600">{treatment.duration} min</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Result count */}
          {filtered.length > 0 && (
            <p className="text-center text-xs text-gray-400 mt-8">
              Showing {filtered.length} of {staticServices.length} treatments
            </p>
          )}
        </div>
      </section>

      {/* Why trust us */}
      <section className="py-20 bg-white border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-xs font-semibold text-sky-500 uppercase tracking-widest mb-3">Why Choose Us</p>
              <h2 className="text-3xl text-gray-900 mb-4" style={{fontWeight:300}}>Quality care, fair pricing</h2>
              <p className="text-gray-400 text-sm leading-relaxed mb-10">
                We believe everyone deserves access to high-quality dental care. Our pricing is transparent, our doctors are certified, and our results speak for themselves.
              </p>
              <div className="space-y-4">
                {[
                  { icon: '✅', title: 'No Hidden Fees', desc: 'The price you see is the price you pay. No surprise charges.' },
                  { icon: '👨‍⚕️', title: 'Certified Specialists', desc: 'All treatments performed by board-certified dental professionals.' },
                  { icon: '🏥', title: 'Modern Equipment', desc: 'State-of-the-art technology for precise and comfortable care.' },
                  { icon: '🤝', title: 'Flexible Payment', desc: 'Cash, bKash, Nagad, and all major cards accepted.' },
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-4 p-4 border border-gray-100 rounded-xl hover:border-sky-100 hover:shadow-sm transition">
                    <div className="w-9 h-9 bg-sky-50 border border-sky-100 rounded-lg flex items-center justify-center text-lg flex-shrink-0">{item.icon}</div>
                    <div>
                      <p className="text-sm font-semibold text-gray-800">{item.title}</p>
                      <p className="text-sm text-gray-400 mt-0.5">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative h-[500px] rounded-2xl overflow-hidden border border-gray-100 shadow-sm">
              <img src="/images/img4.jpg" alt="Quality dental care" className="w-full h-full object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gray-50 border-t border-gray-100 py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-xs font-semibold text-sky-500 uppercase tracking-widest mb-4">Get Started</p>
          <h2 className="text-3xl text-gray-900 mb-4" style={{fontWeight:300}}>Ready to book a treatment?</h2>
          <p className="text-gray-400 text-sm mb-8 leading-relaxed max-w-md mx-auto">
            Our team is ready to help. Book your appointment today and take the first step towards better dental health.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link href="/register" className="inline-flex justify-center items-center px-6 py-3 bg-sky-500 hover:bg-sky-600 text-white text-sm font-medium rounded-lg transition">
              Book an Appointment
            </Link>
            <Link href="/contact" className="inline-flex justify-center items-center px-6 py-3 border border-gray-200 hover:border-sky-200 text-gray-600 text-sm font-medium rounded-lg transition">
              Contact Us
            </Link>
          </div>
        </div>
      </section>

    </div>
  )
}