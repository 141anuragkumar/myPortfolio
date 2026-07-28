import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import toast from 'react-hot-toast';
import { Plus, Pencil, Trash2, X, Loader2 } from 'lucide-react';
import api from '../../services/api';
import useApiData from '../../hooks/useApiData';

/**
 * CrudManager — a single reusable component that renders a full CRUD UI
 * (list + create + edit + delete) for any REST resource, driven entirely
 * by a field schema. Used for Projects, Skills, Experience, Education,
 * Certificates, and Gallery so there's no duplicated admin code.
 *
 * fields: [{ name, label, type: 'text'|'textarea'|'number'|'select'|'checkbox'|'file'|'tags', options?, required? }]
 * columns: [{ key, label, render?: (item) => node }]
 */
export default function CrudManager({ title, endpoint, fields, columns }) {
  const { data, loading, refetch } = useApiData(endpoint);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({});
  const [saving, setSaving] = useState(false);

  function openCreate() {
    const initial = {};
    fields.forEach((f) => {
      initial[f.name] = f.type === 'checkbox' ? false : f.type === 'tags' ? '' : '';
    });
    setForm(initial);
    setEditing(null);
    setModalOpen(true);
  }

  function openEdit(item) {
    const initial = {};
    fields.forEach((f) => {
      let val = item[f.name];
      if (f.type === 'tags' && Array.isArray(val)) val = val.join(', ');
      initial[f.name] = val ?? (f.type === 'checkbox' ? false : '');
    });
    setForm(initial);
    setEditing(item);
    setModalOpen(true);
  }

  function updateField(name, value) {
    setForm((f) => ({ ...f, [name]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setSaving(true);
    try {
      const hasFile = fields.some((f) => f.type === 'file' && form[f.name] instanceof File);
      let payload;
      let headers = {};

      if (hasFile) {
        payload = new FormData();
        fields.forEach((f) => {
          let val = form[f.name];
          if (f.type === 'tags' && typeof val === 'string') {
            val.split(',').map((s) => s.trim()).filter(Boolean).forEach((v) => payload.append(f.name, v));
            return;
          }
          if (val !== undefined && val !== null) payload.append(f.name, val);
        });
        headers = { 'Content-Type': 'multipart/form-data' };
      } else {
        payload = {};
        fields.forEach((f) => {
          let val = form[f.name];
          if (f.type === 'tags' && typeof val === 'string') {
            val = val.split(',').map((s) => s.trim()).filter(Boolean);
          }
          payload[f.name] = val;
        });
      }

      if (editing) {
        await api.put(`${endpoint}/${editing._id}`, payload, { headers });
        toast.success(`${title} updated`);
      } else {
        await api.post(endpoint, payload, { headers });
        toast.success(`${title} added`);
      }
      setModalOpen(false);
      refetch();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Save failed.');
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(item) {
    if (!confirm(`Delete this ${title.toLowerCase()} entry? This cannot be undone.`)) return;
    try {
      await api.delete(`${endpoint}/${item._id}`);
      toast.success('Deleted');
      refetch();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Delete failed.');
    }
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="font-display text-2xl font-bold">{title}</h1>
        <button onClick={openCreate} className="btn btn-primary !py-2 !px-4 text-sm">
          <Plus size={15} /> Add {title.replace(/s$/, '')}
        </button>
      </div>

      <div className="glass rounded-2xl overflow-hidden">
        {loading ? (
          <div className="p-10 flex justify-center"><Loader2 className="animate-spin text-cyan-400" /></div>
        ) : data?.length === 0 ? (
          <p className="p-10 text-center text-gray-500 text-sm">No entries yet — add your first one.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-white/10 text-left text-gray-500">
                  {columns.map((c) => (
                    <th key={c.key} className="px-5 py-3 font-medium">{c.label}</th>
                  ))}
                  <th className="px-5 py-3" />
                </tr>
              </thead>
              <tbody>
                {data?.map((item) => (
                  <tr key={item._id} className="border-b border-white/5 hover:bg-white/[0.02]">
                    {columns.map((c) => (
                      <td key={c.key} className="px-5 py-3.5 text-gray-300">
                        {c.render ? c.render(item) : String(item[c.key] ?? '—')}
                      </td>
                    ))}
                    <td className="px-5 py-3.5">
                      <div className="flex gap-2 justify-end">
                        <button onClick={() => openEdit(item)} className="p-2 rounded-lg glass hover:border-cyan-400/50">
                          <Pencil size={13} />
                        </button>
                        <button onClick={() => handleDelete(item)} className="p-2 rounded-lg glass hover:border-red-400/50 text-red-400">
                          <Trash2 size={13} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <AnimatePresence>
        {modalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[200] bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setModalOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-strong rounded-2xl w-full max-w-lg max-h-[85vh] overflow-y-auto p-6"
            >
              <div className="flex items-center justify-between mb-5">
                <h2 className="font-display font-semibold text-lg">{editing ? `Edit ${title.replace(/s$/, '')}` : `Add ${title.replace(/s$/, '')}`}</h2>
                <button onClick={() => setModalOpen(false)} className="glass p-1.5 rounded-full"><X size={15} /></button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                {fields.map((f) => (
                  <div key={f.name}>
                    <label className="text-xs text-gray-400 font-display mb-1.5 block">{f.label}{f.required && ' *'}</label>
                    {f.type === 'textarea' ? (
                      <textarea
                        rows={3}
                        required={f.required}
                        value={form[f.name] ?? ''}
                        onChange={(e) => updateField(f.name, e.target.value)}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:border-cyan-400/60 resize-none"
                      />
                    ) : f.type === 'select' ? (
                      <select
                        required={f.required}
                        value={form[f.name] ?? ''}
                        onChange={(e) => updateField(f.name, e.target.value)}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:border-cyan-400/60"
                      >
                        <option value="" disabled>Select…</option>
                        {f.options.map((o) => <option key={o} value={o}>{o}</option>)}
                      </select>
                    ) : f.type === 'checkbox' ? (
                      <input
                        type="checkbox"
                        checked={!!form[f.name]}
                        onChange={(e) => updateField(f.name, e.target.checked)}
                        className="accent-cyan-400 w-4 h-4"
                      />
                    ) : f.type === 'file' ? (
                      <input
                        type="file"
                        onChange={(e) => updateField(f.name, e.target.files[0])}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-3.5 py-2.5 text-sm file:mr-3 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:bg-cyan-500/20 file:text-cyan-300 file:text-xs"
                      />
                    ) : (
                      <input
                        type={f.type === 'number' ? 'number' : 'text'}
                        required={f.required}
                        value={form[f.name] ?? ''}
                        onChange={(e) => updateField(f.name, e.target.value)}
                        placeholder={f.placeholder}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:border-cyan-400/60"
                      />
                    )}
                    {f.hint && <p className="text-[11px] text-gray-500 mt-1">{f.hint}</p>}
                  </div>
                ))}

                <button type="submit" disabled={saving} className="btn btn-primary w-full justify-center disabled:opacity-60">
                  {saving ? 'Saving…' : editing ? 'Save Changes' : 'Create'}
                </button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
