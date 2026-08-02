import { useState } from 'react';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import { useAuth } from '../../context/AuthContext';
import api from '../../services/api';

export default function ManageProfile() {
  const { user, refetch } = useAuth();
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({
    defaultValues: { name: user?.name, email: user?.email },
  });
  const pwForm = useForm();
  const [avatarFile, setAvatarFile] = useState(null);
  const [uploading, setUploading] = useState(false);

  async function onProfileSubmit(values) {
    try {
      await api.put('/auth/me', values);
      toast.success('Profile updated');
      refetch();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Update failed.');
    }
  }

  async function onPasswordSubmit(values) {
    try {
      await api.put('/auth/change-password', values);
      toast.success('Password changed');
      pwForm.reset();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Password change failed.');
    }
  }

  async function handleAvatarUpload() {
    if (!avatarFile) return toast.error('Choose a JPEG/PNG image first.');
    setUploading(true);
    try {
      const fd = new FormData();
      fd.append('avatar', avatarFile);
      await api.post('/auth/avatar', fd, { headers: { 'Content-Type': 'multipart/form-data' } });
      toast.success('Photo updated — live on the site now.');
      setAvatarFile(null);
      refetch();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Upload failed.');
    } finally {
      setUploading(false);
    }
  }

  return (
    <div className="max-w-lg space-y-8">
      <h1 className="font-display text-2xl font-bold">Profile</h1>

      <div className="glass rounded-2xl p-6">
        <h2 className="font-display font-semibold mb-4">Profile Photo</h2>
        <div className="flex items-center gap-4 mb-4">
          <div className="w-16 h-16 rounded-full overflow-hidden glass-strong flex items-center justify-center text-2xl shrink-0">
            {user?.avatar ? (
              <img src={user.avatar} alt="Profile" className="w-full h-full object-cover" />
            ) : (
              ''
            )}
          </div>
          <div className="flex-1">
            <input
              type="file"
              accept="image/jpeg,image/jpg,image/png"
              onChange={(e) => setAvatarFile(e.target.files[0])}
              className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-sm file:mr-3 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:bg-cyan-500/20 file:text-cyan-300 file:text-xs"
            />
          </div>
        </div>
        <button onClick={handleAvatarUpload} disabled={uploading} className="btn btn-primary text-sm !py-2">
          {uploading ? 'Uploading…' : 'Upload Photo'}
        </button>
      </div>

      <div className="glass rounded-2xl p-6">
        <h2 className="font-display font-semibold mb-4">Basic Info</h2>
        <form onSubmit={handleSubmit(onProfileSubmit)} className="space-y-4">
          <div>
            <label className="text-xs text-gray-400 font-display mb-1.5 block">Name</label>
            <input {...register('name', { required: true })} className="w-full bg-white/5 border border-white/10 rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:border-cyan-400/60" />
          </div>
          <div>
            <label className="text-xs text-gray-400 font-display mb-1.5 block">Email</label>
            <input type="email" {...register('email', { required: true })} className="w-full bg-white/5 border border-white/10 rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:border-cyan-400/60" />
          </div>
          <button type="submit" disabled={isSubmitting} className="btn btn-primary text-sm !py-2">Save</button>
        </form>
      </div>

      <div className="glass rounded-2xl p-6">
        <h2 className="font-display font-semibold mb-4">Change Password</h2>
        <form onSubmit={pwForm.handleSubmit(onPasswordSubmit)} className="space-y-4">
          <div>
            <label className="text-xs text-gray-400 font-display mb-1.5 block">Current Password</label>
            <input type="password" {...pwForm.register('currentPassword', { required: true })} className="w-full bg-white/5 border border-white/10 rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:border-cyan-400/60" />
          </div>
          <div>
            <label className="text-xs text-gray-400 font-display mb-1.5 block">New Password</label>
            <input type="password" {...pwForm.register('newPassword', { required: true, minLength: 8 })} className="w-full bg-white/5 border border-white/10 rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:border-cyan-400/60" />
          </div>
          <button type="submit" disabled={pwForm.formState.isSubmitting} className="btn btn-primary text-sm !py-2">Update Password</button>
        </form>
      </div>
    </div>
  );
}