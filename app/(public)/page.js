import Link from 'next/link'

const services = [
  { icon: '🦷', title: 'General Dentistry', desc: 'Routine checkups, cleanings, and preventive care for the whole family.' },
  { icon: '😁', title: 'Teeth Whitening', desc: 'Professional whitening treatments for a brighter, confident smile.' },
  { icon: '🔧', title: 'Dental Implants', desc: 'Permanent tooth replacement solutions that look and feel natural.' },
  { icon: '📐', title: 'Orthodontics', desc: 'Braces and aligners to straighten teeth and correct bite issues.' },
  { icon: '💉', title: 'Root Canal', desc: 'Pain-free root canal treatments to save your natural teeth.' },
  { icon: '👶', title: 'Pediatric Dentistry', desc: 'Gentle and friendly dental care specially designed for children.' },
]

const whyUs = [
  { icon: '👨‍⚕️', title: 'Expert Doctors', desc: 'Our team of specialized dentists with years of experience.' },
  { icon: '🏥', title: 'Modern Equipment', desc: 'State-of-the-art dental technology for precise treatments.' },
  { icon: '💰', title: 'Affordable Prices', desc: 'Quality dental care at prices that fit your budget.' },
  { icon: '🕐', title: 'Flexible Hours', desc: 'Open 6 days a week with emergency services available 24/7.' },
]

const stats = [
  { value: '5000+', label: 'Happy Patients' },
  { value: '15+', label: 'Expert Doctors' },
  { value: '10+', label: 'Years Experience' },
  { value: '24/7', label: 'Emergency Care' },
]

const testimonials = [
  { name: 'Rahim Uddin', text: 'Excellent service! The doctors are very professional and caring. Highly recommended!', rating: 5 },
  { name: 'Fatema Begum', text: 'I was very nervous about my root canal but the team made me feel so comfortable. Thank you!', rating: 5 },
  { name: 'Karim Hossain', text: 'Best dental clinic in Dhaka. Clean, modern and the staff is very friendly.', rating: 5 },
]

export default function HomePage() {
  return (
    <div>

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-sky-50 via-white to-blue-50 py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="inline-block bg-sky-100 text-sky-600 text-xs font-bold px-4 py-2 rounded-full mb-4">
                🏆 #1 Dental Clinic in Dhaka
              </span>
              <h1 className="text-4xl lg:text-5xl font-bold text-slate-800 leading-tight mb-6">
                Your Perfect Smile
                <span className="text-sky-500"> Starts Here</span>
              </h1>
              <p className="text-slate-500 text-lg leading-relaxed mb-8">
                Experience world-class dental care with our team of expert dentists. We provide gentle, affordable, and comprehensive dental treatments for the whole family.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <a href="/register" className="bg-sky-500 hover:bg-sky-600 text-white font-bold px-8 py-4 rounded-2xl transition shadow-lg shadow-sky-200 text-center">
                  Book Appointment 📅
                </a>
                <a href="/doctors" className="bg-white hover:bg-sky-50 text-slate-700 font-bold px-8 py-4 rounded-2xl transition border-2 border-slate-200 hover:border-sky-200 text-center">
                  Meet Our Doctors 👨‍⚕️
                </a>
              </div>
            </div>

            {/* Hero Card */}
            <div className="hidden lg:block">
              <div className="bg-white rounded-3xl shadow-2xl shadow-sky-100 p-8 border border-sky-50">
                <div className="text-center mb-6">
                  <div className="w-24 h-24 bg-gradient-to-br from-sky-400 to-blue-600 rounded-3xl flex items-center justify-center mx-auto mb-4 shadow-lg shadow-sky-200">
                    <span className="text-5xl">🦷</span>
                  </div>
                  <h2 className="text-xl font-bold text-slate-800">DentalCare Hospital</h2>
                  <p className="text-slate-400 text-sm mt-1">Professional Dental Services</p>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  {stats.map((stat, i) => (
                    <div key={i} className="bg-sky-50 rounded-2xl p-4 text-center border border-sky-100">
                      <p className="text-2xl font-bold text-sky-600">{stat.value}</p>
                      <p className="text-xs text-slate-500 font-medium mt-1">{stat.label}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="bg-sky-500 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat, i) => (
              <div key={i} className="text-center text-white">
                <p className="text-3xl font-bold">{stat.value}</p>
                <p className="text-sky-100 text-sm font-medium mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="inline-block bg-sky-100 text-sky-600 text-xs font-bold px-4 py-2 rounded-full mb-3">Our Services</span>
            <h2 className="text-3xl font-bold text-slate-800">Comprehensive Dental Care</h2>
            <p className="text-slate-400 mt-3 max-w-xl mx-auto">We offer a wide range of dental services to keep your smile healthy and beautiful.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, i) => (
              <div key={i} className="bg-slate-50 hover:bg-sky-50 rounded-2xl p-6 border border-transparent hover:border-sky-100 transition group">
                <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-2xl shadow-sm mb-4 group-hover:shadow-md transition">
                  {service.icon}
                </div>
                <h3 className="font-bold text-slate-800 mb-2">{service.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{service.desc}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-8">
            <a href="/services" className="inline-block bg-sky-500 hover:bg-sky-600 text-white font-bold px-8 py-3 rounded-2xl transition shadow-sm shadow-sky-200">
              View All Services →
            </a>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 bg-gradient-to-br from-sky-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="inline-block bg-sky-100 text-sky-600 text-xs font-bold px-4 py-2 rounded-full mb-3">Why Choose Us</span>
            <h2 className="text-3xl font-bold text-slate-800">Why Patients Love Us</h2>
            <p className="text-slate-400 mt-3 max-w-xl mx-auto">We are committed to providing the highest quality dental care in a comfortable environment.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {whyUs.map((item, i) => (
              <div key={i} className="bg-white rounded-2xl p-6 text-center border border-sky-100 shadow-sm hover:shadow-md transition">
                <div className="w-14 h-14 bg-sky-50 rounded-2xl flex items-center justify-center text-3xl mx-auto mb-4">
                  {item.icon}
                </div>
                <h3 className="font-bold text-slate-800 mb-2">{item.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="inline-block bg-sky-100 text-sky-600 text-xs font-bold px-4 py-2 rounded-full mb-3">Testimonials</span>
            <h2 className="text-3xl font-bold text-slate-800">What Our Patients Say</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <div key={i} className="bg-slate-50 rounded-2xl p-6 border border-slate-100">
                <div className="flex gap-1 mb-3">
                  {[...Array(t.rating)].map((_, j) => (
                    <span key={j} className="text-yellow-400">⭐</span>
                  ))}
                </div>
                <p className="text-slate-600 text-sm leading-relaxed mb-4">"{t.text}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 bg-sky-100 rounded-xl flex items-center justify-center">
                    <span className="text-sky-600 font-bold text-sm">{t.name.charAt(0)}</span>
                  </div>
                  <p className="text-sm font-bold text-slate-700">{t.name}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-sky-500 to-blue-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Ready for a Healthier Smile?</h2>
          <p className="text-sky-100 mb-8 max-w-xl mx-auto">Book your appointment today and take the first step towards better dental health.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="/register" className="bg-white hover:bg-sky-50 text-sky-600 font-bold px-8 py-4 rounded-2xl transition shadow-lg text-center">
              Book Appointment 📅
            </a>
            <a href="/contact" className="bg-sky-400 hover:bg-sky-300 text-white font-bold px-8 py-4 rounded-2xl transition border-2 border-sky-300 text-center">
              Contact Us 📞
            </a>
          </div>
        </div>
      </section>

    </div>
  )
}