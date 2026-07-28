import { useForm } from 'react-hook-form';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { UserPlus } from 'lucide-react';
import toast from 'react-hot-toast';
import SEO from '../../components/SEO';
import { useAuth } from '../../context/AuthContext';

export default function Register() {
  const { register: rhfRegister, handleSubmit, watch, formState: { errors, isSubmitting } } = useForm();
  const { register } = useAuth();
  const navigate = useNavigate();
  const password = watch('password');

  const onSubmit = async (values) => {
    try {
      await register(values);
      navigate('/admin');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Registration failed.');
    }
  };

  return (
    <>
      <SEO title="Register" />
      <div className="min-h-screen flex items-center justify-center px-4">
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.6, ease: [0.16, 0.84, 0.44, 1] }}
          className="glass-strong rounded-3xl p-8 md:p-10 w-full max-w-md"
        >
          <Link to="/" className="font-display font-bold text-gradient text-lg block mb-8">Anurag portfolio</Link>
          <h1 className="font-display text-2xl font-bold mb-1">Create account</h1>
          <p className="text-sm text-gray-500 mb-8">Owner-only signup for portfolio admin access.</p>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div>
              <label className="text-xs text-gray-400 font-display mb-1.5 block">Name</label>
              <input
                {...rhfRegister('name', { required: 'Name is required' })}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-cyan-400/60"
                placeholder="Anurag Sharma"
              />
              {errors.name && <p className="text-xs text-red-400 mt-1">{errors.name.message}</p>}
            </div>
            <div>
              <label className="text-xs text-gray-400 font-display mb-1.5 block">Email</label>
              <input
                type="email"
                {...rhfRegister('email', { required: 'Email is required' })}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-cyan-400/60"
                placeholder="you@example.com"
              />
              {errors.email && <p className="text-xs text-red-400 mt-1">{errors.email.message}</p>}
            </div>
            <div>
              <label className="text-xs text-gray-400 font-display mb-1.5 block">Password</label>
              <input
                type="password"
                {...rhfRegister('password', { required: 'Password is required', minLength: { value: 8, message: 'At least 8 characters' } })}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-cyan-400/60"
                placeholder="••••••••"
              />
              {errors.password && <p className="text-xs text-red-400 mt-1">{errors.password.message}</p>}
            </div>
            <div>
              <label className="text-xs text-gray-400 font-display mb-1.5 block">Confirm Password</label>
              <input
                type="password"
                {...rhfRegister('confirmPassword', {
                  required: 'Please confirm your password',
                  validate: (v) => v === password || 'Passwords do not match',
                })}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-cyan-400/60"
                placeholder="••••••••"
              />
              {errors.confirmPassword && <p className="text-xs text-red-400 mt-1">{errors.confirmPassword.message}</p>}
            </div>
            <div>
              <label className="text-xs text-gray-400 font-display mb-1.5 block">Admin invite code</label>
              <input
                {...rhfRegister('inviteCode', { required: 'An invite code is required to register as admin' })}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-cyan-400/60"
                placeholder="Set in backend .env as ADMIN_INVITE_CODE"
              />
              {errors.inviteCode && <p className="text-xs text-red-400 mt-1">{errors.inviteCode.message}</p>}
            </div>

            <button type="submit" disabled={isSubmitting} className="btn btn-primary w-full justify-center disabled:opacity-60">
              {isSubmitting ? 'Creating account…' : <>Create Account <UserPlus size={16} /></>}
            </button>
          </form>

          <p className="text-sm text-gray-500 text-center mt-6">
            Already have an account? <Link to="/login" className="text-cyan-400 hover:underline">Log in</Link>
          </p>
        </motion.div>
      </div>
    </>
  );
}
