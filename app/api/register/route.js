import connectDB from '@/lib/mongodb'
import User from '@/models/User'
import Patient from '@/models/Patient'
import bcrypt from 'bcryptjs'

export async function POST(request) {
  try {
    await connectDB()
    const { name, email, phone, password, dateOfBirth, gender, address } = await request.json()

    if (!name || !email || !phone || !password) {
      return Response.json({ success: false, error: 'Name, email, phone and password required' }, { status: 400 })
    }

    const existing = await User.findOne({ email })
    if (existing) {
      return Response.json({ success: false, error: 'Email already registered' }, { status: 400 })
    }

    const hashedPassword = await bcrypt.hash(password, 10)

    const user = await User.create({
      name, email, phone,
      password: hashedPassword,
      role: 'PATIENT'
    })

    const patient = await Patient.create({
      userId: user._id,
      dateOfBirth, gender, address
    })

    return Response.json({ success: true, message: 'Registration successful' }, { status: 201 })
  } catch (error) {
    return Response.json({ success: false, error: error.message }, { status: 500 })
  }
}