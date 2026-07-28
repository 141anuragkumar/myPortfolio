import mongoose from 'mongoose';

const skillSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    category: {
      type: String,
      required: true,
      enum: ['Frontend', 'Backend', 'Languages', 'Databases', 'AI & ML', 'Cloud', 'Tools'],
    },
    level: { type: Number, required: true, min: 0, max: 100 },
    icon: { type: String, default: '' },
  },
  { timestamps: true }
);

export default mongoose.model('Skill', skillSchema);
