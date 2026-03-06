import mongoose from 'mongoose'

const GallerySchema = new mongoose.Schema({
  title: { type: String, required: true },
  category: { type: String, enum: ['Clinic', 'Equipment', 'Team', 'Before & After'], default: 'Clinic' },
  emoji: { type: String, default: '🏥' },
  description: { type: String },
}, { timestamps: true })

export default mongoose.models.Gallery || mongoose.model('Gallery', GallerySchema)