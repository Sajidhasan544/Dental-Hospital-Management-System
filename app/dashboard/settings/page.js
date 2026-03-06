'use client'

import { useEffect, useState } from 'react'

export default function SettingsPage() {
  const [user, setUser] = useState(null)
  const [activeTab, setActiveTab] = useState('profile')
  const [submitting, setSubmitting] = useState(false)
  const [success, setSuccess] = useState('')
  const [error, setError] = useState('')
  const [profileData, setProfileData] = useState({
    name: '', email: '', phone: ''
  })
  const [passwordData, setPasswordData] = useState({
    currentPassword: '', newPassword: '', confirmPassword: ''
  })
  const [clinicData, setClinicData] = useState({
    clinicName: 'DentalCare Hospital',
    address: '',
    phone: '',
    email: '',
    openTime: '09:00',
    closeTime: '18:00',
  })

  useEffect(() => {
    const userData = localStorage.getItem('user')
    if (userData) {
      const u = JSON.parse(userData)
      setUser(u)
      setProfileData({ name: u.name || '', email: u.email || '', phone: u.phone || '' })
    }
  }, [])

  async function handleProfileUpdate(e) {
    e.preventDefault()
    setSubmitting(true)
    setError('')
    setSuccess('')
    await new Promise(r => setTimeout(r, 800))
    const updated = { ...user, ...profileData }
    localStorage.setItem('user', JSON.stringify(updated))
    setUser(updated)
    setSuccess('Profile updated successfully!')
    setSubmitting(false)
  }

  async function handlePasswordUpdate(e) {
    e.preventDefault()
    setError('')
    setSuccess('')
    if (passwordData.newPassword !== passwordData.confirmPassword) {
      setError('Passwords do not match')
      return
    }
    if (passwordData.newPassword.length < 6) {
      setError('Password must be at least 6 characters')
      return
    }
    setSubmitting(true)
    await new Promise(r => setTimeout(r, 800))
    setSuccess('Password updated successfully!')
    setPasswordData({ currentPassword: '', newPassword: '', confirmPassword: '' })
    setSubmitting(false)
  }

  async function handleClinicUpdate(e) {
    e.preventDefault()
    setSubmitting(true)
    setError('')
    setSuccess('')
    await new Promise(r => setTimeout(r, 800))
    setSuccess('Clinic settings updated successfully!')
    setSubmitting(false)
  }

  const tabs = [
    { id: 'profile', label: 'Profile', icon: '👤' },
    { id: 'password', label: 'Password', icon: '🔒' },
    { id: 'clinic', label: 'Clinic Info', icon: '🏥' },
  ]

  return (
    <div className="space-y-6">

      {/* Header */}
      <div>
        <h1 className="text-xl font-bold text-slate-800">Settings</h1>
        <p className="text-sm text-slate-400 mt-0.5">Manage your account and clinic settings</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">

        {/* Sidebar */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-3 space-y-1">
            {tabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => { setActiveTab(tab.id); setSuccess(''); setError('') }}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition ${
                  activeTab === tab.id
                    ? 'bg-sky-50 text-sky-600 border border-sky-100'
                    : 'text-slate-500 hover:bg-slate-50'
                }`}
              >
                <span>{tab.icon}</span>
                <span>{tab.label}</span>
              </button>
            ))}
          </div>

          {/* User Card */}
          {user && (
            <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5 mt-4 text-center">
              <div className="w-16 h-16 bg-sky-500 rounded-2xl flex items-center justify-center mx-auto mb-3 shadow-md shadow-sky-200">
                <span className="text-white font-bold text-2xl">{user.name?.charAt(0).toUpperCase()}</span>
              </div>
              <p className="text-sm font-bold text-slate-700">{user.name}</p>
              <p className="text-xs text-slate-400 mt-0.5">{user.email}</p>
              <span className="inline-block mt-2 text-xs font-semibold bg-sky-50 text-sky-600 px-3 py-1 rounded-full border border-sky-100">
                {user.role}
              </span>
            </div>
          )}
        </div>

        {/* Content */}
        <div className="lg:col-span-3">
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm">

            {/* Alerts */}
            {success && (
              <div className="mx-6 mt-6 bg-green-50 border border-green-100 text-green-600 px-4 py-3 rounded-xl text-sm font-medium flex items-center gap-2">
                <span>✅</span> {success}
              </div>
            )}
            {error && (
              <div className="mx-6 mt-6 bg-red-50 border border-red-100 text-red-500 px-4 py-3 rounded-xl text-sm font-medium flex items-center gap-2">
                <span>⚠️</span> {error}
              </div>
            )}

            {/* Profile Tab */}
            {activeTab === 'profile' && (
              <form onSubmit={handleProfileUpdate} className="p-6 space-y-5">
                <div className="border-b border-slate-100 pb-4">
                  <h2 className="text-base font-bold text-slate-800">Profile Information</h2>
                  <p className="text-xs text-slate-400 mt-0.5">Update your personal details</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-bold text-slate-600 mb-2">Full Name</label>
                    <input type="text" value={profileData.name}
                      onChange={(e) => setProfileData({ ...profileData, name: e.target.value })}
                      className="w-full px-4 py-3 bg-white border-2 border-slate-200 rounded-xl text-sm text-slate-800 font-medium focus:outline-none focus:border-sky-400 transition" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-2">Email Address</label>
                    <input type="email" value={profileData.email}
                      onChange={(e) => setProfileData({ ...profileData, email: e.target.value })}
                      className="w-full px-4 py-3 bg-white border-2 border-slate-200 rounded-xl text-sm text-slate-800 font-medium focus:outline-none focus:border-sky-400 transition" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-2">Phone Number</label>
                    <input type="text" value={profileData.phone}
                      onChange={(e) => setProfileData({ ...profileData, phone: e.target.value })}
                      className="w-full px-4 py-3 bg-white border-2 border-slate-200 rounded-xl text-sm text-slate-800 font-medium focus:outline-none focus:border-sky-400 transition" />
                  </div>
                </div>

                <button type="submit" disabled={submitting}
                  className="bg-sky-500 hover:bg-sky-600 text-white text-sm font-bold px-6 py-3 rounded-xl transition shadow-sm shadow-sky-200 disabled:opacity-60">
                  {submitting ? 'Saving...' : 'Save Changes'}
                </button>
              </form>
            )}

            {/* Password Tab */}
            {activeTab === 'password' && (
              <form onSubmit={handlePasswordUpdate} className="p-6 space-y-5">
                <div className="border-b border-slate-100 pb-4">
                  <h2 className="text-base font-bold text-slate-800">Change Password</h2>
                  <p className="text-xs text-slate-400 mt-0.5">Keep your account secure</p>
                </div>

                <div className="space-y-4 max-w-md">
                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-2">Current Password</label>
                    <input type="password" value={passwordData.currentPassword}
                      onChange={(e) => setPasswordData({ ...passwordData, currentPassword: e.target.value })}
                      className="w-full px-4 py-3 bg-white border-2 border-slate-200 rounded-xl text-sm text-slate-800 font-medium focus:outline-none focus:border-sky-400 transition"
                      placeholder="Enter current password" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-2">New Password</label>
                    <input type="password" value={passwordData.newPassword}
                      onChange={(e) => setPasswordData({ ...passwordData, newPassword: e.target.value })}
                      className="w-full px-4 py-3 bg-white border-2 border-slate-200 rounded-xl text-sm text-slate-800 font-medium focus:outline-none focus:border-sky-400 transition"
                      placeholder="Enter new password" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-2">Confirm New Password</label>
                    <input type="password" value={passwordData.confirmPassword}
                      onChange={(e) => setPasswordData({ ...passwordData, confirmPassword: e.target.value })}
                      className="w-full px-4 py-3 bg-white border-2 border-slate-200 rounded-xl text-sm text-slate-800 font-medium focus:outline-none focus:border-sky-400 transition"
                      placeholder="Confirm new password" />
                  </div>
                </div>

                <button type="submit" disabled={submitting}
                  className="bg-sky-500 hover:bg-sky-600 text-white text-sm font-bold px-6 py-3 rounded-xl transition shadow-sm shadow-sky-200 disabled:opacity-60">
                  {submitting ? 'Updating...' : 'Update Password'}
                </button>
              </form>
            )}

            {/* Clinic Tab */}
            {activeTab === 'clinic' && (
              <form onSubmit={handleClinicUpdate} className="p-6 space-y-5">
                <div className="border-b border-slate-100 pb-4">
                  <h2 className="text-base font-bold text-slate-800">Clinic Information</h2>
                  <p className="text-xs text-slate-400 mt-0.5">Update your clinic details</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-bold text-slate-600 mb-2">Clinic Name</label>
                    <input type="text" value={clinicData.clinicName}
                      onChange={(e) => setClinicData({ ...clinicData, clinicName: e.target.value })}
                      className="w-full px-4 py-3 bg-white border-2 border-slate-200 rounded-xl text-sm text-slate-800 font-medium focus:outline-none focus:border-sky-400 transition" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-2">Clinic Phone</label>
                    <input type="text" value={clinicData.phone}
                      onChange={(e) => setClinicData({ ...clinicData, phone: e.target.value })}
                      className="w-full px-4 py-3 bg-white border-2 border-slate-200 rounded-xl text-sm text-slate-800 font-medium placeholder-slate-300 focus:outline-none focus:border-sky-400 transition"
                      placeholder="Clinic phone number" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-2">Clinic Email</label>
                    <input type="email" value={clinicData.email}
                      onChange={(e) => setClinicData({ ...clinicData, email: e.target.value })}
                      className="w-full px-4 py-3 bg-white border-2 border-slate-200 rounded-xl text-sm text-slate-800 font-medium placeholder-slate-300 focus:outline-none focus:border-sky-400 transition"
                      placeholder="Clinic email" />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-bold text-slate-600 mb-2">Address</label>
                    <input type="text" value={clinicData.address}
                      onChange={(e) => setClinicData({ ...clinicData, address: e.target.value })}
                      className="w-full px-4 py-3 bg-white border-2 border-slate-200 rounded-xl text-sm text-slate-800 font-medium placeholder-slate-300 focus:outline-none focus:border-sky-400 transition"
                      placeholder="Clinic address" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-2">Opening Time</label>
                    <input type="time" value={clinicData.openTime}
                      onChange={(e) => setClinicData({ ...clinicData, openTime: e.target.value })}
                      className="w-full px-4 py-3 bg-white border-2 border-slate-200 rounded-xl text-sm text-slate-800 font-medium focus:outline-none focus:border-sky-400 transition" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-2">Closing Time</label>
                    <input type="time" value={clinicData.closeTime}
                      onChange={(e) => setClinicData({ ...clinicData, closeTime: e.target.value })}
                      className="w-full px-4 py-3 bg-white border-2 border-slate-200 rounded-xl text-sm text-slate-800 font-medium focus:outline-none focus:border-sky-400 transition" />
                  </div>
                </div>

                <button type="submit" disabled={submitting}
                  className="bg-sky-500 hover:bg-sky-600 text-white text-sm font-bold px-6 py-3 rounded-xl transition shadow-sm shadow-sky-200 disabled:opacity-60">
                  {submitting ? 'Saving...' : 'Save Changes'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}