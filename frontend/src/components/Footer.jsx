import { Link } from 'react-router-dom';
import { Github, Linkedin, Mail, Twitter } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-white/5 mt-20">
      <div className="section !py-12 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="text-center md:text-left">
          <p className="font-display font-bold text-gradient text-lg">Anurag portfolio</p>
          <p className="text-sm text-gray-500 mt-1">Building website like professional</p>
        </div>

        <div className="flex gap-3">
          {[
            { icon: Github, href: 'https://github.com/141anuragkumar?tab=repositories', label: 'GitHub' },
            { icon: Linkedin, href: 'https://linkedin.com/in/anuragkumar002', label: 'LinkedIn' },
            { icon: Twitter, href: 'https://twitter.com/yourusername', label: 'Twitter' },
            { icon: Mail, href: 'mailto:anuragkumr.dev@gmail.com', label: 'Email' },
          ].map(({ icon: Icon, href, label }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className="glass p-2.5 rounded-full hover:border-cyan-400/50 hover:-translate-y-1 transition-all duration-300"
            >
              <Icon size={16} />
            </a>
          ))}
        </div>

        <p className="text-xs text-gray-600">© {new Date().getFullYear()} Anurag kumar<Link to="/login" className="underline"></Link></p>
      </div>
    </footer>
  );
}
