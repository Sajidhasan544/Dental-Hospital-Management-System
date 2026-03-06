import connectDB from '@/lib/mongodb'
import Contact from '@/models/Contact'

export async function GET() {
  try {
    await connectDB()
    const messages = await Contact.find().sort({ createdAt: -1 })
    return Response.json({ success: true, messages })
  } catch (error) {
    return Response.json({ success: false, error: error.message }, { status: 500 })
  }
}

export async function POST(request) {
  try {
    await connectDB()
    const { name, email, phone, subject, message } = await request.json()

    if (!name || !email || !subject || !message) {
      return Response.json({ success: false, error: 'All fields are required' }, { status: 400 })
    }

    const contact = await Contact.create({ name, email, phone, subject, message })
    return Response.json({ success: true, contact }, { status: 201 })
  } catch (error) {
    return Response.json({ success: false, error: error.message }, { status: 500 })
  }
}