import { useMemo, useState } from 'react';
import SEO from '../components/SEO';
import Reveal, { StaggerGroup, StaggerItem } from '../components/Reveal';
import useApiData from '../hooks/useApiData';
import { SkeletonGrid } from '../components/Skeleton';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

const FALLBACK_SKILLS = [
  { name: 'React', category: 'Frontend', level: 90, icon: '⚛️' },
  { name: 'Tailwind CSS', category: 'Frontend', level: 88, icon: '🎨' },
  { name: 'Next.js', category: 'Frontend', level: 78, icon: '▲' },
  { name: 'Node.js', category: 'Backend', level: 85, icon: '🟢' },
  { name: 'Express.js', category: 'Backend', level: 85, icon: '🚂' },
  { name: 'REST APIs', category: 'Backend', level: 88, icon: '🔌' },
  { name: 'C++', category: 'Languages', level: 88, icon: '🔷' },
  { name: 'Python', category: 'Languages', level: 85, icon: '🐍' },
  { name: 'JavaScript', category: 'Languages', level: 90, icon: '📜' },
  { name: 'MongoDB', category: 'Databases', level: 82, icon: '🍃' },
  { name: 'PostgreSQL', category: 'Databases', level: 74, icon: '🐘' },
  { name: 'TensorFlow', category: 'AI & ML', level: 76, icon: '🧠' },
  { name: 'scikit-learn', category: 'AI & ML', level: 80, icon: '📊' },
  { name: 'AWS', category: 'Cloud', level: 65, icon: '☁️' },
  { name: 'Docker', category: 'Cloud', level: 70, icon: '🐳' },
  { name: 'Git & GitHub', category: 'Tools', level: 92, icon: '🔧' },
];

function ProgressBar({ level }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  return (
    <div ref={ref} className="h-1.5 w-full rounded-full bg-white/10 overflow-hidden mt-3">
      <motion.div
        className="h-full rounded-full bg-gradient-to-r from-blue-500 via-cyan-400 to-violet-500"
        initial={{ width: 0 }}
        animate={inView ? { width: `${level}%` } : {}}
        transition={{ duration: 1.1, ease: [0.16, 0.84, 0.44, 1] }}
      />
    </div>
  );
}

function SkillCard({ skill }) {
  return (
    <div className="glass rounded-2xl p-5 hover:border-cyan-400/40 hover:-translate-y-1 transition-all duration-300 group">
      <div className="flex items-center justify-between mb-1">
        <div className="flex items-center gap-2.5">
          <span className="text-xl group-hover:scale-125 transition-transform duration-300">{skill.icon || '💡'}</span>
          <span className="font-medium text-sm">{skill.name}</span>
        </div>
        <span className="text-xs font-display text-cyan-400">{skill.level}%</span>
      </div>
      <ProgressBar level={skill.level} />
    </div>
  );
}

export default function Skills() {
  const { data, loading } = useApiData('/skills');
  const [active, setActive] = useState('All');

  const skills = data?.length ? data : FALLBACK_SKILLS;
  const categories = useMemo(() => ['All', ...new Set(skills.map((s) => s.category))], [skills]);
  const filtered = active === 'All' ? skills : skills.filter((s) => s.category === active);

  return (
    <>
      <SEO title="Skills" description="Anurag Sharma's technical skill dashboard — frontend, backend, AI/ML, databases, cloud, and tools." />

      <section className="section">
        <Reveal type="fadeIn">
          <p className="text-cyan-400 font-display text-sm mb-2">// Skill Dashboard</p>
          <h1 className="font-display text-3xl md:text-4xl font-bold mb-4">What I work with</h1>
          <p className="text-gray-400 max-w-xl mb-10">
            A living dashboard of the technologies I use, updated as I build.
          </p>
        </Reveal>

        <Reveal type="fadeIn" className="flex flex-wrap gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={`px-4 py-2 rounded-full text-sm font-display transition-all ${
                active === cat ? 'chip-active' : 'glass text-gray-400 hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </Reveal>

        {loading ? (
          <SkeletonGrid count={8} />
        ) : (
          <StaggerGroup className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5" stagger={0.06}>
            {filtered.map((s, i) => (
              <StaggerItem key={s._id || s.name || i} type="scaleUp">
                <SkillCard skill={s} />
              </StaggerItem>
            ))}
          </StaggerGroup>
        )}
      </section>
    </>
  );
}
