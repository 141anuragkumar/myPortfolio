import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Github, ExternalLink, ArrowRight } from 'lucide-react';
import SEO from '../components/SEO';
import Reveal, { StaggerGroup, StaggerItem } from '../components/Reveal';
import TiltCard from '../components/TiltCard';
import { SkeletonGrid } from '../components/Skeleton';
import useApiData from '../hooks/useApiData';

export default function Projects() {
  const { data: projects, loading } = useApiData('/projects');
  const [filter, setFilter] = useState('All');

  const tags = useMemo(() => {
    const all = new Set();
    projects?.forEach((p) => p.techStack?.forEach((t) => all.add(t)));
    return ['All', ...Array.from(all).slice(0, 8)];
  }, [projects]);

  const filtered = filter === 'All' ? projects : projects?.filter((p) => p.techStack?.includes(filter));

  return (
    <>
      <SEO title="Projects" description="Projects built by Anurag Sharma — full-stack apps, AI systems, and more." />

      <section className="section">
        <Reveal type="fadeIn">
          <p className="text-cyan-400 font-display text-sm mb-2">// Selected Work</p>
          <h1 className="font-display text-3xl md:text-4xl font-bold mb-4">Projects</h1>
          <p className="text-gray-400 max-w-xl mb-8">
            Everything here is added live from the admin dashboard — no redeploy needed.
          </p>
        </Reveal>

        {!loading && projects?.length > 0 && (
          <Reveal type="fadeIn" className="flex flex-wrap gap-2 mb-10">
            {tags.map((t) => (
              <button
                key={t}
                onClick={() => setFilter(t)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-display transition-all ${
                  filter === t ? 'chip-active' : 'glass text-gray-400 hover:text-white'
                }`}
              >
                {t}
              </button>
            ))}
          </Reveal>
        )}

        {loading ? (
          <SkeletonGrid count={6} />
        ) : filtered?.length === 0 ? (
          <div className="text-center py-20 glass rounded-2xl">
            <p className="text-gray-400">No projects match this filter yet.</p>
          </div>
        ) : (
          <StaggerGroup className="grid md:grid-cols-2 lg:grid-cols-3 gap-6" stagger={0.1}>
            {filtered?.map((p) => (
              <StaggerItem key={p._id || p.slug} type="fadeIn">
                <TiltCard className="rounded-2xl h-full">
                  <div className="glass gradient-border rounded-2xl overflow-hidden h-full flex flex-col group">
                    <Link to={`/project/${p.slug}`} className="h-44 overflow-hidden bg-white/5 block">
                      {p.image ? (
                        <img src={p.image} alt={p.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-4xl">🚀</div>
                      )}
                    </Link>
                    <div className="p-5 flex flex-col flex-1">
                      <h3 className="font-display font-semibold mb-1.5">{p.title}</h3>
                      <p className="text-sm text-gray-400 line-clamp-2 mb-3 flex-1">{p.shortDescription}</p>
                      <div className="flex flex-wrap gap-1.5 mb-4">
                        {p.techStack?.slice(0, 4).map((t) => (
                          <span key={t} className="text-[11px] px-2 py-1 rounded-full bg-white/5 border border-white/10 text-gray-300">
                            {t}
                          </span>
                        ))}
                      </div>
                      <div className="flex items-center justify-between pt-3 border-t border-white/5">
                        <div className="flex gap-3">
                          {p.githubUrl && (
                            <a href={p.githubUrl} target="_blank" rel="noopener noreferrer" onClick={(e) => e.stopPropagation()} className="text-gray-400 hover:text-white transition-colors">
                              <Github size={16} />
                            </a>
                          )}
                          {p.liveUrl && (
                            <a href={p.liveUrl} target="_blank" rel="noopener noreferrer" onClick={(e) => e.stopPropagation()} className="text-gray-400 hover:text-white transition-colors">
                              <ExternalLink size={16} />
                            </a>
                          )}
                        </div>
                        <Link to={`/project/${p.slug}`} className="text-xs font-display text-cyan-400 flex items-center gap-1 hover:gap-2 transition-all">
                          Read more <ArrowRight size={13} />
                        </Link>
                      </div>
                    </div>
                  </div>
                </TiltCard>
              </StaggerItem>
            ))}
          </StaggerGroup>
        )}
      </section>
    </>
  );
}
