import SEO from '../components/SEO';
import Reveal, { StaggerGroup, StaggerItem } from '../components/Reveal';
import useCountUp from '../hooks/useCountUp';
import { Trophy, Medal, Flame, Code } from 'lucide-react';
import { href } from 'react-router-dom';

function CounterCard({ icon: Icon, label, target, suffix = '' }) {
  const [ref, value] = useCountUp(target);
  return (
    <div ref={ref} className="glass rounded-2xl p-6 text-center hover:border-cyan-400/40 hover:-translate-y-1 transition-all duration-300">
      <Icon size={22} className="text-cyan-300 mx-auto mb-3" />
      <p className="font-display text-3xl font-bold text-gradient">{value}{suffix}</p>
      <p className="text-xs text-gray-500 mt-1">{label}</p>
    </div>
  );
}

const PLATFORMS = [
  { name: 'LeetCode', handle: '@anuragku', stat: '20+ solved', url: 'https://leetcode.com/u/anuragku/', color: 'from-orange-500/20 to-yellow-500/20' },
  // { name: 'Codeforces', handle: '@yourhandle', stat: 'Specialist', color: 'from-blue-500/20 to-violet-500/20' },
  // { name: 'GeeksforGeeks', handle: '@yourhandle', stat: 'Rank 1,200', color: 'from-green-500/20 to-emerald-500/20' },
  // { name: 'HackerRank', handle: '@yourhandle', stat: '5★ in C++', color: 'from-emerald-500/20 to-cyan-500/20' },
];

const HACKATHONS = [
  { name: 'Smart India Hackathon', result: 'N/A', year: '' },
  // { name: 'HackWithInfy', result: 'N/A', year: '' },
  // { name: 'ETHIndia', result: 'N/A', year: '' },
];

export default function Achievements() {
  return (
    <>
      <SEO title="Achievements" description="Hackathon wins, coding platform ranks, and badges earned by Anurag kumar." />

      <section className="section">
        <Reveal type="fadeIn">
          <p className="text-cyan-400 font-display text-sm mb-2">// Achievements</p>
          <h1 className="font-display text-3xl md:text-4xl font-bold mb-10">Wins & milestones</h1>
        </Reveal>

        <StaggerGroup className="grid grid-cols-2 md:grid-cols-4 gap-5 mb-16" stagger={0.08}>
          {[
            // { icon: Trophy, label: 'Hackathons Won', target: 1 },
            { icon: Medal, label: 'Certificates', target: 11, suffix: '+' },
            { icon: Flame, label: 'problem solved', target:250, suffix: '+' },
            { icon: Code, label: 'DSA Problems', target: 25, suffix: '+' },
          ].map((s) => (
            <StaggerItem key={s.label} type="scaleUp">
              <CounterCard {...s} />
            </StaggerItem>
          ))}
        </StaggerGroup>

        <Reveal type="fadeIn">
          <h2 className="font-display text-2xl font-bold mb-6">Coding Platforms</h2>
        </Reveal>
        <StaggerGroup className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-16" stagger={0.08}>
 {/* card render  */}
          {/* {PLATFORMS.map((p) => (
            <StaggerItem key={p.name} type="fadeIn">
              <div className={`rounded-2xl p-5 glass bg-gradient-to-br ${p.color} hover:-translate-y-1 transition-transform duration-300`}>
                <p className="font-display font-semibold mb-1">{p.name}</p>
                <p className="text-xs text-gray-400 mb-3">{p.handle}</p>
                <p className="text-sm font-semibold text-cyan-300">{p.stat}</p>
              </div>
            </StaggerItem>
          ))} */}
          {PLATFORMS.map((p) => {
          const Card = p.url ? 'a' : 'div';
          return (
            <StaggerItem key={p.name} type="fadeIn">
              <Card
                {...(p.url ? { href: p.url, target: '_blank', rel: 'noopener noreferrer' } : {})}
                className={`block rounded-2xl p-5 glass bg-gradient-to-br ${p.color} hover:-translate-y-1 transition-transform duration-300`}
              >
                <p className="font-display font-semibold mb-1">{p.name}</p>
                <p className="text-xs text-gray-400 mb-3">{p.handle}</p>
                <p className="text-sm font-semibold text-cyan-300">{p.stat}</p>
              </Card>
            </StaggerItem>
          );
        })}
{/* -------------------------- */}

        </StaggerGroup>

        <Reveal type="fadeIn">
          <h2 className="font-display text-2xl font-bold mb-6">Hackathons</h2>
        </Reveal>
        <StaggerGroup className="space-y-3" stagger={0.08}>
          {HACKATHONS.map((h) => (
            <StaggerItem key={h.name} type="slideRight">
              <div className="glass rounded-xl p-4 flex items-center justify-between hover:border-cyan-400/40 transition-colors">
                <div className="flex items-center gap-3">
                  <Trophy size={16} className="text-yellow-400" />
                  <p className="font-medium text-sm">{h.name}</p>
                </div>
                <div className="flex items-center gap-4">
                  <span className="text-xs px-3 py-1 rounded-full bg-white/5 border border-white/10 text-gray-300">{h.result}</span>
                  <span className="text-xs text-gray-500">{h.year}</span>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </section>
    </>
  );
}
