import { useState, useEffect, useRef } from 'react';
import { 
  ExternalLink, ChevronRight, Sprout, 
  Cpu, Droplets, BarChart3, Leaf, X, 
  CircuitBoard, Layers, Database
} from 'lucide-react';
import { GithubIcon } from './Icons';

const project = {
  title: 'ML-Based Sustainable Farming System Using IoT',
  subtitle: 'Intelligent Agriculture through AI & Sensors',
  description:
    'An end-to-end intelligent farming solution leveraging IoT sensors and Machine Learning to revolutionize agricultural practices through data-driven crop recommendations.',
  techStack: [
    { name: 'Machine Learning', color: 'bg-purple-500/15 text-purple-400 border-purple-500/20' },
    { name: 'IoT', color: 'bg-cyan-500/15 text-cyan-400 border-cyan-500/20' },
    { name: 'Data Preprocessing', color: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/20' },
    { name: 'Python', color: 'bg-yellow-500/15 text-yellow-400 border-yellow-500/20' },
    { name: 'Sensors', color: 'bg-orange-500/15 text-orange-400 border-orange-500/20' },
  ],
  highlights: [
    {
      icon: CircuitBoard,
      text: 'Developed an intelligent farming solution using IoT sensors and Machine Learning to monitor real-time soil conditions.',
    },
    {
      icon: Droplets,
      text: 'Collected critical soil parameters like moisture and health metrics for accurate agricultural analysis.',
    },
    {
      icon: Cpu,
      text: 'Built an ML model recommending suitable crops based on soil characteristics to boost farming productivity.',
    },
    {
      icon: Leaf,
      text: 'Designed for sustainable agriculture through data-driven recommendations and efficient resource utilization.',
    },
  ],
  stats: [
    { label: 'Soil Parameters', value: '5+', icon: Database },
    { label: 'ML Models', value: '3', icon: Layers },
    { label: 'Accuracy', value: '90%+', icon: BarChart3 },
  ],
};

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

export default function Projects() {
  const sectionRef = useRef(null);
  const inView = useInView(sectionRef);
  const [showDetails, setShowDetails] = useState(false);

  return (
    <section id="projects" className="relative py-24 lg:py-32 overflow-hidden" ref={sectionRef}>
      {/* Background accents */}
      <div className="orb w-[500px] h-[500px] bg-neon-emerald/10 -top-20 left-1/4" />
      <div className="orb w-[300px] h-[300px] bg-neon-violet/10 bottom-20 right-0" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className={`text-center mb-16 transition-all duration-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <span className="inline-block px-4 py-1.5 rounded-full bg-neon-emerald/10 border border-neon-emerald/20 text-neon-emerald text-sm font-medium mb-4">
            Featured Work
          </span>
          <h2 className="section-heading">
            <span className="text-white">My </span>
            <span className="neon-gradient-text">Projects</span>
          </h2>
          <p className="section-subtitle mx-auto">
            Showcasing intelligent solutions that bridge the gap between technology and real-world impact.
          </p>
        </div>

        {/* Project Card */}
        <div className={`max-w-5xl mx-auto transition-all duration-700 delay-200 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <div className="glass-card overflow-hidden group">
            {/* Card header with gradient */}
            <div className="relative p-8 pb-0">
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-neon-violet via-neon-blue to-neon-emerald" />
              
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-6">
                <div className="flex items-start gap-4">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-emerald-500 to-cyan-600 flex items-center justify-center shadow-lg shadow-emerald-500/20 flex-shrink-0">
                    <Sprout className="w-7 h-7 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl sm:text-2xl font-bold font-display text-white mb-1">
                      {project.title}
                    </h3>
                    <p className="text-slate-400 text-sm">{project.subtitle}</p>
                  </div>
                </div>
              </div>

              {/* Tech Stack Badges */}
              <div className="flex flex-wrap gap-2 mb-6">
                {project.techStack.map((tech) => (
                  <span
                    key={tech.name}
                    className={`px-3 py-1 rounded-full text-xs font-semibold border ${tech.color} transition-all duration-300 hover:scale-105`}
                  >
                    {tech.name}
                  </span>
                ))}
              </div>
            </div>

            {/* Description and stats */}
            <div className="px-8 pb-6">
              <p className="text-slate-300 leading-relaxed mb-6">
                {project.description}
              </p>

              {/* Quick Stats */}
              <div className="grid grid-cols-3 gap-4 mb-6">
                {project.stats.map((stat) => {
                  const Icon = stat.icon;
                  return (
                    <div key={stat.label} className="text-center p-4 rounded-xl bg-white/[0.03] border border-white/5">
                      <Icon className="w-5 h-5 text-neon-cyan mx-auto mb-2" />
                      <div className="text-2xl font-bold text-white font-display">{stat.value}</div>
                      <div className="text-xs text-slate-500 mt-1">{stat.label}</div>
                    </div>
                  );
                })}
              </div>

              {/* Highlights */}
              <div className="space-y-3 mb-6">
                {project.highlights.map((highlight, i) => {
                  const Icon = highlight.icon;
                  return (
                    <div key={i} className="flex items-start gap-3 group/item">
                      <div className="w-8 h-8 rounded-lg bg-neon-emerald/10 flex items-center justify-center flex-shrink-0 mt-0.5 group-hover/item:bg-neon-emerald/20 transition-colors">
                        <Icon className="w-4 h-4 text-neon-emerald" />
                      </div>
                      <p className="text-slate-400 text-sm leading-relaxed group-hover/item:text-slate-300 transition-colors">
                        {highlight.text}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Card Footer */}
            <div className="px-8 py-5 border-t border-white/5 flex flex-wrap gap-3">
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="neon-glow-btn px-5 py-2.5 rounded-xl bg-gradient-to-r from-neon-violet to-neon-blue text-white text-sm font-semibold inline-flex items-center gap-2"
              >
                <GithubIcon className="w-4 h-4" />
                View Code
              </a>
              <button
                onClick={() => setShowDetails(true)}
                className="px-5 py-2.5 rounded-xl border border-white/10 text-white text-sm font-semibold hover:bg-white/5 hover:border-white/20 transition-all duration-300 inline-flex items-center gap-2"
              >
                Project Details
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Details Modal */}
      {showDetails && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setShowDetails(false)} />
          <div className="relative glass-card max-w-2xl w-full max-h-[85vh] overflow-y-auto p-8 animate-slide-up border border-white/10">
            <button
              onClick={() => setShowDetails(false)}
              className="absolute top-4 right-4 w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center text-slate-400 hover:text-white hover:bg-white/10 transition-all"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-500 to-cyan-600 flex items-center justify-center">
                <Sprout className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white">{project.title}</h3>
                <p className="text-slate-400 text-sm">{project.subtitle}</p>
              </div>
            </div>

            <div className="space-y-6">
              <div>
                <h4 className="text-sm font-semibold text-neon-cyan uppercase tracking-wider mb-3">Overview</h4>
                <p className="text-slate-300 leading-relaxed">
                  This project demonstrates the practical application of Machine Learning and Internet of Things (IoT) 
                  technologies to address real-world agricultural challenges. By combining sensor data collection with 
                  intelligent prediction models, the system provides farmers with actionable insights for crop selection 
                  and resource management.
                </p>
              </div>

              <div>
                <h4 className="text-sm font-semibold text-neon-cyan uppercase tracking-wider mb-3">Key Features</h4>
                <div className="space-y-3">
                  {project.highlights.map((highlight, i) => {
                    const Icon = highlight.icon;
                    return (
                      <div key={i} className="flex items-start gap-3">
                        <div className="w-7 h-7 rounded-lg bg-neon-emerald/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                          <Icon className="w-3.5 h-3.5 text-neon-emerald" />
                        </div>
                        <p className="text-slate-400 text-sm leading-relaxed">{highlight.text}</p>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div>
                <h4 className="text-sm font-semibold text-neon-cyan uppercase tracking-wider mb-3">Tech Stack</h4>
                <div className="flex flex-wrap gap-2">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech.name}
                      className={`px-3 py-1.5 rounded-full text-xs font-semibold border ${tech.color}`}
                    >
                      {tech.name}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="text-sm font-semibold text-neon-cyan uppercase tracking-wider mb-3">Impact</h4>
                <p className="text-slate-300 leading-relaxed">
                  The system promotes sustainable agriculture by providing data-driven crop recommendations, 
                  helping farmers optimize resource utilization and improve overall farming productivity through 
                  intelligent decision-making powered by machine learning algorithms.
                </p>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-white/5 flex gap-3">
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="neon-glow-btn px-5 py-2.5 rounded-xl bg-gradient-to-r from-neon-violet to-neon-blue text-white text-sm font-semibold inline-flex items-center gap-2"
              >
                <GithubIcon className="w-4 h-4" />
                View on GitHub
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
