import connectDB from '@/lib/mongodb'
import Patient from '@/models/Patient'
import Appointment from '@/models/Appointment'
import Session from '@/models/Session'
import Transaction from '@/models/Transaction'

export async function GET() {
  try {
    await connectDB()

    const today = new Date()
    today.setHours(0, 0, 0, 0)
    const todayEnd = new Date()
    todayEnd.setHours(23, 59, 59, 999)

    const [
      totalPatients,
      todayAppointments,
      activeSessions,
      todayEarning,
    ] = await Promise.all([
      Patient.countDocuments(),
      Appointment.countDocuments({ date: { $gte: today, $lte: todayEnd } }),
      Session.countDocuments({ status: 'ONGOING' }),
      Transaction.aggregate([
        { $match: { createdAt: { $gte: today, $lte: todayEnd } } },
        { $group: { _id: null, total: { $sum: '$paidAmount' } } }
      ])
    ])

    return Response.json({
      success: true,
      stats: {
        totalPatients,
        todayAppointments,
        activeSessions,
        todayEarning: todayEarning[0]?.total || 0,
      }
    })
  } catch (error) {
    return Response.json({ success: false, error: error.message }, { status: 500 })
  }
}