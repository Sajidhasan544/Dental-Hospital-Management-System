'use client'

import { useState, useEffect } from 'react'

const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'Doctors', href: '/doctors' },
  { label: 'Services', href: '/services' },
  { label: 'About', href: '/about' },
  { label: 'FAQ', href: '/faq' },
  { label: 'Blog', href: '/blog' },
  { label: 'Gallery', href: '/gallery' },
  { label: 'Contact', href: '/contact' },
]

export default function PublicNavbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [user, setUser] = useState(null)

  useEffect(() => {
    const userData = localStorage.getItem('user')
    if (userData) setUser(JSON.parse(userData))

    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const activeClass = 'px-4 py-2 text-sm font-medium text-sky-600 bg-sky-50 rounded-xl'
  const linkClass = 'px-4 py-2 text-sm font-medium text-slate-600 hover:text-sky-600 hover:bg-sky-50 rounded-xl transition'
  const mobileLinkClass = 'block px-4 py-2.5 text-sm font-medium text-slate-600 hover:text-sky-600 hover:bg-sky-50 rounded-xl transition'

  return (
    <>
      {/* Emergency Bar */}
      <div className="bg-red-500 text-white text-xs font-semibold py-2 px-4 text-center">
        🚨 Emergency? Call us: <a href="tel:+8801700000000" className="underline font-bold">+880 1700-000000</a> — Available 24/7
      </div>

      {/* Navbar */}
      <nav className={`sticky top-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white shadow-md' : 'bg-white border-b border-slate-100'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">

            {/* Logo */}
            <a href="/" className="flex items-center gap-3">
              <div className="w-10 h-10 bg-sky-500 rounded-xl flex items-center justify-center shadow-md shadow-sky-200">
                <span className="text-xl">🦷</span>
              </div>
              <div>
                <h1 className="font-bold text-slate-800 text-base leading-tight">DentalCare</h1>
                <p className="text-xs text-sky-500 font-medium leading-tight">Hospital & Clinic</p>
              </div>
            </a>

            {/* Desktop Links */}
            <div className="hidden lg:flex items-center gap-1">
              {navLinks.map(link => (
                <a key={link.href} href={link.href} className={linkClass}>
                  {link.label}
                </a>
              ))}
            </div>

            {/* Right Buttons */}
            <div className="hidden lg:flex items-center gap-3">
              {user ? (
                <a
                  href={user.role === 'PATIENT' ? '/patient' : '/dashboard'}
                  className="flex items-center gap-2 bg-sky-500 hover:bg-sky-600 text-white text-sm font-semibold px-5 py-2 rounded-xl transition shadow-sm shadow-sky-200"
                >
                  <span>👤</span>
                  {user.role === 'PATIENT' ? 'My Portal' : 'Dashboard'}
                </a>
              ) : (
                <>
                  <a href="/login" className="text-sm font-semibold text-slate-600 hover:text-sky-600 px-4 py-2 rounded-xl hover:bg-sky-50 transition">
                    Login
                  </a>
                  <a href="/register" className="bg-sky-500 hover:bg-sky-600 text-white text-sm font-semibold px-5 py-2 rounded-xl transition shadow-sm shadow-sky-200">
                    Register
                  </a>
                </>
              )}
            </div>

            {/* Mobile Hamburger */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="lg:hidden w-10 h-10 flex items-center justify-center rounded-xl bg-slate-50 hover:bg-sky-50 text-slate-600 hover:text-sky-600 transition"
            >
              {isOpen ? '✕' : '☰'}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="lg:hidden border-t border-slate-100 bg-white px-4 py-4 space-y-1">
            {navLinks.map(link => (
              <a key={link.href} href={link.href} onClick={() => setIsOpen(false)} className={mobileLinkClass}>
                {link.label}
              </a>
            ))}
            <div className="pt-3 border-t border-slate-100 flex flex-col gap-2">
              {user ? (
                <a 
                  href={user.role === 'PATIENT' ? '/patient' : '/dashboard'}
                  className="bg-sky-500 text-white text-sm font-semibold px-5 py-2.5 rounded-xl text-center"
                >
                  {user.role === 'PATIENT' ? 'My Portal' : 'Dashboard'}
                </a>
              ) : (
                <>
                  <a href="/login" className="text-sm font-semibold text-slate-600 border border-slate-200 px-5 py-2.5 rounded-xl text-center hover:bg-sky-50 transition">Login</a>
                  <a href="/register" className="bg-sky-500 text-white text-sm font-semibold px-5 py-2.5 rounded-xl text-center">Register</a>
                </>
              )}
            </div>
          </div>
        )}
      </nav>
    </>
  )
}