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

  return (
    <div className="max-w-lg space-y-8">
      <h1 className="font-display text-2xl font-bold">Profile</h1>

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
