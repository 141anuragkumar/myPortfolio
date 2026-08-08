import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard, FolderKanban, Sparkles, Briefcase, GraduationCap,
  Award, Image, Mail, FileText, User, LogOut, ExternalLink, ArrowLeft,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const NAV = [
  { to: '/admin', label: 'Overview', icon: LayoutDashboard, end: true },
  { to: '/admin/projects', label: 'Projects', icon: FolderKanban },
  { to: '/admin/skills', label: 'Skills', icon: Sparkles },
  { to: '/admin/experience', label: 'Experience', icon: Briefcase },
  { to: '/admin/education', label: 'Education', icon: GraduationCap },
  { to: '/admin/certificates', label: 'Certificates', icon: Award },
  { to: '/admin/gallery', label: 'Gallery', icon: Image },
  { to: '/admin/messages', label: 'Messages', icon: Mail },
  { to: '/admin/resume', label: 'Resume', icon: FileText },
  { to: '/admin/profile', label: 'Profile', icon: User },
];

export default function AdminLayout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex">
      <aside className="w-64 shrink-0 border-r border-white/5 p-5 hidden md:flex flex-col">
        <p className="font-display font-bold text-gradient text-lg px-2 mb-8">Anurag portfolio</p>
        <nav className="flex-1 space-y-1">
          {NAV.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-colors ${
                  isActive ? 'bg-gradient-to-r from-blue-500/20 to-violet-500/20 text-white border border-cyan-400/20' : 'text-gray-400 hover:text-white hover:bg-white/5'
                }`
              }
            >
              <Icon size={16} /> {label}
            </NavLink>
          ))}
        </nav>
        <div className="border-t border-white/5 pt-4 space-y-1">
          <button onClick={() => navigate('/')} className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-gray-400 hover:text-white hover:bg-white/5 w-full">
            <ExternalLink size={16} /> View Site
          </button>
          <button onClick={logout} className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-red-400 hover:bg-red-500/10 w-full">
            <LogOut size={16} /> Logout
          </button>
        </div>
      </aside>

      <main className="flex-1 p-5 md:p-8 max-w-6xl">
        <div className="flex items-center justify-between mb-8 md:hidden">
        <button
          onClick={() => navigate('/')}
          className="flex items-center gap-1.5 text-sm text-gray-400 glass px-3 py-2 rounded-full"
        >
          <ArrowLeft size={15} /> 
        </button>
        <p className="font-display font-bold text-gradient">Anurag portfolio</p>
        <button onClick={logout} className="text-sm text-red-400"><LogOut size={18} /></button>
      </div>
        <p className="text-xs text-gray-500 mb-6">Signed in as <span className="text-gray-300">{user?.email}</span></p>
        <Outlet />
      </main>
    </div>
  );
}
