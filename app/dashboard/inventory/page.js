'use client'

import { useEffect, useState } from 'react'

const categories = ['PPE', 'Instruments', 'Medicines', 'Consumables', 'Equipment', 'Other']
const units = ['pieces', 'boxes', 'bottles', 'packets', 'kg', 'litre']

export default function InventoryPage() {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [filterCategory, setFilterCategory] = useState('ALL')
  const [showModal, setShowModal] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')
  const [formData, setFormData] = useState({
    name: '', category: '', quantity: '', unit: '',
    minStock: '', purchasePrice: '', expiryDate: '', supplier: ''
  })

  useEffect(() => { fetchItems() }, [])

  async function fetchItems() {
    try {
      const res = await fetch('/api/inventory')
      const data = await res.json()
      if (data.success) setItems(data.items)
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
      const res = await fetch('/api/inventory', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })
      const data = await res.json()
      if (data.success) {
        setItems([data.item, ...items])
        setShowModal(false)
        setFormData({ name: '', category: '', quantity: '', unit: '', minStock: '', purchasePrice: '', expiryDate: '', supplier: '' })
      } else {
        setError(data.error)
      }
    } catch (err) {
      setError('Something went wrong')
    } finally {
      setSubmitting(false)
    }
  }

  const filtered = items.filter(item => {
    const matchSearch = item.name?.toLowerCase().includes(search.toLowerCase()) ||
      item.supplier?.toLowerCase().includes(search.toLowerCase())
    const matchCategory = filterCategory === 'ALL' || item.category === filterCategory
    return matchSearch && matchCategory
  })

  const lowStock = items.filter(i => i.quantity <= i.minStock).length

  return (
    <div className="space-y-6">

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-slate-800">Inventory</h1>
          <p className="text-sm text-slate-400 mt-0.5">Manage clinic supplies and stock</p>
        </div>
        <button
          onClick={() => { setError(''); setShowModal(true) }}
          className="flex items-center gap-2 bg-sky-500 hover:bg-sky-600 text-white text-sm font-semibold px-5 py-2.5 rounded-xl transition shadow-sm shadow-sky-200"
        >
          <span>+</span> Add Item
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: 'Total Items', value: items.length, icon: '📦', color: 'text-sky-600', bg: 'bg-sky-50' },
          { label: 'Low Stock', value: lowStock, icon: '⚠️', color: 'text-red-500', bg: 'bg-red-50' },
          { label: 'Categories', value: [...new Set(items.map(i => i.category))].length, icon: '🗂️', color: 'text-blue-600', bg: 'bg-blue-50' },
          { label: 'Total Value', value: '৳' + items.reduce((sum, i) => sum + (i.quantity * i.purchasePrice), 0).toLocaleString(), icon: '💰', color: 'text-green-600', bg: 'bg-green-50' },
        ].map((stat, i) => (
          <div key={i} className={stat.bg + ' rounded-2xl p-4 border border-white shadow-sm'}>
            <div className="flex items-center gap-3">
              <span className="text-2xl">{stat.icon}</span>
              <div>
                <p className={'text-xl font-bold ' + stat.color}>{stat.value}</p>
                <p className="text-xs text-slate-400 font-medium">{stat.label}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Low Stock Alert */}
      {lowStock > 0 && (
        <div className="bg-red-50 border border-red-100 rounded-2xl p-4 flex items-center gap-3">
          <span className="text-2xl">⚠️</span>
          <div>
            <p className="text-sm font-bold text-red-600">{lowStock} item(s) are running low on stock!</p>
            <p className="text-xs text-red-400 mt-0.5">Please restock these items soon.</p>
          </div>
        </div>
      )}

      {/* Table */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
        <div className="p-5 border-b border-slate-100 flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-sm">🔍</span>
            <input
              type="text"
              placeholder="Search by name or supplier..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-700 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-400 focus:border-transparent transition"
            />
          </div>
          <select
            value={filterCategory}
            onChange={(e) => setFilterCategory(e.target.value)}
            className="px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-sky-400 transition"
          >
            <option value="ALL">All Categories</option>
            {categories.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-16">
            <div className="w-8 h-8 border-4 border-sky-500 border-t-transparent rounded-full animate-spin"></div>
          </div>
        ) : filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <div className="w-14 h-14 bg-slate-50 rounded-2xl flex items-center justify-center text-3xl mb-3">📦</div>
            <p className="text-sm font-semibold text-slate-500">No items found</p>
            <p className="text-xs text-slate-400 mt-1">Add inventory items to get started</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-100">
                  <th className="text-left text-xs font-semibold text-slate-400 uppercase tracking-wider px-5 py-3">#</th>
                  <th className="text-left text-xs font-semibold text-slate-400 uppercase tracking-wider px-5 py-3">Item</th>
                  <th className="text-left text-xs font-semibold text-slate-400 uppercase tracking-wider px-5 py-3">Category</th>
                  <th className="text-left text-xs font-semibold text-slate-400 uppercase tracking-wider px-5 py-3">Stock</th>
                  <th className="text-left text-xs font-semibold text-slate-400 uppercase tracking-wider px-5 py-3">Min Stock</th>
                  <th className="text-left text-xs font-semibold text-slate-400 uppercase tracking-wider px-5 py-3">Price</th>
                  <th className="text-left text-xs font-semibold text-slate-400 uppercase tracking-wider px-5 py-3">Supplier</th>
                  <th className="text-left text-xs font-semibold text-slate-400 uppercase tracking-wider px-5 py-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {filtered.map((item, i) => {
                  const isLow = item.quantity <= item.minStock
                  return (
                    <tr key={item._id} className="hover:bg-slate-50 transition">
                      <td className="px-5 py-4 text-sm text-slate-400 font-medium">{i + 1}</td>
                      <td className="px-5 py-4">
                        <p className="text-sm font-semibold text-slate-700">{item.name}</p>
                        {item.expiryDate && (
                          <p className="text-xs text-slate-400">Exp: {new Date(item.expiryDate).toLocaleDateString()}</p>
                        )}
                      </td>
                      <td className="px-5 py-4">
                        <span className="text-xs font-semibold bg-sky-50 text-sky-600 px-2.5 py-1 rounded-lg border border-sky-100">
                          {item.category}
                        </span>
                      </td>
                      <td className="px-5 py-4">
                        <span className={'text-sm font-bold ' + (isLow ? 'text-red-500' : 'text-slate-700')}>
                          {item.quantity} {item.unit}
                        </span>
                      </td>
                      <td className="px-5 py-4 text-sm text-slate-500">{item.minStock} {item.unit}</td>
                      <td className="px-5 py-4 text-sm font-semibold text-slate-700">৳{item.purchasePrice}</td>
                      <td className="px-5 py-4 text-sm text-slate-500">{item.supplier || '—'}</td>
                      <td className="px-5 py-4">
                        <span className={isLow
                          ? 'text-xs font-semibold bg-red-50 text-red-500 px-2.5 py-1 rounded-lg border border-red-100'
                          : 'text-xs font-semibold bg-green-50 text-green-500 px-2.5 py-1 rounded-lg border border-green-100'
                        }>
                          {isLow ? '⚠ Low Stock' : '● In Stock'}
                        </span>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between p-6 border-b border-slate-100">
              <div>
                <h2 className="text-lg font-bold text-slate-800">Add Inventory Item</h2>
                <p className="text-xs text-slate-400 mt-0.5">Add new item to inventory</p>
              </div>
              <button onClick={() => setShowModal(false)} className="w-8 h-8 flex items-center justify-center rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-500 transition">✕</button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              {error && <div className="bg-red-50 border border-red-100 text-red-500 px-4 py-3 rounded-xl text-sm font-medium">⚠️ {error}</div>}

              <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2">
                  <label className="block text-xs font-bold text-slate-600 mb-2">Item Name *</label>
                  <input type="text" required value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 bg-white border-2 border-slate-200 rounded-xl text-sm text-slate-800 font-medium placeholder-slate-300 focus:outline-none focus:border-sky-400 transition"
                    placeholder="e.g. Dental Gloves" />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-2">Category *</label>
                  <select required value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="w-full px-4 py-3 bg-white border-2 border-slate-200 rounded-xl text-sm text-slate-800 font-medium focus:outline-none focus:border-sky-400 transition">
                    <option value="">Select category</option>
                    {categories.map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-2">Unit *</label>
                  <select required value={formData.unit}
                    onChange={(e) => setFormData({ ...formData, unit: e.target.value })}
                    className="w-full px-4 py-3 bg-white border-2 border-slate-200 rounded-xl text-sm text-slate-800 font-medium focus:outline-none focus:border-sky-400 transition">
                    <option value="">Select unit</option>
                    {units.map(u => <option key={u} value={u}>{u}</option>)}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-2">Quantity *</label>
                  <input type="number" required value={formData.quantity}
                    onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                    className="w-full px-4 py-3 bg-white border-2 border-slate-200 rounded-xl text-sm text-slate-800 font-medium placeholder-slate-300 focus:outline-none focus:border-sky-400 transition"
                    placeholder="100" />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-2">Min Stock</label>
                  <input type="number" value={formData.minStock}
                    onChange={(e) => setFormData({ ...formData, minStock: e.target.value })}
                    className="w-full px-4 py-3 bg-white border-2 border-slate-200 rounded-xl text-sm text-slate-800 font-medium placeholder-slate-300 focus:outline-none focus:border-sky-400 transition"
                    placeholder="20" />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-2">Purchase Price (৳)</label>
                  <input type="number" value={formData.purchasePrice}
                    onChange={(e) => setFormData({ ...formData, purchasePrice: e.target.value })}
                    className="w-full px-4 py-3 bg-white border-2 border-slate-200 rounded-xl text-sm text-slate-800 font-medium placeholder-slate-300 focus:outline-none focus:border-sky-400 transition"
                    placeholder="5" />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-2">Expiry Date</label>
                  <input type="date" value={formData.expiryDate}
                    onChange={(e) => setFormData({ ...formData, expiryDate: e.target.value })}
                    className="w-full px-4 py-3 bg-white border-2 border-slate-200 rounded-xl text-sm text-slate-800 font-medium focus:outline-none focus:border-sky-400 transition" />
                </div>

                <div className="col-span-2">
                  <label className="block text-xs font-bold text-slate-600 mb-2">Supplier</label>
                  <input type="text" value={formData.supplier}
                    onChange={(e) => setFormData({ ...formData, supplier: e.target.value })}
                    className="w-full px-4 py-3 bg-white border-2 border-slate-200 rounded-xl text-sm text-slate-800 font-medium placeholder-slate-300 focus:outline-none focus:border-sky-400 transition"
                    placeholder="Supplier name" />
                </div>
              </div>

              <div className="flex gap-3 pt-2">
                <button type="button" onClick={() => setShowModal(false)}
                  className="flex-1 py-3 rounded-xl border-2 border-slate-200 text-sm font-bold text-slate-500 hover:bg-slate-50 transition">
                  Cancel
                </button>
                <button type="submit" disabled={submitting}
                  className="flex-1 py-3 rounded-xl bg-sky-500 hover:bg-sky-600 text-white text-sm font-bold transition shadow-sm shadow-sky-200 disabled:opacity-60">
                  {submitting ? 'Adding...' : 'Add Item'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}