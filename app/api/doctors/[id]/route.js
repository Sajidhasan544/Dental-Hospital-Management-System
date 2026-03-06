import connectDB from '@/lib/mongodb'
import Doctor from '@/models/Doctor'

export async function GET(request, { params }) {
  try {
    await connectDB()
    const { id } = await params

    const doctor = await Doctor.findById(id)
      .populate('userId', 'name email phone')

    if (!doctor) {
      return Response.json({ success: false, error: 'Doctor not found' }, { status: 404 })
    }

    return Response.json({ success: true, doctor })
  } catch (error) {
    return Response.json({ success: false, error: error.message }, { status: 500 })
  }
}