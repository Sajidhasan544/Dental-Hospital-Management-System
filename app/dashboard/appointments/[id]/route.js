import connectDB from '@/lib/mongodb'
import Appointment from '@/models/Appointment'

export async function PATCH(request, { params }) {
  try {
    await connectDB()
    const { status } = await request.json()

    const appointment = await Appointment.findByIdAndUpdate(
      params.id,
      { status },
      { new: true }
    )

    return Response.json({ success: true, appointment })
  } catch (error) {
    return Response.json({ success: false, error: error.message }, { status: 500 })
  }
}