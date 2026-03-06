import connectDB from '@/lib/mongodb'
import Blog from '@/models/Blog'

export async function GET() {
  try {
    await connectDB()
    const posts = await Blog.find({ isPublished: true }).sort({ createdAt: -1 })
    return Response.json({ success: true, posts })
  } catch (error) {
    return Response.json({ success: false, error: error.message }, { status: 500 })
  }
}

export async function POST(request) {
  try {
    await connectDB()
    const { title, content, excerpt, category, author, coverEmoji } = await request.json()

    if (!title || !content) {
      return Response.json({ success: false, error: 'Title and content required' }, { status: 400 })
    }

    const post = await Blog.create({ title, content, excerpt, category, author, coverEmoji })
    return Response.json({ success: true, post }, { status: 201 })
  } catch (error) {
    return Response.json({ success: false, error: error.message }, { status: 500 })
  }
}