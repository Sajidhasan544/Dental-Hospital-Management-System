import mongoose from 'mongoose';

const PatientSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  dateOfBirth: Date,
  bloodGroup: String,
  allergies: String,
  address: String,
  emergencyContact: String,
}, { timestamps: true });

export default mongoose.models.Patient || mongoose.model('Patient', PatientSchema);