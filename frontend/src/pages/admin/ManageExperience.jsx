import CrudManager from '../../components/admin/CrudManager';

const fields = [
  { name: 'title', label: 'Title', type: 'text', required: true },
  { name: 'org', label: 'Organization', type: 'text', required: true },
  { name: 'type', label: 'Type', type: 'select', required: true, options: ['internship', 'freelance', 'hackathon', 'research'] },
  { name: 'duration', label: 'Duration', type: 'text', placeholder: 'May 2025 — Jul 2025' },
  { name: 'description', label: 'Description', type: 'textarea', required: true },
];

const columns = [
  { key: 'title', label: 'Title' },
  { key: 'org', label: 'Organization' },
  { key: 'type', label: 'Type' },
  { key: 'duration', label: 'Duration' },
];

export default function ManageExperience() {
  return <CrudManager title="Experience" endpoint="/experience" fields={fields} columns={columns} />;
}
