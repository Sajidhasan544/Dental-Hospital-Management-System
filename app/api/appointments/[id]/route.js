import connectDB from '@/lib/mongodb'
import Appointment from '@/models/Appointment'

export async function PATCH(request, { params }) {
  try {
    await connectDB()
    const { status } = await request.json()
    const { id } = await params

    console.log('Updating appointment:', id, 'to status:', status)

    const appointment = await Appointment.findByIdAndUpdate(
      id,
      { status },
      { new: true }
    )

    console.log('Updated:', appointment)

    return Response.json({ success: true, appointment })
  } catch (error) {
    return Response.json({ success: false, error: error.message }, { status: 500 })
  }
}