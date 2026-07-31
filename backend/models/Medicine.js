import mongoose from 'mongoose'

const pharmacySchema = new mongoose.Schema({
  name: { type: String, required: true },
  status: { type: String, required: true },
})

const medicineSchema = new mongoose.Schema({
  name: { type: String, required: true },
  type: { type: String, required: true },
  manufacturer: { type: String, required: true },
  price: { type: Number, required: true },
  genericName: { type: String },
  genericPrice: { type: Number },
  savings: { type: Number },
  description: { type: String, required: true },
  dosage: { type: String },
  composition: [{ type: String }],
  uses: { type: String },
  sideEffects: [{ type: String }],
  aiRecommendation: { type: String },
  pharmacies: [pharmacySchema],
  relatedMedicines: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Medicine' }],
  availability: { type: Boolean, default: true },
}, {
  timestamps: true,
})

const Medicine = mongoose.model('Medicine', medicineSchema)
export default Medicine
