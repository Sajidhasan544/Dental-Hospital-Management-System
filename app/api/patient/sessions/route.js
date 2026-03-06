import connectDB from '@/lib/mongodb'
import Session from '@/models/Session'
import Patient from '@/models/Patient'
import Appointment from '@/models/Appointment'

export async function GET(request) {
  try {
    await connectDB()
    const userId = request.headers.get('userId')
    
    const patient = await Patient.findOne({ userId })
    if (!patient) return Response.json({ success: true, sessions: [] })

    // Patient er appointments gulo agey find koro
    const appointments = await Appointment.find({ patientId: patient._id })
    const appointmentIds = appointments.map(a => a._id)

    // Sei appointments er sessions find koro
    const sessions = await Session.find({ appointmentId: { $in: appointmentIds } })
      .populate({
        path: 'appointmentId',
        populate: [
          { 
            path: 'doctorId', 
            populate: { path: 'userId', select: 'name' } 
          }
        ]
      })
      .populate({
        path: 'treatments.treatmentId',
        model: 'Treatment'
      })
      .sort({ createdAt: -1 })

    return Response.json({ success: true, sessions })
  } catch (error) {
    return Response.json({ success: false, error: error.message }, { status: 500 })
  }
}