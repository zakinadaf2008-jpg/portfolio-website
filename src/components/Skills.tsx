import { useState } from 'react';
import { Figma, Github, Zap, BarChart2, Bot, Globe } from 'lucide-react';

type Skill = {
  icon: React.ElementType;
  title: string;
  desc: string;
  tags: string[];
  level: number;
  gradient: string;
  iconBg: string;
  iconColor: string;
  glow: string;
  borderHover: string;
  barColor: string;
};

const SKILLS: Skill[] = [
  {
    icon: Figma,
    title: 'Figma',
    desc: 'Designing beautiful, user-centred interfaces — from wireframes to high-fidelity prototypes.',
    tags: ['UI/UX Design', 'Wireframing', 'Prototyping', 'Components'],
    level: 75,
    gradient: 'from-pink-500/[0.10] to-orange-500/[0.06]',
    iconBg: 'bg-pink-500/15',
    iconColor: 'text-pink-400',
    glow: 'hover:shadow-pink-500/15',
    borderHover: 'hover:border-pink-500/35',
    barColor: 'from-pink-500 to-orange-400',
  },
  {
    icon: Globe,
    title: 'Bolt.new',
    desc: 'Building modern, production-ready websites with AI-assisted development and vibe coding.',
    tags: ['AI Website Builder', 'Vibe Coding', 'Frontend Dev', 'React'],
    level: 80,
    gradient: 'from-blue-500/[0.10] to-cyan-500/[0.06]',
    iconBg: 'bg-blue-500/15',
    iconColor: 'text-blue-400',
    glow: 'hover:shadow-blue-500/15',
    borderHover: 'hover:border-blue-500/35',
    barColor: 'from-blue-500 to-cyan-400',
  },
  {
    icon: Github,
    title: 'GitHub',
    desc: 'Managing code with Git — maintaining clean repositories and collaborating effectively.',
    tags: ['Version Control', 'Repositories', 'Collaboration', 'CI/CD'],
    level: 70,
    gradient: 'from-slate-500/[0.10] to-gray-500/[0.06]',
    iconBg: 'bg-slate-500/15',
    iconColor: 'text-slate-300',
    glow: 'hover:shadow-slate-400/10',
    borderHover: 'hover:border-slate-400/35',
    barColor: 'from-slate-400 to-gray-300',
  },
  {
    icon: Bot,
    title: 'AI Tools',
    desc: 'Leveraging AI tools to automate workflows, create content, and accelerate development.',
    tags: ['Automation', 'AI Video', 'Workflow Building', 'Prompt Eng.'],
    level: 72,
    gradient: 'from-emerald-500/[0.10] to-green-500/[0.06]',
    iconBg: 'bg-emerald-500/15',
    iconColor: 'text-emerald-400',
    glow: 'hover:shadow-emerald-500/15',
    borderHover: 'hover:border-emerald-500/35',
    barColor: 'from-emerald-500 to-green-400',
  },
  {
    icon: BarChart2,
    title: 'Data Analysis',
    desc: 'Extracting insights from data using Python, SQL, and Excel with an eye on ML applications.',
    tags: ['Python', 'SQL', 'Excel', 'Visualisation'],
    level: 65,
    gradient: 'from-amber-500/[0.10] to-yellow-500/[0.06]',
    iconBg: 'bg-amber-500/15',
    iconColor: 'text-amber-400',
    glow: 'hover:shadow-amber-500/15',
    borderHover: 'hover:border-amber-500/35',
    barColor: 'from-amber-500 to-yellow-400',
  },
  {
    icon: Zap,
    title: 'Machine Learning',
    desc: 'Diving into ML fundamentals and building predictive models — an exciting frontier.',
    tags: ['scikit-learn', 'ML Models', 'AI APIs', 'Python'],
    level: 55,
    gradient: 'from-violet-500/[0.10] to-purple-500/[0.06]',
    iconBg: 'bg-violet-500/15',
    iconColor: 'text-violet-400',
    glow: 'hover:shadow-violet-500/15',
    borderHover: 'hover:border-violet-500/35',
    barColor: 'from-violet-500 to-purple-400',
  },
];

export default function Skills() {
  const [hovered, setHovered] = useState<string | null>(null);

  return (
    <section id="skills" aria-label="Skills and tools" className="py-28 bg-navy-900 relative overflow-hidden">
      <div aria-hidden="true" className="absolute bottom-0 left-1/4 w-96 h-96 bg-blue-600/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="text-center mb-16">
          <span className="section-label">Expertise</span>
          <h2 className="text-3xl sm:text-4xl font-black text-white section-line">
            Skills &amp; Tools
          </h2>
          <p className="mt-5 text-slate-400 text-sm max-w-sm mx-auto">
            A growing toolkit of modern technologies and AI-powered tools.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {SKILLS.map((skill) => {
            const Icon = skill.icon;
            const isHov = hovered === skill.title;

            return (
              <article
                key={skill.title}
                onMouseEnter={() => setHovered(skill.title)}
                onMouseLeave={() => setHovered(null)}
                onFocus={() => setHovered(skill.title)}
                onBlur={() => setHovered(null)}
                tabIndex={0}
                aria-label={`${skill.title} skill card`}
                className={`group relative p-6 rounded-2xl bg-gradient-to-br ${skill.gradient} border border-white/[0.07] ${skill.borderHover} transition-all duration-300 hover:scale-[1.03] hover:shadow-2xl ${skill.glow} overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/60`}
              >
                {/* Glass base */}
                <div className="absolute inset-0 bg-navy-900/70 backdrop-blur-sm rounded-2xl" />

                {/* Hover sheen */}
                <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br from-white/[0.03] to-transparent transition-opacity duration-500 ${isHov ? 'opacity-100' : 'opacity-0'}`} />

                <div className="relative z-10">
                  <div className="flex items-start justify-between mb-4">
                    <div className={`w-12 h-12 rounded-2xl ${skill.iconBg} flex items-center justify-center ${skill.iconColor} group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                      <Icon size={22} strokeWidth={1.8} aria-hidden="true" />
                    </div>
                    <span className="text-xs font-bold text-slate-500" aria-label={`Proficiency: ${skill.level}%`}>
                      {skill.level}%
                    </span>
                  </div>

                  <h3 className="text-white font-bold text-lg mb-1.5 tracking-tight">{skill.title}</h3>
                  <p className="text-slate-400 text-xs leading-relaxed mb-4">{skill.desc}</p>

                  {/* Progress bar — always full level width, no CLS on hover */}
                  <div className="mb-4" role="progressbar" aria-valuenow={skill.level} aria-valuemin={0} aria-valuemax={100}>
                    <div className="w-full h-1.5 bg-white/[0.06] rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full bg-gradient-to-r ${skill.barColor} transition-all duration-700 ease-out`}
                        style={{ width: `${skill.level}%` }}
                      />
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {skill.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-0.5 rounded-full text-[10px] font-medium bg-white/[0.05] border border-white/[0.08] text-slate-400"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
