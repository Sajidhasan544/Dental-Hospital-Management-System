import connectDB from '@/lib/mongodb'
import Inventory from '@/models/Inventory'

export async function GET() {
  try {
    await connectDB()
    const items = await Inventory.find().sort({ createdAt: -1 })
    return Response.json({ success: true, items })
  } catch (error) {
    return Response.json({ success: false, error: error.message }, { status: 500 })
  }
}

export async function POST(request) {
  try {
    await connectDB()
    const { name, category, quantity, unit, minStock, purchasePrice, expiryDate, supplier } = await request.json()

    if (!name || !category || !quantity || !unit) {
      return Response.json({ success: false, error: 'Name, category, quantity and unit required' }, { status: 400 })
    }

    const item = await Inventory.create({
      name, category, quantity, unit,
      minStock: minStock || 10,
      purchasePrice: purchasePrice || 0,
      expiryDate, supplier
    })

    return Response.json({ success: true, item }, { status: 201 })
  } catch (error) {
    return Response.json({ success: false, error: error.message }, { status: 500 })
  }
}
