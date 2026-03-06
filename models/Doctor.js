import mongoose from 'mongoose';

const DoctorSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  specialization: { type: String, required: true },
  consultationFee: { type: Number, required: true },
  bio: String,
  schedule: [{
    day: String,
    startTime: String,
    endTime: String,
    slotDuration: Number
  }]
}, { timestamps: true });

export default mongoose.models.Doctor || mongoose.model('Doctor', DoctorSchema);