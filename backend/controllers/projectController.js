import slugify from 'slugify';
import Project from '../models/Project.js';
import { uploadBufferToCloudinary } from '../config/cloudinary.js';

export async function getProjects(req, res) {
  const filter = {};
  if (req.query.featured === 'true') filter.featured = true;

  let query = Project.find(filter).sort({ order: 1, createdAt: -1 });
  if (req.query.limit) query = query.limit(Number(req.query.limit));

  const projects = await query;
  res.json({ data: projects });
}

export async function getProjectBySlug(req, res) {
  const project = await Project.findOne({ slug: req.params.slug });
  if (!project) return res.status(404).json({ message: 'Project not found.' });

  const related = await Project.find({ _id: { $ne: project._id } })
    .sort({ createdAt: -1 })
    .limit(3)
    .select('title slug');

  res.json({ ...project.toObject(), relatedProjects: related });
}

export async function createProject(req, res) {
  const body = { ...req.body };
  body.slug = body.slug ? slugify(body.slug, { lower: true, strict: true }) : slugify(body.title, { lower: true, strict: true });

  if (req.file) {
    const result = await uploadBufferToCloudinary(req.file.buffer, 'projects', 'image');
    body.image = result.secure_url;
  }

  const project = await Project.create(body);
  res.status(201).json({ data: project });
}

export async function updateProject(req, res) {
  const body = { ...req.body };
  if (body.slug) body.slug = slugify(body.slug, { lower: true, strict: true });

  if (req.file) {
    const result = await uploadBufferToCloudinary(req.file.buffer, 'projects', 'image');
    body.image = result.secure_url;
  }

  const project = await Project.findByIdAndUpdate(req.params.id, body, { new: true, runValidators: true });
  if (!project) return res.status(404).json({ message: 'Project not found.' });
  res.json({ data: project });
}

export async function deleteProject(req, res) {
  const project = await Project.findByIdAndDelete(req.params.id);
  if (!project) return res.status(404).json({ message: 'Project not found.' });
  res.json({ message: 'Project deleted.' });
}
