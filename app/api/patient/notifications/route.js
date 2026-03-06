import connectDB from '@/lib/mongodb'
import Notification from '@/models/Notification'

export async function GET(request) {
  try {
    await connectDB()
    const userId = request.headers.get('userId')
    const notifications = await Notification.find({ userId }).sort({ createdAt: -1 })
    const unreadCount = await Notification.countDocuments({ userId, isRead: false })
    return Response.json({ success: true, notifications, unreadCount })
  } catch (error) {
    return Response.json({ success: false, error: error.message }, { status: 500 })
  }
}

export async function PATCH(request) {
  try {
    await connectDB()
    const userId = request.headers.get('userId')
    await Notification.updateMany({ userId, isRead: false }, { isRead: true })
    return Response.json({ success: true, message: 'All marked as read' })
  } catch (error) {
    return Response.json({ success: false, error: error.message }, { status: 500 })
  }
}