'use client'

import { useEffect, useState } from 'react'
import { use } from 'react'

const categoryColors = {
  'Health Tips': 'bg-green-50 text-green-600 border-green-100',
  'Dental Care': 'bg-sky-50 text-sky-600 border-sky-100',
  'News': 'bg-purple-50 text-purple-600 border-purple-100',
  'Treatment Info': 'bg-orange-50 text-orange-600 border-orange-100',
}

export default function BlogDetailPage({ params }) {
  const { id } = use(params)
  const [post, setPost] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => { fetchPost() }, [])

  async function fetchPost() {
    try {
      const res = await fetch('/api/blog/' + id)
      const data = await res.json()
      if (data.success) setPost(data.post)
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

  if (!post) return (
    <div className="flex items-center justify-center min-h-screen">
      <p className="text-slate-500">Post not found</p>
    </div>
  )

  return (
    <div className="bg-slate-50 min-h-screen py-12">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">

        <a href="/blog" className="inline-flex items-center gap-2 text-sm text-slate-500 hover:text-sky-600 font-medium mb-6 transition">
          ← Back to Blog
        </a>

        <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
          <div className="bg-gradient-to-br from-sky-50 to-blue-50 p-12 flex items-center justify-center">
            <span className="text-8xl">{post.coverEmoji || '🦷'}</span>
          </div>

          <div className="p-8">
            <div className="flex items-center gap-3 mb-4">
              <span className={'text-xs font-semibold px-2.5 py-1 rounded-lg border ' + (categoryColors[post.category] || 'bg-slate-50 text-slate-500 border-slate-100')}>
                {post.category}
              </span>
              <span className="text-xs text-slate-400">
                {new Date(post.createdAt).toLocaleDateString('en-BD', { day: 'numeric', month: 'long', year: 'numeric' })}
              </span>
            </div>

            <h1 className="text-3xl font-bold text-slate-800 mb-4 leading-tight">{post.title}</h1>

            {post.excerpt && (
              <p className="text-slate-500 text-lg leading-relaxed mb-6 pb-6 border-b border-slate-100">
                {post.excerpt}
              </p>
            )}

            <p className="text-slate-600 leading-relaxed whitespace-pre-line">{post.content}</p>

            <div className="flex items-center gap-3 mt-8 pt-6 border-t border-slate-100">
              <div className="w-10 h-10 bg-sky-100 rounded-xl flex items-center justify-center">
                <span className="text-sky-600 font-bold">✍️</span>
              </div>
              <div>
                <p className="text-sm font-bold text-slate-700">{post.author}</p>
                <p className="text-xs text-slate-400">Author</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-r from-sky-500 to-blue-600 rounded-3xl p-8 text-white text-center mt-6">
          <h2 className="text-xl font-bold mb-2">Ready to Book an Appointment?</h2>
          <p className="text-sky-100 text-sm mb-6">Our expert dentists are here to help you.</p>
          <a href="/register" className="inline-block bg-white hover:bg-sky-50 text-sky-600 font-bold px-8 py-3 rounded-2xl transition shadow-lg">
            Book Appointment 📅
          </a>
        </div>
      </div>
    </div>
  )
}