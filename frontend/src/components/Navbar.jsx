import { useEffect, useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Sun, Moon, LogOut, LayoutDashboard } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';

const LINKS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/skills', label: 'Skills' },
  { to: '/projects', label: 'Projects' },
  { to: '/experience', label: 'Experience' },
  { to: '/education', label: 'Education' },
  { to: '/certificates', label: 'Certificates' },
  { to: '/achievements', label: 'Achievements' },
  { to: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.16, 0.84, 0.44, 1] }}
      className="fixed top-0 left-0 right-0 z-50 px-4 pt-4"
    >
      <div
        className={`max-w-6xl mx-auto flex items-center justify-between rounded-2xl px-5 py-3 transition-all duration-500 border border-white/10 ${
      scrolled ? 'shadow-lg shadow-black/20' : ''
      }`}
      style={{
        background: 'rgba(255, 255, 255, 0.10)',
        backdropFilter: 'blur(15px)',
        WebkitBackdropFilter: 'blur(15px)',
      }}
      >
        <Link to="/" className="font-display font-bold text-lg text-gradient">
          Anurag<span className="text-white/40"> portfolio</span>
        </Link>

        <nav className="hidden lg:flex items-center gap-1">
          {LINKS.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.to === '/'}
              className={({ isActive }) =>
                `px-3.5 py-2 rounded-full text-sm font-medium transition-colors ${
                  isActive ? 'text-white bg-white/10' : 'text-gray-400 hover:text-white hover:bg-white/5'
                }`
              }
            >
              {l.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-2">
          <button
            onClick={toggleTheme}
            className="p-2.5 rounded-full glass hover:border-cyan-400/50 transition-colors"
            aria-label="Toggle theme"
          >
            {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
          </button>
          {user ? (
            <>
              <button onClick={() => navigate('/admin')} className="btn btn-ghost !px-4 !py-2 text-sm">
                <LayoutDashboard size={15} /> Dashboard
              </button>
              <button onClick={logout} className="btn btn-ghost !px-4 !py-2 text-sm">
                <LogOut size={15} />
              </button>
            </>
          ) : (
            <button onClick={() => navigate('/login')} className="btn btn-primary !px-4 !py-2 text-sm">
              Login
            </button>
          )}
        </div>

        <button className="lg:hidden p-2 text-white" onClick={() => setOpen((o) => !o)} aria-label="Menu">
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          className="lg:hidden max-w-6xl mx-auto mt-2 rounded-2xl overflow-hidden border border-white/10"
          style={{
            background: 'rgba(255, 255, 255, 0.10)',
            backdropFilter: 'blur(15px)',
            WebkitBackdropFilter: 'blur(15px)',
          }}
          >
            <div className="flex flex-col p-4 gap-1">
              {LINKS.map((l) => (
                <NavLink
                  key={l.to}
                  to={l.to}
                  end={l.to === '/'}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    `px-4 py-3 rounded-xl text-sm font-medium ${isActive ? 'bg-white/10 text-white' : 'text-gray-400'}`
                  }
                >
                  {l.label}
                </NavLink>
              ))}
              <div className="flex items-center gap-2 mt-2 px-2">
                <button onClick={toggleTheme} className="p-2.5 rounded-full glass">
                  {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
                </button>
                {user ? (
                  <button onClick={() => { navigate('/admin'); setOpen(false); }} className="btn btn-primary !py-2 text-sm flex-1">
                    Dashboard
                  </button>
                ) : (
                  <button onClick={() => { navigate('/login'); setOpen(false); }} className="btn btn-primary !py-2 text-sm flex-1">
                    Login
                  </button>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
