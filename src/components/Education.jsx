import { useState, useEffect, useRef } from 'react';
import { 
  GraduationCap, School, Calendar, Award, 
  Trophy, BookOpen, Sparkles, Star, Zap,
  Medal
} from 'lucide-react';

const education = [
  {
    institution: 'Vishnu Institute of Technology',
    degree: 'Bachelor of Technology in Computer Science and Engineering',
    period: 'Expected May 2028',
    grade: 'CGPA: 8.6',
    icon: GraduationCap,
    color: 'from-violet-500 to-purple-600',
    glowColor: 'shadow-violet-500/20',
    current: true,
  },
  {
    institution: 'Aditya Junior College',
    degree: 'MPC Stream',
    period: '2022 – 2024',
    grade: 'Percentage: 86%',
    icon: School,
    color: 'from-cyan-500 to-blue-600',
    glowColor: 'shadow-cyan-500/20',
    current: false,
  },
];

const certifications = [
  {
    title: 'Python Programming',
    issuer: 'Infosys Springboard',
    icon: BookOpen,
    color: 'text-emerald-400',
    bgColor: 'bg-emerald-500/10',
    borderColor: 'border-emerald-500/20',
  },
  {
    title: 'GenAI & Agentic Intelligence Hackathon Certificate',
    issuer: 'DataValley & VIT',
    icon: Award,
    color: 'text-amber-400',
    bgColor: 'bg-amber-500/10',
    borderColor: 'border-amber-500/20',
  },
];

const hackathonAchievement = {
  title: '6-Hour GenAI & Agentic Intelligence Innovation Hackathon',
  organizer: 'Vishnu Institute of Technology in association with DataValley',
  description:
    'Built an AI-powered sustainable farming solution integrating Machine Learning and IoT technologies for smart crop recommendation.',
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

export default function Education() {
  const sectionRef = useRef(null);
  const inView = useInView(sectionRef);

  return (
    <section id="education" className="relative py-24 lg:py-32 overflow-hidden" ref={sectionRef}>
      <div className="orb w-[400px] h-[400px] bg-neon-violet/10 top-20 -left-20" />
      <div className="orb w-[350px] h-[350px] bg-neon-emerald/10 bottom-0 right-0" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className={`text-center mb-16 transition-all duration-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <span className="inline-block px-4 py-1.5 rounded-full bg-neon-blue/10 border border-neon-blue/20 text-neon-blue text-sm font-medium mb-4">
            Background
          </span>
          <h2 className="section-heading">
            <span className="text-white">Education & </span>
            <span className="neon-gradient-text">Achievements</span>
          </h2>
          <p className="section-subtitle mx-auto">
            My academic journey and professional milestones that shape my career in AI.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Education Column */}
          <div className={`transition-all duration-700 delay-100 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <div className="flex items-center gap-2 mb-6">
              <GraduationCap className="w-5 h-5 text-neon-violet" />
              <h3 className="text-lg font-bold font-display text-white">Education</h3>
            </div>

            <div className="space-y-4">
              {education.map((edu, index) => {
                const Icon = edu.icon;
                return (
                  <div
                    key={index}
                    className="glass-card glass-card-hover p-6 relative overflow-hidden"
                  >
                    {edu.current && (
                      <div className="absolute top-3 right-3">
                        <span className="px-2.5 py-1 rounded-full bg-neon-emerald/15 border border-neon-emerald/25 text-neon-emerald text-xs font-semibold inline-flex items-center gap-1">
                          <span className="w-1.5 h-1.5 rounded-full bg-neon-emerald animate-pulse" />
                          Current
                        </span>
                      </div>
                    )}

                    <div className="flex items-start gap-4">
                      <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${edu.color} flex items-center justify-center shadow-lg ${edu.glowColor} flex-shrink-0`}>
                        <Icon className="w-6 h-6 text-white" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="text-base font-bold text-white mb-1 pr-16">{edu.institution}</h4>
                        <p className="text-slate-400 text-sm mb-3">{edu.degree}</p>
                        <div className="flex flex-wrap items-center gap-3">
                          <span className="inline-flex items-center gap-1.5 text-xs text-slate-500">
                            <Calendar className="w-3.5 h-3.5" />
                            {edu.period}
                          </span>
                          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-neon-cyan/10 border border-neon-cyan/20 text-neon-cyan text-xs font-semibold">
                            <Star className="w-3 h-3" />
                            {edu.grade}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Certifications & Achievements Column */}
          <div className={`transition-all duration-700 delay-300 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            {/* Hackathon Achievement */}
            <div className="flex items-center gap-2 mb-6">
              <Trophy className="w-5 h-5 text-neon-emerald" />
              <h3 className="text-lg font-bold font-display text-white">Achievements</h3>
            </div>

            <div className="glass-card glass-card-hover p-6 mb-4 relative overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-amber-500 via-orange-500 to-red-500" />
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center shadow-lg shadow-amber-500/20 flex-shrink-0">
                  <Medal className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h4 className="text-base font-bold text-white mb-1">{hackathonAchievement.title}</h4>
                  <p className="text-slate-500 text-xs mb-2">Organized by {hackathonAchievement.organizer}</p>
                  <p className="text-slate-400 text-sm leading-relaxed">{hackathonAchievement.description}</p>
                </div>
              </div>
            </div>

            {/* Certifications */}
            <div className="flex items-center gap-2 mb-4 mt-8">
              <Sparkles className="w-5 h-5 text-neon-cyan" />
              <h3 className="text-lg font-bold font-display text-white">Certifications</h3>
            </div>

            <div className="space-y-3">
              {certifications.map((cert, index) => {
                const Icon = cert.icon;
                return (
                  <div
                    key={index}
                    className={`glass-card glass-card-hover p-5 flex items-center gap-4 border ${cert.borderColor}`}
                  >
                    <div className={`w-10 h-10 rounded-lg ${cert.bgColor} flex items-center justify-center flex-shrink-0`}>
                      <Icon className={`w-5 h-5 ${cert.color}`} />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-white">{cert.title}</h4>
                      <p className="text-slate-500 text-xs mt-0.5">{cert.issuer}</p>
                    </div>
                    <Zap className="w-4 h-4 text-slate-600 ml-auto flex-shrink-0" />
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
