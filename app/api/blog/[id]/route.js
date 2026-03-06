import connectDB from '@/lib/mongodb'
import Blog from '@/models/Blog'

export async function GET(request, { params }) {
  try {
    await connectDB()
    const { id } = await params
    const post = await Blog.findById(id)
    if (!post) return Response.json({ success: false, error: 'Post not found' }, { status: 404 })
    return Response.json({ success: true, post })
  } catch (error) {
    return Response.json({ success: false, error: error.message }, { status: 500 })
  }
}

export async function DELETE(request, { params }) {
  try {
    await connectDB()
    const { id } = await params
    await Blog.findByIdAndDelete(id)
    return Response.json({ success: true })
  } catch (error) {
    return Response.json({ success: false, error: error.message }, { status: 500 })
  }
}