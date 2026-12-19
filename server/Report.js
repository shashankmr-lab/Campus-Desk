import mongoose from 'mongoose'
const reportSchema = new mongoose.Schema({
  item: { type: String, required: true, trim: true, minlength: 2, maxlength: 60 },
  place: { type: String, required: true, trim: true, minlength: 2, maxlength: 60 },
  kind: { type: String, required: true, enum: ['Lost', 'Found'] },
  returned: { type: Boolean, default: false }
}, { timestamps: true })
export default mongoose.model('Report', reportSchema)