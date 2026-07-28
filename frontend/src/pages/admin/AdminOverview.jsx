import { Link } from 'react-router-dom';
import { FolderKanban, Sparkles, Briefcase, Award, Mail } from 'lucide-react';
import useApiData from '../../hooks/useApiData';

function Card({ icon: Icon, label, count, to, loading }) {
  return (
    <Link to={to} className="glass rounded-2xl p-5 hover:border-cyan-400/40 hover:-translate-y-1 transition-all duration-300 block">
      <Icon size={20} className="text-cyan-300 mb-3" />
      <p className="font-display text-2xl font-bold">{loading ? '—' : count}</p>
      <p className="text-xs text-gray-500 mt-1">{label}</p>
    </Link>
  );
}

export default function AdminOverview() {
  const { data: projects, loading: l1 } = useApiData('/projects');
  const { data: skills, loading: l2 } = useApiData('/skills');
  const { data: experience, loading: l3 } = useApiData('/experience');
  const { data: certificates, loading: l4 } = useApiData('/certificates');
  const { data: messages, loading: l5 } = useApiData('/messages');

  return (
    <div>
      <h1 className="font-display text-2xl font-bold mb-2">Welcome back 👋</h1>
      <p className="text-gray-500 text-sm mb-8">Here's what's live on your portfolio right now.</p>

      <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
        <Card icon={FolderKanban} label="Projects" count={projects?.length} to="/admin/projects" loading={l1} />
        <Card icon={Sparkles} label="Skills" count={skills?.length} to="/admin/skills" loading={l2} />
        <Card icon={Briefcase} label="Experience Entries" count={experience?.length} to="/admin/experience" loading={l3} />
        <Card icon={Award} label="Certificates" count={certificates?.length} to="/admin/certificates" loading={l4} />
        <Card icon={Mail} label="Messages" count={messages?.length} to="/admin/messages" loading={l5} />
      </div>

      <div className="glass rounded-2xl p-6 mt-8">
        <p className="font-display font-semibold mb-2">Quick tips</p>
        <ul className="text-sm text-gray-400 space-y-1.5 list-disc list-inside">
          <li>Set <code className="text-cyan-300">featured: true</code> on a project to show it on the homepage.</li>
          <li>Upload a PDF from the Resume tab to power the "Download Resume" button site-wide.</li>
          <li>New messages from the Contact form appear under Messages — reply directly via email.</li>
        </ul>
      </div>
    </div>
  );
}
