import mongoose from 'mongoose'

const ContactSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  phone: { type: String },
  subject: { type: String, required: true },
  message: { type: String, required: true },
  status: { type: String, enum: ['UNREAD', 'READ', 'REPLIED'], default: 'UNREAD' },
}, { timestamps: true })

export default mongoose.models.Contact || mongoose.model('Contact', ContactSchema)