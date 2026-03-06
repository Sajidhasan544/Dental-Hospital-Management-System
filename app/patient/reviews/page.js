'use client'

import { useEffect, useState } from 'react'

export default function PatientReviewsPage() {
  const [reviews, setReviews] = useState([])
  const [sessions, setSessions] = useState([])
  const [loading, setLoading] = useState(true)
  const [showModal, setShowModal] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [user, setUser] = useState(null)
  const [formData, setFormData] = useState({
    doctorId: '', sessionId: '', rating: 5, comment: ''
  })

  useEffect(() => {
    const userData = localStorage.getItem('user')
    if (userData) {
      const u = JSON.parse(userData)
      setUser(u)
      const userId = u._id || u.id
      fetchReviews(userId)
      fetchSessions(userId)
    }
  }, [])

  async function fetchReviews(userId) {
    try {
      const res = await fetch('/api/patient/reviews', { headers: { userId } })
      const data = await res.json()
      if (data.success) setReviews(data.reviews)
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  async function fetchSessions(userId) {
    try {
      const res = await fetch('/api/patient/sessions', { headers: { userId } })
      const data = await res.json()
      if (data.success) setSessions(data.sessions.filter(s => s.status === 'COMPLETED'))
    } catch (err) {
      console.error(err)
    }
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setSubmitting(true)
    setError('')
    setSuccess('')
    try {
      const userId = user._id || user.id
      const res = await fetch('/api/patient/reviews', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', userId },
        body: JSON.stringify(formData),
      })
      const data = await res.json()
      if (data.success) {
        setSuccess('Review submitted successfully!')
        setShowModal(false)
        setFormData({ doctorId: '', sessionId: '', rating: 5, comment: '' })
        fetchReviews(userId)
      } else {
        setError(data.error)
      }
    } catch (err) {
      setError('Something went wrong')
    } finally {
      setSubmitting(false)
    }
  }

  function renderStars(rating, interactive = false, onSelect = null) {
    return (
      <div className="flex gap-1">
        {[1, 2, 3, 4, 5].map(star => (
          <button
            key={star}
            type={interactive ? 'button' : 'submit'}
            onClick={interactive ? () => onSelect(star) : undefined}
            className={interactive ? 'text-2xl transition hover:scale-110' : 'text-lg'}
          >
            <span className={star <= rating ? 'text-yellow-400' : 'text-slate-200'}>⭐</span>
          </button>
        ))}
      </div>
    )
  }

  return (
    <div className="space-y-6">

      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-slate-800">My Reviews</h1>
          <p className="text-sm text-slate-400 mt-0.5">Rate and review your doctors</p>
        </div>
        <button
          onClick={() => { setError(''); setSuccess(''); setShowModal(true) }}
          className="flex items-center gap-2 bg-sky-500 hover:bg-sky-600 text-white text-sm font-semibold px-5 py-2.5 rounded-xl transition shadow-sm shadow-sky-200"
        >
          <span>⭐</span> Write Review
        </button>
      </div>

      {/* Success */}
      {success && (
        <div className="bg-green-50 border border-green-100 text-green-600 px-4 py-3 rounded-xl text-sm font-medium flex items-center gap-2">
          <span>✅</span> {success}
        </div>
      )}

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { label: 'Total Reviews', value: reviews.length, bg: 'bg-sky-50', color: 'text-sky-600' },
          { label: 'Avg Rating', value: reviews.length > 0 ? (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1) : '0', bg: 'bg-yellow-50', color: 'text-yellow-600' },
          { label: 'Sessions Done', value: sessions.length, bg: 'bg-green-50', color: 'text-green-600' },
        ].map((stat, i) => (
          <div key={i} className={stat.bg + ' rounded-2xl p-4 border border-white shadow-sm text-center'}>
            <p className={'text-2xl font-bold ' + stat.color}>{stat.value}</p>
            <p className="text-xs text-slate-400 font-medium mt-1">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Reviews List */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
        {loading ? (
          <div className="flex items-center justify-center py-16">
            <div className="w-8 h-8 border-4 border-sky-500 border-t-transparent rounded-full animate-spin"></div>
          </div>
        ) : reviews.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <span className="text-5xl mb-3">⭐</span>
            <p className="text-sm font-semibold text-slate-500">No reviews yet</p>
            <p className="text-xs text-slate-400 mt-1">Share your experience with our doctors</p>
            <button
              onClick={() => setShowModal(true)}
              className="mt-4 text-xs text-sky-500 font-bold hover:underline"
            >
              Write your first review →
            </button>
          </div>
        ) : (
          <div className="divide-y divide-slate-50">
            {reviews.map(review => (
              <div key={review._id} className="p-5 hover:bg-slate-50 transition">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-sky-50 rounded-2xl flex items-center justify-center text-2xl flex-shrink-0">
                    👨‍⚕️
                  </div>
                  <div className="flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="text-sm font-bold text-slate-800">{review.doctorId?.userId?.name}</p>
                        <p className="text-xs text-sky-600 font-medium">{review.doctorId?.specialization}</p>
                      </div>
                      <span className="text-xs text-slate-400">
                        {new Date(review.createdAt).toLocaleDateString('en-BD', { day: 'numeric', month: 'short', year: 'numeric' })}
                      </span>
                    </div>
                    <div className="flex gap-0.5 mt-2">
                      {[1, 2, 3, 4, 5].map(star => (
                        <span key={star} className={star <= review.rating ? 'text-yellow-400' : 'text-slate-200'}>⭐</span>
                      ))}
                    </div>
                    {review.comment && (
                      <p className="text-sm text-slate-500 mt-2 leading-relaxed">{review.comment}</p>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between p-6 border-b border-slate-100">
              <div>
                <h2 className="text-lg font-bold text-slate-800">Write a Review</h2>
                <p className="text-xs text-slate-400 mt-0.5">Share your experience</p>
              </div>
              <button onClick={() => setShowModal(false)} className="w-8 h-8 flex items-center justify-center rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-500 transition">✕</button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              {error && (
                <div className="bg-red-50 border border-red-100 text-red-500 px-4 py-3 rounded-xl text-sm font-medium">⚠️ {error}</div>
              )}

              <div>
                <label className="block text-xs font-bold text-slate-600 mb-2">Select Session *</label>
                <select
                  required
                  value={formData.sessionId}
                  onChange={(e) => {
                    const session = sessions.find(s => s._id === e.target.value)
                    setFormData({
                      ...formData,
                      sessionId: e.target.value,
                      doctorId: session?.appointmentId?.doctorId?._id || ''
                    })
                  }}
                  className="w-full px-4 py-3 bg-white border-2 border-slate-200 rounded-xl text-sm text-slate-800 font-medium focus:outline-none focus:border-sky-400 transition"
                >
                  <option value="">Choose a completed session</option>
                  {sessions.map(s => (
                    <option key={s._id} value={s._id}>
                      {s.appointmentId?.doctorId?.userId?.name} — {new Date(s.createdAt).toLocaleDateString()}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-600 mb-3">Rating *</label>
                <div className="flex gap-2">
                  {[1, 2, 3, 4, 5].map(star => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setFormData({ ...formData, rating: star })}
                      className="text-3xl transition hover:scale-110"
                    >
                      <span className={star <= formData.rating ? 'text-yellow-400' : 'text-slate-200'}>⭐</span>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-600 mb-2">Comment (Optional)</label>
                <textarea
                  value={formData.comment}
                  onChange={(e) => setFormData({ ...formData, comment: e.target.value })}
                  className="w-full px-4 py-3 bg-white border-2 border-slate-200 rounded-xl text-sm text-slate-800 font-medium placeholder-slate-300 focus:outline-none focus:border-sky-400 transition resize-none"
                  placeholder="Share your experience..."
                  rows={4}
                />
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="flex-1 py-3 rounded-xl border-2 border-slate-200 text-sm font-bold text-slate-500 hover:bg-slate-50 transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting || !formData.sessionId}
                  className="flex-1 py-3 rounded-xl bg-sky-500 hover:bg-sky-600 text-white text-sm font-bold transition shadow-sm shadow-sky-200 disabled:opacity-60"
                >
                  {submitting ? 'Submitting...' : 'Submit Review ⭐'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}