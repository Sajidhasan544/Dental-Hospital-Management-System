'use client'

import { useEffect, useState } from 'react'
import { useParams } from 'next/navigation'
import Link from 'next/link'

export default function DoctorDetailsPage() {
  const { id } = useParams()
  const [doctor, setDoctor] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (id) fetchDoctor()
  }, [id])

  async function fetchDoctor() {
    try {
      const res = await fetch('/api/doctors/' + id)
      const data = await res.json()
      if (data.success) setDoctor(data.doctor)
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  if (loading) return (
    <div className="flex items-center justify-center min-h-screen">
      <div className="w-10 h-10 border-4 border-sky-500 border-t-transparent rounded-full animate-spin"></div>
    </div>
  )

  if (!doctor) return (
    <div className="flex items-center justify-center min-h-screen">
      <div className="text-center">
        <p className="text-2xl mb-2">😕</p>
        <p className="text-slate-500 font-semibold">Doctor not found</p>
        <Link href="/doctors" className="text-sky-500 text-sm font-semibold mt-2 inline-block">← Back to Doctors</Link>
      </div>
    </div>
  )

  return (
    <div className="bg-slate-50 min-h-screen">

      {/* Hero */}
      <section className="bg-gradient-to-br from-sky-50 to-blue-50 py-12">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link href="/doctors" className="inline-flex items-center gap-2 text-sm text-sky-500 font-semibold mb-6 hover:underline">
            ← Back to Doctors
          </Link>
          <div className="bg-white rounded-3xl shadow-sm border border-sky-100 p-8">
            <div className="flex flex-col sm:flex-row gap-8 items-center sm:items-start">

              {/* Avatar */}
              <div className="w-28 h-28 bg-sky-500 rounded-3xl flex items-center justify-center shadow-lg shadow-sky-200 flex-shrink-0">
                <span className="text-white font-bold text-5xl">
                  {doctor.userId?.name?.charAt(0)?.toUpperCase() || 'D'}
                </span>
              </div>

              {/* Info */}
              <div className="flex-1 text-center sm:text-left">
                <h1 className="text-2xl font-bold text-slate-800">{doctor.userId?.name || 'Unknown Doctor'}</h1>
                <span className="inline-block mt-2 text-sm font-semibold bg-sky-50 text-sky-600 px-3 py-1 rounded-xl border border-sky-100">
                  {doctor.specialization || 'General Dentist'}
                </span>
                {doctor.bio && (
                  <p className="text-slate-500 mt-3 leading-relaxed">{doctor.bio}</p>
                )}

                <div className="flex flex-wrap gap-4 mt-5">
                  <div className="bg-sky-50 rounded-2xl px-5 py-3 border border-sky-100 text-center">
                    <p className="text-xs text-slate-400 font-medium">Consultation Fee</p>
                    <p className="text-xl font-bold text-sky-600">৳{doctor.consultationFee || 'N/A'}</p>
                  </div>
                  <div className="bg-green-50 rounded-2xl px-5 py-3 border border-green-100 text-center">
                    <p className="text-xs text-slate-400 font-medium">Status</p>
                    <p className="text-sm font-bold text-green-600">● Available</p>
                  </div>
                </div>

                <div className="mt-6">
                  <Link
                    href="/register"
                    className="inline-block bg-sky-500 hover:bg-sky-600 text-white font-bold px-8 py-3 rounded-2xl transition shadow-sm shadow-sky-200"
                  >
                    Book Appointment 📅
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Details */}
      <section className="py-10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

            {/* Contact Info */}
            <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
              <h2 className="text-base font-bold text-slate-800 mb-4">Contact Information</h2>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <span className="w-8 h-8 bg-sky-50 rounded-xl flex items-center justify-center text-sm">📧</span>
                  <div>
                    <p className="text-xs text-slate-400">Email</p>
                    <p className="text-sm font-semibold text-slate-700">{doctor.userId?.email || 'Not available'}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className="w-8 h-8 bg-sky-50 rounded-xl flex items-center justify-center text-sm">📞</span>
                  <div>
                    <p className="text-xs text-slate-400">Phone</p>
                    <p className="text-sm font-semibold text-slate-700">{doctor.userId?.phone || 'Not available'}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Specialization */}
            <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
              <h2 className="text-base font-bold text-slate-800 mb-4">Specialization</h2>
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-sky-500"></span>
                  <span className="text-sm text-slate-600">{doctor.specialization || 'General Dentistry'}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-sky-300"></span>
                  <span className="text-sm text-slate-600">General Dentistry</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-sky-200"></span>
                  <span className="text-sm text-slate-600">Emergency Dental Care</span>
                </div>
              </div>
            </div>

            {/* Book Card */}
            <div className="bg-gradient-to-br from-sky-500 to-blue-600 rounded-2xl shadow-sm p-6 text-white">
              <h2 className="text-base font-bold mb-2">Book a Session</h2>
              <p className="text-sky-100 text-sm mb-4">Register or login to book an appointment with {doctor.userId?.name || 'the doctor'}.</p>
              <div className="space-y-2">
                <Link href="/register" className="block bg-white text-sky-600 font-bold text-sm py-2.5 rounded-xl text-center hover:bg-sky-50 transition">
                  Register & Book 📅
                </Link>
                <Link href="/login" className="block bg-sky-400 text-white font-bold text-sm py-2.5 rounded-xl text-center hover:bg-sky-300 transition">
                  Login to Book
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}