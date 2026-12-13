// src/pages/Patents.jsx
import React, { useState, useEffect, useRef } from 'react';
import { Award, CheckCircle2, Cog, Users, Maximize2, X } from 'lucide-react';

// 1. HERO IMAGE UPDATED TO LIBRARY
const PATENTS_HERO_IMAGE = '/images/library.jpg';

// 2. EQUIPMENT IMAGES (Save these in your public/images folder)
const EQUIPMENT_GALLERY = [
  {
    id: 1,
    title: 'Indigenously Fabricated Double Stage Savonius Hydrokinetic Turbine',
    image: '/images/savonius.jpg',
  },
  {
    id: 2,
    title: 'Indigenously casted Pelton wheel turbine Split cups',
    image: '/images/pelton-split.jpg',
  },
  {
    id: 3,
    title: '5kW Indigenously Fabricated Crossflow Turbine system',
    image: '/images/crossflow.jpg',
  },
  {
    id: 4,
    title: 'Pelton Wheel Turbine system',
    image: '/images/pelton.jpg',
  },
  {
    id: 5,
    title: 'The Small Hydropower Station at UNILORIN Dam',
    image: '/images/unilorin-shp.jpg',
  },
  {
    id: 6,
    title: 'NACHRED Indigenously Fabricated Archimedes Screw Turbine',
    image: '/images/archimedes.jpg',
  },
  {
    id: 7,
    title: 'NACHRED Pumped Storage Hydropower Demonstration Set-up',
    image: '/images/pumped-storage.jpg',
  },
];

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
  const [zoomedImage, setZoomedImage] = useState(null); // State for magnifying images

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
            backgroundImage: `url("${PATENTS_HERO_IMAGE}")`,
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
            Technical Advancements &amp; Intellectual Property
          </p>

          <h1 className="text-3xl md:text-4xl lg:text-5xl font-black mb-3 tracking-tight leading-[1.15] text-white drop-shadow-[0_3px_14px_rgba(0,0,0,0.75)] animate-[fadeInUp_0.9s_ease-out_0.25s_both]">
            Patents &amp; <span className="text-[#4B89FF] drop-shadow-[0_3px_14px_rgba(0,0,0,0.8)]">Innovation</span>
          </h1>

          <p className="text-sm md:text-base text-slate-100 max-w-2xl mx-auto leading-relaxed font-medium drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)] animate-[fadeInUp_1s_ease-out_0.4s_both]">
            Indigenous hydropower inventions, turbine prototypes, and intellectual property registered for sustainable energy deployment in Nigeria.
          </p>
        </div>
      </section>

      {/* ============= 2. FLOATING METRICS BAR ============= */}
      <section className="max-w-6xl mx-auto px-4 -mt-6 relative z-20 mb-14">
        <Reveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 bg-[#0B1120]/95 border border-slate-800/80 p-4 rounded-3xl shadow-2xl backdrop-blur-xl text-white">
            {patentMetrics.map((metric) => (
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

      {/* ============= 3. INTRO CARD ============= */}
      <section className="max-w-6xl mx-auto px-4 mb-14">
        <Reveal>
          <div className="bg-white p-8 rounded-3xl shadow-xl shadow-slate-100 border border-slate-100 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
            <div>
              <span className="text-xs font-bold text-[#3B7BF6] uppercase tracking-widest bg-[#3B7BF6]/5 px-3 py-1 rounded-full border border-[#3B7BF6]/10 inline-block mb-2.5">
                Intellectual Property
              </span>
              <h2 className="text-xl md:text-2xl font-black text-slate-900 uppercase tracking-tight mb-1.5">
                Nigerian Patents <span className="text-[#3B7BF6]">Granted</span>
              </h2>
              <p className="text-sm text-slate-600">
                Official patents registered with the Patents and Design Office, Ministry of Trade and Industry, Abuja.
              </p>
            </div>

            <div className="bg-[#3B7BF6]/5 text-[#3B7BF6] border border-[#3B7BF6]/20 px-6 py-3.5 rounded-2xl flex items-center gap-3 font-extrabold text-xs uppercase tracking-wider shrink-0 shadow-sm">
              <Award size={20} className="text-[#4B89FF]" />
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
              <div className="w-1.5 h-7 bg-[#3B7BF6] rounded-full"></div>
              <h2 className="text-2xl md:text-3xl font-black text-slate-900 uppercase tracking-tight">
                Registered <span className="text-[#3B7BF6]">Patent Filings</span>
              </h2>
              <div className="h-px bg-slate-200 flex-grow hidden sm:block"></div>
            </div>
          </div>
        </Reveal>

        <div className="space-y-6">
          {patentsData.map((patent, index) => (
            <Reveal key={patent.id} delay={index * 75}>
              <div className="bg-white rounded-3xl shadow-xl shadow-slate-100 border border-slate-100 hover:border-[#3B7BF6] hover-lift transition-all duration-300 relative overflow-hidden group">
                <div className="absolute left-0 top-0 bottom-0 w-2 bg-gradient-to-b from-[#3B7BF6] to-[#0B1120]"></div>

                <div className="p-6 sm:p-8 pl-8 sm:pl-10 flex flex-col md:flex-row gap-6 items-start md:items-center">
                  <div className="w-16 h-16 bg-[#3B7BF6]/5 border border-[#3B7BF6]/10 text-[#3B7BF6] rounded-2xl flex items-center justify-center shrink-0 group-hover:bg-[#3B7BF6] group-hover:text-white group-hover:rotate-6 transition-all duration-300 shadow-sm">
                    <Award size={28} />
                  </div>

                  <div className="flex-grow min-w-0">
                    <div className="flex flex-wrap items-center gap-3 mb-2.5">
                      <span className="bg-[#0B1120] text-[#4B89FF] text-[10px] font-extrabold px-3.5 py-1 rounded-full uppercase tracking-wider">
                        Patent No: {patent.id}
                      </span>
                      <span className="text-xs font-bold text-slate-400">{patent.year}</span>
                    </div>
                    <h3 className="text-lg sm:text-xl font-black text-slate-900 mb-2 leading-snug group-hover:text-[#3B7BF6] transition-colors">
                      {patent.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 italic">{patent.authors}</p>
                  </div>
                </div>

                <div className="bg-slate-50/90 px-6 sm:px-10 py-3.5 border-t border-slate-100 text-xs text-slate-500 font-semibold">
                  National Centre for Hydropower Research and Development, Energy Commission of Nigeria
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ============= 5. TURBINE DESIGNS & CAPACITY BUILDING SECTION ============= */}
      <section className="max-w-6xl mx-auto px-4 mb-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Turbines Designed */}
          <Reveal delay={60}>
            <div className="h-full bg-white p-8 rounded-3xl shadow-xl shadow-slate-100 border border-slate-100 hover:border-[#3B7BF6] transition-all duration-300">
              <div className="flex items-center gap-3.5 mb-6 border-b border-slate-100 pb-4">
                <div className="w-11 h-11 bg-[#3B7BF6]/5 border border-[#3B7BF6]/10 text-[#3B7BF6] rounded-2xl flex items-center justify-center shrink-0">
                  <Cog size={22} />
                </div>
                <h2 className="text-lg sm:text-xl font-black text-slate-900 uppercase tracking-tight">
                  Turbines Designed &amp; <span className="text-[#3B7BF6]">Constructed</span>
                </h2>
              </div>

              <p className="text-sm text-slate-600 leading-relaxed mb-6">
                Our research team has over the years designed and constructed different types of turbines with varying capacities and specifications, including:
              </p>

              <ul className="space-y-3.5">
                {turbines.map((turbine) => (
                  <li
                    key={turbine}
                    className="flex items-start gap-3 p-2.5 rounded-2xl hover:bg-[#3B7BF6]/5 transition-colors text-xs sm:text-sm text-slate-700"
                  >
                    <CheckCircle2 size={18} className="text-[#3B7BF6] shrink-0 mt-0.5" />
                    <span className="leading-relaxed font-medium">{turbine}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          {/* Capacity Building */}
          <Reveal delay={140}>
            <div
              className="h-full text-white p-8 rounded-3xl shadow-2xl border border-[#3B7BF6]/20 relative overflow-hidden flex flex-col justify-between"
              style={{
                backgroundImage:
                  'radial-gradient(circle at 85% 15%, rgba(59, 123, 246, 0.35), transparent 55%), linear-gradient(135deg, #0B1120 0%, #0f172a 55%, #1e293b 100%)',
              }}
            >
              <div>
                <div className="flex items-center gap-3.5 mb-6 border-b border-white/15 pb-4 relative z-10">
                  <div className="w-11 h-11 bg-[#3B7BF6] text-white rounded-2xl flex items-center justify-center shrink-0 shadow-md">
                    <Users size={22} />
                  </div>
                  <h2 className="text-lg sm:text-xl font-black uppercase tracking-tight">
                    Capacity <span className="text-[#4B89FF]">Building</span>
                  </h2>
                </div>

                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-6 relative z-10">
                  Plans are underway to develop the capacity-building aspect of our mandate through collaborations with relevant agencies, the Department of Water Resources (University of Ilorin), and the Centre for Open and Distant Learning (CODL) for a wider reach.
                </p>
              </div>

              <div className="bg-slate-950/45 border border-[#3B7BF6]/25 rounded-2xl p-5 relative z-10 backdrop-blur-sm">
                <h4 className="font-extrabold text-[#4B89FF] text-xs uppercase tracking-wider mb-3">
                  Key Collaborators
                </h4>
                <ul className="text-xs sm:text-sm text-slate-300 space-y-2">
                  <li>• Department of Water Resources (UNILORIN)</li>
                  <li>• Centre for Open and Distance Learning (CODL)</li>
                  <li>• Relevant Energy Agencies</li>
                </ul>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ============= 6. NACHRED EQUIPMENT/MACHINES GALLERY ============= */}
      <section className="max-w-6xl mx-auto px-4">
        <Reveal>
          <div className="mb-10 text-center">
            <span className="text-xs font-bold text-[#3B7BF6] uppercase tracking-widest bg-[#3B7BF6]/5 px-3 py-1 rounded-full border border-[#3B7BF6]/10 inline-block mb-3">
              Indigenous Engineering
            </span>
            <h2 className="text-2xl md:text-3xl font-black text-slate-900 uppercase tracking-tight mb-2">
              NACHRED Equipment &amp; <span className="text-[#3B7BF6]">Machines</span>
            </h2>
            <p className="text-sm text-slate-500 max-w-2xl mx-auto">
              Explore the locally fabricated turbines, generators, and hydropower setups engineered by our research team. Click any image to magnify.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {EQUIPMENT_GALLERY.map((item, index) => (
            <Reveal key={item.id} delay={index * 80}>
              <div 
                className="bg-white rounded-3xl shadow-lg border border-slate-200 overflow-hidden hover:shadow-2xl hover:border-[#3B7BF6] transition-all duration-300 group cursor-pointer flex flex-col"
                onClick={() => setZoomedImage(item.image)}
              >
                {/* Image Container - object-contain ensures full image is seen */}
                <div className="w-full h-72 sm:h-80 bg-slate-50 relative p-4 flex items-center justify-center overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    className="w-full h-full object-contain group-hover:scale-[1.03] transition-transform duration-500"
                  />
                  
                  {/* Hover Magnify Icon */}
                  <div className="absolute top-4 right-4 w-9 h-9 bg-slate-900/60 rounded-xl border border-white/20 backdrop-blur-md flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <Maximize2 size={16} />
                  </div>
                </div>

                {/* Title Bar */}
                <div className="bg-[#3B7BF6] text-white text-center py-3.5 px-4 mt-auto">
                  <p className="font-black text-xs sm:text-sm uppercase tracking-wide">
                    {item.title}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* --- IMAGE ZOOM MODAL --- */}
      {zoomedImage && (
        <div 
          className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/90 backdrop-blur-md p-4 sm:p-8 animate-[fadeInUp_0.3s_ease-out]"
          onClick={() => setZoomedImage(null)}
        >
          <button 
            className="absolute top-6 right-6 text-white hover:text-red-400 bg-white/10 hover:bg-white/20 p-2 rounded-full transition-colors cursor-pointer z-10"
            onClick={() => setZoomedImage(null)}
          >
            <X size={32} />
          </button>
          <img 
            src={zoomedImage} 
            alt="Zoomed View" 
            className="max-w-full max-h-full object-contain rounded-xl shadow-2xl"
            onClick={(e) => e.stopPropagation()} 
          />
        </div>
      )}
    </div>
  );
};

export default Patents;