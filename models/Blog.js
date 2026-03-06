import mongoose from 'mongoose'

const BlogSchema = new mongoose.Schema({
  title: { type: String, required: true },
  content: { type: String, required: true },
  excerpt: { type: String },
  category: { type: String, enum: ['Health Tips', 'Dental Care', 'News', 'Treatment Info'], default: 'Health Tips' },
  author: { type: String, default: 'DentalCare Team' },
  isPublished: { type: Boolean, default: true },
  coverEmoji: { type: String, default: '🦷' },
}, { timestamps: true })

export default mongoose.models.Blog || mongoose.model('Blog', BlogSchema)