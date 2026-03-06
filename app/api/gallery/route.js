import connectDB from '@/lib/mongodb'
import Gallery from '@/models/Gallery'

export async function GET() {
  try {
    await connectDB()
    const items = await Gallery.find().sort({ createdAt: -1 })
    return Response.json({ success: true, items })
  } catch (error) {
    return Response.json({ success: false, error: error.message }, { status: 500 })
  }
}

export async function POST(request) {
  try {
    await connectDB()
    const { title, category, emoji, description } = await request.json()

    if (!title) {
      return Response.json({ success: false, error: 'Title is required' }, { status: 400 })
    }

    const item = await Gallery.create({ title, category, emoji, description })
    return Response.json({ success: true, item }, { status: 201 })
  } catch (error) {
    return Response.json({ success: false, error: error.message }, { status: 500 })
  }
}

export async function DELETE(request) {
  try {
    await connectDB()
    const { id } = await request.json()
    await Gallery.findByIdAndDelete(id)
    return Response.json({ success: true })
  } catch (error) {
    return Response.json({ success: false, error: error.message }, { status: 500 })
  }
}