'use client'

import { useEffect, useState } from 'react'

const statusColors = {
  PAID: 'bg-green-50 text-green-600 border-green-100',
  PENDING: 'bg-yellow-50 text-yellow-600 border-yellow-100',
  PARTIAL: 'bg-blue-50 text-blue-600 border-blue-100',
}

export default function PatientBillsPage() {
  const [transactions, setTransactions] = useState([])
  const [totalPaid, setTotalPaid] = useState(0)
  const [totalDue, setTotalDue] = useState(0)
  const [loading, setLoading] = useState(true)
  const [user, setUser] = useState(null)

  useEffect(() => {
    const userData = localStorage.getItem('user')
    if (userData) {
      const u = JSON.parse(userData)
      setUser(u)
      fetchBills(u._id)
    }
  }, [])

  async function fetchBills(userId) {
    try {
      const res = await fetch('/api/patient/bills', { headers: { userId } })
      const data = await res.json()
      if (data.success) {
        setTransactions(data.transactions)
        setTotalPaid(data.totalPaid)
        setTotalDue(data.totalDue)
      }
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="space-y-6">

      {/* Header */}
      <div>
        <h1 className="text-xl font-bold text-slate-800">My Bills</h1>
        <p className="text-sm text-slate-400 mt-0.5">View your payment history and due amounts</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-green-50 rounded-2xl p-5 border border-white shadow-sm">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-green-100 rounded-2xl flex items-center justify-center text-2xl">💰</div>
            <div>
              <p className="text-2xl font-bold text-green-600">৳{totalPaid.toLocaleString()}</p>
              <p className="text-xs text-slate-400 font-medium mt-0.5">Total Paid</p>
            </div>
          </div>
        </div>
        <div className="bg-red-50 rounded-2xl p-5 border border-white shadow-sm">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-red-100 rounded-2xl flex items-center justify-center text-2xl">⚠️</div>
            <div>
              <p className="text-2xl font-bold text-red-500">৳{totalDue.toLocaleString()}</p>
              <p className="text-xs text-slate-400 font-medium mt-0.5">Total Due</p>
            </div>
          </div>
        </div>
        <div className="bg-sky-50 rounded-2xl p-5 border border-white shadow-sm">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-sky-100 rounded-2xl flex items-center justify-center text-2xl">🧾</div>
            <div>
              <p className="text-2xl font-bold text-sky-600">{transactions.length}</p>
              <p className="text-xs text-slate-400 font-medium mt-0.5">Transactions</p>
            </div>
          </div>
        </div>
      </div>

      {/* Due Alert */}
      {totalDue > 0 && (
        <div className="bg-red-50 border border-red-100 rounded-2xl p-4 flex items-center gap-3">
          <span className="text-2xl">⚠️</span>
          <div>
            <p className="text-sm font-bold text-red-600">You have ৳{totalDue.toLocaleString()} due!</p>
            <p className="text-xs text-red-400 mt-0.5">Please contact us to clear your dues.</p>
          </div>
        </div>
      )}

      {/* Transactions */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
        <div className="p-5 border-b border-slate-100">
          <h2 className="text-base font-bold text-slate-700">Transaction History</h2>
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-16">
            <div className="w-8 h-8 border-4 border-sky-500 border-t-transparent rounded-full animate-spin"></div>
          </div>
        ) : transactions.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <span className="text-5xl mb-3">🧾</span>
            <p className="text-sm font-semibold text-slate-500">No transactions yet</p>
            <p className="text-xs text-slate-400 mt-1">Your payment history will appear here</p>
          </div>
        ) : (
          <div className="divide-y divide-slate-50">
            {transactions.map((t, i) => (
              <div key={t._id} className="p-5 hover:bg-slate-50 transition">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-sky-50 rounded-2xl flex items-center justify-center text-xl flex-shrink-0">
                      🧾
                    </div>
                    <div>
                      <p className="text-sm font-bold text-slate-800">
                        {t.sessionId?.appointmentId?.doctorId?.userId?.name || 'Treatment'}
                      </p>
                      <p className="text-xs text-slate-400 mt-0.5">
                        {new Date(t.createdAt).toLocaleDateString('en-BD', { day: 'numeric', month: 'short', year: 'numeric' })}
                      </p>
                      <p className="text-xs text-slate-400 mt-0.5">
                        Payment: <span className="font-semibold">{t.paymentMethod}</span>
                      </p>
                    </div>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <p className="text-base font-bold text-slate-800">৳{t.amount.toLocaleString()}</p>
                    <p className="text-xs text-green-600 font-semibold">Paid: ৳{t.paidAmount.toLocaleString()}</p>
                    {t.dueAmount > 0 && (
                      <p className="text-xs text-red-500 font-semibold">Due: ৳{t.dueAmount.toLocaleString()}</p>
                    )}
                    <span className={'text-xs font-semibold px-2.5 py-1 rounded-lg border mt-1 inline-block ' + (statusColors[t.paymentStatus] || '')}>
                      {t.paymentStatus}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}