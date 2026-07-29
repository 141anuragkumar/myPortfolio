import { useState } from 'react';
import { FileText, UploadCloud, Download, Loader2 } from 'lucide-react';
import toast from 'react-hot-toast';
import api, { API_BasE } from '../../services/api';
import useApiData from '../../hooks/useApiData';

export default function ManageResume() {
  const { data: resume, loading, refetch } = useApiData('/resume', { initial: null });
  const [file, setFile] = useState(null);
  const [uploading, setUploading] = useState(false);

  async function handleUpload(e) {
    e.preventDefault();
    if (!file) return toast.error('Choose a PDF first.');
    setUploading(true);
    try {
      const fd = new FormData();
      fd.append('resume', file);
      await api.post('/resume', fd, { headers: { 'Content-Type': 'multipart/form-data' } });
      toast.success('Resume updated — live on the site now.');
      setFile(null);
      refetch();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Upload failed.');
    } finally {
      setUploading(false);
    }
  }

  return (
    <div>
      <h1 className="font-display text-2xl font-bold mb-6">Resume</h1>

      <div className="glass rounded-2xl p-6 max-w-lg">
        {loading ? (
          <Loader2 className="animate-spin text-cyan-400" />
        ) : resume?.url ? (
          <div className="flex items-center gap-3 mb-6 p-4 rounded-xl bg-white/5">
            <FileText size={20} className="text-cyan-300" />
            <div className="flex-1">
              <p className="text-sm font-medium">Current resume</p>
              <p className="text-xs text-gray-500">Updated {new Date(resume.updatedAt).toLocaleDateString()}</p>
            </div>
            <a href={`${API_BasE}/resume/download`} className="btn btn-ghost !py-1.5 !px-3 text-xs">
              <Download size={13} /> View
            </a>
          </div>
        ) : (
          <p className="text-sm text-gray-500 mb-6">No resume uploaded yet.</p>
        )}

        <form onSubmit={handleUpload} className="space-y-4">
          <label className="text-xs text-gray-400 font-display block mb-1.5">Upload new resume (PDF)</label>
          <input
            type="file"
            accept="application/pdf"
            onChange={(e) => setFile(e.target.files[0])}
            className="w-full bg-white/5 border border-white/10 rounded-xl px-3.5 py-2.5 text-sm file:mr-3 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:bg-cyan-500/20 file:text-cyan-300 file:text-xs"
          />
          <button type="submit" disabled={uploading} className="btn btn-primary w-full justify-center disabled:opacity-60">
            {uploading ? 'Uploading…' : <>Upload <UploadCloud size={15} /></>}
          </button>
        </form>
      </div>
    </div>
  );
}
