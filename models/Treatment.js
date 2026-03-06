import mongoose from 'mongoose';

const TreatmentSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: String,
  price: { type: Number, required: true },
  duration: Number,
  category: String,
  isActive: { type: Boolean, default: true },
}, { timestamps: true });

export default mongoose.models.Treatment || mongoose.model('Treatment', TreatmentSchema);