import connectDB from '@/lib/mongodb'
import Treatment from '@/models/Treatment'

export async function GET() {
  try {
    await connectDB()
    const treatments = await Treatment.find().sort({ category: 1, name: 1 })
    return Response.json({ success: true, treatments })
  } catch (error) {
    return Response.json({ success: false, error: error.message }, { status: 500 })
  }
}

export async function POST(request) {
  try {
    await connectDB()
    const { name, description, price, duration, category } = await request.json()

    if (!name || !price || !category) {
      return Response.json({ success: false, error: 'Name, price and category required' }, { status: 400 })
    }

    const treatment = await Treatment.create({ name, description, price, duration, category })
    return Response.json({ success: true, treatment }, { status: 201 })
  } catch (error) {
    return Response.json({ success: false, error: error.message }, { status: 500 })
  }
}
