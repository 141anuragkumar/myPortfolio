import mongoose from 'mongoose';

const experienceSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    org: { type: String, required: true },
    type: { type: String, enum: ['internship', 'freelance', 'hackathon', 'research'], required: true },
    duration: { type: String, default: '' },
    description: { type: String, required: true },
  },
  { timestamps: true }
);

export default mongoose.model('Experience', experienceSchema);
