import mongoose from 'mongoose';

const educationSchema = new mongoose.Schema(
  {
    degree: { type: String, required: true },
    institution: { type: String, required: true },
    duration: { type: String, default: '' },
    score: { type: String, default: '' },
    achievements: { type: [String], default: [] },
  },
  { timestamps: true }
);

export default mongoose.model('Education', educationSchema);
