'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'

const stats = [
  { value: '5,000+', label: 'Patients Treated' },
  { value: '15+', label: 'Specialist Doctors' },
  { value: '10+', label: 'Years of Service' },
  { value: '24/7', label: 'Emergency Care' },
]

const values = [
  { icon: '❤️', title: 'Patient First', desc: 'Every decision we make is centered around our patients wellbeing and comfort.' },
  { icon: '🏆', title: 'Excellence', desc: 'We strive for excellence in every treatment and patient interaction.' },
  { icon: '🤝', title: 'Integrity', desc: 'We maintain the highest standards of honesty and transparency.' },
  { icon: '🔬', title: 'Innovation', desc: 'We embrace the latest dental technologies for better outcomes.' },
]

const milestones = [
  { year: '2014', title: 'Founded', desc: 'DentalCare Hospital was established with a vision to provide world-class dental care in Dhaka.' },
  { year: '2016', title: 'Expanded', desc: 'Opened our second branch and added 10 new specialist doctors to our team.' },
  { year: '2019', title: 'Award', desc: 'Received the Best Dental Clinic Award in Dhaka for excellence in patient care.' },
  { year: '2024', title: 'Digital', desc: 'Launched our digital patient management system for better service delivery.' },
]

const awards = [
  { img: '/images/img1.jpg', title: 'Best Dental Clinic 2023', org: 'Bangladesh Medical Association', icon: '🏆' },
  { img: '/images/img2.jpg', title: 'ISO 9001:2015 Certified', org: 'International Standards Organization', icon: '🎖️' },
  { img: '/images/img3.jpg', title: 'Top Rated Clinic', org: 'Dhaka Health Council — 5 years running', icon: '⭐' },
  { img: '/images/img4.jpg', title: 'Patient Safety Excellence', org: 'National Healthcare Authority', icon: '🩺' },
]

const clinicImages = [
  '/images/img1.jpg',
  '/images/img2.jpg',
  '/images/img3.jpg',
  '/images/img4.jpg',
]

const galleryImages = [
  '/images/img1.jpg',
  '/images/img2.jpg',
  '/images/img3.jpg',
  '/images/img4.jpg',
  '/images/img5.jpg',
  '/images/img6.jpg',
]

export default function AboutPage() {
  const [heroSlide, setHeroSlide] = useState(0)
  const [awardSlide, setAwardSlide] = useState(0)
  const [galleryPos, setGalleryPos] = useState(0)

  useEffect(() => {
    const t1 = setInterval(() => setHeroSlide(prev => (prev + 1) % clinicImages.length), 4000)
    const t2 = setInterval(() => setAwardSlide(prev => (prev + 1) % awards.length), 3500)
    const t3 = setInterval(() => setGalleryPos(prev => (prev + 1) % galleryImages.length), 3000)
    return () => { clearInterval(t1); clearInterval(t2); clearInterval(t3) }
  }, [])

  const getGalleryVisible = () => {
    const items = []
    for (let i = 0; i < 3; i++) {
      items.push(galleryImages[(galleryPos + i) % galleryImages.length])
    }
    return items
  }

  return (
    <div className="bg-white text-gray-800">

      {/* Hero */}
      <section className="border-b border-gray-100 py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-xs font-semibold text-sky-500 uppercase tracking-widest mb-5">About Us</p>
              <h1 className="text-4xl lg:text-5xl text-gray-900 leading-tight mb-6" style={{fontWeight:300}}>
                Caring for your smile
                <span className="block text-sky-500 mt-1">since 2014.</span>
              </h1>
              <p className="text-base text-gray-500 leading-relaxed mb-10 max-w-lg">
                DentalCare Hospital has been providing exceptional dental care to thousands of patients across Dhaka. Our mission is to make quality dental care accessible, comfortable, and compassionate for everyone.
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {stats.map((stat, i) => (
                  <div key={i} className="border border-gray-100 rounded-xl p-4 text-center hover:border-sky-100 transition">
                    <p className="text-xl font-semibold text-sky-500">{stat.value}</p>
                    <p className="text-xs text-gray-400 uppercase tracking-wider mt-1">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Hero Slider */}
            <div className="relative h-[480px] rounded-2xl overflow-hidden border border-gray-100 shadow-sm group">
              {clinicImages.map((url, i) => (
                <img key={i} src={url} alt="DentalCare clinic"
                  className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${i === heroSlide ? 'opacity-100' : 'opacity-0'}`}
                />
              ))}
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
              <button onClick={() => setHeroSlide(prev => (prev - 1 + clinicImages.length) % clinicImages.length)}
                className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 bg-white bg-opacity-80 hover:bg-opacity-100 rounded-full flex items-center justify-center text-gray-600 shadow-sm transition opacity-0 group-hover:opacity-100 text-xl">‹</button>
              <button onClick={() => setHeroSlide(prev => (prev + 1) % clinicImages.length)}
                className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 bg-white bg-opacity-80 hover:bg-opacity-100 rounded-full flex items-center justify-center text-gray-600 shadow-sm transition opacity-0 group-hover:opacity-100 text-xl">›</button>
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                {clinicImages.map((_, i) => (
                  <button key={i} onClick={() => setHeroSlide(i)}
                    className={`rounded-full transition-all duration-300 ${i === heroSlide ? 'w-6 h-2 bg-white' : 'w-2 h-2 bg-white bg-opacity-50'}`} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="relative h-[420px] rounded-2xl overflow-hidden border border-gray-100 shadow-sm">
              <img src="/images/img1.jpg" alt="Our mission" className="w-full h-full object-cover" />
            </div>
            <div>
              <p className="text-xs font-semibold text-sky-500 uppercase tracking-widest mb-3">Our Purpose</p>
              <h2 className="text-3xl text-gray-900 mb-10" style={{fontWeight:300}}>Mission & vision</h2>
              <div className="space-y-5">
                <div className="p-6 border border-gray-100 rounded-xl hover:border-sky-100 hover:shadow-sm transition">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-9 h-9 bg-sky-50 border border-sky-100 rounded-lg flex items-center justify-center text-lg">🎯</div>
                    <h3 className="text-sm font-semibold text-gray-800">Our Mission</h3>
                  </div>
                  <p className="text-sm text-gray-400 leading-relaxed">
                    To provide comprehensive, affordable, and high-quality dental care to every patient while ensuring a comfortable and stress-free experience through modern technology and compassionate care.
                  </p>
                </div>
                <div className="p-6 border border-gray-100 rounded-xl hover:border-sky-100 hover:shadow-sm transition">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-9 h-9 bg-sky-50 border border-sky-100 rounded-lg flex items-center justify-center text-lg">👁️</div>
                    <h3 className="text-sm font-semibold text-gray-800">Our Vision</h3>
                  </div>
                  <p className="text-sm text-gray-400 leading-relaxed">
                    To be the most trusted and preferred dental healthcare provider in Bangladesh, known for clinical excellence, patient satisfaction, and innovation in dental care delivery.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-gray-50 border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-xs font-semibold text-sky-500 uppercase tracking-widest mb-3">Our Values</p>
              <h2 className="text-3xl text-gray-900 mb-4" style={{fontWeight:300}}>What we stand for</h2>
              <p className="text-gray-400 text-sm leading-relaxed mb-10">
                Our core values guide every decision we make and every interaction we have with our patients and community.
              </p>
              <div className="space-y-4">
                {values.map((v, i) => (
                  <div key={i} className="flex items-start gap-4 p-4 bg-white border border-gray-100 rounded-xl hover:border-sky-100 hover:shadow-sm transition">
                    <div className="w-10 h-10 bg-sky-50 border border-sky-100 rounded-lg flex items-center justify-center text-xl flex-shrink-0">{v.icon}</div>
                    <div>
                      <p className="text-sm font-semibold text-gray-800">{v.title}</p>
                      <p className="text-sm text-gray-400 mt-0.5 leading-relaxed">{v.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative h-[460px] rounded-2xl overflow-hidden border border-gray-100 shadow-sm">
              <img src="/images/img2.jpg" alt="Our values" className="w-full h-full object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="relative h-[440px] rounded-2xl overflow-hidden border border-gray-100 shadow-sm">
              <img src="/images/img3.jpg" alt="Our journey" className="w-full h-full object-cover" />
            </div>
            <div>
              <p className="text-xs font-semibold text-sky-500 uppercase tracking-widest mb-3">Our Journey</p>
              <h2 className="text-3xl text-gray-900 mb-10" style={{fontWeight:300}}>Milestones</h2>
              <div className="space-y-4">
                {milestones.map((m, i) => (
                  <div key={i} className="flex gap-5 items-start">
                    <div className="flex-shrink-0 w-14 h-14 bg-sky-500 rounded-xl flex items-center justify-center shadow-sm">
                      <span className="text-white font-bold text-sm">{m.year}</span>
                    </div>
                    <div className="flex-1 p-4 border border-gray-100 rounded-xl hover:border-sky-100 hover:shadow-sm transition">
                      <p className="text-sm font-semibold text-gray-800 mb-1">{m.title}</p>
                      <p className="text-sm text-gray-400 leading-relaxed">{m.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Awards Slider */}
      <section className="py-20 bg-gray-50 border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-xs font-semibold text-sky-500 uppercase tracking-widest mb-3">Recognition</p>
              <h2 className="text-3xl text-gray-900 mb-4" style={{fontWeight:300}}>Awards & certifications</h2>
              <p className="text-gray-400 text-sm leading-relaxed mb-8">
                Our commitment to excellence has been recognized by leading medical and dental organizations across Bangladesh and beyond.
              </p>
              <div className="space-y-3">
                {awards.map((award, i) => (
                  <div key={i} onClick={() => setAwardSlide(i)}
                    className={`flex items-center gap-4 p-4 rounded-xl border cursor-pointer transition ${awardSlide === i ? 'border-sky-200 bg-sky-50 shadow-sm' : 'border-gray-100 bg-white hover:border-sky-100'}`}>
                    <div className="w-10 h-10 bg-sky-50 border border-sky-100 rounded-lg flex items-center justify-center text-xl flex-shrink-0">{award.icon}</div>
                    <div className="flex-1">
                      <p className="text-sm font-semibold text-gray-800">{award.title}</p>
                      <p className="text-xs text-gray-400 mt-0.5">{award.org}</p>
                    </div>
                    {awardSlide === i && <div className="w-1.5 h-8 bg-sky-400 rounded-full"></div>}
                  </div>
                ))}
              </div>
            </div>

            <div className="relative h-[460px] rounded-2xl overflow-hidden border border-gray-100 shadow-sm group">
              {awards.map((award, i) => (
                <div key={i} className={`absolute inset-0 transition-opacity duration-700 ${i === awardSlide ? 'opacity-100' : 'opacity-0'}`}>
                  <img src={award.img} alt={award.title} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
                  <div className="absolute bottom-6 left-6 right-6 bg-white bg-opacity-95 rounded-xl p-4 border border-gray-100">
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">{award.icon}</span>
                      <div>
                        <p className="text-sm font-semibold text-gray-800">{award.title}</p>
                        <p className="text-xs text-gray-400 mt-0.5">{award.org}</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
              <button onClick={() => setAwardSlide(prev => (prev - 1 + awards.length) % awards.length)}
                className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 bg-white bg-opacity-80 hover:bg-opacity-100 rounded-full flex items-center justify-center text-gray-600 shadow-sm transition opacity-0 group-hover:opacity-100 text-xl">‹</button>
              <button onClick={() => setAwardSlide(prev => (prev + 1) % awards.length)}
                className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 bg-white bg-opacity-80 hover:bg-opacity-100 rounded-full flex items-center justify-center text-gray-600 shadow-sm transition opacity-0 group-hover:opacity-100 text-xl">›</button>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-14">
            <div>
              <p className="text-xs font-semibold text-sky-500 uppercase tracking-widest mb-3">Our Clinic</p>
              <h2 className="text-3xl text-gray-900" style={{fontWeight:300}}>A look inside</h2>
            </div>
            <div className="flex gap-2">
              <button onClick={() => setGalleryPos(prev => (prev - 1 + galleryImages.length) % galleryImages.length)}
                className="w-9 h-9 border border-gray-200 hover:border-sky-200 rounded-full flex items-center justify-center text-gray-500 hover:text-sky-500 transition text-xl">‹</button>
              <button onClick={() => setGalleryPos(prev => (prev + 1) % galleryImages.length)}
                className="w-9 h-9 border border-gray-200 hover:border-sky-200 rounded-full flex items-center justify-center text-gray-500 hover:text-sky-500 transition text-xl">›</button>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {getGalleryVisible().map((url, i) => (
              <div key={`${galleryPos}-${i}`} className="relative h-64 rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-md transition">
                <img src={url} alt={`Gallery ${i + 1}`} className="w-full h-full object-cover hover:scale-105 transition duration-500" />
              </div>
            ))}
          </div>
          <div className="mt-8 text-center">
            <Link href="/gallery" className="text-sm font-medium text-sky-500 hover:text-sky-600 transition">
              View full gallery →
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gray-50 border-t border-gray-100 py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-xs font-semibold text-sky-500 uppercase tracking-widest mb-4">Get Started</p>
          <h2 className="text-3xl text-gray-900 mb-4" style={{fontWeight:300}}>Join our family of happy patients</h2>
          <p className="text-gray-400 text-sm mb-8 leading-relaxed max-w-md mx-auto">
            Experience the DentalCare difference today. Book your first appointment and take the first step towards better dental health.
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