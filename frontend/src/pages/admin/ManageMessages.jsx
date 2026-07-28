import { Trash2, Mail, Loader2 } from 'lucide-react';
import toast from 'react-hot-toast';
import useApiData from '../../hooks/useApiData';
import api from '../../services/api';

export default function ManageMessages() {
  const { data: messages, loading, refetch } = useApiData('/messages');

  async function handleDelete(id) {
    if (!confirm('Delete this message?')) return;
    try {
      await api.delete(`/messages/${id}`);
      toast.success('Deleted');
      refetch();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Delete failed.');
    }
  }

  return (
    <div>
      <h1 className="font-display text-2xl font-bold mb-6">Messages</h1>

      {loading ? (
        <div className="glass rounded-2xl p-10 flex justify-center"><Loader2 className="animate-spin text-cyan-400" /></div>
      ) : messages?.length === 0 ? (
        <div className="glass rounded-2xl p-10 text-center text-gray-500 text-sm">No messages yet.</div>
      ) : (
        <div className="space-y-3">
          {messages?.map((m) => (
            <div key={m._id} className="glass rounded-2xl p-5">
              <div className="flex items-start justify-between gap-4 mb-2">
                <div>
                  <p className="font-display font-semibold">{m.subject}</p>
                  <p className="text-xs text-gray-500 mt-0.5">
                    {m.name} · <a href={`mailto:${m.email}`} className="text-cyan-400 hover:underline">{m.email}</a>
                  </p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <span className="text-xs text-gray-500">{new Date(m.createdAt).toLocaleDateString()}</span>
                  <a href={`mailto:${m.email}`} className="p-2 rounded-lg glass hover:border-cyan-400/50"><Mail size={13} /></a>
                  <button onClick={() => handleDelete(m._id)} className="p-2 rounded-lg glass hover:border-red-400/50 text-red-400">
                    <Trash2 size={13} />
                  </button>
                </div>
              </div>
              <p className="text-sm text-gray-400">{m.message}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
