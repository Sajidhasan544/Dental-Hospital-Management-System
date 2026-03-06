import connectDB from '@/lib/mongodb'
import User from '@/models/User'
import Patient from '@/models/Patient'
import bcrypt from 'bcryptjs'

// GET - সব patients আনো
export async function GET() {
  try {
    await connectDB()

    const patients = await Patient.find()
      .populate('userId', 'name email phone isActive')
      .sort({ createdAt: -1 })

    return Response.json({ success: true, patients })
  } catch (error) {
    return Response.json({ success: false, error: error.message }, { status: 500 })
  }
}

// POST - নতুন patient বানাও
export async function POST(request) {
  try {
    await connectDB()

    const { name, email, phone, password, dateOfBirth, bloodGroup, allergies, address, emergencyContact } = await request.json()

    if (!name || !email || !phone) {
      return Response.json({ success: false, error: 'Name, email and phone required' }, { status: 400 })
    }

    const existingUser = await User.findOne({ email })
    if (existingUser) {
      return Response.json({ success: false, error: 'Email already exists' }, { status: 400 })
    }

    const hashedPassword = await bcrypt.hash(password || 'patient123', 12)

    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      phone,
      role: 'PATIENT',
    })

    const patient = await Patient.create({
      userId: user._id,
      dateOfBirth,
      bloodGroup,
      allergies,
      address,
      emergencyContact,
    })

    const populatedPatient = await Patient.findById(patient._id)
      .populate('userId', 'name email phone isActive')

    return Response.json({ success: true, patient: populatedPatient }, { status: 201 })
  } catch (error) {
    return Response.json({ success: false, error: error.message }, { status: 500 })
  }
}