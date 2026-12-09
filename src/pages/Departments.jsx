// src/pages/Departments.jsx
import React, { useState, useEffect, useRef } from 'react';
import {
  Settings,
  Leaf,
  Zap,
  CloudRain,
  Wallet,
  Building2,
  ShieldCheck,
  FileCheck2,
  Wrench,
  ShoppingBag,
  Scale,
  Database,
  Map,
  Droplets,
} from 'lucide-react';

const DEPARTMENTS_HERO_IMAGE =
  'https://images.pexels.com/photos/257736/pexels-photo-257736.jpeg?auto=compress&cs=tinysrgb&w=1920';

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

const Departments = () => {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const technicalDepts = [
    {
      name: 'Turbo-machines Design and Construction (TMD&C)',
      code: '01',
      focus: 'designs, develops, tests, and optimizes turbines and turbo-machinery for efficient hydropower generation, research, and sustainable energy solutions development.',
      icon: <Settings size={24} />,
    },
    {
      name: 'Environmental Management (EM)',
      code: '02',
      focus: 'assesses, mitigates, and manages environmental impacts of hydropower projects, ensuring sustainable development and compliance with regulations.',
      icon: <Leaf size={24} />,
    },
    {
      name: 'Power Systems Equipment Development and Instrumentation (PSED&I)',
      code: '03',
      focus: 'designs, develops, and instruments power systems equipment, enhancing efficiency, reliability, and performance of hydropower generation and transmission systems.',
      icon: <Zap size={24} />,
    },
    {
      name: 'Hydrology and Meteorology (H&M)',
      code: '04',
      focus: 'studies and analyzes water resources, precipitation, and weather patterns to inform hydropower development, operation, and management decisions.',
      icon: <CloudRain size={24} />,
    },
    {
      name: 'Geology and Survey (G&S)',
      code: '05',
      focus: 'conducts geological investigations, site characterization, and surveying to inform hydropower project design, construction, and risk assessment.',
      icon: <Map size={24} />,
    },
    {
      name: 'Data Management and Statistics (DM&S)',
      code: '06',
      focus: 'collects, analyzes, and interprets data to support informed decision-making, research, and optimization in hydropower development and operations.',
      icon: <Database size={24} />,
    },
    {
      name: 'Water Resources Engineering (WRE)',
      code: '07',
      focus: 'develops and manages water resource infrastructure, focusing on dams, reservoirs, and irrigation systems to support hydropower generation and sustainable water supply.',
      icon: <Droplets size={24} />,
    },
  ];

  const adminUnits = [
    {
      name: 'Account and Finance',
      detail: 'Financial reporting, budgeting & treasury',
      icon: <Wallet size={18} />,
    },
    {
      name: 'General Administration',
      detail: 'Institutional coordination & records',
      icon: <Building2 size={18} />,
    },
    {
      name: 'Security and Intelligence',
      detail: 'Facility safety & risk monitoring',
      icon: <ShieldCheck size={18} />,
    },
    {
      name: 'Internal Audit',
      detail: 'Compliance, controls & verification',
      icon: <FileCheck2 size={18} />,
    },
    {
      name: 'Maintenance and Services',
      detail: 'Estate upkeep & technical support',
      icon: <Wrench size={18} />,
    },
    {
      name: 'Procurement',
      detail: 'Sourcing, tenders & supply logistics',
      icon: <ShoppingBag size={18} />,
    },
    {
      name: 'Legal',
      detail: 'Governance, agreements & regulatory advisory',
      icon: <Scale size={18} />,
    },
  ];

  const summaryMetrics = [
    {
      label: 'Research Divisions',
      value: '7 Technical Departments',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M13 2L4 14h7l-1 8 10-12h-7l0-8z" />
        </svg>
      ),
    },
    {
      label: 'Operations & Support',
      value: '7 Administrative Units',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M3 21h18M5 21V7l7-4 7 4v14M9 10h.01M12 10h.01M15 10h.01" />
        </svg>
      ),
    },
    {
      label: 'Institutional Host',
      value: 'NACHRED • UNILORIN & ECN',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 21s-7-6.2-7-12a7 7 0 1114 0c0 5.8-7 12-7 12z" />
          <circle cx="12" cy="9" r="2.5" />
        </svg>
      ),
    },
  ];

  return (
    <div className="bg-white min-h-screen text-slate-800 font-sans selection:bg-[#3B7BF6] selection:text-white pb-24 overflow-x-clip">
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
          box-shadow: 0 20px 40px -18px rgba(59, 123, 246, 0.3);
        }
      `}</style>

      {/* ============= 1. SUB-HERO BANNER (Consistent Design System) ============= */}
      <section className="relative text-white py-20 px-4 text-center overflow-hidden bg-[#0B1120]">
        <div
          className="absolute inset-0 bg-cover bg-center z-0 opacity-90"
          style={{
            backgroundImage: `url("${DEPARTMENTS_HERO_IMAGE}")`,
            transform: `scale(1.06) translateY(${scrollY * 0.08}px)`,
            transition: 'transform 0.2s ease-out',
          }}
        />

        {/* Consistent 135deg Dark Slate/Midnight Gradient */}
        <div
          className="absolute inset-0 z-10 pointer-events-none"
          style={{
            backgroundImage:
              'linear-gradient(135deg, rgba(11, 17, 32, 0.88) 0%, rgba(15, 23, 42, 0.74) 50%, rgba(11, 17, 32, 0.92) 100%)',
          }}
        />

        {/* Ambient Glows matched to #3B7BF6 / #2563EB / #4B89FF */}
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
          <div className="inline-flex items-center gap-2 bg-[#0B1120]/75 border border-[#93C5FD]/35 px-4 py-1 rounded-full text-xs font-semibold tracking-wider text-[#93C5FD] mb-3 backdrop-blur-md shadow-md animate-bounce-in">
            <span className="w-2 h-2 rounded-full bg-[#93C5FD] animate-pulse"></span>
            Organisational Structure &bull; ECN &amp; UNILORIN
          </div>

          <p className="text-[#93C5FD] font-bold uppercase tracking-[0.18em] text-[11px] md:text-xs mb-2 drop-shadow-[0_2px_8px_rgba(0,0,0,0.75)] animate-[fadeInUp_0.8s_ease-out_0.1s_both]">
            Research Divisions &amp; Support Units Driving NACHRED
          </p>

          <h1 className="text-3xl md:text-4xl lg:text-5xl font-black mb-3 tracking-tight leading-[1.15] text-white drop-shadow-[0_3px_14px_rgba(0,0,0,0.75)] animate-[fadeInUp_0.9s_ease-out_0.25s_both]">
            Departments &amp;{' '}
            <span className="text-[#4B89FF] drop-shadow-[0_3px_14px_rgba(0,0,0,0.8)]">Units</span>
          </h1>

          <p className="text-sm md:text-base text-slate-100 max-w-2xl mx-auto leading-relaxed font-medium drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)] animate-[fadeInUp_1s_ease-out_0.4s_both]">
            Specialized technical research departments and dedicated administrative units driving hydropower innovation, engineering excellence, and institutional operations at the University of Ilorin.
          </p>
        </div>
      </section>

      {/* ============= 2. FLOATING METRICS BAR ============= */}
      <section className="max-w-6xl mx-auto px-4 -mt-6 relative z-20 mb-14">
        <Reveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 bg-[#0B1120]/95 border border-slate-800/80 p-4 rounded-3xl shadow-2xl backdrop-blur-xl text-white">
            {summaryMetrics.map((metric) => (
              <div
                key={metric.label}
                className="flex items-center gap-4 p-4 rounded-2xl bg-slate-800/50 border border-slate-700/50 hover:bg-slate-800/90 hover:border-[#3B7BF6]/40 hover:-translate-y-1 transition-all duration-300 group"
              >
                <div className="w-10 h-10 rounded-xl bg-[#3B7BF6]/10 border border-[#3B7BF6]/20 flex items-center justify-center text-[#4B89FF] shrink-0 group-hover:scale-110 group-hover:rotate-6 transition-transform duration-300">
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

      {/* ============= 3. TECHNICAL DEPARTMENTS ============= */}
      <section className="max-w-6xl mx-auto px-4 py-8">
        <Reveal>
          <div className="mb-10">
            <span className="text-xs font-bold text-[#3B7BF6] uppercase tracking-widest bg-[#3B7BF6]/5 px-3 py-1 rounded-full border border-[#3B7BF6]/10 inline-block mb-3">
              Research &amp; Engineering
            </span>
            <div className="flex items-center gap-4">
              <div className="w-1.5 h-7 bg-[#3B7BF6] rounded-full"></div>
              <h2 className="text-2xl md:text-3xl font-black text-slate-900 uppercase tracking-tight">
                Technical <span className="text-[#3B7BF6]">Departments</span>
              </h2>
              <div className="h-px bg-slate-200 flex-grow hidden sm:block"></div>
            </div>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {technicalDepts.map((dept, index) => (
            <Reveal key={dept.name} delay={index * 110}>
              <div className="h-full bg-white rounded-3xl p-8 border border-slate-100 shadow-xl shadow-slate-100 hover:shadow-2xl hover:border-[#3B7BF6] hover-lift transition-all duration-300 group relative overflow-hidden flex flex-col justify-between">
                <div className="absolute -top-16 -right-16 w-32 h-32 bg-[#3B7BF6]/5 rounded-full opacity-0 group-hover:opacity-100 group-hover:scale-150 transition-all duration-700 pointer-events-none"></div>

                <div className="relative flex items-start gap-5">
                  <div className="w-14 h-14 bg-[#3B7BF6]/5 rounded-2xl flex items-center justify-center text-[#3B7BF6] shrink-0 group-hover:bg-[#3B7BF6] group-hover:text-white group-hover:rotate-6 group-hover:scale-110 transition-all duration-500 shadow-sm">
                    {dept.icon}
                  </div>
                  <div>
                    <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#3B7BF6] block mb-1">
                      Department {dept.code}
                    </span>
                    <h3 className="text-base md:text-lg font-black text-slate-900 leading-snug mb-2 group-hover:text-[#3B7BF6] transition-colors">
                      {dept.name}
                    </h3>
                    <p className="text-xs md:text-sm text-slate-500 leading-relaxed">
                      {dept.focus}
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ============= 4. ADMINISTRATIVE UNITS ============= */}
      <section className="max-w-6xl mx-auto px-4 pt-14 pb-8">
        <Reveal>
          <div className="bg-white rounded-3xl p-8 md:p-12 border border-slate-100 shadow-xl shadow-slate-100">
            <div className="mb-8">
              <span className="text-xs font-bold text-[#3B7BF6] uppercase tracking-widest bg-[#3B7BF6]/5 px-3 py-1 rounded-full border border-[#3B7BF6]/10 inline-block mb-3">
                Governance &amp; Operations
              </span>
              <div className="flex items-center gap-4">
                <div className="w-1.5 h-7 bg-[#3B7BF6] rounded-full"></div>
                <h2 className="text-2xl md:text-3xl font-black text-slate-900 uppercase tracking-tight">
                  Administrative <span className="text-[#3B7BF6]">Units</span>
                </h2>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {adminUnits.map((unit, index) => (
                <div
                  key={unit.name}
                  style={{ transitionDelay: `${index * 40}ms` }}
                  className="flex items-center gap-4 bg-slate-50/80 hover:bg-white p-4 rounded-2xl border border-slate-100 hover:border-[#3B7BF6] hover:shadow-md transition-all duration-300 group"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#3B7BF6]/5 text-[#3B7BF6] group-hover:bg-[#3B7BF6] group-hover:text-white flex items-center justify-center shrink-0 transition-colors">
                    {unit.icon}
                  </div>
                  <div>
                    <h3 className="text-sm font-black text-slate-900 group-hover:text-[#3B7BF6] transition-colors">
                      {unit.name}
                    </h3>
                    <p className="text-xs text-slate-500 mt-0.5">{unit.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
};

export default Departments;