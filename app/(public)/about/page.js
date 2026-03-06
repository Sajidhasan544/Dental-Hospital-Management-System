const team = [
  { name: 'Dr. Rahman', role: 'Chief Dental Officer', icon: '👨‍⚕️' },
  { name: 'Dr. Fatema', role: 'Senior Orthodontist', icon: '👩‍⚕️' },
  { name: 'Dr. Karim', role: 'Oral Surgeon', icon: '👨‍⚕️' },
  { name: 'Dr. Nadia', role: 'Pediatric Dentist', icon: '👩‍⚕️' },
]

const milestones = [
  { year: '2014', title: 'Founded', desc: 'DentalCare Hospital was established with a vision to provide world-class dental care.' },
  { year: '2016', title: 'Expanded', desc: 'Opened our second branch and added 10 new specialist doctors to our team.' },
  { year: '2019', title: 'Award', desc: 'Received the Best Dental Clinic Award in Dhaka for excellence in patient care.' },
  { year: '2024', title: 'Digital', desc: 'Launched our digital patient management system for better service delivery.' },
]

const values = [
  { icon: '❤️', title: 'Patient First', desc: 'Every decision we make is centered around our patients wellbeing and comfort.' },
  { icon: '🏆', title: 'Excellence', desc: 'We strive for excellence in every treatment and patient interaction.' },
  { icon: '🤝', title: 'Integrity', desc: 'We maintain the highest standards of honesty and transparency.' },
  { icon: '🔬', title: 'Innovation', desc: 'We embrace the latest dental technologies for better outcomes.' },
]

export default function AboutPage() {
  return (
    <div>

      {/* Hero */}
      <section className="bg-gradient-to-br from-sky-50 to-blue-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="inline-block bg-sky-100 text-sky-600 text-xs font-bold px-4 py-2 rounded-full mb-4">About Us</span>
              <h1 className="text-4xl font-bold text-slate-800 mb-6">
                Caring for Your Smile
                <span className="text-sky-500"> Since 2014</span>
              </h1>
              <p className="text-slate-500 text-lg leading-relaxed mb-6">
                DentalCare Hospital has been providing exceptional dental care to thousands of patients across Dhaka. Our mission is to make quality dental care accessible, affordable, and comfortable for everyone.
              </p>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { value: '5000+', label: 'Happy Patients' },
                  { value: '15+', label: 'Expert Doctors' },
                  { value: '10+', label: 'Years Experience' },
                  { value: '24/7', label: 'Emergency Care' },
                ].map((stat, i) => (
                  <div key={i} className="bg-white rounded-2xl p-4 border border-sky-100 shadow-sm text-center">
                    <p className="text-2xl font-bold text-sky-600">{stat.value}</p>
                    <p className="text-xs text-slate-500 font-medium mt-1">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="hidden lg:block">
              <div className="bg-white rounded-3xl shadow-xl shadow-sky-100 p-8 border border-sky-50 text-center">
                <div className="w-32 h-32 bg-gradient-to-br from-sky-400 to-blue-600 rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-lg shadow-sky-200">
                  <span className="text-6xl">🦷</span>
                </div>
                <h2 className="text-xl font-bold text-slate-800 mb-2">DentalCare Hospital</h2>
                <p className="text-slate-400 text-sm mb-4">Your trusted dental health partner</p>
                <div className="bg-sky-50 rounded-2xl p-4 border border-sky-100">
                  <p className="text-sky-600 text-sm font-semibold">"Your smile is our greatest reward"</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="bg-sky-50 rounded-3xl p-8 border border-sky-100">
              <div className="w-12 h-12 bg-sky-500 rounded-2xl flex items-center justify-center text-2xl mb-4 shadow-sm shadow-sky-200">
                🎯
              </div>
              <h2 className="text-xl font-bold text-slate-800 mb-3">Our Mission</h2>
              <p className="text-slate-500 leading-relaxed">
                To provide comprehensive, affordable, and high-quality dental care to every patient while ensuring a comfortable and stress-free experience through the use of modern technology and compassionate care.
              </p>
            </div>
            <div className="bg-blue-50 rounded-3xl p-8 border border-blue-100">
              <div className="w-12 h-12 bg-blue-500 rounded-2xl flex items-center justify-center text-2xl mb-4 shadow-sm shadow-blue-200">
                👁️
              </div>
              <h2 className="text-xl font-bold text-slate-800 mb-3">Our Vision</h2>
              <p className="text-slate-500 leading-relaxed">
                To be the most trusted and preferred dental healthcare provider in Bangladesh, known for clinical excellence, patient satisfaction, and innovation in dental care delivery.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="inline-block bg-sky-100 text-sky-600 text-xs font-bold px-4 py-2 rounded-full mb-3">Our Values</span>
            <h2 className="text-3xl font-bold text-slate-800">What We Stand For</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, i) => (
              <div key={i} className="bg-white rounded-2xl p-6 text-center border border-slate-100 shadow-sm hover:shadow-md transition">
                <div className="w-14 h-14 bg-sky-50 rounded-2xl flex items-center justify-center text-3xl mx-auto mb-4">
                  {value.icon}
                </div>
                <h3 className="font-bold text-slate-800 mb-2">{value.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="inline-block bg-sky-100 text-sky-600 text-xs font-bold px-4 py-2 rounded-full mb-3">Our Journey</span>
            <h2 className="text-3xl font-bold text-slate-800">Milestones</h2>
          </div>
          <div className="space-y-6">
            {milestones.map((m, i) => (
              <div key={i} className="flex gap-6 items-start">
                <div className="flex-shrink-0 w-16 h-16 bg-sky-500 rounded-2xl flex items-center justify-center shadow-md shadow-sky-200">
                  <span className="text-white font-bold text-sm">{m.year}</span>
                </div>
                <div className="bg-slate-50 rounded-2xl p-5 flex-1 border border-slate-100">
                  <h3 className="font-bold text-slate-800 mb-1">{m.title}</h3>
                  <p className="text-slate-400 text-sm leading-relaxed">{m.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-gradient-to-r from-sky-500 to-blue-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Join Our Family of Happy Patients</h2>
          <p className="text-sky-100 mb-8 max-w-xl mx-auto">Experience the DentalCare difference today.</p>
          <a href="/register" className="inline-block bg-white hover:bg-sky-50 text-sky-600 font-bold px-8 py-4 rounded-2xl transition shadow-lg">
            Book Your First Appointment 📅
          </a>
        </div>
      </section>

    </div>
  )
}