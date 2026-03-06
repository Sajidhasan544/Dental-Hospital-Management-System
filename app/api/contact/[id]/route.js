import connectDB from '@/lib/mongodb'
import Contact from '@/models/Contact'

export async function PATCH(request, { params }) {
  try {
    await connectDB()
    const { id } = await params
    const { status } = await request.json()

    const message = await Contact.findByIdAndUpdate(
      id,
      { status },
      { new: true }
    )

    return Response.json({ success: true, message })
  } catch (error) {
    return Response.json({ success: false, error: error.message }, { status: 500 })
  }
}