import { useEffect, useRef, useState } from 'react';
import { ArrowRight, User, Sparkles, ChevronDown } from 'lucide-react';

const LEARNING = ['Figma', 'Bolt.new', 'GitHub', 'AI Automation', 'Data Analysis', 'Machine Learning'];

const PARTICLES = [
  { top: '14%',  left: '7%',  delay: '0s',    dur: '3s' },
  { top: '28%',  left: '91%', delay: '0.9s',  dur: '4s' },
  { top: '63%',  left: '4%',  delay: '1.6s',  dur: '2.5s' },
  { top: '79%',  left: '87%', delay: '0.4s',  dur: '3.5s' },
  { top: '48%',  left: '51%', delay: '2.1s',  dur: '4.5s' },
  { top: '9%',   left: '54%', delay: '1.3s',  dur: '3s' },
  { top: '89%',  left: '39%', delay: '0.7s',  dur: '2s' },
];

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  // Mount flag so entry animations only fire once content is ready
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // Tiny delay gives browser one paint cycle so CSS animations start clean
    const t = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(t);
  }, []);

  /* Subtle parallax on orbs */
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const orbs = section.querySelectorAll<HTMLElement>('[data-orb]');

    const onMove = (e: MouseEvent) => {
      const dx = (e.clientX / window.innerWidth  - 0.5) * 2;
      const dy = (e.clientY / window.innerHeight - 0.5) * 2;
      orbs.forEach((orb, i) => {
        const f = (i + 1) * 9;
        orb.style.transform = `translate(${dx * f}px, ${dy * f}px)`;
      });
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, []);

  const animClass = (delay: string) =>
    mounted
      ? `anim-fade-in anim-delay-${delay}`
      : 'opacity-0';

  return (
    <section
      id="home"
      ref={sectionRef}
      aria-label="Introduction"
      className="relative min-h-screen flex items-center overflow-hidden bg-navy-900"
    >
      {/* Grid background */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.025)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.025)_1px,transparent_1px)] bg-[size:52px_52px] pointer-events-none"
      />

      {/* Gradient orbs */}
      <div aria-hidden="true" data-orb className="absolute -top-20 -left-20 w-[580px] h-[580px] rounded-full bg-blue-700/10 blur-[130px] pointer-events-none transition-transform duration-700 ease-out will-change-transform" />
      <div aria-hidden="true" data-orb className="absolute bottom-0 right-0 w-[480px] h-[480px] rounded-full bg-cyan-600/8 blur-[120px] pointer-events-none transition-transform duration-700 ease-out will-change-transform" />
      <div aria-hidden="true" data-orb className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[760px] h-[380px] rounded-full bg-blue-900/20 blur-[100px] pointer-events-none transition-transform duration-1000 ease-out will-change-transform" />

      {/* Particles */}
      {PARTICLES.map((p, i) => (
        <span
          key={i}
          aria-hidden="true"
          className="absolute w-1 h-1 rounded-full bg-blue-400/35 animate-pulse pointer-events-none"
          style={{ top: p.top, left: p.left, animationDelay: p.delay, animationDuration: p.dur }}
        />
      ))}

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 w-full pt-28 pb-24">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-16">

          {/* ── Left ── */}
          <div className="flex-1 text-center lg:text-left max-w-2xl mx-auto lg:mx-0">

            {/* Status badge */}
            <div className={`${animClass('1')} inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-blue-500/25 text-blue-300 text-xs font-semibold mb-7 shadow-lg shadow-blue-500/10`}>
              <span className="relative flex h-2 w-2 flex-shrink-0">
                <span className="absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75 animate-ping" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-400" />
              </span>
              <Sparkles size={12} className="opacity-80 flex-shrink-0" />
              Open to opportunities
            </div>

            {/* Heading */}
            <h1 className={`${animClass('2')} text-5xl xs:text-6xl sm:text-7xl lg:text-[80px] xl:text-[88px] font-black text-white tracking-[-2px] leading-[1.0] mb-5`}>
              MOHAMMED
              <br />
              <span className="text-shimmer">ZAKI</span>
            </h1>

            {/* Subtitle */}
            <p className={`${animClass('3')} text-lg sm:text-xl text-slate-300 font-medium leading-snug mb-5`}>
              Aspiring Full-Stack Developer &amp;{' '}
              <span className="text-blue-400 font-semibold">AI-Powered Website Builder</span>
            </p>

            {/* Description */}
            <p className={`${animClass('3')} text-slate-400 text-base leading-relaxed mb-8 max-w-lg mx-auto lg:mx-0`}>
              I design user experiences in Figma and build modern, production-ready websites
              using AI-powered tools and cutting-edge web technologies.
            </p>

            {/* Learning tags */}
            <div className={`${animClass('4')} mb-10`}>
              <p className="text-[11px] font-bold text-slate-500 uppercase tracking-[0.15em] mb-3">
                Currently Learning
              </p>
              <div className="flex flex-wrap gap-2 justify-center lg:justify-start">
                {LEARNING.map((item) => (
                  <span
                    key={item}
                    className="px-3 py-1.5 rounded-full text-xs font-medium glass border border-white/10 text-slate-300 hover:border-blue-500/50 hover:text-blue-300 hover:bg-blue-500/10 transition-all duration-200 cursor-default select-none"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>

            {/* CTA buttons */}
            <div className={`${animClass('5')} flex flex-wrap gap-3 justify-center lg:justify-start`}>
              <button
                onClick={() => document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' })}
                className="btn-primary"
              >
                View Projects
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform duration-200" />
              </button>
              <button
                onClick={() => document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' })}
                className="btn-ghost"
              >
                <User size={15} />
                About Me
              </button>
            </div>
          </div>

          {/* ── Right: profile ── */}
          <div className={`${animClass('2')} flex-shrink-0 flex flex-col items-center gap-6`}>
            <div className="relative w-56 h-56 xs:w-64 xs:h-64 sm:w-72 sm:h-72 lg:w-80 lg:h-80">

              {/* Pulsing outer glow */}
              <div aria-hidden="true" className="absolute -inset-8 rounded-full bg-blue-500/10 animate-pulse-glow blur-2xl pointer-events-none" />

              {/* Spinning rings */}
              <div aria-hidden="true" className="absolute -inset-4 rounded-full border border-dashed border-blue-500/20 animate-spin-slow pointer-events-none" />
              <div aria-hidden="true" className="absolute -inset-7 rounded-full border border-blue-400/10 animate-spin-reverse pointer-events-none" />

              {/* Photo ring */}
              <div className="absolute inset-0 rounded-full p-[3px] bg-gradient-to-br from-blue-500 via-cyan-400 to-blue-700 shadow-2xl shadow-blue-500/40">
                <div className="w-full h-full rounded-full bg-navy-800 overflow-hidden">
                  <img
                    src="https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=500&h=500&fit=crop"
                    alt="Mohammed Zaki — Full-Stack Developer"
                    width={500}
                    height={500}
                    loading="eager"
                    decoding="async"
                    className="w-full h-full object-cover object-center"
                  />
                </div>
              </div>

              {/* Floating AI badge */}
              <div
                aria-hidden="true"
                className="absolute -bottom-3 -right-3 sm:-bottom-4 sm:-right-4 flex items-center gap-2 px-3 py-2 rounded-2xl bg-gradient-to-br from-blue-600 to-cyan-500 shadow-xl shadow-blue-600/40"
                style={{ animation: 'float 6s ease-in-out infinite' }}
              >
                <Sparkles size={14} className="text-white flex-shrink-0" />
                <div className="text-white text-xs font-bold leading-none">
                  <div>AI</div>
                  <div className="opacity-80 font-medium">Builder</div>
                </div>
              </div>

              {/* Full-Stack badge */}
              <div
                aria-hidden="true"
                className="absolute -top-3 -left-3 sm:-top-4 sm:-left-4 px-3 py-1.5 rounded-xl glass border border-white/10 text-slate-300 text-xs font-semibold shadow-lg"
                style={{ animation: 'float 6s ease-in-out infinite', animationDelay: '2s' }}
              >
                Full-Stack
              </div>
            </div>

            {/* Micro stats */}
            <div className="flex items-center gap-6">
              {[
                { v: '6+',   l: 'Skills' },
                { v: '3+',   l: 'Projects' },
                { v: '2026', l: 'Active' },
              ].map((s) => (
                <div key={s.l} className="text-center">
                  <div className="text-xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">
                    {s.v}
                  </div>
                  <div className="text-[11px] text-slate-500 font-medium">{s.l}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Scroll cue */}
        <div
          aria-hidden="true"
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 text-slate-600 animate-bounce pointer-events-none"
        >
          <span className="text-[10px] tracking-[0.2em] uppercase font-semibold">Scroll</span>
          <ChevronDown size={14} />
        </div>
      </div>
    </section>
  );
}
