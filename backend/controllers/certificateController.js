import Certificate from '../models/Certificate.js';
import { uploadBufferToCloudinary } from '../config/cloudinary.js';

export async function getCertificates(req, res) {
  const items = await Certificate.find().sort({ createdAt: -1 });
  res.json({ data: items });
}

export async function createCertificate(req, res) {
  const body = { ...req.body };
  if (req.file) {
    const isPdf = req.file.mimetype === 'application/pdf' || req.file.originalname.toLowerCase().endsWith('.pdf');
    const result = await uploadBufferToCloudinary(req.file.buffer, 'certificates', isPdf ? 'raw' : 'image');
    body.fileUrl = result.secure_url;
    if (!isPdf) body.image = result.secure_url;
  }
  const item = await Certificate.create(body);
  res.status(201).json({ data: item });
}

export async function updateCertificate(req, res) {
  const body = { ...req.body };
  if (req.file) {
    const isPdf = req.file.mimetype === 'application/pdf' || req.file.originalname.toLowerCase().endsWith('.pdf');
    const result = await uploadBufferToCloudinary(req.file.buffer, 'certificates', isPdf ? 'raw' : 'image');
    body.fileUrl = result.secure_url;
    if (!isPdf) body.image = result.secure_url;
  }
  const item = await Certificate.findByIdAndUpdate(req.params.id, body, { new: true, runValidators: true });
  if (!item) return res.status(404).json({ message: 'Certificate not found.' });
  res.json({ data: item });
}

export async function deleteCertificate(req, res) {
  const item = await Certificate.findByIdAndDelete(req.params.id);
  if (!item) return res.status(404).json({ message: 'Certificate not found.' });
  res.json({ message: 'Deleted.' });
}