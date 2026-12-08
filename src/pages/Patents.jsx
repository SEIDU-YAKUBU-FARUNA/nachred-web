// src/pages/Patents.jsx
import React, { useState, useEffect, useRef } from 'react';
import { Award, CheckCircle2, Cog, Users } from 'lucide-react';

const HERO_IMAGE =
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

const Patents = () => {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const patentsData = [
    {
      id: 'NG/P/2023/70',
      title: 'Overhead Tank Based Pumped Storage Hydropower System',
      authors: 'Ladokun, L. L., Oladeji, A.S., Mohammed A. A. and Salami, A. W',
      year: '2023',
    },
    {
      id: 'NG/P/2023/67',
      title: 'Axial Flow Hydrokinetic Turbine System with Venturi and Stability Enhancers',
      authors: 'Ladokun, L. L., and Salami, A. W',
      year: '2023',
    },
    {
      id: 'NG/P/2023/68',
      title: 'Water Wheel Hydropower System with Multiple Speed Enhancers',
      authors: 'Oladeji, A.S., Ladokun, L. L. and Salami, A. W.',
      year: '2023',
    },
    {
      id: 'NG/P/2023/69',
      title: 'De-complexification of the Production of Permanent Magnet Generator for Small Hydropower Plants',
      authors: 'Oladeji, A.S., Akorede, M. F. and Salami, A. W.',
      year: '2023',
    },
    {
      id: 'NG/P/2023/66',
      title: 'Fuelless Generator with a Direct Charging System for Off-grid Rural Electrification',
      authors: 'Oladeji, A.S. and Salami, A. W.',
      year: '2023',
    },
  ];

  const turbines = [
    '24 cups, single nozzle, Pelton wheel hydro turbine',
    '16 split-cups, double nozzles, Pelton wheel hydro turbine',
    'Axial hydrokinetic turbine',
    'Double stage Savonius hydrokinetic turbine',
    '5kw T-12 cross-flow turbine',
    'H-darrieus hydrokinetic turbine',
  ];

  const patentMetrics = [
    {
      label: 'Granted Patents',
      value: `${patentsData.length} Registered (2023)`,
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
      ),
    },
    {
      label: 'Turbine Engineering',
      value: `${turbines.length} Designed & Built`,
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M13 2L4 14h7l-1 8 10-12h-7l0-8z" />
        </svg>
      ),
    },
    {
      label: 'Registry & Hub',
      value: 'Abuja Registry & NACHRED',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M3 21h18M5 21V7l7-4 7 4v14M9 10h.01M12 10h.01M15 10h.01" />
        </svg>
      ),
    },
  ];

  return (
    <div className="bg-slate-50 min-h-screen text-slate-800 font-sans selection:bg-sky-500 selection:text-white pb-24 overflow-x-hidden">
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
          transform: translateY(-6px);
          box-shadow: 0 20px 40px -18px rgba(3, 105, 161, 0.3);
        }
      `}</style>

      {/* ============= 1. SUB-HERO BANNER ============= */}
      <section className="relative text-white py-12 md:py-14 px-4 text-center overflow-hidden bg-slate-900">
        <div
          className="absolute inset-0 bg-cover bg-center z-0 opacity-90"
          style={{
            backgroundImage: `url("${HERO_IMAGE}")`,
            transform: `scale(1.06) translateY(${scrollY * 0.08}px)`,
            transition: 'transform 0.2s ease-out',
          }}
        />

        {/* Slate & Sky Scrim */}
        <div
          className="absolute inset-0 z-10 pointer-events-none"
          style={{
            backgroundImage:
              'radial-gradient(circle at 50% 25%, rgba(2, 132, 199, 0.24), transparent 65%), linear-gradient(180deg, rgba(15, 23, 42, 0.42) 0%, rgba(12, 74, 110, 0.48) 55%, rgba(15, 23, 42, 0.64) 100%)',
          }}
        />

        {/* Ambient Blue Orbs */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-sky-400/15 rounded-full blur-3xl z-10 pointer-events-none animate-pulse-glow"></div>
        <div className="absolute bottom-4 right-10 w-60 h-60 bg-blue-300/10 rounded-full blur-3xl z-10 pointer-events-none animate-float-slow"></div>
        <div className="absolute top-8 left-10 w-48 h-48 bg-sky-200/10 rounded-full blur-3xl z-10 pointer-events-none animate-float"></div>

        <div
          className="max-w-4xl mx-auto relative z-20"
          style={{
            transform: `translateY(${scrollY * 0.1}px)`,
            opacity: Math.max(0.2, 1 - scrollY / 500),
          }}
        >
          <div className="inline-flex items-center gap-2 bg-slate-900/75 border border-sky-300/35 px-4 py-1 rounded-full text-xs font-semibold tracking-wider text-sky-200 mb-3 backdrop-blur-md shadow-md animate-bounce-in">
            <span className="w-2 h-2 rounded-full bg-sky-300 animate-pulse"></span>
            Official Research Centre &bull; ECN &amp; UNILORIN
          </div>

          <p className="text-sky-200/95 font-bold uppercase tracking-[0.18em] text-[11px] md:text-xs mb-2 drop-shadow-[0_2px_8px_rgba(0,0,0,0.75)] animate-[fadeInUp_0.8s_ease-out_0.1s_both]">
            Technical Advancements &amp; Intellectual Property
          </p>

          <h1 className="text-3xl md:text-4xl lg:text-5xl font-black mb-3 tracking-tight leading-[1.15] text-white drop-shadow-[0_3px_14px_rgba(0,0,0,0.75)] animate-[fadeInUp_0.9s_ease-out_0.25s_both]">
            Patents &amp; <span className="text-sky-300 drop-shadow-[0_3px_14px_rgba(0,0,0,0.8)]">Innovation</span>
          </h1>

          <p className="text-sm md:text-base text-slate-100 max-w-2xl mx-auto leading-relaxed font-medium drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)] animate-[fadeInUp_1s_ease-out_0.4s_both]">
            Indigenous hydropower inventions, turbine prototypes, and intellectual property registered for sustainable energy deployment in Nigeria.
          </p>
        </div>
      </section>

      {/* ============= 2. FLOATING METRICS BAR ============= */}
      <section className="max-w-6xl mx-auto px-4 -mt-6 relative z-20 mb-14">
        <Reveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 bg-slate-900/95 border border-slate-800/80 p-4 rounded-3xl shadow-2xl backdrop-blur-xl text-white">
            {patentMetrics.map((metric) => (
              <div
                key={metric.label}
                className="flex items-center gap-4 p-4 rounded-2xl bg-slate-800/50 border border-slate-700/50 hover:bg-slate-800/90 hover:border-sky-500/40 hover:-translate-y-1 transition-all duration-300 group"
              >
                <div className="w-10 h-10 rounded-xl bg-sky-500/10 border border-sky-500/20 flex items-center justify-center text-sky-400 shrink-0 group-hover:scale-110 group-hover:rotate-6 transition-transform duration-300">
                  {metric.icon}
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-widest text-slate-400 font-semibold">{metric.label}</p>
                  <p className="text-xs md:text-sm font-bold text-slate-200">{metric.value}</p>
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      {/* ============= 3. INTRO CARD ============= */}
      <section className="max-w-6xl mx-auto px-4 mb-14">
        <Reveal>
          <div className="bg-white p-8 rounded-3xl shadow-xl shadow-slate-100 border border-slate-100 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
            <div>
              <span className="text-xs font-bold text-sky-600 uppercase tracking-widest bg-sky-50 px-3 py-1 rounded-full border border-sky-100 inline-block mb-2.5">
                Intellectual Property
              </span>
              <h2 className="text-xl md:text-2xl font-black text-slate-900 uppercase tracking-tight mb-1.5">
                Nigerian Patents <span className="text-[#0284c7]">Granted</span>
              </h2>
              <p className="text-sm text-slate-600">
                Official patents registered with the Patents and Design Office, Ministry of Trade and Industry, Abuja.
              </p>
            </div>

            <div className="bg-sky-50 text-[#0369a1] border border-sky-200/80 px-6 py-3.5 rounded-2xl flex items-center gap-3 font-extrabold text-xs uppercase tracking-wider shrink-0 shadow-sm">
              <Award size={20} className="text-[#0284c7]" />
              <span>{patentsData.length} Registered</span>
            </div>
          </div>
        </Reveal>
      </section>

      {/* ============= 4. PATENTS LIST (CERTIFICATE STYLE) ============= */}
      <section className="max-w-6xl mx-auto px-4 mb-16">
        <Reveal>
          <div className="mb-8">
            <div className="flex items-center gap-4">
              <div className="w-1.5 h-7 bg-[#0284c7] rounded-full"></div>
              <h2 className="text-2xl md:text-3xl font-black text-slate-900 uppercase tracking-tight">
                Registered <span className="text-[#0284c7]">Patent Filings</span>
              </h2>
              <div className="h-px bg-slate-200 flex-grow hidden sm:block"></div>
            </div>
          </div>
        </Reveal>

        <div className="space-y-6">
          {patentsData.map((patent, index) => (
            <Reveal key={patent.id} delay={index * 75}>
              <div className="bg-white rounded-3xl shadow-xl shadow-slate-100 border border-slate-100 hover:border-sky-300 hover-lift transition-all duration-300 relative overflow-hidden group">
                {/* Left Accent Border */}
                <div className="absolute left-0 top-0 bottom-0 w-2 bg-gradient-to-b from-[#0284c7] to-[#082f49]"></div>

                <div className="p-6 sm:p-8 pl-8 sm:pl-10 flex flex-col md:flex-row gap-6 items-start md:items-center">
                  {/* Badge */}
                  <div className="w-16 h-16 bg-sky-50 border border-sky-100 text-[#0284c7] rounded-2xl flex items-center justify-center shrink-0 group-hover:bg-[#0284c7] group-hover:text-white group-hover:rotate-6 transition-all duration-300 shadow-sm">
                    <Award size={28} />
                  </div>

                  {/* Content */}
                  <div className="flex-grow min-w-0">
                    <div className="flex flex-wrap items-center gap-3 mb-2.5">
                      <span className="bg-slate-900 text-sky-300 text-[10px] font-extrabold px-3.5 py-1 rounded-full uppercase tracking-wider">
                        Patent No: {patent.id}
                      </span>
                      <span className="text-xs font-bold text-slate-400">{patent.year}</span>
                    </div>
                    <h3 className="text-lg sm:text-xl font-black text-slate-900 mb-2 leading-snug group-hover:text-[#0284c7] transition-colors">
                      {patent.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 italic">{patent.authors}</p>
                  </div>
                </div>

                {/* Footer */}
                <div className="bg-slate-50/90 px-6 sm:px-10 py-3.5 border-t border-slate-100 text-xs text-slate-500 font-semibold">
                  National Centre for Hydropower Research and Development, Energy Commission of Nigeria
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ============= 5. TURBINE DESIGNS & CAPACITY BUILDING SECTION ============= */}
      <section className="max-w-6xl mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Turbines Designed */}
          <Reveal delay={60}>
            <div className="h-full bg-white p-8 rounded-3xl shadow-xl shadow-slate-100 border border-slate-100 hover:border-sky-300 transition-all duration-300">
              <div className="flex items-center gap-3.5 mb-6 border-b border-slate-100 pb-4">
                <div className="w-11 h-11 bg-sky-50 border border-sky-100 text-[#0284c7] rounded-2xl flex items-center justify-center shrink-0">
                  <Cog size={22} />
                </div>
                <h2 className="text-lg sm:text-xl font-black text-slate-900 uppercase tracking-tight">
                  Turbines Designed &amp; <span className="text-[#0284c7]">Constructed</span>
                </h2>
              </div>

              <p className="text-sm text-slate-600 leading-relaxed mb-6">
                Our research team has over the years designed and constructed different types of turbines with varying capacities and specifications, including:
              </p>

              <ul className="space-y-3.5">
                {turbines.map((turbine) => (
                  <li
                    key={turbine}
                    className="flex items-start gap-3 p-2.5 rounded-2xl hover:bg-sky-50/60 transition-colors text-xs sm:text-sm text-slate-700"
                  >
                    <CheckCircle2 size={18} className="text-[#0284c7] shrink-0 mt-0.5" />
                    <span className="leading-relaxed font-medium">{turbine}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          {/* Capacity Building */}
          <Reveal delay={140}>
            <div
              className="h-full text-white p-8 rounded-3xl shadow-2xl border border-sky-400/20 relative overflow-hidden flex flex-col justify-between"
              style={{
                backgroundImage:
                  'radial-gradient(circle at 85% 15%, rgba(2, 132, 199, 0.35), transparent 55%), linear-gradient(135deg, #082f49 0%, #0c4a6e 55%, #0f172a 100%)',
              }}
            >
              <div>
                <div className="flex items-center gap-3.5 mb-6 border-b border-white/15 pb-4 relative z-10">
                  <div className="w-11 h-11 bg-[#0284c7] text-white rounded-2xl flex items-center justify-center shrink-0 shadow-md">
                    <Users size={22} />
                  </div>
                  <h2 className="text-lg sm:text-xl font-black uppercase tracking-tight">
                    Capacity <span className="text-sky-300">Building</span>
                  </h2>
                </div>

                <p className="text-xs sm:text-sm text-sky-100/90 leading-relaxed mb-6 relative z-10">
                  Plans are underway to develop the capacity-building aspect of our mandate through collaborations with relevant agencies, the Department of Water Resources (University of Ilorin), and the Centre for Open and Distant Learning (CODL) for a wider reach.
                </p>
              </div>

              <div className="bg-slate-950/45 border border-sky-300/25 rounded-2xl p-5 relative z-10 backdrop-blur-sm">
                <h4 className="font-extrabold text-sky-300 text-xs uppercase tracking-wider mb-3">
                  Key Collaborators
                </h4>
                <ul className="text-xs sm:text-sm text-sky-100/90 space-y-2">
                  <li>• Department of Water Resources (UNILORIN)</li>
                  <li>• Centre for Open and Distance Learning (CODL)</li>
                  <li>• Relevant Energy Agencies</li>
                </ul>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
};

export default Patents;