'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'

const slides = [
  { url: '/images/img1.jpg' },
  { url: '/images/img2.jpg' },
  { url: '/images/img3.jpg' },
  { url: '/images/img4.jpg' },
]

const stats = [
  { value: '5,000+', label: 'Patients Treated' },
  { value: '15+', label: 'Specialist Doctors' },
  { value: '10+', label: 'Years of Service' },
  { value: '24/7', label: 'Emergency Care' },
]

const testimonials = [
  { name: 'Rahim Uddin', text: 'The doctors are professional and genuinely caring. The experience was comfortable from start to finish.', rating: 5 },
  { name: 'Fatema Begum', text: 'I was nervous about my treatment, but the team put me completely at ease. Outstanding care.', rating: 5 },
  { name: 'Karim Hossain', text: 'A clean, modern clinic with attentive staff. I trust them completely with my dental health.', rating: 5 },
]

const galleryImages = [
  '/images/img1.jpg',
  '/images/img2.jpg',
  '/images/img3.jpg',
  '/images/img4.jpg',
  '/images/img5.jpg',
  '/images/img6.jpg',
]

function GallerySlider({ pos, setPos }) {
  const total = galleryImages.length
  const visible = 3

  const getVisible = () => {
    const items = []
    for (let i = 0; i < visible; i++) {
      items.push(galleryImages[(pos + i) % total])
    }
    return items
  }

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between mb-14">
          <div>
            <p className="text-xs font-semibold text-sky-500 uppercase tracking-widest mb-3">Our Clinic</p>
            <h2 className="text-3xl text-gray-900" style={{fontWeight:300}}>A look inside</h2>
          </div>
          <div className="flex gap-2">
            <button onClick={() => setPos(prev => (prev - 1 + total) % total)}
              className="w-9 h-9 border border-gray-200 hover:border-sky-200 rounded-full flex items-center justify-center text-gray-500 hover:text-sky-500 transition text-xl">‹</button>
            <button onClick={() => setPos(prev => (prev + 1) % total)}
              className="w-9 h-9 border border-gray-200 hover:border-sky-200 rounded-full flex items-center justify-center text-gray-500 hover:text-sky-500 transition text-xl">›</button>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          {getVisible().map((url, i) => (
            <div key={`${pos}-${i}`} className="relative h-64 rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-md transition">
              <img src={url} alt={`Gallery ${i + 1}`} className="w-full h-full object-cover hover:scale-105 transition duration-500" />
            </div>
          ))}
        </div>
        <div className="mt-8 text-center">
          <Link href="/gallery" className="text-sm font-medium text-sky-500 hover:text-sky-600 transition">View full gallery →</Link>
        </div>
      </div>
    </section>
  )
}

export default function HomePage() {
  const [current, setCurrent] = useState(0)
  const [galleryPos, setGalleryPos] = useState(0)

  useEffect(() => {
    const t1 = setInterval(() => setCurrent(prev => (prev + 1) % slides.length), 4000)
    const t2 = setInterval(() => setGalleryPos(prev => (prev + 1) % galleryImages.length), 3000)
    return () => { clearInterval(t1); clearInterval(t2) }
  }, [])

  return (
    <div className="bg-white text-gray-800">

      {/* Hero */}
      <section className="border-b border-gray-100 py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-xs font-semibold text-sky-500 uppercase tracking-widest mb-5">DentalCare Hospital & Clinic</p>
              <h1 className="text-4xl lg:text-5xl text-gray-900 leading-tight mb-6" style={{fontWeight:300}}>
                Expertise and compassion
                <span className="block text-sky-500 mt-1">for your smile.</span>
              </h1>
              <p className="text-base text-gray-500 leading-relaxed mb-8 max-w-lg">
                We provide accurate diagnosis and gentle dental treatments in a calm, comfortable environment. Your health and trust are always our priority.
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <Link href="/register" className="inline-flex items-center justify-center px-6 py-3 bg-sky-500 hover:bg-sky-600 text-white text-sm font-medium rounded-lg transition">
                  Book an Appointment
                </Link>
                <Link href="/doctors" className="inline-flex items-center justify-center px-6 py-3 border border-gray-200 hover:border-sky-200 hover:bg-sky-50 text-gray-600 text-sm font-medium rounded-lg transition">
                  Meet Our Doctors
                </Link>
              </div>
              <div className="mt-12 pt-8 border-t border-gray-100 grid grid-cols-2 sm:grid-cols-4 gap-6">
                {stats.map((stat, i) => (
                  <div key={i}>
                    <p className="text-xl font-semibold text-sky-500">{stat.value}</p>
                    <p className="text-xs text-gray-400 uppercase tracking-wider mt-1">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Hero Slider */}
            <div className="relative h-[480px] rounded-2xl overflow-hidden shadow-sm border border-gray-100 group">
              {slides.map((slide, i) => (
                <img key={i} src={slide.url} alt="Dental clinic"
                  className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${i === current ? 'opacity-100' : 'opacity-0'}`}
                />
              ))}
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
              <button onClick={() => setCurrent(prev => (prev - 1 + slides.length) % slides.length)}
                className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 bg-white bg-opacity-80 hover:bg-opacity-100 rounded-full flex items-center justify-center text-gray-600 shadow-sm transition opacity-0 group-hover:opacity-100 text-xl">‹</button>
              <button onClick={() => setCurrent(prev => (prev + 1) % slides.length)}
                className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 bg-white bg-opacity-80 hover:bg-opacity-100 rounded-full flex items-center justify-center text-gray-600 shadow-sm transition opacity-0 group-hover:opacity-100 text-xl">›</button>
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                {slides.map((_, i) => (
                  <button key={i} onClick={() => setCurrent(i)}
                    className={`rounded-full transition-all duration-300 ${i === current ? 'w-6 h-2 bg-white' : 'w-2 h-2 bg-white bg-opacity-50'}`} />
                ))}
              </div>
              <div className="absolute bottom-10 left-5 bg-white bg-opacity-95 rounded-xl px-4 py-3 shadow-sm border border-gray-100">
                <p className="text-xs font-semibold text-gray-700">🏆 Trusted by 5,000+ patients</p>
                <p className="text-xs text-gray-400 mt-0.5">Dhaka's leading dental clinic</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Emergency */}
      <div className="bg-sky-50 border-b border-sky-100 py-3 px-4">
        <p className="text-center text-sm text-sky-600">
          24/7 Emergency dental care available —{' '}
          <a href="tel:+8801700000000" className="font-semibold underline hover:text-sky-700">Call +880 1700-000000</a>
        </p>
      </div>

      {/* Services */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-xs font-semibold text-sky-500 uppercase tracking-widest mb-3">Our Services</p>
              <h2 className="text-3xl text-gray-900 mb-4" style={{fontWeight:300}}>Comprehensive dental care</h2>
              <p className="text-gray-400 text-sm leading-relaxed mb-10">
                From routine checkups to advanced procedures, we offer a full range of treatments to maintain and restore your oral health.
              </p>
              <div className="space-y-4">
                {[
                  { icon: '🦷', title: 'General Dentistry', desc: 'Routine checkups and preventive care for the whole family.' },
                  { icon: '😁', title: 'Teeth Whitening', desc: 'Professional whitening for a brighter, confident smile.' },
                  { icon: '🔧', title: 'Dental Implants', desc: 'Permanent tooth replacement that looks and feels natural.' },
                  { icon: '📐', title: 'Orthodontics', desc: 'Braces and aligners to straighten teeth and correct bite.' },
                ].map((s, i) => (
                  <div key={i} className="flex items-start gap-4 p-4 border border-gray-100 rounded-xl hover:border-sky-100 hover:shadow-sm transition">
                    <div className="w-10 h-10 bg-sky-50 border border-sky-100 rounded-lg flex items-center justify-center text-xl flex-shrink-0">{s.icon}</div>
                    <div>
                      <p className="text-sm font-semibold text-gray-800">{s.title}</p>
                      <p className="text-sm text-gray-400 mt-0.5">{s.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-8">
                <Link href="/services" className="text-sm font-medium text-sky-500 hover:text-sky-600 transition">View all services →</Link>
              </div>
            </div>
            <div className="relative h-[500px] rounded-2xl overflow-hidden border border-gray-100 shadow-sm">
              <img src="/images/img1.jpg" alt="Dental services" className="w-full h-full object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-gray-50 border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="relative h-[460px] rounded-2xl overflow-hidden border border-gray-100 shadow-sm">
              <img src="/images/img2.jpg" alt="Dental team" className="w-full h-full object-cover" />
            </div>
            <div>
              <p className="text-xs font-semibold text-sky-500 uppercase tracking-widest mb-3">Why Choose Us</p>
              <h2 className="text-3xl text-gray-900 mb-4" style={{fontWeight:300}}>Healing starts here</h2>
              <p className="text-gray-400 text-sm leading-relaxed mb-10">
                The right answers the first time. Our experienced team focuses on accurate diagnosis and effective treatment in a setting designed for your comfort.
              </p>
              <div className="space-y-6">
                {[
                  { icon: '👨‍⚕️', title: 'Expert Specialists', desc: 'Board-certified dentists with years of focused experience.' },
                  { icon: '🏥', title: 'Advanced Technology', desc: 'Modern equipment for accurate diagnosis and gentle care.' },
                  { icon: '💰', title: 'Transparent Pricing', desc: 'Clear, upfront costs with no hidden fees.' },
                  { icon: '🕐', title: '24/7 Emergency', desc: 'Round-the-clock care when you need it most.' },
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-4">
                    <div className="w-9 h-9 bg-white border border-gray-100 rounded-lg flex items-center justify-center text-lg flex-shrink-0 shadow-sm">{item.icon}</div>
                    <div>
                      <h3 className="text-sm font-semibold text-gray-800">{item.title}</h3>
                      <p className="text-sm text-gray-400 mt-0.5 leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-xs font-semibold text-sky-500 uppercase tracking-widest mb-3">Patient Stories</p>
              <h2 className="text-3xl text-gray-900 mb-4" style={{fontWeight:300}}>What our patients say</h2>
              <p className="text-gray-400 text-sm leading-relaxed mb-10">
                Real stories from real patients. We're proud of the trust our community places in us.
              </p>
              <div className="space-y-4">
                {testimonials.map((t, i) => (
                  <div key={i} className="p-5 border border-gray-100 rounded-xl hover:border-sky-100 hover:shadow-sm transition">
                    <div className="flex gap-0.5 mb-3">
                      {[...Array(t.rating)].map((_, j) => (
                        <span key={j} className="text-sky-400 text-sm">★</span>
                      ))}
                    </div>
                    <p className="text-sm text-gray-500 leading-relaxed mb-4">"{t.text}"</p>
                    <div className="flex items-center gap-3 pt-3 border-t border-gray-50">
                      <div className="w-8 h-8 bg-sky-50 border border-sky-100 rounded-full flex items-center justify-center text-sky-600 text-xs font-semibold">
                        {t.name.charAt(0)}
                      </div>
                      <p className="text-sm font-medium text-gray-700">{t.name}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative h-[520px] rounded-2xl overflow-hidden border border-gray-100 shadow-sm">
              <img src="/images/img3.jpg" alt="Happy patient" className="w-full h-full object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* Our Doctors */}
      <section className="py-20 bg-gray-50 border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="relative h-[460px] rounded-2xl overflow-hidden border border-gray-100 shadow-sm">
              <img src="/images/img4.jpg" alt="Our doctors" className="w-full h-full object-cover" />
            </div>
            <div>
              <p className="text-xs font-semibold text-sky-500 uppercase tracking-widest mb-3">Our Team</p>
              <h2 className="text-3xl text-gray-900 mb-4" style={{fontWeight:300}}>Meet our specialists</h2>
              <p className="text-gray-400 text-sm leading-relaxed mb-10">
                Our team of board-certified dental specialists brings together decades of combined experience. Every doctor is committed to delivering precise, compassionate care.
              </p>
              <div className="space-y-4">
                {[
                  { name: 'Dr. Ahmed Hossain', role: 'Chief Dental Surgeon', exp: '15 years' },
                  { name: 'Dr. Nusrat Islam', role: 'Orthodontist', exp: '10 years' },
                  { name: 'Dr. Rakib Hassan', role: 'Pediatric Dentist', exp: '8 years' },
                ].map((doc, i) => (
                  <div key={i} className="flex items-center gap-4 p-4 bg-white border border-gray-100 rounded-xl hover:border-sky-100 hover:shadow-sm transition">
                    <div className="w-12 h-12 bg-sky-50 border border-sky-100 rounded-xl flex items-center justify-center text-2xl flex-shrink-0">👨‍⚕️</div>
                    <div className="flex-1">
                      <p className="text-sm font-semibold text-gray-800">{doc.name}</p>
                      <p className="text-xs text-sky-500 mt-0.5">{doc.role}</p>
                    </div>
                    <span className="text-xs text-gray-400">{doc.exp}</span>
                  </div>
                ))}
              </div>
              <div className="mt-8">
                <Link href="/doctors" className="text-sm font-medium text-sky-500 hover:text-sky-600 transition">View all doctors →</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Slider */}
      <GallerySlider pos={galleryPos} setPos={setGalleryPos} />

      {/* Awards */}
      <section className="py-20 bg-gray-50 border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-xs font-semibold text-sky-500 uppercase tracking-widest mb-3">Recognition</p>
              <h2 className="text-3xl text-gray-900 mb-4" style={{fontWeight:300}}>Awards & certifications</h2>
              <p className="text-gray-400 text-sm leading-relaxed mb-10">
                Our commitment to excellence has been recognized by leading medical and dental organizations across Bangladesh and beyond.
              </p>
              <div className="space-y-4">
                {[
                  { icon: '🏆', title: 'Best Dental Clinic 2023', org: 'Bangladesh Medical Association' },
                  { icon: '🎖️', title: 'ISO 9001:2015 Certified', org: 'International Standards Organization' },
                  { icon: '⭐', title: 'Top Rated Clinic', org: 'Dhaka Health Council — 5 years running' },
                  { icon: '🩺', title: 'Patient Safety Excellence', org: 'National Healthcare Authority' },
                ].map((award, i) => (
                  <div key={i} className="flex items-start gap-4 p-4 bg-white border border-gray-100 rounded-xl hover:border-sky-100 hover:shadow-sm transition">
                    <div className="w-10 h-10 bg-sky-50 border border-sky-100 rounded-lg flex items-center justify-center text-xl flex-shrink-0">{award.icon}</div>
                    <div>
                      <p className="text-sm font-semibold text-gray-800">{award.title}</p>
                      <p className="text-xs text-gray-400 mt-0.5">{award.org}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative h-[460px] rounded-2xl overflow-hidden border border-gray-100 shadow-sm">
              <img src="/images/img5.jpg" alt="Awards" className="w-full h-full object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-white border-t border-gray-100 py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-xs font-semibold text-sky-500 uppercase tracking-widest mb-4">Get Started</p>
          <h2 className="text-3xl text-gray-900 mb-4" style={{fontWeight:300}}>Ready to prioritize your smile?</h2>
          <p className="text-gray-400 text-sm mb-8 leading-relaxed max-w-md mx-auto">
            Take the first step towards better dental health. Our team is here to guide you every step of the way.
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