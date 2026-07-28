import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Home } from 'lucide-react';
import SEO from '../components/SEO';

export default function NotFound() {
  return (
    <>
      <SEO title="Page Not Found" />
      <section className="section min-h-[70vh] flex flex-col items-center justify-center text-center">
        <motion.p
          initial={{ opacity: 0, scale: 0.7 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: [0.16, 0.84, 0.44, 1] }}
          className="font-display text-8xl md:text-9xl font-bold text-gradient mb-2"
        >
          404
        </motion.p>
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.6 }}
          className="text-gray-400 mb-8"
        >
          This page doesn't exist — maybe it moved, or was never here.
        </motion.p>
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, duration: 0.6 }}>
          <Link to="/" className="btn btn-primary">
            <Home size={16} /> Back home
          </Link>
        </motion.div>
      </section>
    </>
  );
}
