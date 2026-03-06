import mongoose from 'mongoose';

const TransactionSchema = new mongoose.Schema({
  patientId: { type: mongoose.Schema.Types.ObjectId, ref: 'Patient', required: true },
  sessionId: { type: mongoose.Schema.Types.ObjectId, ref: 'Session', required: true },
  amount: { type: Number, required: true },
  paidAmount: { type: Number, default: 0 },
  dueAmount: { type: Number, default: 0 },
  paymentStatus: {
    type: String,
    enum: ['PAID', 'PENDING', 'PARTIAL'],
    default: 'PENDING'
  },
  paymentMethod: { type: String, default: 'CASH' },
  notes: String,
}, { timestamps: true });

export default mongoose.models.Transaction || mongoose.model('Transaction', TransactionSchema);