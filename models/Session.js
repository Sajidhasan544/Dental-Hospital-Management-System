import mongoose from 'mongoose';

const SessionSchema = new mongoose.Schema({
  appointmentId: { type: mongoose.Schema.Types.ObjectId, ref: 'Appointment', required: true },
  doctorId: { type: mongoose.Schema.Types.ObjectId, ref: 'Doctor', required: true },
  startTime: { type: Date, default: Date.now },
  endTime: Date,
  notes: String,
  prescription: String,
  status: {
    type: String,
    enum: ['ONGOING', 'COMPLETED', 'CANCELLED'],
    default: 'ONGOING'
  },
  treatments: [{
    treatmentId: { type: mongoose.Schema.Types.ObjectId, ref: 'Treatment' },
    name: String,
    price: Number,
    quantity: { type: Number, default: 1 }
  }],
  totalAmount: { type: Number, default: 0 },
}, { timestamps: true });

export default mongoose.models.Session || mongoose.model('Session', SessionSchema);