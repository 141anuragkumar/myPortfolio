import mongoose from 'mongoose';

const certificateSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    issuer: { type: String, required: true },
    date: { type: String, default: '' },
    image: { type: String, default: '' },
    fileUrl: { type: String, default: '' },
    verifyUrl: { type: String, default: '' },
  },
  { timestamps: true }
);

export default mongoose.model('Certificate', certificateSchema);
