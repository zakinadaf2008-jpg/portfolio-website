import { useState, useEffect } from 'react';
import { Menu, X, Code2 } from 'lucide-react';

const NAV_LINKS = [
  { label: 'Home',     href: '#home' },
  { label: 'About',    href: '#about' },
  { label: 'Skills',   href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Journey',  href: '#journey' },
  { label: 'Contact',  href: '#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen]         = useState(false);
  const [active, setActive]     = useState('home');

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 24);
    handler(); // run once on mount
    window.addEventListener('scroll', handler, { passive: true });
    return () => window.removeEventListener('scroll', handler);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => { if (e.isIntersecting) setActive(e.target.id); });
      },
      { rootMargin: '-40% 0px -55% 0px' }
    );
    document.querySelectorAll('section[id]').forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  // Close mobile menu on resize to desktop
  useEffect(() => {
    const onResize = () => { if (window.innerWidth >= 768) setOpen(false); };
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const scrollTo = (href: string) => {
    setOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <nav
        role="navigation"
        aria-label="Main navigation"
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-navy-700/90 backdrop-blur-xl border-b border-white/[0.06] shadow-2xl shadow-black/30'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex items-center justify-between h-[68px]">

            {/* Logo */}
            <button
              onClick={() => scrollTo('#home')}
              className="flex items-center gap-2.5 group focus-visible:outline-none"
              aria-label="Go to top"
            >
              <div className="relative w-9 h-9 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center shadow-lg shadow-blue-500/40 group-hover:shadow-blue-500/60 transition-shadow duration-300 overflow-hidden">
                <Code2 size={17} className="text-white relative z-10" />
                <span className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
              <span className="text-white font-extrabold text-lg tracking-tight select-none">
                MZ<span className="text-blue-400">.</span>
              </span>
            </button>

            {/* Desktop pill nav */}
            <div
              className="hidden md:flex items-center bg-white/[0.04] border border-white/[0.07] rounded-2xl px-1.5 py-1.5 gap-0.5"
              role="list"
            >
              {NAV_LINKS.map(({ label, href }) => {
                const id = href.slice(1);
                const isActive = active === id;
                return (
                  <button
                    key={href}
                    role="listitem"
                    onClick={() => scrollTo(href)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`px-4 py-1.5 rounded-xl text-sm font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/60 ${
                      isActive
                        ? 'text-white bg-blue-600/80 shadow-lg shadow-blue-600/30'
                        : 'text-gray-400 hover:text-white hover:bg-white/[0.07]'
                    }`}
                  >
                    {label}
                  </button>
                );
              })}
            </div>

            {/* Desktop CTA + mobile hamburger */}
            <div className="flex items-center gap-3">
              <button
                onClick={() => scrollTo('#contact')}
                className="hidden md:inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold transition-all duration-200 shadow-lg shadow-blue-600/30 hover:shadow-blue-500/40 hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
              >
                Hire Me
              </button>

              {/* Hamburger — clean swap, no z-index or opacity tricks */}
              <button
                onClick={() => setOpen((v) => !v)}
                aria-label={open ? 'Close menu' : 'Open menu'}
                aria-expanded={open}
                aria-controls="mobile-menu"
                className="md:hidden p-2 rounded-xl text-gray-400 hover:text-white hover:bg-white/10 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/60"
              >
                {open ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu */}
        <div
          id="mobile-menu"
          role="menu"
          aria-hidden={!open}
          className={`md:hidden transition-all duration-300 ease-in-out overflow-hidden ${
            open ? 'max-h-[400px] opacity-100' : 'max-h-0 opacity-0 pointer-events-none'
          }`}
        >
          <div className="bg-navy-700/98 backdrop-blur-xl border-t border-white/[0.06] px-5 py-4 flex flex-col gap-1">
            {NAV_LINKS.map(({ label, href }) => {
              const id = href.slice(1);
              return (
                <button
                  key={href}
                  role="menuitem"
                  onClick={() => scrollTo(href)}
                  aria-current={active === id ? 'page' : undefined}
                  className={`w-full text-left px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/60 ${
                    active === id
                      ? 'text-white bg-blue-600/70 shadow-sm shadow-blue-600/20'
                      : 'text-gray-400 hover:text-white hover:bg-white/[0.07]'
                  }`}
                >
                  {label}
                </button>
              );
            })}
            <div className="mt-2 pt-2 border-t border-white/[0.06]">
              <button
                onClick={() => scrollTo('#contact')}
                className="w-full py-3 rounded-xl bg-blue-600 text-white text-sm font-semibold hover:bg-blue-500 transition-colors duration-200"
              >
                Hire Me
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Backdrop to close mobile menu when tapping outside */}
      {open && (
        <div
          className="fixed inset-0 z-40 md:hidden"
          aria-hidden="true"
          onClick={() => setOpen(false)}
        />
      )}
    </>
  );
}
