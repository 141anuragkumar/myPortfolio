import CrudManager from '../../components/admin/CrudManager';

const fields = [
  { name: 'title', label: 'Title', type: 'text', required: true },
  { name: 'category', label: 'Category', type: 'text', placeholder: 'hackathons, events, campus…' },
  { name: 'image', label: 'Image', type: 'file', required: true },
];

const columns = [
  { key: 'title', label: 'Title' },
  { key: 'category', label: 'Category' },
];

export default function ManageGallery() {
  return <CrudManager title="Gallery" endpoint="/gallery" fields={fields} columns={columns} />;
}
