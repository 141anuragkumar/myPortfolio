import CrudManager from '../../components/admin/CrudManager';

const fields = [
  { name: 'degree', label: 'Degree / Course', type: 'text', required: true },
  { name: 'institution', label: 'Institution', type: 'text', required: true },
  { name: 'duration', label: 'Duration', type: 'text', placeholder: '2022 — 2026' },
  { name: 'score', label: 'CGPA / Percentage', type: 'text', placeholder: 'CGPA: 8.7 / 10' },
  { name: 'achievements', label: 'Achievements (comma-separated)', type: 'tags' },
];

const columns = [
  { key: 'degree', label: 'Degree' },
  { key: 'institution', label: 'Institution' },
  { key: 'score', label: 'Score' },
];

export default function ManageEducation() {
  return <CrudManager title="Education" endpoint="/education" fields={fields} columns={columns} />;
}
