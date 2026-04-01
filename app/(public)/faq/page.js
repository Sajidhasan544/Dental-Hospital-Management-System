'use client'

import { useState } from 'react'
import Link from 'next/link'

const faqs = [
  {
    category: 'Appointments',
    icon: '📅',
    items: [
      { q: 'How do I book an appointment?', a: 'You can book an appointment by registering on our website and logging into your patient portal. From there, select your preferred doctor, date, and time slot.' },
      { q: 'Can I cancel or reschedule my appointment?', a: 'Yes, you can cancel or reschedule your appointment from your patient portal up to 24 hours before the scheduled time.' },
      { q: 'How early should I arrive for my appointment?', a: 'We recommend arriving 10-15 minutes before your scheduled appointment time to complete any necessary paperwork.' },
    ]
  },
  {
    category: 'Treatments',
    icon: '🦷',
    items: [
      { q: 'Are your dental treatments painful?', a: 'We use modern anesthesia and pain management techniques to ensure your comfort during all treatments. Most procedures are completely painless.' },
      { q: 'How long does a typical dental treatment take?', a: 'Treatment duration varies depending on the procedure. A routine checkup takes 30-45 minutes, while complex procedures like implants may take 1-2 hours.' },
      { q: 'Do you provide treatment for children?', a: 'Yes! We have specialized pediatric dentists who are trained to provide gentle and friendly dental care for children of all ages.' },
    ]
  },
  {
    category: 'Pricing & Payment',
    icon: '💰',
    items: [
      { q: 'How much does a consultation cost?', a: 'Consultation fees vary by doctor and specialization. Fees typically range from ৳300 to ৳1000. You can view each doctor\'s fee on their profile page.' },
      { q: 'What payment methods do you accept?', a: 'We accept cash, bKash, Nagad, and all major debit/credit cards. Payment is due at the time of service.' },
      { q: 'Do you offer any discounts?', a: 'We offer special discounts for senior citizens, children under 12, and for patients booking multiple sessions. Ask our staff for more details.' },
    ]
  },
  {
    category: 'Emergency',
    icon: '🚨',
    items: [
      { q: 'Do you handle dental emergencies?', a: 'Yes! We provide 24/7 emergency dental services. Call our emergency hotline at +880 1700-000000 for immediate assistance.' },
      { q: 'What counts as a dental emergency?', a: 'Dental emergencies include severe toothache, knocked-out tooth, broken tooth, lost filling, or swelling in the mouth or jaw.' },
    ]
  },
]

export default function FAQPage() {
  const [openIndex, setOpenIndex] = useState(null)
  const [search, setSearch] = useState('')
  const [activeCategory, setActiveCategory] = useState('All')

  const categories = ['All', ...faqs.map(f => f.category)]

  const filtered = faqs
    .filter(cat => activeCategory === 'All' || cat.category === activeCategory)
    .map(cat => ({
      ...cat,
      items: cat.items.filter(item =>
        item.q.toLowerCase().includes(search.toLowerCase()) ||
        item.a.toLowerCase().includes(search.toLowerCase())
      )
    }))
    .filter(cat => cat.items.length > 0)

  const totalResults = filtered.reduce((sum, cat) => sum + cat.items.length, 0)

  return (
    <div className="bg-white text-gray-800">

      {/* Hero */}
      <section className="border-b border-gray-100 py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-xs font-semibold text-sky-500 uppercase tracking-widest mb-5">Help Center</p>
          <h1 className="text-4xl lg:text-5xl text-gray-900 leading-tight mb-4" style={{fontWeight:300}}>
            Frequently asked
            <span className="block text-sky-500 mt-1">questions.</span>
          </h1>
          <p className="text-gray-400 text-sm leading-relaxed mb-8 max-w-md mx-auto">
            Find answers to common questions about our services, appointments, treatments, and more.
          </p>

          {/* Search */}
          <div className="relative max-w-md mx-auto">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-sm">🔍</span>
            <input
              type="text"
              placeholder="Search questions..."
              value={search}
              onChange={(e) => { setSearch(e.target.value); setOpenIndex(null) }}
              className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm text-gray-800 focus:outline-none focus:border-sky-300 focus:bg-white transition"
            />
            {search && (
              <button onClick={() => setSearch('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 text-xs">✕</button>
            )}
          </div>

          {/* Search result count */}
          {search && (
            <p className="text-xs text-gray-400 mt-3">
              {totalResults > 0 ? `${totalResults} result${totalResults > 1 ? 's' : ''} found` : 'No results found'}
            </p>
          )}
        </div>
      </section>

      {/* Category Tabs + Content */}
      <section className="py-16 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Category Filter */}
          {!search && (
            <div className="flex flex-wrap gap-2 mb-10">
              {categories.map((cat, i) => {
                const found = faqs.find(f => f.category === cat)
                return (
                  <button key={i} onClick={() => { setActiveCategory(cat); setOpenIndex(null) }}
                    className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition border ${activeCategory === cat ? 'bg-sky-500 text-white border-sky-500 shadow-sm' : 'bg-white text-gray-500 border-gray-200 hover:border-sky-200 hover:text-sky-500'}`}>
                    {found && <span>{found.icon}</span>}
                    {cat}
                  </button>
                )
              })}
            </div>
          )}

          {/* FAQ Items */}
          {filtered.length === 0 ? (
            <div className="text-center py-20">
              <span className="text-5xl">🔍</span>
              <p className="text-gray-500 font-medium mt-4">No results found for "{search}"</p>
              <button onClick={() => setSearch('')}
                className="mt-3 text-sky-500 text-sm font-medium hover:underline">Clear search</button>
            </div>
          ) : (
            <div className="space-y-10">
              {filtered.map((cat, ci) => (
                <div key={ci}>
                  {/* Category Header */}
                  {(activeCategory === 'All' || search) && (
                    <div className="flex items-center gap-3 mb-5">
                      <div className="w-8 h-8 bg-sky-50 border border-sky-100 rounded-lg flex items-center justify-center text-sm">{cat.icon}</div>
                      <h2 className="text-sm font-semibold text-gray-700">{cat.category}</h2>
                      <div className="flex-1 h-px bg-gray-100"></div>
                      <span className="text-xs text-gray-400">{cat.items.length} questions</span>
                    </div>
                  )}

                  <div className="space-y-3">
                    {cat.items.map((item, ii) => {
                      const key = `${ci}-${ii}`
                      const isOpen = openIndex === key
                      return (
                        <div key={ii}
                          className={`border rounded-xl transition-all duration-200 ${isOpen ? 'border-sky-200 shadow-sm' : 'border-gray-100 hover:border-sky-100'}`}>
                          <button
                            onClick={() => setOpenIndex(isOpen ? null : key)}
                            className="w-full flex items-start justify-between p-5 text-left gap-4"
                          >
                            <span className={`text-sm font-medium leading-relaxed ${isOpen ? 'text-sky-600' : 'text-gray-700'}`}>
                              {item.q}
                            </span>
                            <span className={`flex-shrink-0 w-6 h-6 rounded-lg flex items-center justify-center text-sm font-bold transition mt-0.5 ${isOpen ? 'bg-sky-500 text-white' : 'bg-gray-100 text-gray-400'}`}>
                              {isOpen ? '−' : '+'}
                            </span>
                          </button>
                          {isOpen && (
                            <div className="px-5 pb-5 border-t border-sky-50 pt-4">
                              <p className="text-sm text-gray-500 leading-relaxed">{item.a}</p>
                            </div>
                          )}
                        </div>
                      )
                    })}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Still have questions */}
      <section className="bg-gray-50 border-t border-gray-100 py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            <div className="sm:col-span-1 flex flex-col justify-center">
              <p className="text-xs font-semibold text-sky-500 uppercase tracking-widest mb-3">Still need help?</p>
              <h2 className="text-2xl text-gray-900 mb-3" style={{fontWeight:300}}>Can't find your answer?</h2>
              <p className="text-gray-400 text-sm leading-relaxed">
                Our team is here to help. Reach out and we'll get back to you as soon as possible.
              </p>
            </div>
            <div className="sm:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                { icon: '📞', title: 'Call Us', desc: '+880 1700-000000', sub: 'Available 24/7', href: 'tel:+8801700000000' },
                { icon: '✉️', title: 'Email Us', desc: 'info@dentalcare.com', sub: 'Reply within 24hrs', href: 'mailto:info@dentalcare.com' },
                { icon: '💬', title: 'Contact Form', desc: 'Send us a message', sub: 'We respond quickly', href: '/contact' },
                { icon: '📅', title: 'Book Appointment', desc: 'Visit us directly', sub: 'Meet our team', href: '/register' },
              ].map((item, i) => (
                <a key={i} href={item.href}
                  className="flex items-start gap-4 p-4 bg-white border border-gray-100 rounded-xl hover:border-sky-100 hover:shadow-sm transition">
                  <div className="w-10 h-10 bg-sky-50 border border-sky-100 rounded-lg flex items-center justify-center text-xl flex-shrink-0">{item.icon}</div>
                  <div>
                    <p className="text-sm font-semibold text-gray-800">{item.title}</p>
                    <p className="text-xs text-sky-500 mt-0.5">{item.desc}</p>
                    <p className="text-xs text-gray-400 mt-0.5">{item.sub}</p>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

    </div>
  )
}