import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, Download, ArrowRight, ChevronDown, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';
import Reveal, { StaggerGroup, StaggerItem } from '../components/Reveal';
import TiltCard from '../components/TiltCard';
import useTyping from '../hooks/useTyping';
import useCountUp from '../hooks/useCountUp';
import useApiData from '../hooks/useApiData';
import { API_BASE } from '../services/api';

const ROLES = ['Software Development Engineer', 'Full-Stack Developer', 'AI Engineer'];

function Stat({ label, target, suffix = '' }) {
  const [ref, value] = useCountUp(target);
  return (
    <div ref={ref} className="text-center">
      <p className="font-display text-3xl md:text-4xl font-bold text-gradient">
        {value}
        {suffix}
      </p>
      <p className="text-xs md:text-sm text-gray-500 mt-1">{label}</p>
    </div>
  );
}

export default function Home() {
  const typed = useTyping(ROLES);
  const { data: profile } = useApiData('/auth/public-profile', { initial: null });
  const { data: projects, loading } = useApiData('/projects?featured=true&limit=3');

  return (
    <>
      <SEO
        title="Home"
        description="Anurag kumar — Final year B.Tech CSE (AI) student building full-stack products and AI systems."
      />

      {/* ============ HERO ============ */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden">
        <div className="section grid lg:grid-cols-2 gap-12 items-center relative z-10">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.7 }}
              className="inline-flex items-center gap-2 glass rounded-full px-4 py-1.5 text-xs text-cyan-300 mb-6"
            >
              <Sparkles size={13} /> Open to SDE · Full-Stack · Java Developement
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25, duration: 0.8, ease: [0.16, 0.84, 0.44, 1] }}
              className="font-display text-4xl sm:text-5xl md:text-6xl font-bold leading-[1.1] mb-4"
            >
              Hi, I'm <span className="text-gradient">Anurag</span>
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.7 }}
              className="h-8 mb-5"
            >
              <p className="font-display text-lg md:text-2xl text-gray-300">
                {typed}
                <span className="inline-block w-[2px] h-5 bg-cyan-400 ml-1 align-middle animate-pulse" />
              </p>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.7 }}
              className="text-gray-400 max-w-lg mb-8 leading-relaxed"
            >
              Final-year B.Tech CSE (AI) student who builds production-grade web apps
              . I care about clean architecture, fast interfaces, and shipping things that actually work.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.65, duration: 0.7 }}
              className="flex flex-wrap gap-3 mb-8"
            >
              <a href="https://drive.google.com/uc?export=download&id=1sj0CLBbGWx5AILzCIXX7SXvS7Pm7asJY"
              
              className="btn btn-primary">
                <Download size={16} /> Download Resume
              </a>
              <Link to="/projects" className="btn btn-ghost">
                View Projects <ArrowRight size={16} />
              </Link>
              <Link to="/contact" className="btn btn-ghost">
                Hire Me
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8, duration: 0.7 }}
              className="flex gap-3"
            >
              {[
                { icon: Github, href: 'https://github.com/141anuragkumar' },
                { icon: Linkedin, href: 'https://linkedin.com/in/anuragkumar002' },
                { icon: Mail, href: 'mailto:anuragkumr.dev@gamil.com.com' },
              ].map(({ icon: Icon, href }, i) => (
                <a
                  key={i}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass p-3 rounded-full hover:border-cyan-400/50 hover:-translate-y-1 transition-all duration-300"
                >
                  <Icon size={17} />
                </a>
              ))}
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3, duration: 0.9, ease: [0.16, 0.84, 0.44, 1] }}
            className="relative flex justify-center"
          >
            <div className="animate-float relative">
            <div className="relative border border-white/15 rounded-full glass-strong p-2 w-72 h-72 sm:w-80 sm:h-80 overflow-hidden">
              {profile?.avatar ? (
                <img src={profile.avatar} alt="Anurag Kumar" className="w-full h-full object-cover rounded-full" />
              ) : (
                <div className="w-full h-full rounded-full bg-gradient-to-br from-blue-500/20 via-cyan-500/10 to-violet-500/20 flex items-center justify-center text-7xl"> 
                🧑‍💻 
              </div>
               )}
            </div>
          </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-gray-500"
        >
          <span className="text-xs tracking-widest">SCROLL</span>
          <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 1.6, repeat: Infinity }}>
            <ChevronDown size={18} />
          </motion.div>
        </motion.div>
      </section>

      {/* ============ QUICK STATS ============ */}
      <section className="section !pt-0">
        <Reveal type="scaleUp">
          <div className="glass-strong rounded-3xl p-8 md:p-10 grid grid-cols-2 md:grid-cols-4 gap-8">
            <Stat label="Projects Built" target={5} suffix="+" />
            <Stat label="DSA Problems" target={50} suffix="+" />
            <Stat label="CGPA" target={7} />
            <Stat label="Internships" target={1} />
          </div>
        </Reveal>
      </section>

      {/* ============ FEATURED PROJECTS ============ */}
      <section className="section">
        <Reveal type="fadeIn">
          <p className="text-cyan-400 font-display text-sm mb-2 tracking-wide">// Featured Work</p>
          <h2 className="font-display text-3xl md:text-4xl font-bold mb-3">Projects I'm proud of</h2>
          <p className="text-gray-400 max-w-xl mb-10">A snapshot of what I've been building lately.</p>
        </Reveal>

        <StaggerGroup className="grid md:grid-cols-3 gap-6" stagger={0.12}>
          {loading &&
            [1, 2, 3].map((i) => (
              <StaggerItem key={i}>
                <div className="glass rounded-2xl h-72 skeleton" />
              </StaggerItem>
            ))}
          {!loading && projects?.length === 0 && (
            <p className="text-gray-500 col-span-3 text-center py-10">
              No projects added yet, add some from the admin dashboard.
            </p>
          )}
          {!loading &&
            projects?.map((p) => (
              <StaggerItem key={p._id || p.slug} type="fadeIn">
                <TiltCard className="rounded-2xl">
                  <Link to={`/project/${p.slug}`} className="glass gradient-border rounded-2xl overflow-hidden block group h-full">
                    <div className="h-44 overflow-hidden bg-white/5">
                      {p.image ? (
                        <img
                          src={p.image}
                          alt={p.title}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-4xl"></div>
                      )}
                    </div>
                    <div className="p-5">
                      <h3 className="font-display font-semibold mb-1.5">{p.title}</h3>
                      <p className="text-sm text-gray-400 line-clamp-2 mb-3">{p.shortDescription}</p>
                      <div className="flex flex-wrap gap-1.5">
                        {p.techStack?.slice(0, 3).map((t) => (
                          <span key={t} className="text-[11px] px-2 py-1 rounded-full bg-white/5 border border-white/10 text-gray-300">
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  </Link>
                </TiltCard>
              </StaggerItem>
            ))}
        </StaggerGroup>

        <Reveal className="text-center mt-10" type="fadeIn">
          <Link to="/projects" className="btn btn-ghost">
            See all projects <ArrowRight size={16} />
          </Link>
        </Reveal>
      </section>
    </>
  );
}
