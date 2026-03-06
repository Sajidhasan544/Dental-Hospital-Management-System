'use client'

import { useEffect, useState } from 'react'

const paymentStatusColors = {
  PAID: 'bg-green-50 text-green-600 border-green-100',
  PENDING: 'bg-yellow-50 text-yellow-600 border-yellow-100',
  PARTIAL: 'bg-blue-50 text-blue-600 border-blue-100',
}

export default function EarningsPage() {
  const [transactions, setTransactions] = useState([])
  const [totalEarning, setTotalEarning] = useState(0)
  const [totalDue, setTotalDue] = useState(0)
  const [loading, setLoading] = useState(true)
  const [period, setPeriod] = useState('all')
  const [search, setSearch] = useState('')

  useEffect(() => { fetchEarnings() }, [period])

  async function fetchEarnings() {
    setLoading(true)
    try {
      const res = await fetch('/api/earnings?period=' + period)
      const data = await res.json()
      if (data.success) {
        setTransactions(data.transactions)
        setTotalEarning(data.totalEarning)
        setTotalDue(data.totalDue)
      }
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  const filtered = transactions.filter(t =>
    t.patientId?.userId?.name?.toLowerCase().includes(search.toLowerCase()) ||
    t.patientId?.userId?.phone?.includes(search)
  )

  return (
    <div className="space-y-6">

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-slate-800">Earnings</h1>
          <p className="text-sm text-slate-400 mt-0.5">Track all transactions and revenue</p>
        </div>
        <div className="flex gap-2">
          {['today', 'week', 'month', 'all'].map(p => (
            <button
              key={p}
              onClick={() => setPeriod(p)}
              className={`px-4 py-2 rounded-xl text-xs font-bold capitalize transition ${
                period === p
                  ? 'bg-sky-500 text-white shadow-sm shadow-sky-200'
                  : 'bg-white text-slate-500 border border-slate-200 hover:bg-sky-50 hover:text-sky-600'
              }`}
            >
              {p === 'all' ? 'All Time' : p}
            </button>
          ))}
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {[
          { label: 'Total Earning', value: '৳' + totalEarning.toLocaleString(), icon: '💰', color: 'text-green-600', bg: 'bg-green-50', sub: 'Total revenue' },
          { label: 'Total Due', value: '৳' + totalDue.toLocaleString(), icon: '⏳', color: 'text-red-500', bg: 'bg-red-50', sub: 'Pending payments' },
          { label: 'Transactions', value: transactions.length, icon: '📋', color: 'text-sky-600', bg: 'bg-sky-50', sub: 'Total records' },
        ].map((stat, i) => (
          <div key={i} className={stat.bg + ' rounded-2xl p-5 border border-white shadow-sm'}>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-2xl shadow-sm">
                {stat.icon}
              </div>
              <div>
                <p className={'text-2xl font-bold ' + stat.color}>{stat.value}</p>
                <p className="text-sm font-semibold text-slate-600">{stat.label}</p>
                <p className="text-xs text-slate-400">{stat.sub}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
        <div className="p-5 border-b border-slate-100 flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-sm">🔍</span>
            <input
              type="text"
              placeholder="Search by patient name or phone..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-700 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-400 focus:border-transparent transition"
            />
          </div>
          <span className="text-xs text-slate-400 font-medium self-center">{filtered.length} results</span>
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-16">
            <div className="w-8 h-8 border-4 border-sky-500 border-t-transparent rounded-full animate-spin"></div>
          </div>
        ) : filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <div className="w-14 h-14 bg-slate-50 rounded-2xl flex items-center justify-center text-3xl mb-3">💰</div>
            <p className="text-sm font-semibold text-slate-500">No transactions found</p>
            <p className="text-xs text-slate-400 mt-1">Complete a session to see earnings</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-100">
                  <th className="text-left text-xs font-semibold text-slate-400 uppercase tracking-wider px-5 py-3">#</th>
                  <th className="text-left text-xs font-semibold text-slate-400 uppercase tracking-wider px-5 py-3">Patient</th>
                  <th className="text-left text-xs font-semibold text-slate-400 uppercase tracking-wider px-5 py-3">Treatments</th>
                  <th className="text-left text-xs font-semibold text-slate-400 uppercase tracking-wider px-5 py-3">Amount</th>
                  <th className="text-left text-xs font-semibold text-slate-400 uppercase tracking-wider px-5 py-3">Paid</th>
                  <th className="text-left text-xs font-semibold text-slate-400 uppercase tracking-wider px-5 py-3">Due</th>
                  <th className="text-left text-xs font-semibold text-slate-400 uppercase tracking-wider px-5 py-3">Status</th>
                  <th className="text-left text-xs font-semibold text-slate-400 uppercase tracking-wider px-5 py-3">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {filtered.map((t, i) => (
                  <tr key={t._id} className="hover:bg-slate-50 transition">
                    <td className="px-5 py-4 text-sm text-slate-400 font-medium">{i + 1}</td>
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-xl bg-sky-100 flex items-center justify-center">
                          <span className="text-sky-600 font-bold text-sm">
                            {t.patientId?.userId?.name?.charAt(0).toUpperCase()}
                          </span>
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-slate-700">{t.patientId?.userId?.name}</p>
                          <p className="text-xs text-slate-400">{t.patientId?.userId?.phone}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-4">
                      <div className="space-y-0.5">
                        {t.sessionId?.treatments?.map((tr, j) => (
                          <p key={j} className="text-xs text-slate-500">{tr.name} x{tr.quantity}</p>
                        ))}
                      </div>
                    </td>
                    <td className="px-5 py-4 text-sm font-bold text-slate-700">৳{t.amount}</td>
                    <td className="px-5 py-4 text-sm font-bold text-green-600">৳{t.paidAmount}</td>
                    <td className="px-5 py-4 text-sm font-bold text-red-500">৳{t.dueAmount}</td>
                    <td className="px-5 py-4">
                      <span className={'text-xs font-semibold px-2.5 py-1 rounded-lg border ' + (paymentStatusColors[t.paymentStatus] || '')}>
                        {t.paymentStatus}
                      </span>
                    </td>
                    <td className="px-5 py-4 text-sm text-slate-400">
                      {new Date(t.createdAt).toLocaleDateString('en-US', { day: 'numeric', month: 'short', year: 'numeric' })}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}