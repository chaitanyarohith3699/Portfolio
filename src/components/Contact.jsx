import { useState, useEffect, useRef } from 'react';
import { 
  Send, Mail, Phone, MapPin, 
  CheckCircle, Loader2, User, AtSign, MessageSquare, FileText
} from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';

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

export default function Contact() {
  const sectionRef = useRef(null);
  const inView = useInView(sectionRef);
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [status, setStatus] = useState('idle'); // idle, sending, sent
  const [focusedField, setFocusedField] = useState(null);

  const handleChange = (e) => {
    setFormState((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus('sending');
    setTimeout(() => {
      setStatus('sent');
      setTimeout(() => {
        setStatus('idle');
        setFormState({ name: '', email: '', subject: '', message: '' });
      }, 3000);
    }, 1500);
  };

  const contactInfo = [
    {
      icon: Mail,
      label: 'Email',
      value: 'chaitanyarohithganji@gmail.com',
      href: 'mailto:chaitanyarohithganji@gmail.com',
      color: 'text-neon-violet',
      bgColor: 'bg-neon-violet/10',
    },
    {
      icon: Phone,
      label: 'Phone',
      value: '+91 9704988903',
      href: 'tel:+919704988903',
      color: 'text-neon-cyan',
      bgColor: 'bg-neon-cyan/10',
    },
    {
      icon: MapPin,
      label: 'Location',
      value: 'India',
      href: null,
      color: 'text-neon-emerald',
      bgColor: 'bg-neon-emerald/10',
    },
  ];

  return (
    <section id="contact" className="relative py-24 lg:py-32 overflow-hidden" ref={sectionRef}>
      <div className="orb w-[500px] h-[500px] bg-neon-blue/10 -top-20 right-0" />
      <div className="orb w-[400px] h-[400px] bg-neon-violet/10 bottom-0 left-0" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className={`text-center mb-16 transition-all duration-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <span className="inline-block px-4 py-1.5 rounded-full bg-neon-pink/10 border border-neon-pink/20 text-neon-pink text-sm font-medium mb-4">
            Get in Touch
          </span>
          <h2 className="section-heading">
            <span className="text-white">Let's </span>
            <span className="neon-gradient-text">Connect</span>
          </h2>
          <p className="section-subtitle mx-auto">
            Have a project in mind or want to collaborate? Feel free to reach out!
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-8 max-w-6xl mx-auto">
          {/* Contact Form */}
          <div className={`lg:col-span-3 transition-all duration-700 delay-100 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <div className="glass-card p-8">
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  {/* Name */}
                  <div className="relative">
                    <label htmlFor="contact-name" className="block text-sm font-medium text-slate-400 mb-2">
                      Name
                    </label>
                    <div className="relative">
                      <User className={`absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 transition-colors ${focusedField === 'name' ? 'text-neon-violet' : 'text-slate-600'}`} />
                      <input
                        id="contact-name"
                        type="text"
                        name="name"
                        value={formState.name}
                        onChange={handleChange}
                        onFocus={() => setFocusedField('name')}
                        onBlur={() => setFocusedField(null)}
                        placeholder="Your name"
                        required
                        className="w-full pl-10 pr-4 py-3 rounded-xl bg-white/[0.03] border border-white/10 text-white placeholder:text-slate-600 text-sm focus:outline-none focus:border-neon-violet/50 focus:bg-white/[0.05] focus:ring-1 focus:ring-neon-violet/25 transition-all duration-300"
                      />
                    </div>
                  </div>

                  {/* Email */}
                  <div className="relative">
                    <label htmlFor="contact-email" className="block text-sm font-medium text-slate-400 mb-2">
                      Email
                    </label>
                    <div className="relative">
                      <AtSign className={`absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 transition-colors ${focusedField === 'email' ? 'text-neon-violet' : 'text-slate-600'}`} />
                      <input
                        id="contact-email"
                        type="email"
                        name="email"
                        value={formState.email}
                        onChange={handleChange}
                        onFocus={() => setFocusedField('email')}
                        onBlur={() => setFocusedField(null)}
                        placeholder="your@email.com"
                        required
                        className="w-full pl-10 pr-4 py-3 rounded-xl bg-white/[0.03] border border-white/10 text-white placeholder:text-slate-600 text-sm focus:outline-none focus:border-neon-violet/50 focus:bg-white/[0.05] focus:ring-1 focus:ring-neon-violet/25 transition-all duration-300"
                      />
                    </div>
                  </div>
                </div>

                {/* Subject */}
                <div>
                  <label htmlFor="contact-subject" className="block text-sm font-medium text-slate-400 mb-2">
                    Subject
                  </label>
                  <div className="relative">
                    <FileText className={`absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 transition-colors ${focusedField === 'subject' ? 'text-neon-violet' : 'text-slate-600'}`} />
                    <input
                      id="contact-subject"
                      type="text"
                      name="subject"
                      value={formState.subject}
                      onChange={handleChange}
                      onFocus={() => setFocusedField('subject')}
                      onBlur={() => setFocusedField(null)}
                      placeholder="What's this about?"
                      required
                      className="w-full pl-10 pr-4 py-3 rounded-xl bg-white/[0.03] border border-white/10 text-white placeholder:text-slate-600 text-sm focus:outline-none focus:border-neon-violet/50 focus:bg-white/[0.05] focus:ring-1 focus:ring-neon-violet/25 transition-all duration-300"
                    />
                  </div>
                </div>

                {/* Message */}
                <div>
                  <label htmlFor="contact-message" className="block text-sm font-medium text-slate-400 mb-2">
                    Message
                  </label>
                  <div className="relative">
                    <MessageSquare className={`absolute left-3 top-3.5 w-4 h-4 transition-colors ${focusedField === 'message' ? 'text-neon-violet' : 'text-slate-600'}`} />
                    <textarea
                      id="contact-message"
                      name="message"
                      value={formState.message}
                      onChange={handleChange}
                      onFocus={() => setFocusedField('message')}
                      onBlur={() => setFocusedField(null)}
                      placeholder="Tell me about your project or idea..."
                      required
                      rows={5}
                      className="w-full pl-10 pr-4 py-3 rounded-xl bg-white/[0.03] border border-white/10 text-white placeholder:text-slate-600 text-sm focus:outline-none focus:border-neon-violet/50 focus:bg-white/[0.05] focus:ring-1 focus:ring-neon-violet/25 transition-all duration-300 resize-none"
                    />
                  </div>
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  disabled={status !== 'idle'}
                  className={`neon-glow-btn w-full py-3.5 rounded-xl text-white font-semibold text-sm inline-flex items-center justify-center gap-2 transition-all duration-300 ${
                    status === 'sent'
                      ? 'bg-neon-emerald'
                      : 'bg-gradient-to-r from-neon-violet to-neon-blue'
                  } disabled:opacity-70`}
                >
                  {status === 'idle' && (
                    <>
                      <Send className="w-4 h-4" />
                      Send Message
                    </>
                  )}
                  {status === 'sending' && (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Sending...
                    </>
                  )}
                  {status === 'sent' && (
                    <>
                      <CheckCircle className="w-4 h-4" />
                      Message Sent!
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>

          {/* Contact Info */}
          <div className={`lg:col-span-2 transition-all duration-700 delay-300 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <div className="glass-card p-8 h-full flex flex-col">
              <h3 className="text-lg font-bold font-display text-white mb-6">Contact Information</h3>

              <div className="space-y-4 mb-8">
                {contactInfo.map((info, index) => {
                  const Icon = info.icon;
                  return (
                    <div key={index} className="flex items-center gap-4 group">
                      <div className={`w-11 h-11 rounded-xl ${info.bgColor} flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300`}>
                        <Icon className={`w-5 h-5 ${info.color}`} />
                      </div>
                      <div>
                        <p className="text-xs text-slate-500 font-medium uppercase tracking-wider">{info.label}</p>
                        {info.href ? (
                          <a href={info.href} className="text-sm text-slate-300 hover:text-white transition-colors break-all">
                            {info.value}
                          </a>
                        ) : (
                          <p className="text-sm text-slate-300">{info.value}</p>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Divider */}
              <div className="border-t border-white/5 pt-6 mb-6">
                <p className="text-sm text-slate-500 mb-4">Connect on social platforms</p>
                <div className="flex gap-3">
                  <a
                    href="https://github.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-11 h-11 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-slate-400 hover:text-white hover:bg-white/10 hover:border-neon-violet/30 hover:shadow-lg hover:shadow-neon-violet/10 transition-all duration-300"
                    aria-label="GitHub"
                  >
                    <GithubIcon className="w-5 h-5" />
                  </a>
                  <a
                    href="https://linkedin.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-11 h-11 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-slate-400 hover:text-white hover:bg-white/10 hover:border-neon-blue/30 hover:shadow-lg hover:shadow-neon-blue/10 transition-all duration-300"
                    aria-label="LinkedIn"
                  >
                    <LinkedinIcon className="w-5 h-5" />
                  </a>
                  <a
                    href="mailto:chaitanyarohithganji@gmail.com"
                    className="w-11 h-11 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-slate-400 hover:text-white hover:bg-white/10 hover:border-neon-emerald/30 hover:shadow-lg hover:shadow-neon-emerald/10 transition-all duration-300"
                    aria-label="Email"
                  >
                    <Mail className="w-5 h-5" />
                  </a>
                </div>
              </div>

              {/* Quick note */}
              <div className="mt-auto p-4 rounded-xl bg-neon-violet/5 border border-neon-violet/10">
                <p className="text-xs text-slate-400 leading-relaxed">
                  💡 I'm currently looking for <span className="text-white font-medium">internship opportunities</span> in 
                  AI/ML and Software Engineering. Let's build something amazing together!
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
