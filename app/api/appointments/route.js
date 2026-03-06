import connectDB from '@/lib/mongodb'
import Appointment from '@/models/Appointment'
import Patient from '@/models/Patient'
import Doctor from '@/models/Doctor'

export async function GET() {
  try {
    await connectDB()

    const appointments = await Appointment.find()
      .populate({ path: 'patientId', populate: { path: 'userId', select: 'name email phone' } })
      .populate({ path: 'doctorId', populate: { path: 'userId', select: 'name email' } })
      .sort({ date: -1 })

    return Response.json({ success: true, appointments })
  } catch (error) {
    return Response.json({ success: false, error: error.message }, { status: 500 })
  }
}

export async function POST(request) {
  try {
    await connectDB()

    const { patientId, doctorId, date, timeSlot, notes } = await request.json()

    if (!patientId || !doctorId || !date || !timeSlot) {
      return Response.json({ success: false, error: 'All required fields must be filled' }, { status: 400 })
    }

    // Check slot already booked কিনা
    const existing = await Appointment.findOne({
      doctorId,
      date: new Date(date),
      timeSlot,
      status: { $nin: ['CANCELLED'] }
    })

    if (existing) {
      return Response.json({ success: false, error: 'This time slot is already booked' }, { status: 400 })
    }

    const appointment = await Appointment.create({
      patientId,
      doctorId,
      date: new Date(date),
      timeSlot,
      notes,
      status: 'PENDING'
    })

    const populated = await Appointment.findById(appointment._id)
      .populate({ path: 'patientId', populate: { path: 'userId', select: 'name email phone' } })
      .populate({ path: 'doctorId', populate: { path: 'userId', select: 'name email' } })

    return Response.json({ success: true, appointment: populated }, { status: 201 })
  } catch (error) {
    return Response.json({ success: false, error: error.message }, { status: 500 })
  }
}
