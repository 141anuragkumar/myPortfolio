import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { motion, AnimatePresence } from 'framer-motion';
import toast from 'react-hot-toast';
import { Mail, MapPin, Phone, Send, CheckCircle2, Github, Linkedin } from 'lucide-react';
import SEO from '../components/SEO';
import Reveal from '../components/Reveal';
import api from '../services/api';

export default function Contact() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm();
  const [sent, setSent] = useState(false);

  const onSubmit = async (values) => {
    try {
      await api.post('/messages', values);
      setSent(true);
      reset();
      toast.success('Message sent — I\'ll reply soon!');
      setTimeout(() => setSent(false), 4000);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Something went wrong. Please try again.');
    }
  };

  return (
    <>
      <SEO title="Contact" description="Get in touch with Anurag Sharma for opportunities and collaborations." />

      <section className="section grid lg:grid-cols-5 gap-10">
        <Reveal type="slideLeft" className="lg:col-span-2 space-y-6">
          <div>
            <p className="text-cyan-400 font-display text-sm mb-2">// Get in Touch</p>
            <h1 className="font-display text-3xl md:text-4xl font-bold mb-3">Let's build something.</h1>
            <p className="text-gray-400">Open to internships, full-time roles, and interesting collaborations.</p>
          </div>

          <div className="space-y-3">
            {[
              { icon: Mail, label: 'anurag.sharma@example.com', href: 'mailto:anurag.sharma@example.com' },
              { icon: Phone, label: '+91 98765 43210', href: 'tel:+919876543210' },
              { icon: MapPin, label: 'India (open to remote/relocation)', href: null },
            ].map(({ icon: Icon, label, href }) => (
              <div key={label} className="glass rounded-xl p-4 flex items-center gap-3">
                <Icon size={16} className="text-cyan-400 shrink-0" />
                {href ? (
                  <a href={href} className="text-sm text-gray-300 hover:text-white transition-colors">{label}</a>
                ) : (
                  <span className="text-sm text-gray-300">{label}</span>
                )}
              </div>
            ))}
          </div>

          <div className="flex gap-3">
            <a href="https://github.com/yourusername" target="_blank" rel="noopener noreferrer" className="glass p-3 rounded-full hover:border-cyan-400/50 hover:-translate-y-1 transition-all duration-300">
              <Github size={17} />
            </a>
            <a href="https://linkedin.com/in/yourusername" target="_blank" rel="noopener noreferrer" className="glass p-3 rounded-full hover:border-cyan-400/50 hover:-translate-y-1 transition-all duration-300">
              <Linkedin size={17} />
            </a>
          </div>

          <div className="rounded-2xl overflow-hidden glass h-48">
            <iframe
              title="Location map"
              className="w-full h-full grayscale opacity-70"
              loading="lazy"
              src="https://www.google.com/maps?q=India&output=embed"
            />
          </div>
        </Reveal>

        <Reveal type="slideRight" className="lg:col-span-3">
          <div className="glass-strong rounded-3xl p-6 md:p-10 relative overflow-hidden">
            <AnimatePresence>
              {sent && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="absolute inset-0 z-10 bg-[#0b0f16]/90 backdrop-blur-sm flex flex-col items-center justify-center"
                >
                  <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', bounce: 0.5 }}>
                    <CheckCircle2 size={56} className="text-cyan-400 mb-3" />
                  </motion.div>
                  <p className="font-display font-semibold text-lg">Message sent!</p>
                  <p className="text-sm text-gray-400 mt-1">I'll get back to you within 24 hours.</p>
                </motion.div>
              )}
            </AnimatePresence>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className="text-xs text-gray-400 font-display mb-1.5 block">Name</label>
                  <input
                    {...register('name', { required: 'Name is required' })}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-cyan-400/60 transition-colors"
                    placeholder="Your name"
                  />
                  {errors.name && <p className="text-xs text-red-400 mt-1">{errors.name.message}</p>}
                </div>
                <div>
                  <label className="text-xs text-gray-400 font-display mb-1.5 block">Email</label>
                  <input
                    type="email"
                    {...register('email', {
                      required: 'Email is required',
                      pattern: { value: /^\S+@\S+\.\S+$/, message: 'Enter a valid email' },
                    })}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-cyan-400/60 transition-colors"
                    placeholder="you@example.com"
                  />
                  {errors.email && <p className="text-xs text-red-400 mt-1">{errors.email.message}</p>}
                </div>
              </div>

              <div>
                <label className="text-xs text-gray-400 font-display mb-1.5 block">Subject</label>
                <input
                  {...register('subject', { required: 'Subject is required' })}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-cyan-400/60 transition-colors"
                  placeholder="What's this about?"
                />
                {errors.subject && <p className="text-xs text-red-400 mt-1">{errors.subject.message}</p>}
              </div>

              <div>
                <label className="text-xs text-gray-400 font-display mb-1.5 block">Message</label>
                <textarea
                  rows={5}
                  {...register('message', { required: 'Message is required', minLength: { value: 10, message: 'Please write a bit more' } })}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-cyan-400/60 transition-colors resize-none"
                  placeholder="Tell me about the opportunity or idea…"
                />
                {errors.message && <p className="text-xs text-red-400 mt-1">{errors.message.message}</p>}
              </div>

              <button type="submit" disabled={isSubmitting} className="btn btn-primary w-full sm:w-auto disabled:opacity-60">
                {isSubmitting ? 'Sending…' : <>Send Message <Send size={15} /></>}
              </button>
            </form>
          </div>
        </Reveal>
      </section>
    </>
  );
}
