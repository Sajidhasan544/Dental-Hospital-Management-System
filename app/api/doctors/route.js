import connectDB from '@/lib/mongodb'
import User from '@/models/User'
import Doctor from '@/models/Doctor'
import bcrypt from 'bcryptjs'

export async function GET() {
  try {
    await connectDB()

    const doctors = await Doctor.find()
      .populate('userId', 'name email phone isActive avatar')
      .sort({ createdAt: -1 })

    return Response.json({ success: true, doctors })
  } catch (error) {
    return Response.json({ success: false, error: error.message }, { status: 500 })
  }
}

export async function POST(request) {
  try {
    await connectDB()

    const { name, email, phone, password, specialization, consultationFee, bio } = await request.json()

    if (!name || !email || !phone || !specialization || !consultationFee) {
      return Response.json({ success: false, error: 'All required fields must be filled' }, { status: 400 })
    }

    const existingUser = await User.findOne({ email })
    if (existingUser) {
      return Response.json({ success: false, error: 'Email already exists' }, { status: 400 })
    }

    const hashedPassword = await bcrypt.hash(password || 'doctor123', 12)

    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      phone,
      role: 'DOCTOR',
    })

    const doctor = await Doctor.create({
      userId: user._id,
      specialization,
      consultationFee,
      bio,
    })

    const populatedDoctor = await Doctor.findById(doctor._id)
      .populate('userId', 'name email phone isActive')

    return Response.json({ success: true, doctor: populatedDoctor }, { status: 201 })
  } catch (error) {
    return Response.json({ success: false, error: error.message }, { status: 500 })
  }
}