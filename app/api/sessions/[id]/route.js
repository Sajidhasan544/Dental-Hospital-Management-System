import connectDB from '@/lib/mongodb'
import Session from '@/models/Session'
import Transaction from '@/models/Transaction'

export async function PATCH(request, { params }) {
  try {
    await connectDB()
    const { id } = await params
    const { status, notes, prescription, treatments } = await request.json()

    const totalAmount = treatments?.reduce((sum, t) => sum + (t.price * t.quantity), 0) || 0

    await Session.findByIdAndUpdate(
      id,
      {
        status,
        notes,
        prescription,
        treatments,
        totalAmount,
        ...(status === 'COMPLETED' && { endTime: new Date() })
      }
    )

    const session = await Session.findById(id)
      .populate({
        path: 'appointmentId',
        populate: [
          { path: 'patientId', populate: { path: 'userId', select: 'name email phone' } },
          { path: 'doctorId', populate: { path: 'userId', select: 'name' } }
        ]
      })
      .populate({ path: 'doctorId', populate: { path: 'userId', select: 'name' } })

    if (status === 'COMPLETED') {
      const patientId = session.appointmentId?.patientId?._id
      await Transaction.create({
        patientId,
        sessionId: session._id,
        amount: totalAmount,
        paidAmount: totalAmount,
        dueAmount: 0,
        paymentStatus: 'PAID',
        paymentMethod: 'CASH',
      })
    }

    return Response.json({ success: true, session })
  } catch (error) {
    return Response.json({ success: false, error: error.message }, { status: 500 })
  }
}