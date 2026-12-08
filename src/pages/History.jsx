// src/pages/History.jsx
import React, { useState, useEffect, useRef } from 'react';
import { CheckCircle, Award, BookOpen, Target, Landmark, Calendar } from 'lucide-react';

const HISTORY_HERO_IMAGE =
  'https://images.pexels.com/photos/27623570/pexels-photo-27623570.jpeg?auto=compress&cs=tinysrgb&w=1920';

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

const History = () => {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const coreMandates = [
    'Identify and assess all hydropower resources in the country.',
    'Serve as a centre for training of high-level manpower in hydropower technology and management.',
    'Research into environmental problems associated with the development of hydropower stations.',
    'Serve as a resource centre offering advisory and research facilities for hydropower development.',
    'Liaise with similar institutions and organizations engaged in similar activities.',
    'Serve as a centre for equipment development in the hydropower sector.',
    'Disseminate the results of research and development through public awareness programmes, conferences, publications etc.',
    'Perform any other functions as may be directed by the Federal Government of Nigeria.',
  ];

  const timelineItems = [
    {
      period: 'July 2008',
      title: 'Pre-Establishment & Global Context',
      badgeClass: 'bg-[#0369a1] text-white',
      dotBorder: 'border-[#0284c7]',
      dotFill: 'bg-[#0284c7]',
      text: 'Following the global energy crisis of the 1970s, Nigeria recognized the need to diversify beyond its fossil fuel reserves by exploring renewable alternatives such as water, wind, solar, and biomass. To drive this transition, the Federal Government created the Energy Commission of Nigeria (ECN) to coordinate national energy policies and supervise specialized research centers.',
    },
    {
      period: 'December 2008',
      title: 'Formal Establishment & Commencement',
      badgeClass: 'bg-sky-100 text-[#0369a1] border border-sky-200',
      dotBorder: 'border-sky-500',
      dotFill: 'bg-sky-500',
      text: "The Federal Government formally established NACHRED at the University of Ilorin under the supervision of the Energy Commission of Nigeria (ECN), led by Prof. Abubakar Sani Sambo. The center officially began operations with the appointment of its pioneer Director, Prof. Bolaji Abdulfatai Sule. It was created specifically to tap into the untapped hydropower potential of Nigeria's small and major rivers for stable electricity and rural off-grid power.",
    },
    {
      period: 'August 19, 2009',
      title: 'Initial Operations & Relocation',
      badgeClass: 'bg-[#0c4a6e] text-sky-100',
      dotBorder: 'border-[#0c4a6e]',
      dotFill: 'bg-[#0c4a6e]',
      text: 'NACHRED opened its first temporary office at the UNILORIN Mini Campus. The Centre later relocated to its permanent site along Kilometre 18, Ajase-Ipo Road, Ilorin, where it continues to operate today.',
    },
  ];

  return (
    <div className="font-sans bg-slate-50 text-slate-800 selection:bg-sky-500 selection:text-white pb-24 overflow-x-hidden">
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
        @keyframes bounceIn {
          0% { opacity: 0; transform: scale(0.88); }
          60% { opacity: 1; transform: scale(1.03); }
          100% { opacity: 1; transform: scale(1); }
        }
        .animate-float { animation: floatY 4.5s ease-in-out infinite; }
        .animate-float-slow { animation: floatY 6.5s ease-in-out infinite; }
        .animate-pulse-glow { animation: pulseGlow 3.8s ease-in-out infinite; }
        .animate-bounce-in { animation: bounceIn 0.7s cubic-bezier(0.34, 1.56, 0.64, 1) both; }
        .hover-lift {
          transition: transform 0.35s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.35s ease;
        }
        .hover-lift:hover {
          transform: translateY(-5px);
          box-shadow: 0 20px 40px -18px rgba(3, 105, 161, 0.3);
        }
      `}</style>

      {/* ============= 1. SUB-HERO HEADER ============= */}
      <section className="relative text-white py-14 md:py-16 px-4 text-center overflow-hidden bg-slate-900">
        <div
          className="absolute inset-0 bg-cover bg-center z-0 opacity-90"
          style={{
            backgroundImage: `url("${HISTORY_HERO_IMAGE}")`,
            transform: `scale(1.06) translateY(${scrollY * 0.08}px)`,
            transition: 'transform 0.2s ease-out',
          }}
        />

        {/* Matching Blue-Slate Gradient Overlay */}
        <div
          className="absolute inset-0 z-10 pointer-events-none"
          style={{
            backgroundImage:
              'radial-gradient(circle at 50% 25%, rgba(2, 132, 199, 0.22), transparent 65%), linear-gradient(180deg, rgba(12, 74, 110, 0.34) 0%, rgba(15, 23, 42, 0.52) 100%)',
          }}
        />

        {/* Ambient Blue Orbs */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-sky-400/15 rounded-full blur-3xl z-10 pointer-events-none animate-pulse-glow"></div>
        <div className="absolute bottom-4 right-10 w-60 h-60 bg-blue-300/10 rounded-full blur-3xl z-10 pointer-events-none animate-float-slow"></div>
        <div className="absolute top-8 left-10 w-48 h-48 bg-sky-200/10 rounded-full blur-3xl z-10 pointer-events-none animate-float"></div>

        <div
          className="relative z-20 max-w-4xl mx-auto"
          style={{
            transform: `translateY(${scrollY * 0.1}px)`,
            opacity: Math.max(0.2, 1 - scrollY / 500),
          }}
        >
          <div className="inline-flex items-center gap-2 bg-slate-900/75 border border-sky-300/40 px-4 py-1 rounded-full text-xs font-semibold tracking-wider text-sky-200 mb-3 backdrop-blur-md shadow-md animate-bounce-in">
            <span className="w-2 h-2 rounded-full bg-sky-300 animate-pulse"></span>
            Official Research Centre • ECN &amp; UNILORIN
          </div>

          <p className="text-sky-200 font-bold uppercase tracking-widest text-xs mb-2 drop-shadow-[0_2px_8px_rgba(0,0,0,0.75)] animate-[fadeInUp_0.8s_ease-out_0.1s_both]">
            Institutional Profile &amp; Heritage
          </p>

          <h1 className="text-3xl md:text-4xl lg:text-5xl font-black text-white mb-3 tracking-tight leading-[1.15] drop-shadow-[0_3px_14px_rgba(0,0,0,0.75)] animate-[fadeInUp_0.9s_ease-out_0.25s_both]">
            Our History &amp;{' '}
            <span className="text-sky-300 drop-shadow-[0_3px_14px_rgba(0,0,0,0.8)]">Mandate</span>
          </h1>

          <p className="text-sm md:text-base text-white max-w-2xl mx-auto leading-relaxed font-medium drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)] animate-[fadeInUp_1s_ease-out_0.4s_both]">
            The National Centre for Hydropower Research and Development (NACHRED) is tasked with advancing Nigeria&apos;s strategic shift toward utilizing scientific research to optimize its hydro and renewable energy resources.
          </p>
        </div>
      </section>

      {/* ============= 2. FLOATING STATS BAR ============= */}
      <section className="max-w-5xl mx-auto px-4 -mt-6 relative z-20 mb-14">
        <Reveal>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 bg-slate-900/95 border border-slate-800/80 p-4 rounded-3xl shadow-2xl backdrop-blur-xl text-white">
            {[
              { icon: <Calendar size={18} />, label: 'Established', value: 'July / Dec 2008' },
              { icon: <Landmark size={18} />, label: 'Institutional Network', value: '6 Specialized ECN Centres' },
              { icon: <Award size={18} />, label: 'Track Record', value: '15+ Years of Research' },
            ].map((stat) => (
              <div
                key={stat.label}
                className="flex items-center gap-4 p-4 rounded-2xl bg-slate-800/50 border border-slate-700/50 hover:bg-slate-800/90 hover:border-sky-500/40 hover:-translate-y-1 transition-all duration-300 group"
              >
                <div className="w-10 h-10 rounded-xl bg-sky-500/10 border border-sky-500/20 flex items-center justify-center text-sky-400 shrink-0 group-hover:scale-110 group-hover:rotate-6 transition-transform duration-300">
                  {stat.icon}
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-widest text-slate-400 font-semibold">
                    {stat.label}
                  </p>
                  <p className="text-xs md:text-sm font-bold text-slate-200">{stat.value}</p>
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      {/* ============= MAIN CONTENT CONTAINER ============= */}
      <div className="max-w-5xl mx-auto px-4">
        {/* ============= 3. BACKGROUND & FOUNDING LEADERSHIP CARD ============= */}
        <Reveal>
          <section className="bg-white p-8 md:p-12 rounded-3xl shadow-xl shadow-slate-200/60 border border-slate-100 mb-16">
            <div className="mb-8">
              <span className="text-xs font-bold text-sky-600 uppercase tracking-widest bg-sky-50 px-3 py-1 rounded-full border border-sky-100 inline-block mb-3">
                Origin &amp; Governance
              </span>
              <div className="flex items-center gap-3 border-l-4 border-[#0284c7] pl-4">
                <h2 className="text-xl md:text-2xl font-black text-slate-900 uppercase tracking-tight">
                  Background and Mandate of <span className="text-[#0284c7]">NACHRED</span>
                </h2>
              </div>
            </div>

            {/* Founding Leadership Highlight Box */}
            <div className="bg-gradient-to-br from-sky-50 via-white to-blue-50/70 rounded-2xl p-6 md:p-8 flex flex-col md:flex-row gap-6 items-center border border-sky-200/80 mb-8 relative overflow-hidden shadow-sm">
              <div className="absolute -top-12 -right-12 w-44 h-44 bg-sky-500/10 rounded-full blur-2xl pointer-events-none"></div>

              <div className="w-36 h-40 md:w-40 md:h-44 bg-gradient-to-br from-[#06182c] via-[#0c4a6e] to-[#0284c7] rounded-2xl shadow-md shrink-0 border-2 border-sky-300 p-3 flex flex-col items-center justify-center text-center relative z-10 group hover:border-cyan-300 transition-colors">
                <div className="w-16 h-16 bg-white/15 border border-cyan-300/50 rounded-2xl mb-3 flex items-center justify-center text-cyan-200 group-hover:scale-105 transition-all duration-300">
                  <Award size={32} />
                </div>
                <p className="text-xs font-black text-white uppercase leading-tight">
                  Prof. B. F. Sule
                </p>
                <p className="text-[10px] font-bold text-cyan-200 uppercase tracking-wider mt-1">
                  Pioneer Director
                </p>
              </div>

              <div className="relative z-10">
                <span className="inline-block bg-[#0369a1] text-white text-[10px] font-bold px-3.5 py-1 rounded-full uppercase tracking-wider mb-3 shadow-sm">
                  Founding Leadership
                </span>
                <h3 className="font-black text-slate-900 text-lg md:text-xl mb-3 leading-snug">
                  Established Under the Supervision of Prof. Abubakar Sani Sambo and Pioneer Leadership of Prof. B. F. Sule
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  The National Centre for Hydropower Research and Development (NACHRED) was established in{' '}
                  <strong className="text-slate-900">July 2008</strong> by the Federal Government of Nigeria as a university-based research center hosted at the University of Ilorin (UNILORIN). Its creation took place under the supervision of the Energy Commission of Nigeria (ECN), then led by its Director-General,{' '}
                  <strong className="text-slate-900">Prof. Abubakar Sani Sambo (2005–2013)</strong>. Activities officially commenced in{' '}
                  <strong className="text-slate-900">December 2008</strong> with the appointment of{' '}
                  <strong className="text-slate-900">Prof. Bolaji Abdulfatai Sule</strong>, a Professor of Civil Engineering and former Deputy Vice-Chancellor (Management Services) at UNILORIN, as the center&apos;s pioneer Director.
                </p>
              </div>
            </div>

            <p className="text-sm text-slate-600 leading-relaxed mb-10">
              The Centre is hosted as a university-based research center and operates under the institutional framework of the Energy Commission of Nigeria (ECN). ECN was established by Act No. 62 of 1979 (reinforced after the 1982 ECOWAS Heads of State declaration in Conakry) to coordinate national energy policies. NACHRED is one of six specialized Energy Research Centres under the ECN with specific Technical/Research roles.
            </p>

            {/* Core Mandates 2-Column Grid */}
            <div className="flex items-center gap-3 mb-6">
              <div className="w-1.5 h-6 bg-[#0284c7] rounded-full"></div>
              <h3 className="text-lg font-black text-slate-900 uppercase tracking-wider">
                Core Mandates &amp; Functions
              </h3>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              {coreMandates.map((mandate, index) => (
                <div
                  key={index}
                  className="flex items-start gap-3.5 bg-slate-50/80 hover:bg-white p-4 rounded-2xl border border-slate-100 hover:border-sky-300 transition-all duration-300 hover:shadow-md group"
                >
                  <div className="w-7 h-7 rounded-xl bg-sky-50 text-[#0284c7] group-hover:bg-[#0284c7] group-hover:text-white flex items-center justify-center shrink-0 mt-0.5 transition-colors">
                    <CheckCircle size={15} />
                  </div>
                  <p className="text-xs md:text-sm text-slate-700 leading-relaxed">{mandate}</p>
                </div>
              ))}
            </div>
          </section>
        </Reveal>

        {/* ============= 4. TIMELINE SECTION ============= */}
        <section>
          <Reveal>
            <div className="flex items-center gap-4 mb-10">
              <div className="w-1.5 h-7 bg-[#0284c7] rounded-full"></div>
              <h2 className="text-2xl md:text-3xl font-black text-slate-900 uppercase tracking-tight">
                Our History &amp; <span className="text-[#0284c7]">Evolution</span>
              </h2>
              <div className="h-px bg-slate-200 flex-grow"></div>
            </div>
          </Reveal>

          <div className="relative border-l-2 border-sky-200 ml-3 md:ml-6 space-y-8 pb-4">
            {timelineItems.map((item, idx) => (
              <Reveal key={item.period} delay={idx * 120}>
                <div className="relative pl-8 md:pl-10">
                  <div
                    className={`absolute -left-[10px] top-1.5 w-[18px] h-[18px] bg-white border-2 ${item.dotBorder} rounded-full flex items-center justify-center shadow-sm`}
                  >
                    <div className={`w-2 h-2 ${item.dotFill} rounded-full`}></div>
                  </div>
                  <div className="bg-white p-6 md:p-8 rounded-3xl shadow-xl shadow-slate-200/50 border border-slate-100 hover:border-sky-200 hover-lift transition-all">
                    <span
                      className={`inline-block ${item.badgeClass} text-[10px] font-extrabold uppercase tracking-wider px-3.5 py-1 rounded-full mb-4`}
                    >
                      {item.period}
                    </span>
                    <h3 className="font-black text-slate-900 text-lg mb-2">{item.title}</h3>
                    <p className="text-sm text-slate-600 leading-relaxed">{item.text}</p>
                  </div>
                </div>
              </Reveal>
            ))}

            {/* Timeline Item 4: Present Day Vision & Mission */}
            <Reveal delay={360}>
              <div className="relative pl-8 md:pl-10">
                <div className="absolute -left-[10px] top-1.5 w-[18px] h-[18px] bg-white border-2 border-sky-600 rounded-full flex items-center justify-center shadow-sm">
                  <div className="w-2 h-2 bg-sky-600 rounded-full animate-pulse"></div>
                </div>
                <div className="bg-white p-6 md:p-8 rounded-3xl shadow-xl shadow-slate-200/50 border border-slate-100 hover:border-sky-200 hover-lift transition-all">
                  <span className="inline-block bg-sky-600 text-white text-[10px] font-extrabold uppercase tracking-wider px-3.5 py-1 rounded-full mb-4">
                    Present Day
                  </span>
                  <h3 className="font-black text-slate-900 text-lg mb-5">Vision &amp; Mission</h3>

                  <div className="grid md:grid-cols-2 gap-5">
                    <div className="bg-slate-50/90 border border-slate-100 rounded-2xl p-5 hover:border-sky-200 transition-colors">
                      <h4 className="text-sm font-black text-[#0369a1] uppercase tracking-wider flex items-center gap-2 mb-2">
                        <Target size={16} className="text-[#0284c7]" /> Our Vision
                      </h4>
                      <p className="text-sm text-slate-600 leading-relaxed">
                        To be a World Class Centre for the advancement of knowledge in hydropower technology and management.
                      </p>
                    </div>

                    <div className="bg-slate-50/90 border border-slate-100 rounded-2xl p-5 hover:border-sky-200 transition-colors">
                      <h4 className="text-sm font-black text-[#0369a1] uppercase tracking-wider flex items-center gap-2 mb-2">
                        <BookOpen size={16} className="text-[#0284c7]" /> Our Mission
                      </h4>
                      <p className="text-sm text-slate-600 leading-relaxed">
                        To conduct research and training that will enhance the development and application of hydropower as an important component of diverse energy sources that is needed for a stable and reliable energy sector in Nigeria.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      </div>
    </div>
  );
};

export default History;