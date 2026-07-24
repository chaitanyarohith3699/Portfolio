import { useState, useEffect } from 'react';
import { ArrowRight, Mail, ChevronDown } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';

const roles = [
  'Aspiring AI Engineer',
  'Machine Learning Enthusiast',
  'Software Developer',
  'Problem Solver',
];

export default function Hero() {
  const [currentRole, setCurrentRole] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [loopNum, setLoopNum] = useState(0);

  useEffect(() => {
    const fullText = roles[currentRole];
    const typingSpeed = isDeleting ? 40 : 80;

    const timeout = setTimeout(() => {
      if (!isDeleting) {
        setDisplayText(fullText.substring(0, displayText.length + 1));
        if (displayText === fullText) {
          setTimeout(() => setIsDeleting(true), 2000);
        }
      } else {
        setDisplayText(fullText.substring(0, displayText.length - 1));
        if (displayText === '') {
          setIsDeleting(false);
          setCurrentRole((prev) => (prev + 1) % roles.length);
          setLoopNum(loopNum + 1);
        }
      }
    }, typingSpeed);

    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, currentRole, loopNum]);

  return (
    <section id="about" className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 bg-grid" />
      <div className="orb w-[500px] h-[500px] bg-neon-violet/30 -top-32 -right-32 animate-pulse-glow" />
      <div className="orb w-[400px] h-[400px] bg-neon-blue/20 bottom-0 -left-20 animate-pulse-glow" style={{ animationDelay: '1.5s' }} />
      <div className="orb w-[300px] h-[300px] bg-neon-emerald/15 top-1/2 right-1/4 animate-pulse-glow" style={{ animationDelay: '3s' }} />

      {/* Floating particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 rounded-full bg-neon-violet/30 animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 6}s`,
              animationDuration: `${4 + Math.random() * 4}s`,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          {/* Text Content */}
          <div className="animate-in">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-neon-violet/10 border border-neon-violet/20 text-neon-violet text-sm font-medium mb-6">
              <span className="w-2 h-2 rounded-full bg-neon-emerald animate-pulse" />
              Available for opportunities
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold font-display leading-tight mb-4">
              <span className="text-white">Hi, I'm</span>
              <br />
              <span className="neon-gradient-text">Ganji Chaitanya</span>
              <br />
              <span className="neon-gradient-text">Rohith</span>
            </h1>

            <div className="h-8 mb-6">
              <span className="text-xl sm:text-2xl text-neon-cyan font-medium">
                {displayText}
                <span className="inline-block w-0.5 h-6 bg-neon-cyan ml-1 animate-pulse" />
              </span>
            </div>

            <p className="text-slate-400 text-lg leading-relaxed max-w-xl mb-8">
              Computer Science undergraduate passionate about solving real-world problems 
              using <span className="text-white font-medium">Artificial Intelligence</span>, {' '}
              <span className="text-white font-medium">Machine Learning</span>, and {' '}
              <span className="text-white font-medium">Software Engineering</span>. 
              Continuously improving technical skills through projects, hackathons, and certifications.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4 mb-8">
              <a
                href="#projects"
                onClick={(e) => {
                  e.preventDefault();
                  document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="neon-glow-btn group px-7 py-3.5 rounded-xl bg-gradient-to-r from-neon-violet to-neon-blue text-white font-semibold inline-flex items-center gap-2"
              >
                Explore Projects
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="px-7 py-3.5 rounded-xl border border-white/10 text-white font-semibold hover:bg-white/5 hover:border-white/20 transition-all duration-300 backdrop-blur-sm inline-flex items-center gap-2"
              >
                Contact Me
              </a>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-4">
              <span className="text-slate-500 text-sm">Find me on</span>
              <div className="flex gap-3">
                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-slate-400 hover:text-white hover:bg-white/10 hover:border-neon-violet/30 transition-all duration-300"
                  aria-label="GitHub"
                >
                  <GithubIcon className="w-5 h-5" />
                </a>
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-slate-400 hover:text-white hover:bg-white/10 hover:border-neon-blue/30 transition-all duration-300"
                  aria-label="LinkedIn"
                >
                  <LinkedinIcon className="w-5 h-5" />
                </a>
                <a
                  href="mailto:chaitanyarohithganji@gmail.com"
                  className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-slate-400 hover:text-white hover:bg-white/10 hover:border-neon-emerald/30 transition-all duration-300"
                  aria-label="Email"
                >
                  <Mail className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>

          {/* Hero Image */}
          <div className="flex justify-center lg:justify-end animate-in delay-300">
            <div className="relative">
              {/* Outer glow ring */}
              <div className="absolute -inset-4 rounded-full bg-gradient-to-br from-neon-violet/20 via-neon-blue/10 to-neon-emerald/20 blur-2xl animate-pulse-glow" />
              
              {/* Ring decoration */}
              <div className="absolute -inset-3 rounded-full border border-neon-violet/20 animate-spin-slow" />
              <div className="absolute -inset-6 rounded-full border border-neon-blue/10 animate-spin-slow" style={{ animationDirection: 'reverse', animationDuration: '12s' }} />

              {/* Image container */}
              <div className="relative w-72 h-72 sm:w-80 sm:h-80 lg:w-96 lg:h-96 rounded-full overflow-hidden border-2 border-white/10 shadow-2xl shadow-neon-violet/20">
                <img
                  src="/images/profile.png"
                  alt="Ganji Chaitanya Rohith"
                  className="w-full h-full object-cover object-top"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark-900/60 via-transparent to-transparent" />
              </div>

              {/* Floating badges */}
              <div className="absolute -right-2 top-8 glass-card px-3 py-2 animate-float" style={{ animationDelay: '1s' }}>
                <span className="text-xs font-semibold text-neon-emerald">🎓 CGPA 8.6</span>
              </div>
              <div className="absolute -left-4 bottom-16 glass-card px-3 py-2 animate-float" style={{ animationDelay: '2s' }}>
                <span className="text-xs font-semibold text-neon-blue">🤖 AI & ML</span>
              </div>
              <div className="absolute right-4 bottom-4 glass-card px-3 py-2 animate-float" style={{ animationDelay: '3s' }}>
                <span className="text-xs font-semibold text-neon-violet">💡 Innovator</span>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <a
            href="#skills"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector('#skills')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="flex flex-col items-center gap-2 text-slate-500 hover:text-slate-300 transition-colors"
          >
            <span className="text-xs font-medium">Scroll Down</span>
            <ChevronDown className="w-5 h-5" />
          </a>
        </div>
      </div>
    </section>
  );
}
