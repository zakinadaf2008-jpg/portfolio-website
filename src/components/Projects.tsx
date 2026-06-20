import { useState } from 'react';
import { ExternalLink, Github, Clock, ArrowUpRight } from 'lucide-react';

type Project = {
  title: string;
  desc: string;
  tech: string[];
  status: 'live' | 'soon' | 'planned';
  image: string;
  github: string | null;
  demo: string | null;
  accent: string;
  borderHover: string;
  imgOverlay: string;
};

const PROJECTS: Project[] = [
  {
    title: 'Portfolio Website',
    desc: 'Personal portfolio designed in Figma and built with AI-powered tools. Features a modern dark theme, smooth animations, a full-stack Supabase contact form and production-ready code.',
    tech: ['React', 'TypeScript', 'Figma', 'Bolt.new', 'Supabase', 'Tailwind'],
    status: 'live',
    image: 'https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?auto=compress&cs=tinysrgb&w=800&h=450&fit=crop',
    github: 'https://github.com',
    demo: 'https://mohammedazki.vercel.app',
    accent: 'from-blue-600/20 to-cyan-600/10',
    borderHover: 'hover:border-blue-500/40',
    imgOverlay: 'from-blue-900/60',
  },
  {
    title: 'AI Automation Suite',
    desc: 'An intelligent automation project designed to streamline repetitive workflows and boost productivity using modern AI APIs, no-code pipelines, and smart integrations.',
    tech: ['Python', 'AI APIs', 'Automation', 'n8n'],
    status: 'soon',
    image: 'https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?auto=compress&cs=tinysrgb&w=800&h=450&fit=crop',
    github: null,
    demo: null,
    accent: 'from-emerald-600/15 to-teal-600/8',
    borderHover: 'hover:border-emerald-500/35',
    imgOverlay: 'from-emerald-900/60',
  },
  {
    title: 'Data Analysis Dashboard',
    desc: 'Python, SQL and ML-based projects focused on extracting actionable insights from real-world datasets, with interactive visualisations and predictive models.',
    tech: ['Python', 'SQL', 'Pandas', 'Machine Learning', 'Excel'],
    status: 'planned',
    image: 'https://images.pexels.com/photos/590022/pexels-photo-590022.jpeg?auto=compress&cs=tinysrgb&w=800&h=450&fit=crop',
    github: null,
    demo: null,
    accent: 'from-amber-600/15 to-orange-600/8',
    borderHover: 'hover:border-amber-500/35',
    imgOverlay: 'from-amber-900/60',
  },
];

const STATUS_STYLES = {
  live:    { cls: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30', dot: 'bg-emerald-400', label: 'Live' },
  soon:    { cls: 'bg-blue-500/15    text-blue-400    border-blue-500/30',    dot: 'bg-blue-400',    label: 'Coming Soon' },
  planned: { cls: 'bg-amber-500/15   text-amber-400   border-amber-500/30',   dot: 'bg-amber-400',   label: 'Planned' },
};

function ProjectImage({ src, alt, overlay }: { src: string; alt: string; overlay: string }) {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className="relative overflow-hidden h-48 bg-navy-700 flex-shrink-0">
      {/* Shimmer placeholder until image loads */}
      {!loaded && (
        <div aria-hidden="true" className="absolute inset-0 img-shimmer" />
      )}
      <img
        src={src}
        alt={alt}
        width={800}
        height={450}
        loading="lazy"
        decoding="async"
        onLoad={() => setLoaded(true)}
        className={`w-full h-full object-cover transition-all duration-700 group-hover:scale-110 ${loaded ? 'opacity-100' : 'opacity-0'}`}
      />
      <div aria-hidden="true" className={`absolute inset-0 bg-gradient-to-t ${overlay} via-navy-900/20 to-transparent`} />
    </div>
  );
}

export default function Projects() {
  return (
    <section id="projects" aria-label="My projects" className="py-28 bg-navy-800 relative overflow-hidden">
      <div aria-hidden="true" className="absolute top-1/2 right-0 w-[500px] h-[500px] bg-cyan-600/4 rounded-full blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="text-center mb-16">
          <span className="section-label">Portfolio</span>
          <h2 className="text-3xl sm:text-4xl font-black text-white section-line">My Projects</h2>
          <p className="mt-5 text-slate-400 text-sm max-w-sm mx-auto">
            A showcase of my current and upcoming work.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PROJECTS.map((p) => {
            const st = STATUS_STYLES[p.status];
            return (
              <article
                key={p.title}
                className={`group flex flex-col rounded-2xl bg-gradient-to-br ${p.accent} border border-white/[0.07] ${p.borderHover} overflow-hidden transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl`}
              >
                {/* Image with shimmer */}
                <div className="relative">
                  <ProjectImage src={p.image} alt={p.title} overlay={p.imgOverlay} />

                  {/* Status badge */}
                  <div className={`absolute top-3 right-3 flex items-center gap-1.5 px-2.5 py-1 rounded-full border ${st.cls} text-[11px] font-bold backdrop-blur-md`}>
                    <span className={`w-1.5 h-1.5 rounded-full ${st.dot} flex-shrink-0 ${p.status === 'live' ? 'animate-pulse' : ''}`} />
                    {st.label}
                  </div>

                  {/* Arrow reveal */}
                  <div aria-hidden="true" className="absolute top-3 left-3 w-8 h-8 rounded-xl bg-white/10 backdrop-blur-md flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <ArrowUpRight size={14} className="text-white" />
                  </div>
                </div>

                {/* Body */}
                <div className="flex flex-col flex-1 p-6 bg-navy-900/80 backdrop-blur-sm">
                  <h3 className="text-white font-bold text-lg mb-2 group-hover:text-blue-300 transition-colors duration-200">
                    {p.title}
                  </h3>
                  <p className="text-slate-400 text-sm leading-relaxed mb-5 flex-1">{p.desc}</p>

                  {/* Tech tags */}
                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {p.tech.map((t) => (
                      <span key={t} className="px-2 py-0.5 rounded-full text-[10px] font-medium bg-white/[0.05] border border-white/[0.08] text-slate-400">
                        {t}
                      </span>
                    ))}
                  </div>

                  {/* Action buttons */}
                  <div className="flex items-center gap-2 flex-wrap">
                    {p.github ? (
                      <a
                        href={p.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`View ${p.title} on GitHub`}
                        className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/[0.06] border border-white/[0.1] text-slate-300 text-xs font-semibold hover:bg-white/[0.12] hover:text-white hover:border-white/20 transition-all duration-200"
                      >
                        <Github size={13} aria-hidden="true" />
                        GitHub
                      </a>
                    ) : (
                      <span
                        aria-label="GitHub not available yet"
                        className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/[0.03] border border-white/[0.06] text-slate-600 text-xs font-semibold cursor-not-allowed select-none"
                      >
                        <Github size={13} aria-hidden="true" />
                        GitHub
                      </span>
                    )}

                    {p.demo ? (
                      <a
                        href={p.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Live demo of ${p.title}`}
                        className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 text-white text-xs font-bold shadow-lg shadow-blue-600/20 hover:shadow-blue-600/40 hover:scale-105 transition-all duration-200"
                      >
                        <ExternalLink size={12} aria-hidden="true" />
                        Live Demo
                      </a>
                    ) : (
                      <span
                        aria-label={`${st.label} — not deployed yet`}
                        className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white/[0.04] border border-white/[0.07] text-slate-600 text-xs font-bold cursor-not-allowed select-none"
                      >
                        <Clock size={12} aria-hidden="true" />
                        {st.label}
                      </span>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <p className="text-center mt-10 text-slate-500 text-xs">
          More projects coming soon — stay tuned!
        </p>
      </div>
    </section>
  );
}
