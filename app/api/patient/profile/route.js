import connectDB from '@/lib/mongodb'
import User from '@/models/User'
import Patient from '@/models/Patient'

export async function GET(request) {
  try {
    await connectDB()
    const userId = request.headers.get('userId')
    const user = await User.findById(userId).select('-password')
    const patient = await Patient.findOne({ userId })
    return Response.json({ success: true, user, patient })
  } catch (error) {
    return Response.json({ success: false, error: error.message }, { status: 500 })
  }
}

export async function PATCH(request) {
  try {
    await connectDB()
    const userId = request.headers.get('userId')
    const { name, phone, dateOfBirth, gender, address } = await request.json()

    await User.findByIdAndUpdate(userId, { name, phone })
    await Patient.findOneAndUpdate({ userId }, { dateOfBirth, gender, address })

    return Response.json({ success: true, message: 'Profile updated' })
  } catch (error) {
    return Response.json({ success: false, error: error.message }, { status: 500 })
  }
}