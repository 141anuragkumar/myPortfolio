import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Mail, CheckCircle2 } from 'lucide-react';
import toast from 'react-hot-toast';
import SEO from '../../components/SEO';
import { useAuth } from '../../context/AuthContext';

export default function ForgotPassword() {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm();
  const { forgotPassword } = useAuth();
  const [sent, setSent] = useState(false);

  const onSubmit = async ({ email }) => {
    try {
      await forgotPassword(email);
      setSent(true);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Something went wrong.');
    }
  };

  return (
    <>
      <SEO title="Forgot Password" />
      <div className="min-h-screen flex items-center justify-center px-4">
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="glass-strong rounded-3xl p-8 md:p-10 w-full max-w-md text-center"
        >
          <Link to="/" className="font-display font-bold text-gradient text-lg block mb-8">Anurag portfolio</Link>

          {sent ? (
            <>
              <CheckCircle2 size={40} className="text-cyan-400 mx-auto mb-4" />
              <h1 className="font-display text-xl font-bold mb-2">Check your email</h1>
              <p className="text-sm text-gray-500">If an account exists for that address, a reset link is on its way.</p>
            </>
          ) : (
            <>
              <h1 className="font-display text-2xl font-bold mb-1 text-left">Reset your password</h1>
              <p className="text-sm text-gray-500 mb-8 text-left">We'll email you a link to set a new one.</p>
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 text-left">
                <div>
                  <label className="text-xs text-gray-400 font-display mb-1.5 block">Email</label>
                  <div className="relative">
                    <Mail size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500" />
                    <input
                      type="email"
                      {...register('email', { required: 'Email is required' })}
                      className="w-full bg-white/5 border border-white/10 rounded-xl pl-10 pr-4 py-3 text-sm focus:outline-none focus:border-cyan-400/60"
                      placeholder="you@example.com"
                    />
                  </div>
                  {errors.email && <p className="text-xs text-red-400 mt-1">{errors.email.message}</p>}
                </div>
                <button type="submit" disabled={isSubmitting} className="btn btn-primary w-full justify-center disabled:opacity-60">
                  {isSubmitting ? 'Sending…' : 'Send reset link'}
                </button>
              </form>
            </>
          )}

          <p className="text-sm text-gray-500 mt-6">
            <Link to="/login" className="text-cyan-400 hover:underline">Back to login</Link>
          </p>
        </motion.div>
      </div>
    </>
  );
}
