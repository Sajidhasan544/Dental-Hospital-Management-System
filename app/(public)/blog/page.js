'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'

const staticPosts = [
  {
    _id: '1',
    img: '/images/img1.jpg',
    category: 'Dental Care',
    title: 'Why Regular Dental Checkups Are Essential',
    excerpt: 'Most people visit the dentist only when something hurts. But routine checkups can prevent serious problems before they start.',
    author: 'Dr. Ahmed Hossain',
    date: 'March 1, 2026',
    readTime: '4 min read',
  },
  {
    _id: '2',
    img: '/images/img2.jpg',
    category: 'Health Tips',
    title: 'Top 7 Foods That Naturally Strengthen Your Teeth',
    excerpt: 'Your diet plays a huge role in dental health. Discover which everyday foods can protect your enamel and keep gums healthy.',
    author: 'Dr. Nusrat Islam',
    date: 'Feb 22, 2026',
    readTime: '5 min read',
  },
  {
    _id: '3',
    img: '/images/img3.jpg',
    category: 'Treatment Info',
    title: 'Dental Implants: Everything You Need to Know',
    excerpt: 'Considering an implant? We break down the procedure, recovery, costs, and long-term benefits in simple terms.',
    author: 'Dr. Rakib Hassan',
    date: 'Feb 15, 2026',
    readTime: '6 min read',
  },
  {
    _id: '4',
    img: '/images/img4.jpg',
    category: 'Health Tips',
    title: 'How to Brush and Floss the Right Way',
    excerpt: 'Most of us learned to brush as children — but are we doing it correctly? A proper technique makes all the difference.',
    author: 'Dr. Ahmed Hossain',
    date: 'Feb 8, 2026',
    readTime: '3 min read',
  },
  {
    _id: '5',
    img: '/images/img5.jpg',
    category: 'News',
    title: 'DentalCare Hospital Launches New Digital Portal',
    excerpt: 'Patients can now book appointments, view prescriptions, and track their treatment history entirely online.',
    author: 'DentalCare Team',
    date: 'Jan 30, 2026',
    readTime: '2 min read',
  },
  {
    _id: '6',
    img: '/images/img6.jpg',
    category: 'Treatment Info',
    title: 'Root Canal vs. Extraction: Which is Right for You?',
    excerpt: 'When a tooth is severely damaged, you may face a difficult choice. Here is how to decide with your dentist.',
    author: 'Dr. Nusrat Islam',
    date: 'Jan 20, 2026',
    readTime: '5 min read',
  },
]

const categoryColors = {
  'Health Tips': 'bg-green-50 text-green-600 border-green-100',
  'Dental Care': 'bg-sky-50 text-sky-600 border-sky-100',
  'News': 'bg-purple-50 text-purple-600 border-purple-100',
  'Treatment Info': 'bg-orange-50 text-orange-600 border-orange-100',
}

export default function BlogPage() {
  const [filter, setFilter] = useState('All')
  const [search, setSearch] = useState('')

  const categories = ['All', 'Health Tips', 'Dental Care', 'News', 'Treatment Info']

  const filtered = staticPosts.filter(p => {
    const matchSearch = p.title.toLowerCase().includes(search.toLowerCase()) ||
      p.excerpt.toLowerCase().includes(search.toLowerCase())
    const matchFilter = filter === 'All' || p.category === filter
    return matchSearch && matchFilter
  })

  return (
    <div className="bg-white text-gray-800">

      {/* Hero */}
      <section className="border-b border-gray-100 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-xs font-semibold text-sky-500 uppercase tracking-widest mb-5">Our Blog</p>
              <h1 className="text-4xl lg:text-5xl text-gray-900 leading-tight mb-6" style={{fontWeight:300}}>
                Dental health tips
                <span className="block text-sky-500 mt-1">& news.</span>
              </h1>
              <p className="text-base text-gray-500 leading-relaxed mb-8 max-w-lg">
                Stay informed with the latest dental health tips, treatment guides, and clinic news from our team of specialists.
              </p>
              {/* Search */}
              <div className="relative max-w-sm">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm">🔍</span>
                <input
                  type="text"
                  placeholder="Search articles..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full pl-9 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-sm text-gray-800 focus:outline-none focus:border-sky-300 focus:bg-white transition"
                />
              </div>
            </div>

            {/* Featured post */}
            <Link href={`/blog/${staticPosts[0]._id}`}
              className="relative h-[420px] rounded-2xl overflow-hidden border border-gray-100 shadow-sm group block">
              <img src={staticPosts[0].img} alt={staticPosts[0].title}
                className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <span className={`text-xs font-semibold px-2.5 py-1 rounded-lg border ${categoryColors[staticPosts[0].category]}`}>
                  {staticPosts[0].category}
                </span>
                <h3 className="text-white font-semibold text-lg mt-3 mb-2 leading-snug">{staticPosts[0].title}</h3>
                <p className="text-white text-opacity-80 text-xs">{staticPosts[0].author} · {staticPosts[0].readTime}</p>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Filter */}
      <div className="sticky top-0 z-40 bg-white border-b border-gray-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex gap-2 flex-wrap">
            {categories.map(c => (
              <button key={c} onClick={() => setFilter(c)}
                className={`px-4 py-2 rounded-lg text-xs font-medium transition border ${
                  c === filter
                    ? 'bg-sky-500 text-white border-sky-500 shadow-sm'
                    : 'bg-white text-gray-500 border-gray-200 hover:border-sky-200 hover:text-sky-500'
                }`}>
                {c}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Posts Grid */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {filtered.length === 0 ? (
            <div className="text-center py-20">
              <span className="text-5xl">📝</span>
              <p className="text-gray-500 font-medium mt-4">No articles found</p>
              <button onClick={() => { setSearch(''); setFilter('All') }}
                className="mt-3 text-sky-500 text-sm font-medium hover:underline">Clear filters</button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((post) => (
                <Link key={post._id} href={`/blog/${post._id}`}
                  className="bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md hover:border-sky-100 transition group overflow-hidden block">

                  {/* Image */}
                  <div className="relative h-48 overflow-hidden">
                    <img src={post.img} alt={post.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent"></div>
                    <span className={`absolute top-3 left-3 text-xs font-semibold px-2.5 py-1 rounded-lg border ${categoryColors[post.category] || 'bg-white text-gray-500 border-gray-100'}`}>
                      {post.category}
                    </span>
                  </div>

                  {/* Content */}
                  <div className="p-5">
                    <h3 className="text-sm font-semibold text-gray-800 mb-2 line-clamp-2 group-hover:text-sky-500 transition leading-snug">
                      {post.title}
                    </h3>
                    <p className="text-sm text-gray-400 leading-relaxed line-clamp-2 mb-4">{post.excerpt}</p>
                    <div className="flex items-center justify-between pt-4 border-t border-gray-50">
                      <div className="flex items-center gap-2">
                        <div className="w-6 h-6 bg-sky-50 border border-sky-100 rounded-full flex items-center justify-center text-sky-600 text-xs font-semibold">
                          {post.author.charAt(0)}
                        </div>
                        <span className="text-xs text-gray-400">{post.author}</span>
                      </div>
                      <span className="text-xs text-gray-400">{post.readTime}</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}

          {filtered.length > 0 && (
            <p className="text-center text-xs text-gray-400 mt-8">
              Showing {filtered.length} of {staticPosts.length} articles
            </p>
          )}
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="bg-white border-t border-gray-100 py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-xs font-semibold text-sky-500 uppercase tracking-widest mb-4">Stay Updated</p>
          <h2 className="text-3xl text-gray-900 mb-4" style={{fontWeight:300}}>Get dental tips in your inbox</h2>
          <p className="text-gray-400 text-sm mb-8 max-w-md mx-auto leading-relaxed">
            Subscribe to our newsletter for monthly dental health tips, clinic news, and exclusive offers.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input type="email" placeholder="Enter your email"
              className="flex-1 px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-sm text-gray-800 focus:outline-none focus:border-sky-300 transition" />
            <button className="px-6 py-3 bg-sky-500 hover:bg-sky-600 text-white text-sm font-medium rounded-lg transition">
              Subscribe
            </button>
          </div>
        </div>
      </section>

    </div>
  )
}