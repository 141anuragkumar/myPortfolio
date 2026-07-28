import CrudManager from '../../components/admin/CrudManager';

const fields = [
  { name: 'name', label: 'Skill Name', type: 'text', required: true, placeholder: 'React' },
  {
    name: 'category', label: 'Category', type: 'select', required: true,
    options: ['Frontend', 'Backend', 'Languages', 'Databases', 'AI & ML', 'Cloud', 'Tools'],
  },
  { name: 'level', label: 'Proficiency % (0-100)', type: 'number', required: true },
  { name: 'icon', label: 'Icon (emoji)', type: 'text', placeholder: '⚛️' },
];

const columns = [
  { key: 'name', label: 'Skill' },
  { key: 'category', label: 'Category' },
  { key: 'level', label: 'Level', render: (i) => `${i.level}%` },
];

export default function ManageSkills() {
  return <CrudManager title="Skills" endpoint="/skills" fields={fields} columns={columns} />;
}
