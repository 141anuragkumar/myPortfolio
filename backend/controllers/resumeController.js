import Resume from '../models/Resume.js';
import { uploadBufferToCloudinary } from '../config/cloudinary.js';

export async function getResume(req, res) {
  const resume = await Resume.findOne().sort({ createdAt: -1 });
  res.json({ data: resume || null });
}

export async function uploadResume(req, res) {
  if (!req.file) return res.status(400).json({ message: 'A PDF file is required.' });

  const result = await uploadBufferToCloudinary(req.file.buffer, 'resume', 'raw');
  const resume = await Resume.create({
    url: result.secure_url,
    publicId: result.public_id,
    originalFilename: req.file.originalname,
  });

  res.status(201).json({ data: resume });
}

// Public convenience endpoint the "Download Resume" button hits directly.
export async function downloadResume(req, res) {
  const resume = await Resume.findOne().sort({ createdAt: -1 });
  if (!resume) return res.status(404).json({ message: 'No resume has been uploaded yet.' });
  res.redirect(resume.url);
}
