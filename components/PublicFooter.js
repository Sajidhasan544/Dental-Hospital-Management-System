export default function PublicFooter() {
  return (
    <footer className="bg-slate-900 text-white">

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">

          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-sky-500 rounded-xl flex items-center justify-center">
                <span className="text-xl">🦷</span>
              </div>
              <div>
                <h1 className="font-bold text-white text-base">DentalCare</h1>
                <p className="text-xs text-sky-400">Hospital & Clinic</p>
              </div>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed">
              Providing world-class dental care with a gentle touch. Your smile is our priority.
            </p>
            <div className="flex gap-3 mt-4">
              {['Facebook', 'Instagram', 'Twitter'].map(s => (
                <a key={s} href="#" className="w-8 h-8 bg-slate-800 hover:bg-sky-500 rounded-lg flex items-center justify-center text-xs text-slate-400 hover:text-white transition">
                  {s[0]}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold text-white text-sm mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {[
                { label: 'Home', href: '/' },
                { label: 'Our Doctors', href: '/doctors' },
                { label: 'Services', href: '/services' },
                { label: 'About Us', href: '/about' },
                { label: 'Blog', href: '/blog' },
                { label: 'Contact', href: '/contact' },
              ].map(link => (
                <li key={link.href}>
                  <a href={link.href} className="text-slate-400 hover:text-sky-400 text-sm transition">
                    → {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-bold text-white text-sm mb-4">Our Services</h3>
            <ul className="space-y-2">
              {[
                'General Dentistry',
                'Orthodontics',
                'Teeth Whitening',
                'Dental Implants',
                'Root Canal',
                'Pediatric Dentistry',
              ].map(s => (
                <li key={s}>
                  <a href="/services" className="text-slate-400 hover:text-sky-400 text-sm transition">
                    → {s}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-bold text-white text-sm mb-4">Contact Us</h3>
            <ul className="space-y-3">
              {[
                { icon: '📍', text: '123 Dental Street, Dhaka, Bangladesh' },
                { icon: '📞', text: '+880 1700-000000' },
                { icon: '📧', text: 'info@dentalcare.com' },
                { icon: '🕐', text: 'Sat - Thu: 9:00 AM - 6:00 PM' },
                { icon: '🚨', text: '24/7 Emergency Service' },
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="text-sm mt-0.5">{item.icon}</span>
                  <span className="text-slate-400 text-sm">{item.text}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-slate-500 text-xs">© 2026 DentalCare Hospital. All rights reserved.</p>
          <div className="flex gap-4">
            {['Privacy Policy', 'Terms of Service'].map(item => (
              <a key={item} href="#" className="text-slate-500 hover:text-sky-400 text-xs transition">{item}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}