import { Github, Linkedin, Mail, Code2, Heart, ArrowUp } from 'lucide-react';

const SOCIAL = [
  { icon: Github,   href: 'https://github.com',                label: 'GitHub',   hover: 'hover:text-white hover:border-white/25 hover:bg-white/10' },
  { icon: Linkedin, href: 'https://linkedin.com',              label: 'LinkedIn', hover: 'hover:text-blue-400 hover:border-blue-500/35 hover:bg-blue-500/10' },
  { icon: Mail,     href: 'mailto:zakinadaf2008@gmail.com',     label: 'Email',    hover: 'hover:text-cyan-400 hover:border-cyan-500/35 hover:bg-cyan-500/10' },
];

const NAV_LINKS = [
  { label: 'Home',     href: '#home' },
  { label: 'About',    href: '#about' },
  { label: 'Skills',   href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Journey',  href: '#journey' },
  { label: 'Contact',  href: '#contact' },
];

export default function Footer() {
  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer className="bg-navy-950 border-t border-white/[0.05]" role="contentinfo">

      {/* Main */}
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10">

          {/* Brand */}
          <div className="flex flex-col gap-4 sm:col-span-2 md:col-span-1">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center shadow-lg shadow-blue-500/30 flex-shrink-0">
                <Code2 size={17} className="text-white" aria-hidden="true" />
              </div>
              <span className="text-white font-extrabold text-lg tracking-tight">
                Mohammed Zaki<span className="text-blue-400">.</span>
              </span>
            </div>
            <p className="text-slate-500 text-sm leading-relaxed max-w-xs">
              Aspiring Full-Stack Developer &amp; AI-Powered Website Builder.
              Designing and building the future of the web.
            </p>

            <div className="flex items-center gap-2 mt-1">
              {SOCIAL.map(({ icon: Icon, href, label, hover }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith('http') ? '_blank' : undefined}
                  rel="noopener noreferrer"
                  aria-label={label}
                  className={`w-9 h-9 rounded-xl glass border border-white/[0.08] flex items-center justify-center text-slate-500 ${hover} transition-all duration-200 hover:scale-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/60`}
                >
                  <Icon size={16} aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <nav aria-label="Footer navigation">
            <h4 className="text-white font-semibold text-sm mb-4 uppercase tracking-wider">Navigation</h4>
            <ul className="space-y-2.5">
              {NAV_LINKS.map(({ label, href }) => (
                <li key={href}>
                  <a
                    href={href}
                    onClick={(e) => {
                      e.preventDefault();
                      document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="text-slate-500 text-sm hover:text-blue-400 transition-colors duration-200 flex items-center gap-2 group focus-visible:outline-none focus-visible:text-blue-400"
                  >
                    <span aria-hidden="true" className="w-3 h-px bg-slate-700 group-hover:bg-blue-500 group-hover:w-5 transition-all duration-200" />
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4 uppercase tracking-wider">Contact</h4>
            <address className="not-italic space-y-3">
              <a
                href="mailto:zakinadaf2008@gmail.com"
                className="flex items-center gap-2 text-slate-500 text-sm hover:text-blue-400 transition-colors duration-200 focus-visible:outline-none focus-visible:text-blue-400"
              >
                <Mail size={14} className="flex-shrink-0" aria-hidden="true" />
                zakinadaf2008@gmail.com
              </a>
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-slate-500 text-sm hover:text-white transition-colors duration-200 focus-visible:outline-none focus-visible:text-white"
              >
                <Github size={14} className="flex-shrink-0" aria-hidden="true" />
                github.com/MohammedZaki
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-slate-500 text-sm hover:text-blue-400 transition-colors duration-200 focus-visible:outline-none focus-visible:text-blue-400"
              >
                <Linkedin size={14} className="flex-shrink-0" aria-hidden="true" />
                linkedin.com/in/MohammedZaki
              </a>
            </address>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/[0.05]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-slate-600 text-xs">
            &copy; {new Date().getFullYear()} Mohammed Zaki. All rights reserved.
          </p>
          <p className="text-slate-600 text-xs flex items-center gap-1.5">
            Built with{' '}
            <Heart size={11} className="text-red-500 fill-red-500" aria-label="love" />{' '}
            using Bolt.new &amp; Supabase
          </p>
          <button
            onClick={scrollTop}
            aria-label="Back to top"
            className="w-8 h-8 rounded-xl glass border border-white/[0.08] flex items-center justify-center text-slate-500 hover:text-white hover:border-white/20 hover:bg-white/10 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/60"
          >
            <ArrowUp size={14} aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
