import SEO from '../components/SEO';
import Reveal from '../components/Reveal';
import useApiData from '../hooks/useApiData';
import { GraduationCap, Award } from 'lucide-react';

const FALLBACK = [
  {
    _id: '1',
    degree: 'B.Tech, Computer Science & Engineering (AI)',
    institution: 'Your College / University Name',
    duration: '2022 — 2026',
    score: 'CGPA: 8.7 / 10',
    achievements: ['Dean\'s List — 4 semesters', 'Core member, Coding Club'],
  },
  {
    _id: '2',
    degree: 'Senior Secondary (PCM)',
    institution: 'Your School Name',
    duration: '2020 — 2022',
    score: '92%',
    achievements: ['School topper in Computer Science'],
  },
  {
    _id: '3',
    degree: 'Secondary School',
    institution: 'Your School Name',
    duration: '2019 — 2020',
    score: '94%',
    achievements: [],
  },
];

export default function Education() {
  const { data, loading } = useApiData('/education');
  const items = data?.length ? data : FALLBACK;

  return (
    <>
      <SEO title="Education" description="Anurag Sharma's academic background — degrees, CGPA, and achievements." />

      <section className="section">
        <Reveal type="fadeIn">
          <p className="text-cyan-400 font-display text-sm mb-2">// Education</p>
          <h1 className="font-display text-3xl md:text-4xl font-bold mb-10">Academic background</h1>
        </Reveal>

        <div className="max-w-3xl space-y-6">
          {(loading ? [] : items).map((item, i) => (
            <Reveal key={item._id || i} type="fadeIn" delay={i * 0.08}>
              <div className="glass rounded-2xl p-6 flex gap-5 hover:border-cyan-400/40 transition-colors">
                <div className="w-12 h-12 rounded-xl glass-strong flex items-center justify-center shrink-0 border border-cyan-400/30">
                  <GraduationCap size={20} className="text-cyan-300" />
                </div>
                <div className="flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                    <h3 className="font-display font-semibold">{item.degree}</h3>
                    <span className="text-xs font-display text-cyan-400">{item.duration}</span>
                  </div>
                  <p className="text-sm text-gray-500 mb-1">{item.institution}</p>
                  <p className="text-sm text-violet-300 font-medium mb-3">{item.score}</p>
                  {item.achievements?.length > 0 && (
                    <ul className="space-y-1.5">
                      {item.achievements.map((a, idx) => (
                        <li key={idx} className="text-sm text-gray-400 flex items-start gap-2">
                          <Award size={13} className="text-cyan-400 mt-0.5 shrink-0" /> {a}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
