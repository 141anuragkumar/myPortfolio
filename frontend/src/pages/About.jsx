import SEO from '../components/SEO';
import Reveal, { StaggerGroup, StaggerItem } from '../components/Reveal';
import useCountUp from '../hooks/useCountUp';
import useApiData from '../hooks/useApiData';
import { GraduationCap, Target, Code2 } from 'lucide-react';

function StatCard({ label, target, suffix = '' }) {
  const [ref, value] = useCountUp(target);
  return (
    <div ref={ref} className="glass rounded-2xl p-6 text-center">
      <p className="font-display text-3xl font-bold text-gradient">
        {value}
        {suffix}
      </p>
      <p className="text-xs text-gray-500 mt-1">{label}</p>
    </div>
  );
}

const TIMELINE = [
  { year: '2023 — Present', title: 'B.Tech, CSE (Artificial Intelligence)', place: 'Greater noida college / Abdul kalam technical university, lucknow', side: 'left' },
  { year: '2026', title: 'Summer Tranning — Full-Stack Developement (MERN)', place: 'Greater noida college.', side: 'right' },
  { year: '2023', title: 'Senior Secondary, 68.8%', place: 'MSD sr. sec. public school,bathinda, punjab', side: 'left' },
  { year: '2020', title: 'Matriculation, 91%', place: 'MSD sr. sec. public school,bathinda, punjab', side: 'right' },
];

export default function About() {
  const { data: profile } = useApiData('/auth/public-profile', { initial: null });
  return (
    <>
      <SEO title="About" description="Learn more about Anurag Kumar — education, goals, and journey into software engineering and AI." />

      <section className="section grid lg:grid-cols-2 gap-14 items-center">
        <Reveal type="slideLeft">
          <div className="relative w-full max-w-sm mx-auto">
        <div className="relative border border-white/15 rounded-full glass-strong p-2">
          {profile?.avatar ? (
            <img src={profile.avatar} alt="Anurag kumar" className="aspect-square w-full rounded-full object-cover" />
          ) : (
            <div className="aspect-square rounded-full bg-gradient-to-br from-blue-500/15 via-cyan-500/10 to-violet-500/15 flex items-center justify-center text-8xl">
              🧑‍🎓
            </div>
          )}
        </div>
      </div>
        </Reveal>

        <Reveal type="slideRight">
          <p className="text-cyan-400 font-display text-sm mb-2">About Me</p>
          <h1 className="font-display text-3xl md:text-4xl font-bold mb-5">
            The story so far.
          </h1>
          <p className="text-gray-400 leading-relaxed mb-4">
            I'm a final-year Computer Science student specializing in Artificial
            Intelligence. I started out fascinated by how software could solve real
            problems, and that curiosity turned into building full production systems
            — from React frontends to Node/Express APIs to ML models.
          </p>
          <p className="text-gray-400 leading-relaxed mb-6">
            My goal is to work as a Software Development Engineer, Full-Stack
            Developer, or AI Engineer at a team that values clean architecture and
            fast iteration.Along with working on real projects at the company, I want 
            to gain practical experience in how an application is built from the ground 
            up to the production level; I also enjoy learning new things and tasing on 
            new tasks.
          </p>
          <div className="flex flex-wrap gap-3">
            <div className="flex items-center gap-2 glass rounded-full px-4 py-2 text-sm">
              <GraduationCap size={15} className="text-cyan-400" /> B.Tech CSE (AI)
            </div>
            <div className="flex items-center gap-2 glass rounded-full px-4 py-2 text-sm">
              <Target size={15} className="text-cyan-400" /> SDE / Full-Stack / AI
            </div>
            <div className="flex items-center gap-2 glass rounded-full px-4 py-2 text-sm">
              <Code2 size={15} className="text-cyan-400" /> 20+ DSA problems
            </div>
          </div>
        </Reveal>
      </section>

      <section className="section !pt-0">
        <StaggerGroup className="grid grid-cols-2 md:grid-cols-4 gap-4" stagger={0.1}>
          {[
            { label: 'Projects', target: 3, suffix: '+' },
            { label: 'Certificates', target:11, suffix: '+' },
            { label: 'DSA Problems', target: 15, suffix: '+' },
            { label: 'Virtual Internships', target: 1 },
          ].map((s) => (
            <StaggerItem key={s.label} type="scaleUp">
              <StatCard {...s} />
            </StaggerItem>
          ))}
        </StaggerGroup>
      </section>

      <section className="section">
        <Reveal type="fadeIn">
          <p className="text-cyan-400 font-display text-sm mb-2">Journey</p>
          <h2 className="font-display text-3xl font-bold mb-12">Timeline</h2>
        </Reveal>

        <div className="relative max-w-3xl mx-auto">
          <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-blue-500/50 via-cyan-400/50 to-violet-500/50 hidden md:block" />
          <div className="space-y-10">
            {TIMELINE.map((item, i) => (
              <Reveal key={i} type={item.side === 'left' ? 'slideLeft' : 'slideRight'} delay={i * 0.05}>
                <div className={`md:flex ${item.side === 'right' ? 'md:flex-row-reverse' : ''} items-center gap-8`}>
                  <div className="md:w-1/2" />
                  <div className="relative md:w-1/2">
                    <span className="hidden md:block absolute top-6 -translate-y-1/2 w-3 h-3 rounded-full bg-cyan-400 shadow-[0_0_0_5px_rgba(6,182,212,0.2)]"
                      style={{ [item.side === 'left' ? 'right' : 'left']: '-1.6rem' }}
                    />
                    <div className="glass rounded-2xl p-5">
                      <p className="text-xs font-display text-cyan-400 mb-1">{item.year}</p>
                      <p className="font-semibold">{item.title}</p>
                      <p className="text-sm text-gray-500">{item.place}</p>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
