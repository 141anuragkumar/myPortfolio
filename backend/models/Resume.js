import mongoose from 'mongoose';

// Singleton-style collection — we only ever keep the most recent resume.
const resumeSchema = new mongoose.Schema(
  {
    url: { type: String, required: true },
    publicId: { type: String, default: '' },
    originalFilename: { type: String, default: '' },
  },
  { timestamps: true }
);

export default mongoose.model('Resume', resumeSchema);
