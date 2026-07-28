import Gallery from '../models/Gallery.js';
import { uploadBufferToCloudinary } from '../config/cloudinary.js';

export async function getGallery(req, res) {
  const filter = {};
  if (req.query.category) filter.category = req.query.category;
  const items = await Gallery.find(filter).sort({ createdAt: -1 });
  res.json({ data: items });
}

export async function createGalleryItem(req, res) {
  if (!req.file) return res.status(400).json({ message: 'An image is required.' });
  const result = await uploadBufferToCloudinary(req.file.buffer, 'gallery', 'image');
  const item = await Gallery.create({ ...req.body, image: result.secure_url });
  res.status(201).json({ data: item });
}

export async function updateGalleryItem(req, res) {
  const body = { ...req.body };
  if (req.file) {
    const result = await uploadBufferToCloudinary(req.file.buffer, 'gallery', 'image');
    body.image = result.secure_url;
  }
  const item = await Gallery.findByIdAndUpdate(req.params.id, body, { new: true, runValidators: true });
  if (!item) return res.status(404).json({ message: 'Gallery item not found.' });
  res.json({ data: item });
}

export async function deleteGalleryItem(req, res) {
  const item = await Gallery.findByIdAndDelete(req.params.id);
  if (!item) return res.status(404).json({ message: 'Gallery item not found.' });
  res.json({ message: 'Deleted.' });
}
