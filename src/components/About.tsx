import { Target, Lightbulb, Code2, CheckCircle2 } from 'lucide-react';

const CARDS = [
  {
    icon: Target,
    title: 'Who I Am',
    color: 'text-blue-400',
    bg: 'bg-blue-500/12',
    border: 'hover:border-blue-500/30',
    body: 'Hi, I\'m Mohammed Zaki. I am learning UI/UX design with Figma and building websites using Bolt.new and AI-powered tools. I am also exploring AI Automation, Data Analysis, Machine Learning and modern web technologies.',
  },
  {
    icon: Lightbulb,
    title: 'My Goals',
    color: 'text-cyan-400',
    bg: 'bg-cyan-500/12',
    border: 'hover:border-cyan-500/30',
    body: 'My goal is to create useful AI-powered products and websites while continuously improving my skills. I aim to bridge the gap between design and development using modern AI tools and automation workflows.',
  },
  {
    icon: Code2,
    title: 'AI & Web Interests',
    color: 'text-violet-400',
    bg: 'bg-violet-500/12',
    border: 'hover:border-violet-500/30',
    body: "I'm passionate about the intersection of AI and web development. From designing intuitive interfaces in Figma to deploying AI-driven solutions, I'm committed to building the future of the web — one project at a time.",
  },
];

const LEARNING = [
  { label: 'Figma',            desc: 'UI/UX Design',       done: true },
  { label: 'Bolt.new',         desc: 'AI Website Builder',  done: true },
  { label: 'GitHub',           desc: 'Version Control',     done: true },
  { label: 'AI Automation',    desc: 'Workflow Building',   done: false },
  { label: 'Data Analysis',    desc: 'Python & SQL',        done: false },
  { label: 'Machine Learning', desc: 'ML Models',           done: false },
];

const STATS = [
  { value: '6+',  label: 'Skills\nLearning' },
  { value: '3+',  label: 'Projects\nBuilt' },
  { value: '2026', label: 'Journey\nStarted' },
];

export default function About() {
  return (
    <section id="about" className="py-28 bg-navy-800 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-80 h-80 bg-blue-600/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-cyan-600/4 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-5 sm:px-8">

        {/* Heading */}
        <div className="text-center mb-16">
          <span className="inline-block px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-bold uppercase tracking-widest mb-3">
            About
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-white section-line">
            About Me
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">

          {/* Left — bio cards */}
          <div className="space-y-4">
            {CARDS.map((card) => {
              const Icon = card.icon;
              return (
                <div
                  key={card.title}
                  className={`group p-6 rounded-2xl glass border border-white/[0.07] ${card.border} transition-all duration-300 hover:bg-white/[0.05]`}
                >
                  <div className="flex items-start gap-4">
                    <div className={`w-11 h-11 rounded-2xl ${card.bg} flex items-center justify-center flex-shrink-0 ${card.color} group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                      <Icon size={19} strokeWidth={1.8} />
                    </div>
                    <div>
                      <h3 className="text-white font-bold mb-2 text-base">{card.title}</h3>
                      <p className="text-slate-400 text-sm leading-relaxed">{card.body}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right — learning grid + stats */}
          <div>
            <h3 className="text-white font-bold text-lg mb-5 flex items-center gap-2">
              <span className="w-6 h-0.5 bg-blue-500 rounded-full" />
              Currently Learning
            </h3>
            <div className="grid grid-cols-2 gap-3 mb-8">
              {LEARNING.map((item) => (
                <div
                  key={item.label}
                  className="group flex items-center gap-3 p-4 rounded-xl glass border border-white/[0.07] hover:border-blue-500/25 hover:bg-white/[0.05] transition-all duration-200"
                >
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${item.done ? 'bg-blue-500/15' : 'bg-white/[0.04]'}`}>
                    <CheckCircle2 size={15} className={item.done ? 'text-blue-400' : 'text-slate-600'} />
                  </div>
                  <div>
                    <p className={`text-sm font-semibold ${item.done ? 'text-white' : 'text-slate-500'}`}>{item.label}</p>
                    <p className="text-slate-600 text-xs">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4">
              {STATS.map((s) => (
                <div key={s.label} className="group text-center p-5 rounded-2xl glass border border-white/[0.07] hover:border-blue-500/25 transition-all duration-200">
                  <div className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">
                    {s.value}
                  </div>
                  <div className="text-slate-500 text-xs whitespace-pre-line leading-snug mt-1 font-medium">
                    {s.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
