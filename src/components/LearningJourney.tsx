import { CheckCircle2, Clock, Lock, Figma, Globe, Github, Bot, BarChart2, Zap } from 'lucide-react';

type Status = 'done' | 'active' | 'upcoming';

type Milestone = {
  icon: React.ElementType;
  label: string;
  desc: string;
  status: Status;
  date: string;
  color: string;
  iconBg: string;
  border: string;
  ring: string;
  bar: string;
};

const MILESTONES: Milestone[] = [
  {
    icon: Figma,
    label: 'Figma',
    desc: 'Mastering UI/UX design — wireframes, components, auto-layout and high-fidelity prototypes.',
    status: 'done',
    date: 'Jan 2026',
    color: 'text-pink-400',
    iconBg: 'bg-pink-500/15',
    border: 'border-pink-500/30',
    ring: 'ring-pink-500/30',
    bar: 'from-pink-500 to-orange-400',
  },
  {
    icon: Globe,
    label: 'Bolt.new',
    desc: 'Building full-stack web apps with AI-powered development and vibe coding methodology.',
    status: 'done',
    date: 'Feb 2026',
    color: 'text-blue-400',
    iconBg: 'bg-blue-500/15',
    border: 'border-blue-500/30',
    ring: 'ring-blue-500/30',
    bar: 'from-blue-500 to-cyan-400',
  },
  {
    icon: Github,
    label: 'GitHub',
    desc: 'Version control, repository management, branching workflows and collaborative development.',
    status: 'done',
    date: 'Mar 2026',
    color: 'text-slate-300',
    iconBg: 'bg-slate-500/15',
    border: 'border-slate-500/30',
    ring: 'ring-slate-500/30',
    bar: 'from-slate-400 to-gray-300',
  },
  {
    icon: Bot,
    label: 'AI Automation',
    desc: 'AI workflow automation, prompt engineering, and integrating AI APIs into real applications.',
    status: 'active',
    date: 'In Progress',
    color: 'text-emerald-400',
    iconBg: 'bg-emerald-500/15',
    border: 'border-emerald-500/30',
    ring: 'ring-emerald-500/40',
    bar: 'from-emerald-500 to-green-400',
  },
  {
    icon: BarChart2,
    label: 'Data Analysis',
    desc: 'Python, SQL, and Excel for data manipulation, visualisation and statistical insights.',
    status: 'upcoming',
    date: 'Coming Soon',
    color: 'text-amber-400',
    iconBg: 'bg-amber-500/15',
    border: 'border-amber-500/30',
    ring: 'ring-amber-500/20',
    bar: 'from-amber-500 to-yellow-400',
  },
  {
    icon: Zap,
    label: 'Machine Learning',
    desc: 'ML fundamentals, supervised/unsupervised learning, and building predictive models.',
    status: 'upcoming',
    date: 'Coming Soon',
    color: 'text-violet-400',
    iconBg: 'bg-violet-500/15',
    border: 'border-violet-500/30',
    ring: 'ring-violet-500/20',
    bar: 'from-violet-500 to-purple-400',
  },
];

const STATUS_META: Record<Status, { icon: React.ElementType; label: string; cls: string }> = {
  done:     { icon: CheckCircle2, label: 'Completed',   cls: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/25' },
  active:   { icon: Clock,        label: 'In Progress', cls: 'text-blue-400 bg-blue-500/10 border-blue-500/25' },
  upcoming: { icon: Lock,         label: 'Upcoming',    cls: 'text-slate-500 bg-slate-500/10 border-slate-500/20' },
};

const doneCount = MILESTONES.filter((m) => m.status === 'done').length;
const activeCount = MILESTONES.filter((m) => m.status === 'active').length;
const upcomingCount = MILESTONES.filter((m) => m.status === 'upcoming').length;

export default function LearningJourney() {
  return (
    <section id="journey" aria-label="Learning journey" className="py-28 bg-navy-900 relative overflow-hidden">
      <div aria-hidden="true" className="absolute top-0 left-0 w-80 h-80 bg-blue-600/5 rounded-full blur-[120px] pointer-events-none" />
      <div aria-hidden="true" className="absolute bottom-0 right-0 w-72 h-72 bg-violet-600/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Heading */}
        <div className="text-center mb-12">
          <span className="section-label">Growth</span>
          <h2 className="text-3xl sm:text-4xl font-black text-white section-line">
            My Learning Journey
          </h2>
          <p className="mt-5 text-slate-400 text-sm max-w-sm mx-auto">
            Every milestone unlocked is a step toward becoming a complete developer.
          </p>
        </div>

        {/* Legend */}
        <div className="flex flex-wrap justify-center gap-3 mb-12" role="legend" aria-label="Status legend">
          {(Object.entries(STATUS_META) as [Status, typeof STATUS_META[Status]][]).map(([key, val]) => {
            const Icon = val.icon;
            return (
              <div key={key} className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-medium ${val.cls}`}>
                <Icon size={12} aria-hidden="true" />
                {val.label}
              </div>
            );
          })}
        </div>

        {/* Timeline */}
        <div className="relative max-w-4xl mx-auto">
          {/* Spine */}
          <div aria-hidden="true" className="absolute left-5 sm:left-1/2 top-0 bottom-0 w-px sm:-translate-x-px">
            <div className="h-full bg-gradient-to-b from-blue-500/50 via-blue-500/20 to-transparent" />
          </div>

          <div className="space-y-6">
            {MILESTONES.map((m, i) => {
              const Icon = m.icon;
              const SM = STATUS_META[m.status];
              const SMIcon = SM.icon;
              const isRight   = i % 2 === 0;
              const isActive  = m.status === 'active';
              const isDone    = m.status === 'done';
              const isUpcoming = m.status === 'upcoming';

              return (
                <div
                  key={m.label}
                  className={`relative flex items-start ${isRight ? 'sm:flex-row' : 'sm:flex-row-reverse'} ${isUpcoming ? 'opacity-55' : 'opacity-100'} transition-opacity duration-300`}
                >
                  {/* Card */}
                  <div className={`group flex-1 ml-14 sm:ml-0 ${isRight ? 'sm:pr-10' : 'sm:pl-10'}`}>
                    <div className={`p-5 rounded-2xl glass border ${m.border} hover:bg-white/[0.05] transition-all duration-300 ${isActive ? `ring-1 ${m.ring}` : ''}`}>
                      <div className={`flex items-center justify-between mb-3`}>
                        <span className={`text-[11px] font-semibold ${m.color}`}>{m.date}</span>
                        <div className={`flex items-center gap-1 px-2 py-0.5 rounded-full border text-[10px] font-bold ${SM.cls}`}>
                          {/* Active: pulsing dot instead of spinning icon to avoid distraction */}
                          {isActive
                            ? <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse flex-shrink-0" aria-hidden="true" />
                            : <SMIcon size={10} aria-hidden="true" />
                          }
                          {SM.label}
                        </div>
                      </div>

                      <h3 className="text-white font-bold text-base mb-1.5">{m.label}</h3>
                      <p className="text-slate-400 text-xs leading-relaxed mb-4">{m.desc}</p>

                      {/* Progress bar — only for done / active */}
                      {!isUpcoming && (
                        <div
                          role="progressbar"
                          aria-valuenow={isDone ? 100 : 55}
                          aria-valuemin={0}
                          aria-valuemax={100}
                          aria-label={`${m.label} progress`}
                          className="w-full h-1 bg-white/[0.05] rounded-full overflow-hidden"
                        >
                          <div
                            className={`h-full rounded-full bg-gradient-to-r ${m.bar} transition-all duration-700`}
                            style={{ width: isDone ? '100%' : '55%' }}
                          />
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Centre node */}
                  <div
                    className={`absolute left-0 sm:left-1/2 sm:-translate-x-1/2 z-10 w-10 h-10 rounded-full ${m.iconBg} border ${m.border} flex items-center justify-center ${m.color} shadow-lg flex-shrink-0 ${isActive ? `ring-2 ring-offset-2 ring-offset-navy-900 ${m.ring} animate-pulse` : ''}`}
                    aria-hidden="true"
                  >
                    {isDone ? <CheckCircle2 size={16} /> : <Icon size={16} />}
                  </div>

                  <div className="hidden sm:block flex-1" />
                </div>
              );
            })}
          </div>
        </div>

        {/* Progress summary */}
        <div className="mt-16 max-w-lg mx-auto p-6 rounded-2xl glass border border-white/[0.07]">
          <div className="flex items-center justify-between mb-3">
            <span className="text-white font-semibold text-sm">Overall Progress</span>
            <span className="text-blue-400 font-bold text-sm">
              {doneCount}/{MILESTONES.length} completed
            </span>
          </div>
          <div
            role="progressbar"
            aria-valuenow={Math.round((doneCount / MILESTONES.length) * 100)}
            aria-valuemin={0}
            aria-valuemax={100}
            className="w-full h-2.5 bg-white/[0.06] rounded-full overflow-hidden"
          >
            <div
              className="h-full rounded-full bg-gradient-to-r from-blue-500 to-cyan-400 transition-all duration-1000"
              style={{ width: `${(doneCount / MILESTONES.length) * 100}%` }}
            />
          </div>
          <p className="text-slate-500 text-xs mt-2">
            {doneCount} mastered · {activeCount} in progress · {upcomingCount} upcoming
          </p>
        </div>
      </div>
    </section>
  );
}
