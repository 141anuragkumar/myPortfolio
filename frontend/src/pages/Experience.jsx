import SEO from '../components/SEO';
import Reveal from '../components/Reveal';
import useApiData from '../hooks/useApiData';
import { SkeletonLine } from '../components/Skeleton';
import { Briefcase, Rocket, Trophy, FlaskConical } from 'lucide-react';

const TYPE_ICON = {
  internship: Briefcase,
  freelance: Rocket,
  hackathon: Trophy,
  research: FlaskConical,
};

const FALLBACK = [
  {
    _id: '1',
    type: 'internship',
    title: 'Full-Stack Development Intern',
    org: 'Some Startup Pvt. Ltd.',
    duration: 'May 2025 — Jul 2025',
    description: 'Built and shipped internal dashboard features using React and Node.js, cut API response time by 35% through query optimization.',
  },
  {
    _id: '2',
    type: 'hackathon',
    title: 'Winner — Smart India Hackathon',
    org: 'Government of India',
    duration: 'Sep 2023',
    description: 'Built an AI-powered crop disease detection app in 36 hours with a team of four, judged best in track.',
  },
  {
    _id: '3',
    type: 'freelance',
    title: 'Freelance Web Developer',
    org: 'Self-employed',
    duration: '2023 — Present',
    description: 'Delivered 6 client websites end-to-end: requirements, design, development, and deployment.',
  },
  {
    _id: '4',
    type: 'research',
    title: 'Research Assistant — Applied ML Lab',
    org: 'Your College',
    duration: '2024 — Present',
    description: 'Assisting on a research paper about transformer efficiency for low-resource NLP tasks.',
  },
];

export default function Experience() {
  const { data, loading } = useApiData('/experience');
  const items = data?.length ? data : FALLBACK;

  return (
    <>
      <SEO title="Experience" description="Anurag Sharma's professional experience — internships, freelancing, hackathons, and research." />

      <section className="section">
        <Reveal type="fadeIn">
          <p className="text-cyan-400 font-display text-sm mb-2">// Experience</p>
          <h1 className="font-display text-3xl md:text-4xl font-bold mb-10">Where I've worked and won</h1>
        </Reveal>

        {loading ? (
          <div className="space-y-4 max-w-3xl">
            {[1, 2, 3].map((i) => <SkeletonLine key={i} className="h-24" />)}
          </div>
        ) : (
          <div className="relative max-w-3xl">
            <div className="absolute left-5 top-2 bottom-2 w-px bg-gradient-to-b from-blue-500/60 via-cyan-400/40 to-violet-500/60" />
            <div className="space-y-8">
              {items.map((item, i) => {
                const Icon = TYPE_ICON[item.type] || Briefcase;
                return (
                  <Reveal key={item._id || i} type="slideRight" delay={i * 0.06}>
                    <div className="relative pl-16">
                      <div className="absolute left-0 top-0 w-10 h-10 rounded-full glass-strong flex items-center justify-center border border-cyan-400/40">
                        <Icon size={16} className="text-cyan-300" />
                      </div>
                      <div className="glass rounded-2xl p-5 hover:border-cyan-400/40 transition-colors">
                        <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                          <h3 className="font-display font-semibold">{item.title}</h3>
                          <span className="text-xs font-display text-cyan-400">{item.duration}</span>
                        </div>
                        <p className="text-sm text-gray-500 mb-2">{item.org}</p>
                        <p className="text-sm text-gray-400 leading-relaxed">{item.description}</p>
                      </div>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        )}
      </section>
    </>
  );
}
