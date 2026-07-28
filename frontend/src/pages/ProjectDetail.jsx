import { useParams, Link } from 'react-router-dom';
import { Github, ExternalLink, ArrowLeft } from 'lucide-react';
import SEO from '../components/SEO';
import Reveal, { StaggerGroup, StaggerItem } from '../components/Reveal';
import useApiData from '../hooks/useApiData';

export default function ProjectDetail() {
  const { slug } = useParams();
  const { data, loading, error } = useApiData(`/projects/${slug}`, { initial: null });
  const project = data;

  if (loading) {
    return (
      <div className="section">
        <div className="skeleton h-72 w-full rounded-3xl mb-8" />
        <div className="skeleton h-8 w-1/2 mb-4" />
        <div className="skeleton h-4 w-3/4 mb-2" />
        <div className="skeleton h-4 w-2/3" />
      </div>
    );
  }

  if (error || !project) {
    return (
      <div className="section text-center py-32">
        <p className="text-5xl mb-4">🔍</p>
        <h1 className="font-display text-2xl font-bold mb-2">Project not found</h1>
        <Link to="/projects" className="btn btn-ghost mt-4">
          <ArrowLeft size={16} /> Back to projects
        </Link>
      </div>
    );
  }

  return (
    <>
      <SEO title={project.title} description={project.shortDescription} />

      <section className="section">
        <Reveal type="fadeIn">
          <Link to="/projects" className="inline-flex items-center gap-2 text-sm text-gray-400 hover:text-white mb-6 transition-colors">
            <ArrowLeft size={15} /> Back to projects
          </Link>
        </Reveal>

        <Reveal type="blurReveal">
          <div className="rounded-3xl overflow-hidden glass-strong h-64 md:h-96 mb-8 relative">
            {project.image ? (
              <img src={project.image} alt={project.title} className="w-full h-full object-cover" />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-6xl">🚀</div>
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-[#0b0f16] via-transparent to-transparent" />
          </div>
        </Reveal>

        <Reveal type="fadeIn" className="mb-10">
          <h1 className="font-display text-3xl md:text-4xl font-bold mb-3">{project.title}</h1>
          <p className="text-gray-400 max-w-2xl mb-6">{project.shortDescription}</p>
          <div className="flex flex-wrap gap-3">
            {project.githubUrl && (
              <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
                <Github size={16} /> GitHub
              </a>
            )}
            {project.liveUrl && (
              <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                <ExternalLink size={16} /> Live Demo
              </a>
            )}
          </div>
        </Reveal>

        <div className="grid lg:grid-cols-3 gap-10">
          <div className="lg:col-span-2 space-y-10">
            {project.description && (
              <Reveal type="fadeIn">
                <h2 className="font-display text-xl font-semibold mb-3">Overview</h2>
                <p className="text-gray-400 leading-relaxed whitespace-pre-line">{project.description}</p>
              </Reveal>
            )}

            {project.challenges && (
              <Reveal type="fadeIn">
                <h2 className="font-display text-xl font-semibold mb-3">Challenges</h2>
                <p className="text-gray-400 leading-relaxed whitespace-pre-line">{project.challenges}</p>
              </Reveal>
            )}

            {project.architecture && (
              <Reveal type="fadeIn">
                <h2 className="font-display text-xl font-semibold mb-3">Architecture</h2>
                <p className="text-gray-400 leading-relaxed whitespace-pre-line">{project.architecture}</p>
              </Reveal>
            )}

            {project.features?.length > 0 && (
              <Reveal type="fadeIn">
                <h2 className="font-display text-xl font-semibold mb-4">Features</h2>
                <StaggerGroup className="grid sm:grid-cols-2 gap-3" stagger={0.06}>
                  {project.features.map((f, i) => (
                    <StaggerItem key={i}>
                      <div className="glass rounded-xl p-4 text-sm text-gray-300">✓ {f}</div>
                    </StaggerItem>
                  ))}
                </StaggerGroup>
              </Reveal>
            )}

            {project.videoUrl && (
              <Reveal type="fadeIn">
                <h2 className="font-display text-xl font-semibold mb-3">Video Demo</h2>
                <div className="aspect-video rounded-2xl overflow-hidden glass-strong">
                  <video src={project.videoUrl} controls className="w-full h-full object-cover" />
                </div>
              </Reveal>
            )}

            {project.gallery?.length > 0 && (
              <Reveal type="fadeIn">
                <h2 className="font-display text-xl font-semibold mb-4">Screenshots</h2>
                <div className="grid sm:grid-cols-2 gap-4">
                  {project.gallery.map((img, i) => (
                    <div key={i} className="rounded-xl overflow-hidden glass">
                      <img src={img} alt={`${project.title} screenshot ${i + 1}`} className="w-full h-full object-cover" />
                    </div>
                  ))}
                </div>
              </Reveal>
            )}
          </div>

          <Reveal type="slideLeft" className="lg:sticky lg:top-24 h-fit">
            <div className="glass rounded-2xl p-6">
              <h3 className="font-display font-semibold mb-4">Tech Stack</h3>
              <div className="flex flex-wrap gap-2">
                {project.techStack?.map((t) => (
                  <span key={t} className="text-xs px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-gray-300">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        </div>

        {project.relatedProjects?.length > 0 && (
          <div className="mt-16">
            <Reveal type="fadeIn">
              <h2 className="font-display text-2xl font-bold mb-6">Related Projects</h2>
            </Reveal>
            <StaggerGroup className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5" stagger={0.1}>
              {project.relatedProjects.map((rp) => (
                <StaggerItem key={rp.slug}>
                  <Link to={`/project/${rp.slug}`} className="glass rounded-xl p-4 block hover:border-cyan-400/40 transition-colors">
                    <p className="font-medium text-sm">{rp.title}</p>
                  </Link>
                </StaggerItem>
              ))}
            </StaggerGroup>
          </div>
        )}
      </section>
    </>
  );
}
