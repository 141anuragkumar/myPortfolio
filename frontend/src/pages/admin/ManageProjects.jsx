import CrudManager from '../../components/admin/CrudManager';

const fields = [
  { name: 'title', label: 'Title', type: 'text', required: true },
  { name: 'slug', label: 'Slug (URL-friendly, e.g. my-project)', type: 'text', required: true },
  { name: 'shortDescription', label: 'Short Description', type: 'textarea', required: true },
  { name: 'description', label: 'Full Description / Overview', type: 'textarea' },
  { name: 'challenges', label: 'Challenges', type: 'textarea' },
  { name: 'architecture', label: 'Architecture', type: 'textarea' },
  { name: 'techStack', label: 'Tech Stack (comma-separated)', type: 'tags', placeholder: 'React, Node.js, MongoDB' },
  { name: 'features', label: 'Features (comma-separated)', type: 'tags' },
  { name: 'githubUrl', label: 'GitHub URL', type: 'text' },
  { name: 'liveUrl', label: 'Live Demo URL', type: 'text' },
  { name: 'videoUrl', label: 'Video Demo URL', type: 'text' },
  { name: 'image', label: 'Cover Image', type: 'file', hint: 'Uploaded to Cloudinary. Leave blank to keep existing.' },
  { name: 'featured', label: 'Show on homepage', type: 'checkbox' },
];

const columns = [
  { key: 'title', label: 'Title' },
  { key: 'techStack', label: 'Stack', render: (i) => i.techStack?.slice(0, 3).join(', ') || '—' },
  { key: 'featured', label: 'Featured', render: (i) => (i.featured ? '⭐' : '—') },
];

export default function ManageProjects() {
  return <CrudManager title="Projects" endpoint="/projects" fields={fields} columns={columns} />;
}
