import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Link, useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CheckCircle2, KeyRound } from 'lucide-react';
import toast from 'react-hot-toast';
import SEO from '../../components/SEO';
import api from '../../services/api';

export default function ResetPassword() {
  const { token } = useParams();
  const navigate = useNavigate();
  const { register, handleSubmit, watch, formState: { errors, isSubmitting } } = useForm();
  const [done, setDone] = useState(false);
  const password = watch('password');

  const onSubmit = async ({ password: newPassword }) => {
    try {
      await api.post('/auth/reset-password', { token, password: newPassword });
      setDone(true);
      toast.success('Password reset — please log in.');
      setTimeout(() => navigate('/login'), 2000);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Reset link is invalid or has expired.');
    }
  };

  return (
    <>
      <SEO title="Reset Password" />
      <div className="min-h-screen flex items-center justify-center px-4">
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="glass-strong rounded-3xl p-8 md:p-10 w-full max-w-md text-center"
        >
          <Link to="/" className="font-display font-bold text-gradient text-lg block mb-8">Anurag portfolio</Link>

          {done ? (
            <>
              <CheckCircle2 size={40} className="text-cyan-400 mx-auto mb-4" />
              <h1 className="font-display text-xl font-bold mb-2">Password reset!</h1>
              <p className="text-sm text-gray-500">Redirecting you to login…</p>
            </>
          ) : (
            <>
              <h1 className="font-display text-2xl font-bold mb-1 text-left">Set a new password</h1>
              <p className="text-sm text-gray-500 mb-8 text-left">Choose something you haven't used before.</p>
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 text-left">
                <div>
                  <label className="text-xs text-gray-400 font-display mb-1.5 block">New Password</label>
                  <input
                    type="password"
                    {...register('password', { required: 'Password is required', minLength: { value: 8, message: 'At least 8 characters' } })}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-cyan-400/60"
                    placeholder="••••••••"
                  />
                  {errors.password && <p className="text-xs text-red-400 mt-1">{errors.password.message}</p>}
                </div>
                <div>
                  <label className="text-xs text-gray-400 font-display mb-1.5 block">Confirm Password</label>
                  <input
                    type="password"
                    {...register('confirmPassword', { validate: (v) => v === password || 'Passwords do not match' })}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-cyan-400/60"
                    placeholder="••••••••"
                  />
                  {errors.confirmPassword && <p className="text-xs text-red-400 mt-1">{errors.confirmPassword.message}</p>}
                </div>
                <button type="submit" disabled={isSubmitting} className="btn btn-primary w-full justify-center disabled:opacity-60">
                  {isSubmitting ? 'Resetting…' : <>Reset Password <KeyRound size={15} /></>}
                </button>
              </form>
            </>
          )}
        </motion.div>
      </div>
    </>
  );
}
