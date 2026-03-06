'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'

const categories = ['Health Tips', 'Dental Care', 'News', 'Treatment Info']
const emojis = ['🦷', '😁', '💊', '🏥', '👨‍⚕️', '❤️', '✨', '🔬', '💉', '🛡️']

const categoryColors = {
  'Health Tips': 'bg-green-50 text-green-600 border-green-100',
  'Dental Care': 'bg-sky-50 text-sky-600 border-sky-100',
  'News': 'bg-purple-50 text-purple-600 border-purple-100',
  'Treatment Info': 'bg-orange-50 text-orange-600 border-orange-100',
}

export default function AdminBlogPage() {
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(true)
  const [showModal, setShowModal] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')
  const [formData, setFormData] = useState({
    title: '', content: '', excerpt: '', category: 'Health Tips', author: 'DentalCare Team', coverEmoji: '🦷'
  })

  useEffect(() => { fetchPosts() }, [])

  async function fetchPosts() {
    try {
      const res = await fetch('/api/blog')
      const data = await res.json()
      if (data.success) setPosts(data.posts)
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setSubmitting(true)
    setError('')
    try {
      const res = await fetch('/api/blog', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })
      const data = await res.json()
      if (data.success) {
        setPosts([data.post, ...posts])
        setShowModal(false)
        setFormData({ title: '', content: '', excerpt: '', category: 'Health Tips', author: 'DentalCare Team', coverEmoji: '🦷' })
      } else {
        setError(data.error || 'Failed to create post')
      }
    } catch (err) {
      setError('Something went wrong')
    } finally {
      setSubmitting(false)
    }
  }

  async function handleDelete(id) {
    if (!confirm('Delete this post?')) return
    try {
      const res = await fetch('/api/blog/' + id, { method: 'DELETE' })
      const data = await res.json()
      if (data.success) setPosts(posts.filter(p => p._id !== id))
    } catch (err) {
      console.error(err)
    }
  }

  return (
    <div className="space-y-6">

      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-slate-800">Blog Management</h1>
          <p className="text-sm text-slate-400 mt-0.5">Manage dental health articles and news</p>
        </div>
        <button
          onClick={() => { setError(''); setShowModal(true) }}
          className="flex items-center gap-2 bg-sky-500 hover:bg-sky-600 text-white text-sm font-semibold px-5 py-2.5 rounded-xl transition shadow-sm shadow-sky-200"
        >
          <span>+</span> New Post
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: 'Total Posts', value: posts.length, bg: 'bg-sky-50', color: 'text-sky-600' },
          { label: 'Health Tips', value: posts.filter(p => p.category === 'Health Tips').length, bg: 'bg-green-50', color: 'text-green-600' },
          { label: 'Dental Care', value: posts.filter(p => p.category === 'Dental Care').length, bg: 'bg-blue-50', color: 'text-blue-600' },
          { label: 'News', value: posts.filter(p => p.category === 'News').length, bg: 'bg-purple-50', color: 'text-purple-600' },
        ].map((stat, i) => (
          <div key={i} className={`${stat.bg} rounded-2xl p-4 border border-white shadow-sm`}>
            <p className={`text-2xl font-bold ${stat.color}`}>{stat.value}</p>
            <p className="text-xs text-slate-400 font-medium mt-1">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Posts Grid */}
      {loading ? (
        <div className="flex items-center justify-center py-16">
          <div className="w-8 h-8 border-4 border-sky-500 border-t-transparent rounded-full animate-spin"></div>
        </div>
      ) : posts.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm flex flex-col items-center justify-center py-16">
          <div className="w-14 h-14 bg-slate-50 rounded-2xl flex items-center justify-center text-3xl mb-3">📝</div>
          <p className="text-sm font-semibold text-slate-500">No posts yet</p>
          <p className="text-xs text-slate-400 mt-1">Create your first blog post</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.map(post => (
            <div key={post._id} className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
              <div className="bg-gradient-to-br from-sky-50 to-blue-50 p-6 flex items-center justify-center">
                <span className="text-5xl">{post.coverEmoji || '🦷'}</span>
              </div>
              <div className="p-5">
                <div className="flex items-center justify-between mb-2">
                  <span className={`text-xs font-semibold px-2.5 py-1 rounded-lg border ${categoryColors[post.category] || 'bg-slate-50 text-slate-500 border-slate-100'}`}>
                    {post.category || 'Uncategorized'}
                  </span>
                  <span className="text-xs text-slate-400">
                    {post.createdAt ? new Date(post.createdAt).toLocaleDateString() : 'Date unknown'}
                  </span>
                </div>
                <h3 className="font-bold text-slate-800 text-sm mb-1 line-clamp-2">{post.title || 'Untitled'}</h3>
                {post.excerpt && (
                  <p className="text-slate-400 text-xs line-clamp-2 mb-3">{post.excerpt}</p>
                )}
                <p className="text-xs text-slate-400 mb-4">✍️ {post.author || 'Unknown'}</p>
                <div className="flex gap-2 pt-3 border-t border-slate-50">
                  <Link
                    href={'/blog/' + post._id}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 text-center py-2 bg-sky-50 hover:bg-sky-100 text-sky-600 text-xs font-bold rounded-xl transition"
                  >
                    View →
                  </Link>
                  <button
                    onClick={() => handleDelete(post._id)}
                    className="flex-1 py-2 bg-red-50 hover:bg-red-100 text-red-500 text-xs font-bold rounded-xl transition"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between p-6 border-b border-slate-100">
              <div>
                <h2 className="text-lg font-bold text-slate-800">New Blog Post</h2>
                <p className="text-xs text-slate-400 mt-0.5">Create a new article</p>
              </div>
              <button 
                onClick={() => setShowModal(false)} 
                className="w-8 h-8 flex items-center justify-center rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-500 transition"
                type="button"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              {error && (
                <div className="bg-red-50 border border-red-100 text-red-500 px-4 py-3 rounded-xl text-sm font-medium">⚠️ {error}</div>
              )}

              {/* Emoji Picker */}
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-2">Cover Emoji</label>
                <div className="flex gap-2 flex-wrap">
                  {emojis.map(emoji => (
                    <button
                      key={emoji}
                      type="button"
                      onClick={() => setFormData({ ...formData, coverEmoji: emoji })}
                      className={`w-10 h-10 rounded-xl text-xl transition ${formData.coverEmoji === emoji ? 'bg-sky-100 border-2 border-sky-400' : 'bg-slate-50 border-2 border-transparent hover:bg-sky-50'}`}
                    >
                      {emoji}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-600 mb-2">Title *</label>
                <input
                  type="text"
                  required
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="w-full px-4 py-3 bg-white border-2 border-slate-200 rounded-xl text-sm text-slate-800 font-medium placeholder-slate-300 focus:outline-none focus:border-sky-400 transition"
                  placeholder="Article title"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-2">Category</label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="w-full px-4 py-3 bg-white border-2 border-slate-200 rounded-xl text-sm text-slate-800 font-medium focus:outline-none focus:border-sky-400 transition"
                  >
                    {categories.map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-2">Author</label>
                  <input
                    type="text"
                    value={formData.author}
                    onChange={(e) => setFormData({ ...formData, author: e.target.value })}
                    className="w-full px-4 py-3 bg-white border-2 border-slate-200 rounded-xl text-sm text-slate-800 font-medium focus:outline-none focus:border-sky-400 transition"
                    placeholder="Author name"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-600 mb-2">Excerpt (Short Summary)</label>
                <input
                  type="text"
                  value={formData.excerpt}
                  onChange={(e) => setFormData({ ...formData, excerpt: e.target.value })}
                  className="w-full px-4 py-3 bg-white border-2 border-slate-200 rounded-xl text-sm text-slate-800 font-medium placeholder-slate-300 focus:outline-none focus:border-sky-400 transition"
                  placeholder="Brief description of the article"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-600 mb-2">Content *</label>
                <textarea
                  required
                  value={formData.content}
                  onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                  className="w-full px-4 py-3 bg-white border-2 border-slate-200 rounded-xl text-sm text-slate-800 font-medium placeholder-slate-300 focus:outline-none focus:border-sky-400 transition resize-none"
                  placeholder="Write your article content here..."
                  rows={8}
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
                  disabled={submitting}
                  className="flex-1 py-3 rounded-xl bg-sky-500 hover:bg-sky-600 text-white text-sm font-bold transition shadow-sm shadow-sky-200 disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {submitting ? 'Publishing...' : 'Publish Post'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}