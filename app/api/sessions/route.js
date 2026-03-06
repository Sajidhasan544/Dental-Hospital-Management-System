import connectDB from '@/lib/mongodb'
import Session from '@/models/Session'
import Appointment from '@/models/Appointment'

export async function GET() {
  try {
    await connectDB()

    const sessions = await Session.find()
      .populate({
        path: 'appointmentId',
        populate: [
          { path: 'patientId', populate: { path: 'userId', select: 'name email phone' } },
          { path: 'doctorId', populate: { path: 'userId', select: 'name email' } }
        ]
      })
      .populate({ path: 'doctorId', populate: { path: 'userId', select: 'name email' } })
      .sort({ createdAt: -1 })

    return Response.json({ success: true, sessions })
  } catch (error) {
    return Response.json({ success: false, error: error.message }, { status: 500 })
  }
}


export async function POST(request) {
  try {
    await connectDB()

    const { appointmentId, doctorId, treatments, notes } = await request.json()

    if (!appointmentId || !doctorId) {
      return Response.json({ success: false, error: 'Appointment and doctor required' }, { status: 400 })
    }

    // Check already session আছে কিনা
    const existing = await Session.findOne({ appointmentId })
    if (existing) {
      return Response.json({ success: false, error: 'Session already exists for this appointment' }, { status: 400 })
    }

    const totalAmount = treatments?.reduce((sum, t) => sum + (t.price * t.quantity), 0) || 0

    const session = await Session.create({
      appointmentId,
      doctorId,
      treatments: treatments || [],
      notes,
      totalAmount,
      status: 'ONGOING'
    })

    // Appointment status update করো
    await Appointment.findByIdAndUpdate(appointmentId, { status: 'COMPLETED' })

    const populated = await Session.findById(session._id)
      .populate({
        path: 'appointmentId',
        populate: [
          { path: 'patientId', populate: { path: 'userId', select: 'name email phone' } },
          { path: 'doctorId', populate: { path: 'userId', select: 'name' } }
        ]
      })

    return Response.json({ success: true, session: populated }, { status: 201 })
  } catch (error) {
    return Response.json({ success: false, error: error.message }, { status: 500 })
  }
}
