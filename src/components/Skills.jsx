import { useState, useEffect, useRef } from 'react';
import { 
  Brain, Code2, Globe, Wrench, Palette,
  Cpu, Database, FileCode, GitBranch, 
  MonitorSmartphone, Bot, Layers, BarChart3 
} from 'lucide-react';

const skillCategories = [
  {
    title: 'Machine Learning & AI',
    icon: Brain,
    color: 'from-purple-500 to-violet-600',
    glowColor: 'rgba(168, 85, 247, 0.15)',
    borderColor: 'border-purple-500/20',
    hoverBorder: 'hover:border-purple-500/40',
    skills: [
      { name: 'ML Fundamentals', icon: Cpu },
      { name: 'Data Preprocessing', icon: BarChart3 },
      { name: 'Model Development', icon: Layers },
      { name: 'Agentic AI', icon: Bot },
    ],
  },
  {
    title: 'Programming Languages',
    icon: Code2,
    color: 'from-cyan-500 to-blue-600',
    glowColor: 'rgba(0, 212, 255, 0.15)',
    borderColor: 'border-cyan-500/20',
    hoverBorder: 'hover:border-cyan-500/40',
    skills: [
      { name: 'Java', icon: FileCode },
      { name: 'SQL', icon: Database },
    ],
  },
  {
    title: 'Web Development',
    icon: Globe,
    color: 'from-emerald-500 to-green-600',
    glowColor: 'rgba(16, 185, 129, 0.15)',
    borderColor: 'border-emerald-500/20',
    hoverBorder: 'hover:border-emerald-500/40',
    skills: [
      { name: 'HTML5', icon: FileCode },
      { name: 'CSS3', icon: Palette },
    ],
  },
  {
    title: 'Tools & Platforms',
    icon: Wrench,
    color: 'from-orange-500 to-amber-600',
    glowColor: 'rgba(249, 115, 22, 0.15)',
    borderColor: 'border-orange-500/20',
    hoverBorder: 'hover:border-orange-500/40',
    skills: [
      { name: 'VS Code', icon: MonitorSmartphone },
      { name: 'Git', icon: GitBranch },
      { name: 'GitHub', icon: GitBranch },
    ],
  },
  {
    title: 'Other Skills',
    icon: Palette,
    color: 'from-pink-500 to-rose-600',
    glowColor: 'rgba(236, 72, 153, 0.15)',
    borderColor: 'border-pink-500/20',
    hoverBorder: 'hover:border-pink-500/40',
    skills: [
      { name: 'Content Creation', icon: Palette },
    ],
  },
];

function useInView(ref, threshold = 0.1) {
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setInView(true); },
      { threshold }
    );
    observer.observe(el);
    return () => observer.unobserve(el);
  }, [ref, threshold]);
  return inView;
}

export default function Skills() {
  const sectionRef = useRef(null);
  const inView = useInView(sectionRef);

  return (
    <section id="skills" className="relative py-24 lg:py-32 overflow-hidden" ref={sectionRef}>
      {/* Background accents */}
      <div className="orb w-[400px] h-[400px] bg-neon-violet/10 top-0 right-0" />
      <div className="orb w-[300px] h-[300px] bg-neon-blue/10 bottom-0 left-0" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className={`text-center mb-16 transition-all duration-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <span className="inline-block px-4 py-1.5 rounded-full bg-neon-violet/10 border border-neon-violet/20 text-neon-violet text-sm font-medium mb-4">
            Technical Skills
          </span>
          <h2 className="section-heading">
            <span className="text-white">My </span>
            <span className="neon-gradient-text">Tech Stack</span>
          </h2>
          <p className="section-subtitle mx-auto">
            A growing toolkit of technologies and frameworks I use to build intelligent applications.
          </p>
        </div>

        {/* Skills Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, index) => {
            const Icon = category.icon;
            return (
              <div
                key={category.title}
                className={`glass-card glass-card-hover p-6 group transition-all duration-700 ${
                  inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                } ${category.borderColor} ${category.hoverBorder}`}
                style={{
                  transitionDelay: inView ? `${index * 100}ms` : '0ms',
                }}
              >
                {/* Card Header */}
                <div className="flex items-center gap-3 mb-5">
                  <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${category.color} flex items-center justify-center shadow-lg transition-all duration-300 group-hover:scale-110 group-hover:shadow-xl`}
                       style={{ boxShadow: `0 4px 15px ${category.glowColor}` }}>
                    <Icon className="w-5 h-5 text-white" />
                  </div>
                  <h3 className="text-lg font-bold font-display text-white">
                    {category.title}
                  </h3>
                </div>

                {/* Skills Tags */}
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => {
                    const SkillIcon = skill.icon;
                    return (
                      <div
                        key={skill.name}
                        className="skill-tag flex items-center gap-2 group/tag cursor-default"
                      >
                        <SkillIcon className="w-3.5 h-3.5 text-slate-500 group-hover/tag:text-neon-cyan transition-colors" />
                        <span>{skill.name}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
