import connectDB from '@/lib/mongodb'
import Review from '@/models/Review'
import Patient from '@/models/Patient'
import Session from '@/models/Session'

export async function GET(request) {
  try {
    await connectDB()
    const userId = request.headers.get('userId')
    const patient = await Patient.findOne({ userId })
    if (!patient) return Response.json({ success: false, error: 'Patient not found' }, { status: 404 })

    const reviews = await Review.find({ patientId: patient._id })
      .populate({ path: 'doctorId', populate: { path: 'userId', select: 'name' } })
      .sort({ createdAt: -1 })

    return Response.json({ success: true, reviews })
  } catch (error) {
    return Response.json({ success: false, error: error.message }, { status: 500 })
  }
}

export async function POST(request) {
  try {
    await connectDB()
    const userId = request.headers.get('userId')
    const { doctorId, sessionId, rating, comment } = await request.json()

    const patient = await Patient.findOne({ userId })
    if (!patient) return Response.json({ success: false, error: 'Patient not found' }, { status: 404 })

    const existing = await Review.findOne({ patientId: patient._id, sessionId })
    if (existing) return Response.json({ success: false, error: 'Already reviewed this session' }, { status: 400 })

    const review = await Review.create({
      patientId: patient._id,
      doctorId, sessionId, rating, comment
    })

    return Response.json({ success: true, review }, { status: 201 })
  } catch (error) {
    return Response.json({ success: false, error: error.message }, { status: 500 })
  }
}