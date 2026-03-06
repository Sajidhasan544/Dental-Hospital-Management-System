import connectDB from '@/lib/mongodb'
import Transaction from '@/models/Transaction'

export async function GET(request) {
  try {
    await connectDB()

    const { searchParams } = new URL(request.url)
    const period = searchParams.get('period') || 'all'

    let dateFilter = {}
    const now = new Date()

    if (period === 'today') {
      dateFilter = {
        createdAt: {
          $gte: new Date(now.setHours(0, 0, 0, 0)),
          $lt: new Date(now.setHours(23, 59, 59, 999))
        }
      }
    } else if (period === 'week') {
      const weekAgo = new Date()
      weekAgo.setDate(weekAgo.getDate() - 7)
      dateFilter = { createdAt: { $gte: weekAgo } }
    } else if (period === 'month') {
      const monthAgo = new Date()
      monthAgo.setMonth(monthAgo.getMonth() - 1)
      dateFilter = { createdAt: { $gte: monthAgo } }
    }

    const transactions = await Transaction.find(dateFilter)
      .populate({ path: 'patientId', populate: { path: 'userId', select: 'name phone' } })
      .populate({ path: 'sessionId', select: 'totalAmount treatments' })
      .sort({ createdAt: -1 })

    const totalEarning = transactions.reduce((sum, t) => sum + t.paidAmount, 0)
    const totalDue = transactions.reduce((sum, t) => sum + t.dueAmount, 0)

    return Response.json({ success: true, transactions, totalEarning, totalDue })
  } catch (error) {
    return Response.json({ success: false, error: error.message }, { status: 500 })
  }
}
