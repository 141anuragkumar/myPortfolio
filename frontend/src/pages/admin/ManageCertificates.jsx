import CrudManager from '../../components/admin/CrudManager';

const fields = [
  { name: 'title', label: 'Title', type: 'text', required: true },
  { name: 'issuer', label: 'Issuer', type: 'text', required: true },
  { name: 'date', label: 'Date', type: 'text', placeholder: '2025' },
  { name: 'verifyUrl', label: 'Verification URL', type: 'text' },
  { name: 'image', label: 'Certificate Image / PDF', type: 'file' },
];

const columns = [
  { key: 'title', label: 'Title' },
  { key: 'issuer', label: 'Issuer' },
  { key: 'date', label: 'Date' },
];

export default function ManageCertificates() {
  return <CrudManager title="Certificates" endpoint="/certificates" fields={fields} columns={columns} />;
}
