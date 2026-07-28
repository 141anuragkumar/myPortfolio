import { useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Download, ShieldCheck, X, Eye } from 'lucide-react';
import SEO from '../components/SEO';
import Reveal from '../components/Reveal';
import useApiData from '../hooks/useApiData';

const FALLBACK = [
  { _id: '1', title: 'AWS Cloud Practitioner', issuer: 'Amazon Web Services', date: '2025', image: null, fileUrl: '#', verifyUrl: '#' },
  { _id: '2', title: 'Machine Learning Specialization', issuer: 'DeepLearning.AI', date: '2024', image: null, fileUrl: '#', verifyUrl: '#' },
  { _id: '3', title: 'Full-Stack Open', issuer: 'University of Helsinki', date: '2024', image: null, fileUrl: '#', verifyUrl: '#' },
];

export default function Certificates() {
  const { data, loading } = useApiData('/certificates');
  const items = data?.length ? data : FALLBACK;
  const scrollerRef = useRef(null);
  const [preview, setPreview] = useState(null);

  const scrollBy = (dir) => {
    scrollerRef.current?.scrollBy({ left: dir * 340, behavior: 'smooth' });
  };

  return (
    <>
      <SEO title="Certificates" description="Certifications earned by Anurag Sharma across cloud, AI/ML, and web development." />

      <section className="section">
        <Reveal type="fadeIn" className="flex items-end justify-between mb-10 flex-wrap gap-4">
          <div>
            <p className="text-cyan-400 font-display text-sm mb-2">// Certifications</p>
            <h1 className="font-display text-3xl md:text-4xl font-bold">Certificates</h1>
          </div>
          {!loading && items.length > 3 && (
            <div className="flex gap-2">
              <button onClick={() => scrollBy(-1)} className="glass p-2.5 rounded-full hover:border-cyan-400/50">
                <ChevronLeft size={18} />
              </button>
              <button onClick={() => scrollBy(1)} className="glass p-2.5 rounded-full hover:border-cyan-400/50">
                <ChevronRight size={18} />
              </button>
            </div>
          )}
        </Reveal>

        <div ref={scrollerRef} className="flex gap-6 overflow-x-auto pb-4 snap-x snap-mandatory scroll-pl-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {items.map((c, i) => (
            <Reveal key={c._id || i} type="scaleUp" delay={i * 0.05} className="snap-start shrink-0 w-72">
              <div className="glass gradient-border rounded-2xl overflow-hidden h-full">
                <div className="h-40 bg-white/5 flex items-center justify-center relative group cursor-pointer" onClick={() => setPreview(c)}>
                  {c.image ? (
                    <img src={c.image} alt={c.title} className="w-full h-full object-cover" />
                  ) : (
                    <span className="text-4xl">🏅</span>
                  )}
                  <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <Eye size={20} className="text-white" />
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="font-display font-semibold text-sm mb-1 line-clamp-1">{c.title}</h3>
                  <p className="text-xs text-gray-500 mb-4">{c.issuer} · {c.date}</p>
                  <div className="flex gap-2">
                    <a href={c.fileUrl} download className="btn btn-ghost !px-3 !py-1.5 text-xs flex-1 justify-center">
                      <Download size={13} /> Download
                    </a>
                    {c.verifyUrl && (
                      <a href={c.verifyUrl} target="_blank" rel="noopener noreferrer" className="btn btn-ghost !px-3 !py-1.5 text-xs">
                        <ShieldCheck size={13} />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <AnimatePresence>
        {preview && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[200] bg-black/80 backdrop-blur-md flex items-center justify-center p-6"
            onClick={() => setPreview(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-strong rounded-2xl max-w-2xl w-full p-6 relative"
            >
              <button onClick={() => setPreview(null)} className="absolute top-4 right-4 glass p-2 rounded-full">
                <X size={16} />
              </button>
              <div className="aspect-video rounded-xl bg-white/5 flex items-center justify-center mb-4">
                {preview.image ? (
                  <img src={preview.image} alt={preview.title} className="w-full h-full object-contain rounded-xl" />
                ) : (
                  <span className="text-6xl">🏅</span>
                )}
              </div>
              <h3 className="font-display text-lg font-semibold">{preview.title}</h3>
              <p className="text-sm text-gray-500">{preview.issuer} · {preview.date}</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
