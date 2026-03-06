import mongoose from 'mongoose';

const InventorySchema = new mongoose.Schema({
  name: { type: String, required: true },
  category: String,
  quantity: { type: Number, required: true },
  unit: String,
  minStock: { type: Number, default: 10 },
  purchasePrice: Number,
  expiryDate: Date,
  supplier: String,
  notes: String,
  logs: [{
    type: { type: String, enum: ['IN', 'OUT'] },
    quantity: Number,
    reason: String,
    date: { type: Date, default: Date.now }
  }]
}, { timestamps: true });

export default mongoose.models.Inventory || mongoose.model('Inventory', InventorySchema);