'use client'

import { useState } from 'react'
import Link from 'next/link'

const faqs = [
  {
    category: 'Appointments',
    items: [
      { q: 'How do I book an appointment?', a: 'You can book an appointment by registering on our website and logging into your patient portal. From there, select your preferred doctor, date, and time slot.' },
      { q: 'Can I cancel or reschedule my appointment?', a: 'Yes, you can cancel or reschedule your appointment from your patient portal up to 24 hours before the scheduled time.' },
      { q: 'How early should I arrive for my appointment?', a: 'We recommend arriving 10-15 minutes before your scheduled appointment time to complete any necessary paperwork.' },
    ]
  },
  {
    category: 'Treatments',
    items: [
      { q: 'Are your dental treatments painful?', a: 'We use modern anesthesia and pain management techniques to ensure your comfort during all treatments. Most procedures are completely painless.' },
      { q: 'How long does a typical dental treatment take?', a: 'Treatment duration varies depending on the procedure. A routine checkup takes 30-45 minutes, while complex procedures like implants may take 1-2 hours.' },
      { q: 'Do you provide treatment for children?', a: 'Yes! We have specialized pediatric dentists who are trained to provide gentle and friendly dental care for children of all ages.' },
    ]
  },
  {
    category: 'Pricing & Payment',
    items: [
      { q: 'How much does a consultation cost?', a: 'Consultation fees vary by doctor and specialization. You can view each doctor\'s consultation fee on their profile page. Fees typically range from ৳300 to ৳1000.' },
      { q: 'What payment methods do you accept?', a: 'We accept cash, bKash, Nagad, and all major debit/credit cards. Payment is due at the time of service.' },
      { q: 'Do you offer any discounts?', a: 'We offer special discounts for senior citizens, children under 12, and for patients booking multiple sessions. Ask our staff for more details.' },
    ]
  },
  {
    category: 'Emergency',
    items: [
      { q: 'Do you handle dental emergencies?', a: 'Yes! We provide 24/7 emergency dental services. Call our emergency hotline at +880 1700-000000 for immediate assistance.' },
      { q: 'What counts as a dental emergency?', a: 'Dental emergencies include severe toothache, knocked-out tooth, broken tooth, lost filling, or swelling in the mouth or jaw.' },
    ]
  },
]

export default function FAQPage() {
  const [openIndex, setOpenIndex] = useState(null)
  const [search, setSearch] = useState('')

  const filtered = faqs.map(cat => ({
    ...cat,
    items: cat.items.filter(item =>
      item.q.toLowerCase().includes(search.toLowerCase()) ||
      item.a.toLowerCase().includes(search.toLowerCase())
    )
  })).filter(cat => cat.items.length > 0)

  return (
    <div>

      {/* Hero */}
      <section className="bg-gradient-to-br from-sky-50 to-blue-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-block bg-sky-100 text-sky-600 text-xs font-bold px-4 py-2 rounded-full mb-4">FAQ</span>
          <h1 className="text-4xl font-bold text-slate-800 mb-4">Frequently Asked Questions</h1>
          <p className="text-slate-500 max-w-xl mx-auto mb-8">Find answers to common questions about our services, appointments, and treatments.</p>
          <div className="max-w-md mx-auto relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">🔍</span>
            <input
              type="text"
              placeholder="Search questions..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-sky-400 focus:border-transparent transition text-black"
            />
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-16 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          {filtered.length === 0 ? (
            <div className="text-center py-16">
              <span className="text-5xl">🔍</span>
              <p className="text-slate-500 font-semibold mt-4">No results found for "{search}"</p>
              <button
                onClick={() => setSearch('')}
                className="mt-4 text-sky-500 text-sm font-semibold hover:underline"
              >
                Clear search
              </button>
            </div>
          ) : (
            <div className="space-y-8">
              {filtered.map((cat, ci) => (
                <div key={ci}>
                  <h2 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
                    <span className="w-8 h-8 bg-sky-500 rounded-xl flex items-center justify-center text-white text-sm">
                      {ci + 1}
                    </span>
                    {cat.category}
                  </h2>
                  <div className="space-y-3">
                    {cat.items.map((item, ii) => {
                      const key = ci + '-' + ii
                      const isOpen = openIndex === key
                      return (
                        <div
                          key={ii}
                          className={`rounded-2xl border transition-all ${isOpen ? 'border-sky-200 bg-sky-50' : 'border-slate-100 bg-slate-50 hover:border-sky-100'}`}
                        >
                          <button
                            onClick={() => setOpenIndex(isOpen ? null : key)}
                            className="w-full flex items-center justify-between p-5 text-left"
                          >
                            <span className={`text-sm font-semibold ${isOpen ? 'text-sky-600' : 'text-slate-700'}`}>
                              {item.q}
                            </span>
                            <span className={`flex-shrink-0 w-7 h-7 rounded-lg flex items-center justify-center text-sm transition ${isOpen ? 'bg-sky-500 text-white' : 'bg-white text-slate-400 border border-slate-200'}`}>
                              {isOpen ? '−' : '+'}
                            </span>
                          </button>
                          {isOpen && (
                            <div className="px-5 pb-5">
                              <p className="text-sm text-slate-600 leading-relaxed">{item.a}</p>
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
      <section className="py-12 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl font-bold text-slate-800 mb-3">Still have questions?</h2>
          <p className="text-slate-400 mb-6">Can not find the answer you are looking for? Contact us directly.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              href="/contact" 
              className="inline-block bg-sky-500 hover:bg-sky-600 text-white font-bold px-8 py-3 rounded-2xl transition shadow-sm shadow-sky-200"
            >
              Contact Us 📞
            </Link>
            <Link 
              href="/register" 
              className="inline-block bg-white hover:bg-sky-50 text-slate-700 font-bold px-8 py-3 rounded-2xl transition border-2 border-slate-200 hover:border-sky-200"
            >
              Book Appointment 📅
            </Link>
          </div>
        </div>
      </section>

    </div>
  )
}