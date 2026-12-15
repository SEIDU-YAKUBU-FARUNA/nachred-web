// src/pages/Contact.jsx
import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2, ArrowRight } from 'lucide-react';

// 1. HERO IMAGE UPDATED
const CONTACT_HERO_IMAGE = '/images/hero-2.jpg';

function useReveal(options = {}) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(node);
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -50px 0px', ...options }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return [ref, visible];
}

function Reveal({ children, delay = 0, className = '', as: Tag = 'div' }) {
  const [ref, visible] = useReveal();
  return (
    <Tag
      ref={ref}
      className={`${className} transition-all duration-700 ease-out will-change-transform ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </Tag>
  );
}

const Contact = ({ setTab }) => {
  const [scrollY, setScrollY] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (submitted) setSubmitted(false);
    if (error) setError(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);

    const payload = new FormData();
    payload.append('name', formData.name);
    payload.append('email', formData.email);
    payload.append('subject', formData.subject);
    payload.append('message', formData.message);
    payload.append('_cc', 'director.nachred@energy.gov.ng');
    payload.append('_subject', `New NACHRED Inquiry: ${formData.subject}`);

    try {
      const response = await fetch(
        'https://formsubmit.co/ajax/director.nachred@unilorin.edu.ng',
        {
          method: 'POST',
          body: payload,
          headers: {
            Accept: 'application/json',
          },
        }
      );

      const result = await response.json();

      if (response.ok && (result.success === 'true' || result.success === true)) {
        setSubmitted(true);
        setFormData({
          name: '',
          email: '',
          subject: '',
          message: '',
        });
      } else {
        setError(
          result.message ||
            'Your message could not be delivered. Please check your email activation or try again.'
        );
      }
    } catch (err) {
      console.error('Form submission error:', err);
      setError('Network error. Please check your internet connection and try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleNavigate = (tabName) => {
    if (typeof setTab === 'function') {
      setTab(tabName);
    }
  };

  const contactHighlights = [
    {
      label: 'Campus Location',
      value: 'University of Ilorin, Nigeria',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 21s-7-6.2-7-12a7 7 0 1114 0c0 5.8-7 12-7 12z" />
          <circle cx="12" cy="9" r="2.5" />
        </svg>
      ),
    },
    {
      label: 'Direct Line',
      value: '+2348035817674',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" />
        </svg>
      ),
    },
    {
      label: 'Official Desk',
      value: 'director.nachred@unilorin.edu.ng',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M22 6l-10 7L2 6" />
        </svg>
      ),
    },
  ];

  return (
    <div className="bg-white min-h-screen text-slate-800 font-sans selection:bg-[#3B7BF6] selection:text-white pb-24 overflow-x-hidden">
      <style>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(24px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes floatY {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
        @keyframes pulseGlow {
          0%, 100% { opacity: 0.4; transform: scale(1); }
          50% { opacity: 0.85; transform: scale(1.12); }
        }
        .animate-float { animation: floatY 4.5s ease-in-out infinite; }
        .animate-float-slow { animation: floatY 6.5s ease-in-out infinite; }
        .animate-pulse-glow { animation: pulseGlow 3.8s ease-in-out infinite; }
        .hover-lift {
          transition: transform 0.35s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.35s ease;
        }
        .hover-lift:hover {
          transform: translateY(-6px);
          box-shadow: 0 20px 40px -18px rgba(59, 123, 246, 0.3);
        }
      `}</style>

      {/* ============= 1. HERO BANNER ============= */}
      <section className="relative text-white py-20 px-4 text-center overflow-hidden bg-[#0B1120]">
        <div
          className="absolute inset-0 bg-cover bg-center z-0 opacity-90"
          style={{
            backgroundImage: `url("${CONTACT_HERO_IMAGE}")`,
            transform: `scale(1.06) translateY(${scrollY * 0.08}px)`,
            transition: 'transform 0.2s ease-out',
          }}
        />

        <div
          className="absolute inset-0 z-10 pointer-events-none"
          style={{
            backgroundImage:
              'linear-gradient(135deg, rgba(11, 17, 32, 0.88) 0%, rgba(15, 23, 42, 0.74) 50%, rgba(11, 17, 32, 0.92) 100%)',
          }}
        />

        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-[#3B7BF6]/15 rounded-full blur-3xl z-10 pointer-events-none animate-pulse-glow"></div>
        <div className="absolute bottom-4 right-10 w-60 h-60 bg-[#2563EB]/15 rounded-full blur-3xl z-10 pointer-events-none animate-float-slow"></div>
        <div className="absolute top-8 left-10 w-48 h-48 bg-[#4B89FF]/15 rounded-full blur-3xl z-10 pointer-events-none animate-float"></div>

        <div
          className="max-w-4xl mx-auto relative z-20"
          style={{
            transform: `translateY(${scrollY * 0.1}px)`,
            opacity: Math.max(0.2, 1 - scrollY / 500),
          }}
        >
          <p className="text-[#93C5FD] font-bold uppercase tracking-[0.18em] text-[11px] md:text-xs mb-2 drop-shadow-[0_2px_8px_rgba(0,0,0,0.75)] animate-[fadeInUp_0.8s_ease-out_0.1s_both]">
            Get In Touch With NACHRED
          </p>

          <h1 className="text-3xl md:text-4xl lg:text-5xl font-black mb-3 tracking-tight leading-[1.15] text-white drop-shadow-[0_3px_14px_rgba(0,0,0,0.75)] animate-[fadeInUp_0.9s_ease-out_0.25s_both]">
            Contact <span className="text-[#4B89FF] drop-shadow-[0_3px_14px_rgba(0,0,0,0.8)]">Us</span>
          </h1>

          <p className="text-sm md:text-base text-slate-100 max-w-2xl mx-auto leading-relaxed font-medium drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)] animate-[fadeInUp_1s_ease-out_0.4s_both]">
            Connect with the National Centre for Hydropower Research and Development for research collaborations, technical inquiries, training programmes, and institutional partnerships.
          </p>
        </div>
      </section>

      {/* ============= 2. FLOATING CONTACT BAR ============= */}
      <section className="max-w-6xl mx-auto px-4 -mt-6 relative z-20 mb-14">
        <Reveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 bg-[#0B1120]/95 border border-slate-800/80 p-4 rounded-3xl shadow-2xl backdrop-blur-xl text-white">
            {contactHighlights.map((item) => (
              <div
                key={item.label}
                className="flex items-center gap-4 p-4 rounded-2xl bg-slate-800/50 border border-slate-700/50 hover:bg-slate-800/90 hover:border-[#3B7BF6]/40 hover:-translate-y-1 transition-all duration-300 group"
              >
                <div className="w-10 h-10 rounded-xl bg-[#3B7BF6]/10 border border-[#3B7BF6]/20 flex items-center justify-center text-[#4B89FF] shrink-0 group-hover:scale-110 group-hover:rotate-6 transition-transform duration-300">
                  {item.icon}
                </div>
                <div className="min-w-0">
                  <p className="text-[10px] uppercase tracking-widest text-slate-400 font-semibold">{item.label}</p>
                  <p className="text-xs md:text-sm font-bold text-slate-200 truncate">{item.value}</p>
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      {/* ============= 3. TWO-COLUMN CONTACT & CENTERED MESSAGE FORM ============= */}
      <section className="max-w-6xl mx-auto px-4 py-6">
        <Reveal>
          <div className="bg-white rounded-3xl p-6 sm:p-8 md:p-12 border border-slate-100 shadow-xl shadow-slate-200/60">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
              {/* Left Column: Official Channels Panel */}
              <div className="lg:col-span-5 bg-slate-50/90 rounded-2xl p-6 sm:p-7 border border-slate-200/80 space-y-6">
                <div>
                  <div className="flex items-center gap-2.5 mb-2">
                    <span className="w-1 h-5 rounded-full bg-[#3B7BF6]"></span>
                    <span className="text-xs font-extrabold uppercase tracking-wider text-slate-900">
                      Official Channels
                    </span>
                  </div>
                  <h2 className="text-xl font-black text-[#3B7BF6] tracking-tight">
                    Reach NACHRED
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-600 mt-1.5 leading-relaxed">
                    Reach out directly to our secretariat and research coordination desk in Ilorin.
                  </p>
                </div>

                <div className="space-y-4 pt-1">
                  <div className="flex items-start gap-3.5">
                    <div className="w-9 h-9 rounded-xl bg-[#3B7BF6]/5 text-[#3B7BF6] flex items-center justify-center shrink-0 mt-0.5">
                      <MapPin size={17} />
                    </div>
                    <div>
                      <h3 className="text-[11px] font-extrabold uppercase tracking-wider text-slate-900">
                        Our Location
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-600 mt-0.5 leading-relaxed">
                        NACHRED Building, University of Ilorin, Ilorin, Nigeria
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="w-9 h-9 rounded-xl bg-[#3B7BF6]/5 text-[#3B7BF6] flex items-center justify-center shrink-0 mt-0.5">
                      <Phone size={17} />
                    </div>
                    <div>
                      <h3 className="text-[11px] font-extrabold uppercase tracking-wider text-slate-900">
                        Phone
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-700 font-semibold mt-0.5">
                        +2348035817674
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="w-9 h-9 rounded-xl bg-[#3B7BF6]/5 text-[#3B7BF6] flex items-center justify-center shrink-0 mt-0.5">
                      <Mail size={17} />
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-[11px] font-extrabold uppercase tracking-wider text-slate-900">
                        Email
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-700 font-semibold mt-0.5 break-all">
                        director.nachred@energy.gov.ng
                      </p>
                      <p className="text-xs sm:text-sm text-slate-700 font-semibold mt-0.5 break-all">
                        director.nachred@unilorin.edu.ng
                      </p>
                    </div>
                  </div>
                </div>

                <div className="rounded-xl bg-[#3B7BF6]/5 border border-[#3B7BF6]/20 p-4 flex items-start gap-3">
                  <Clock size={17} className="text-[#3B7BF6] shrink-0 mt-0.5" />
                  <div>
                    <h3 className="text-[11px] font-extrabold uppercase tracking-wider text-[#3B7BF6]">
                      Office Hours
                    </h3>
                    <p className="text-xs text-slate-700 mt-0.5 leading-relaxed">
                      Monday – Friday • 8:00 AM – 4:00 PM WAT
                    </p>
                  </div>
                </div>
              </div>

              {/* Right Column: Centered Heading + Form Fields */}
              <div className="lg:col-span-7">
                <div className="text-center mb-6">
                  <span className="text-xs font-bold text-[#3B7BF6] uppercase tracking-widest bg-[#3B7BF6]/5 px-3.5 py-1 rounded-full border border-[#3B7BF6]/10 inline-block mb-2.5">
                    Send An Inquiry
                  </span>
                  <h2 className="text-2xl md:text-3xl font-black text-slate-900 uppercase tracking-tight">
                    Send Us A <span className="text-[#3B7BF6]">Message</span>
                  </h2>
                </div>

                {submitted && (
                  <div className="mb-5 p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 flex items-center gap-3 text-sm font-medium">
                    <CheckCircle2 size={19} className="text-emerald-500 shrink-0" />
                    <span>Thank you! Your message has been sent successfully to the NACHRED secretariat.</span>
                  </div>
                )}

                {error && (
                  <div className="mb-5 p-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 flex items-center gap-3 text-sm font-medium">
                    <span className="font-bold shrink-0">⚠</span>
                    <span>{error}</span>
                  </div>
                )}

                <form
                  id="nachred-contact-form"
                  action="https://formsubmit.co/director.nachred@unilorin.edu.ng"
                  method="POST"
                  onSubmit={handleSubmit}
                  className="space-y-4"
                >
                  {/* FormSubmit hidden settings */}
                  <input type="hidden" name="_cc" value="director.nachred@energy.gov.ng" />
                  <input type="hidden" name="_subject" value="New NACHRED Website Inquiry" />
                  <input type="hidden" name="_template" value="table" />
                  <input type="hidden" name="_captcha" value="false" />

                  <div>
                    <label
                      htmlFor="name"
                      className="block text-[11px] font-extrabold uppercase tracking-wider text-slate-700 mb-1.5"
                    >
                      Your Name
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Enter your full name"
                      className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-[#3B7BF6] focus:ring-2 focus:ring-[#3B7BF6]/20 transition-all"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="email"
                      className="block text-[11px] font-extrabold uppercase tracking-wider text-slate-700 mb-1.5"
                    >
                      Your Email
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="you@example.com"
                      className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-[#3B7BF6] focus:ring-2 focus:ring-[#3B7BF6]/20 transition-all"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="subject"
                      className="block text-[11px] font-extrabold uppercase tracking-wider text-slate-700 mb-1.5"
                    >
                      Subject
                    </label>
                    <input
                      id="subject"
                      name="subject"
                      type="text"
                      required
                      value={formData.subject}
                      onChange={handleChange}
                      placeholder="Research collaboration, training, or general inquiry"
                      className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-[#3B7BF6] focus:ring-2 focus:ring-[#3B7BF6]/20 transition-all"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="block text-[11px] font-extrabold uppercase tracking-wider text-slate-700 mb-1.5"
                    >
                      Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows="4"
                      required
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Write your message here..."
                      className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-[#3B7BF6] focus:ring-2 focus:ring-[#3B7BF6]/20 transition-all resize-y"
                    />
                  </div>
                </form>
              </div>

              {/* Centered Full-Width Submit Button Below Both Columns */}
              <div className="lg:col-span-12 pt-1">
                <button
                  type="submit"
                  form="nachred-contact-form"
                  disabled={submitting}
                  className="w-full bg-[#3B7BF6] hover:bg-[#2563EB] disabled:bg-slate-400 disabled:cursor-not-allowed text-white font-bold py-3.5 px-6 rounded-xl text-xs uppercase tracking-wider transition-all duration-300 shadow-md shadow-[#3B7BF6]/20 hover:-translate-y-0.5 flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>{submitting ? 'Sending...' : 'Send Message'}</span>
                  <Send size={14} />
                </button>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* ============= 4. PARTNERSHIP BANNER BELOW ============= */}
      <section className="max-w-6xl mx-auto px-4 pt-6">
        <Reveal delay={120}>
          <div
            className="relative rounded-3xl p-8 sm:p-12 md:p-14 text-center text-white overflow-hidden shadow-2xl border border-[#3B7BF6]/20"
            style={{
              backgroundImage:
                'radial-gradient(circle at 50% 15%, rgba(59, 123, 246, 0.35), transparent 60%), linear-gradient(135deg, #0B1120 0%, #0f172a 55%, #1e293b 100%)',
            }}
          >
            <div className="hidden sm:block absolute -top-10 -left-10 w-36 h-36 rounded-full border border-[#3B7BF6]/15 pointer-events-none"></div>
            <div className="hidden sm:block absolute -bottom-12 -right-12 w-44 h-44 rounded-full border border-[#3B7BF6]/15 pointer-events-none"></div>

            <div className="relative z-10 max-w-2xl mx-auto">
              <div className="inline-flex items-center gap-2 bg-slate-950/55 border border-[#93C5FD]/30 px-4 py-1.5 rounded-full text-[11px] font-bold uppercase tracking-wider text-[#93C5FD] mb-5 backdrop-blur-sm">
                <span>⚡</span>
                <span>Collaborative Synergy</span>
              </div>

              <h2 className="text-2xl sm:text-3xl md:text-4xl font-black uppercase tracking-tight mb-4">
                Partner With <span className="text-[#4B89FF]">NACHRED</span>
              </h2>

              <p className="text-xs sm:text-sm md:text-base text-slate-300 leading-relaxed mb-8">
                We collaborate with energy agencies, academic institutions, government bodies, and engineering innovators to advance hydropower research, small hydro pilots, turbine development, and sustainable water-energy solutions in Nigeria.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 text-xs">
                <Link
                  to="/research"
                  onClick={() => handleNavigate('research')}
                  className="inline-flex items-center gap-2 bg-[#3B7BF6] hover:bg-[#2563EB] text-white font-bold px-6 py-3.5 rounded-xl uppercase tracking-wider transition-all duration-300 shadow-lg hover:-translate-y-0.5 cursor-pointer"
                >
                  <span>Explore Research &amp; Collaboration</span>
                  <ArrowRight size={15} />
                </Link>

                <span className="text-slate-300">
                  or email us directly at{' '}
                  <a
                    href="mailto:director.nachred@unilorin.edu.ng"
                    className="font-bold text-[#4B89FF] underline underline-offset-4 hover:text-white transition-colors"
                  >
                    director.nachred@unilorin.edu.ng
                  </a>
                </span>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
};

export default Contact;