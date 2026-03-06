'use client'

import { useState } from 'react'
import Link from 'next/link'

const contactInfo = [
  { icon: '📍', title: 'Address', value: '123 Dental Street, Mirpur, Dhaka-1216, Bangladesh' },
  { icon: '📞', title: 'Phone', value: '+880 1700-000000' },
  { icon: '📧', title: 'Email', value: 'info@dentalcare.com' },
  { icon: '🕐', title: 'Working Hours', value: 'Sat - Thu: 9:00 AM - 6:00 PM' },
  { icon: '🚨', title: 'Emergency', value: '24/7 Emergency Service Available' },
]

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '', email: '', phone: '', subject: '', message: ''
  })
  const [submitting, setSubmitting] = useState(false)
  const [success, setSuccess] = useState(false)

  async function handleSubmit(e) {
  e.preventDefault()
  setSubmitting(true)
  setSuccess(false)
  try {
    const res = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData),
    })
    const data = await res.json()
    if (data.success) {
      setSuccess(true)
      setFormData({ name: '', email: '', phone: '', subject: '', message: '' })
    }
  } catch (err) {
    console.error(err)
  } finally {
    setSubmitting(false)
  }
}

  return (
    <div>

      {/* Hero */}
      <section className="bg-gradient-to-br from-sky-50 to-blue-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-block bg-sky-100 text-sky-600 text-xs font-bold px-4 py-2 rounded-full mb-4">Contact Us</span>
          <h1 className="text-4xl font-bold text-slate-800 mb-4">Get In Touch</h1>
          <p className="text-slate-500 max-w-xl mx-auto">Have a question or want to book an appointment? We are here to help you.</p>
        </div>
      </section>

      {/* Content */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">

            {/* Contact Info */}
            <div>
              <h2 className="text-2xl font-bold text-slate-800 mb-6">Contact Information</h2>
              <div className="space-y-4 mb-8">
                {contactInfo.map((info, i) => (
                  <div key={i} className="flex items-start gap-4 bg-slate-50 rounded-2xl p-4 border border-slate-100">
                    <div className="w-10 h-10 bg-sky-50 rounded-xl flex items-center justify-center text-xl flex-shrink-0">
                      {info.icon}
                    </div>
                    <div>
                      <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">{info.title}</p>
                      <p className="text-sm font-semibold text-slate-700 mt-0.5">{info.value}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Emergency Box */}
              <div className="bg-red-50 rounded-2xl p-6 border border-red-100">
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-2xl">🚨</span>
                  <h3 className="font-bold text-red-600 text-lg">Emergency Contact</h3>
                </div>
                <p className="text-red-500 text-sm mb-3">For dental emergencies, call us immediately:</p>
                <a 
                  href="tel:+8801700000000" 
                  className="inline-block bg-red-500 hover:bg-red-600 text-white font-bold px-6 py-3 rounded-xl transition text-sm"
                >
                  📞 +880 1700-000000
                </a>
              </div>
            </div>

            {/* Contact Form */}
            <div>
              <h2 className="text-2xl font-bold text-slate-800 mb-6">Send Us a Message</h2>

              {success && (
                <div className="bg-green-50 border border-green-100 text-green-600 px-4 py-3 rounded-xl text-sm font-medium mb-6 flex items-center gap-2">
                  <span>✅</span> Message sent successfully! We will get back to you soon.
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-2">Full Name *</label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3 bg-white border-2 border-slate-200 rounded-xl text-sm text-slate-800 font-medium placeholder-slate-300 focus:outline-none focus:border-sky-400 transition"
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-2">Phone</label>
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-4 py-3 bg-white border-2 border-slate-200 rounded-xl text-sm text-slate-800 font-medium placeholder-slate-300 focus:outline-none focus:border-sky-400 transition"
                      placeholder="Phone number"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-2">Email *</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-3 bg-white border-2 border-slate-200 rounded-xl text-sm text-slate-800 font-medium placeholder-slate-300 focus:outline-none focus:border-sky-400 transition"
                    placeholder="Your email"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-2">Subject *</label>
                  <input
                    type="text"
                    required
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full px-4 py-3 bg-white border-2 border-slate-200 rounded-xl text-sm text-slate-800 font-medium placeholder-slate-300 focus:outline-none focus:border-sky-400 transition"
                    placeholder="Message subject"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-2">Message *</label>
                  <textarea
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-3 bg-white border-2 border-slate-200 rounded-xl text-sm text-slate-800 font-medium placeholder-slate-300 focus:outline-none focus:border-sky-400 transition resize-none"
                    placeholder="Write your message here..."
                    rows={5}
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-3 bg-sky-500 hover:bg-sky-600 disabled:opacity-60 disabled:cursor-not-allowed text-white font-bold rounded-xl transition shadow-sm shadow-sky-200"
                >
                  {submitting ? 'Sending...' : 'Send Message 📨'}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Map Placeholder */}
      <section className="bg-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="bg-slate-200 rounded-3xl h-64 flex items-center justify-center border border-slate-300">
            <div className="text-center">
              <span className="text-5xl">📍</span>
              <p className="text-slate-500 font-semibold mt-3">123 Dental Street, Mirpur, Dhaka</p>
              <Link
                href="https://maps.google.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block mt-3 text-sky-600 font-bold text-sm hover:underline"
              >
                Open in Google Maps →
              </Link>
            </div>
          </div>
        </div>
      </section>

    </div>
  )
}