'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'

const categoryColors = {
  'Health Tips': 'bg-green-50 text-green-600 border-green-100',
  'Dental Care': 'bg-sky-50 text-sky-600 border-sky-100',
  'News': 'bg-purple-50 text-purple-600 border-purple-100',
  'Treatment Info': 'bg-orange-50 text-orange-600 border-orange-100',
}

export default function BlogPage() {
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState('All')
  const [search, setSearch] = useState('')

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

  const categories = ['All', 'Health Tips', 'Dental Care', 'News', 'Treatment Info']

  const filtered = posts.filter(p => {
    const matchSearch = p.title?.toLowerCase().includes(search.toLowerCase()) ||
      p.excerpt?.toLowerCase().includes(search.toLowerCase())
    const matchFilter = filter === 'All' || p.category === filter
    return matchSearch && matchFilter
  })

  return (
    <div>

      {/* Hero */}
      <section className="bg-gradient-to-br from-sky-50 to-blue-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-block bg-sky-100 text-sky-600 text-xs font-bold px-4 py-2 rounded-full mb-4">Blog</span>
          <h1 className="text-4xl font-bold text-slate-800 mb-4">Dental Health Tips & News</h1>
          <p className="text-slate-500 max-w-xl mx-auto mb-8">Stay informed with the latest dental health tips, treatment information, and clinic news.</p>
          <div className="max-w-md mx-auto relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">🔍</span>
            <input
              type="text"
              placeholder="Search articles..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-sky-400 focus:border-transparent transition text-black"
            />
          </div>
        </div>
      </section>

      {/* Filter */}
      <section className="bg-white border-b border-slate-100 sticky top-16 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex gap-2 flex-wrap">
            {categories.map(c => (
              <button
                key={c}
                onClick={() => setFilter(c)}
                className={c === filter
                  ? 'px-4 py-2 rounded-xl text-xs font-bold bg-sky-500 text-white shadow-sm shadow-sky-200'
                  : 'px-4 py-2 rounded-xl text-xs font-bold bg-slate-50 text-slate-500 hover:bg-sky-50 hover:text-sky-600 border border-slate-200 transition'
                }
              >
                {c}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Posts */}
      <section className="py-12 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {loading ? (
            <div className="flex items-center justify-center py-16">
              <div className="w-10 h-10 border-4 border-sky-500 border-t-transparent rounded-full animate-spin"></div>
            </div>
          ) : filtered.length === 0 ? (
            <div className="text-center py-16">
              <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center text-3xl mx-auto mb-4 shadow-sm">📝</div>
              <p className="text-slate-500 font-semibold">No articles found</p>
              <p className="text-slate-400 text-sm mt-1">Check back soon for new content</p>
              {(search || filter !== 'All') && (
                <button
                  onClick={() => {
                    setSearch('')
                    setFilter('All')
                  }}
                  className="mt-4 text-sky-500 text-sm font-semibold hover:underline"
                >
                  Clear filters
                </button>
              )}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((post) => (
                <Link
                  key={post._id}
                  href={'/blog/' + post._id}
                  className="bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-md hover:border-sky-100 transition group overflow-hidden"
                >
                  {/* Cover */}
                  <div className="bg-gradient-to-br from-sky-50 to-blue-50 p-8 flex items-center justify-center">
                    <span className="text-6xl group-hover:scale-110 transition">{post.coverEmoji || '🦷'}</span>
                  </div>

                  {/* Content */}
                  <div className="p-5">
                    <div className="flex items-center justify-between mb-3">
                      <span className={`text-xs font-semibold px-2.5 py-1 rounded-lg border ${categoryColors[post.category] || 'bg-slate-50 text-slate-500 border-slate-100'}`}>
                        {post.category || 'Uncategorized'}
                      </span>
                      <span className="text-xs text-slate-400">
                        {post.createdAt 
                          ? new Date(post.createdAt).toLocaleDateString('en-BD', { day: 'numeric', month: 'short', year: 'numeric' })
                          : 'Date unknown'}
                      </span>
                    </div>
                    <h3 className="font-bold text-slate-800 text-base mb-2 line-clamp-2 group-hover:text-sky-600 transition">
                      {post.title || 'Untitled'}
                    </h3>
                    {post.excerpt && (
                      <p className="text-slate-400 text-sm leading-relaxed line-clamp-2">{post.excerpt}</p>
                    )}
                    <div className="flex items-center justify-between mt-4 pt-4 border-t border-slate-50">
                      <span className="text-xs text-slate-400">✍️ {post.author || 'Unknown'}</span>
                      <span className="text-xs font-semibold text-sky-500 group-hover:text-sky-600">Read more →</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

    </div>
  )
}