import connectDB from '@/lib/mongodb'
import Transaction from '@/models/Transaction'
import Patient from '@/models/Patient'

export async function GET(request) {
  try {
    await connectDB()
    const userId = request.headers.get('userId')
    const patient = await Patient.findOne({ userId })
    if (!patient) return Response.json({ success: false, error: 'Patient not found' }, { status: 404 })

    const transactions = await Transaction.find({ patientId: patient._id })
      .populate({
        path: 'sessionId',
        populate: {
          path: 'appointmentId',
          populate: { path: 'doctorId', populate: { path: 'userId', select: 'name' } }
        }
      })
      .sort({ createdAt: -1 })

    const totalPaid = transactions.reduce((sum, t) => sum + t.paidAmount, 0)
    const totalDue = transactions.reduce((sum, t) => sum + t.dueAmount, 0)

    return Response.json({ success: true, transactions, totalPaid, totalDue })
  } catch (error) {
    return Response.json({ success: false, error: error.message }, { status: 500 })
  }
}