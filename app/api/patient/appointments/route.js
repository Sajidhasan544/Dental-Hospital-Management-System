import connectDB from '@/lib/mongodb'
import Appointment from '@/models/Appointment'
import Patient from '@/models/Patient'

export async function GET(request) {
  try {
    await connectDB()
    const userId = request.headers.get('userId')
    
    const patient = await Patient.findOne({ userId })
    if (!patient) return Response.json({ success: true, appointments: [] })

    const appointments = await Appointment.find({ patientId: patient._id })
      .populate({
        path: 'doctorId',
        populate: { path: 'userId', select: 'name' }
      })
      .sort({ date: -1 })

    return Response.json({ success: true, appointments })
  } catch (error) {
    return Response.json({ success: false, error: error.message }, { status: 500 })
  }
}

export async function POST(request) {
  try {
    await connectDB()
    const userId = request.headers.get('userId')
    const { doctorId, date, timeSlot, notes } = await request.json()

    if (!doctorId || !date || !timeSlot) {
      return Response.json({ success: false, error: 'Doctor, date and time slot required' }, { status: 400 })
    }

    const patient = await Patient.findOne({ userId })
    if (!patient) return Response.json({ success: false, error: 'Patient not found' }, { status: 404 })

    const existing = await Appointment.findOne({
      doctorId, date, timeSlot,
      status: { $nin: ['CANCELLED'] }
    })
    if (existing) return Response.json({ success: false, error: 'This time slot is already booked' }, { status: 400 })

    const appointment = await Appointment.create({
      patientId: patient._id,
      doctorId, date, timeSlot,
      notes: notes || '',
      status: 'PENDING'
    })

    return Response.json({ success: true, appointment }, { status: 201 })
  } catch (error) {
    return Response.json({ success: false, error: error.message }, { status: 500 })
  }
}
