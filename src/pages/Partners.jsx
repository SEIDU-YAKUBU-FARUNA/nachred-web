// src/pages/Partners.jsx
import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Building2, Globe2, Zap, ArrowRight, ExternalLink } from 'lucide-react';

const PARTNERS_HERO_IMAGE =
  'https://images.pexels.com/photos/414612/pexels-photo-414612.jpeg?auto=compress&cs=tinysrgb&w=1920';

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

const Partners = ({ setTab }) => {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavigate = (tabName) => {
    if (typeof setTab === 'function') {
      setTab(tabName);
    }
  };

  const ecnCentres = [
    {
      name: 'National Centre for Energy and Environment, University of Benin',
      short: 'NCEE • UNIBEN',
      category: 'ECN Energy Research Centre',
      url: 'https://ncee.org.ng/',
    },
    {
      name: 'Sokoto Energy Research Centre',
      short: 'SERC',
      category: 'ECN Energy Research Centre',
      url: 'https://serc.energy.gov.ng/pages/about/about-serc.html',
    },
    {
      name: 'National Centre for Energy Efficiency and Conservation, University of Lagos',
      short: 'NCEEC • UNILAG',
      category: 'ECN Energy Research Centre',
      url: 'https://nceec-gov-ng.webflow.io/',
    },
    {
      name: 'National Centre for Energy Research and Development, University of Nigeria, Nsukka',
      short: 'NCERD • UNN',
      category: 'ECN Energy Research Centre',
      url: 'https://energyresearch.unn.edu.ng/',
    },
    {
      name: 'National Centre for Petroleum Research and Development, ATBU, Bauchi',
      short: 'NCPRD • ATBU',
      category: 'ECN Energy Research Centre',
      url: 'https://atbu.edu.ng/directorates-and-centers/',
    },
  ];

  const institutionalPartners = [
    {
      name: 'National Centre for Agricultural Mechanization (NCAM)',
      short: 'NCAM',
      category: 'Research & Mechanization',
      url: 'https://ncam.gov.ng/',
    },
    {
      name: 'Lower Niger River Basin Development Authority, Ilorin',
      short: 'LNRBDA',
      category: 'River Basin Authority',
      url: 'http://www.lnrbda.gov.ng/',
    },
    {
      name: 'Nigeria Hydropower Professional Association (NHPA)',
      short: 'NHPA',
      category: 'Professional Body',
      url: 'https://nhpa.org.ng/',
    },
    {
      name: 'Nigeria Society of Engineers, Ilorin Chapter',
      short: 'NSE • ILORIN',
      category: 'Engineering Society',
      url: 'https://nse.org.ng/about/branches/',
    },
    {
      name: 'University of Ilorin, Ilorin, Nigeria',
      short: 'UNILORIN',
      category: 'Host University',
      url: 'https://www.unilorin.edu.ng/',
    },
    {
      name: 'National-Hydroelectric Power Producing Areas Development Commission (N-HYPPADEC)',
      short: 'N-HYPPADEC',
      category: 'Development Commission',
      url: 'https://www.nhyppadec.gov.ng/',
    },
    {
      name: 'United Nations Industrial Development Organization (UNIDO)',
      short: 'UNIDO',
      category: 'International Partner',
      url: 'https://www.unido.org/sub-sites/unido-worldwide/africa/offices/nigeria',
    },
  ];

  const partnerMetrics = [
    {
      label: 'Partner Network',
      value: '12 Key Collaborators',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      ),
    },
    {
      label: 'Research Synergy',
      value: 'ECN Centres & Basins',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M13 2L4 14h7l-1 8 10-12h-7l0-8z" />
        </svg>
      ),
    },
    {
      label: 'Global & Local Reach',
      value: 'UNILORIN, N-HYPPADEC & UNIDO',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <circle cx="12" cy="12" r="9" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M3.6 9h16.8M3.6 15h16.8M12 3a14.5 14.5 0 010 18M12 3a14.5 14.5 0 000 18" />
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
            backgroundImage: `url("${PARTNERS_HERO_IMAGE}")`,
            transform: `scale(1.06) translateY(${scrollY * 0.08}px)`,
            transition: 'transform 0.2s ease-out',
          }}
        />

        {/* Reference-Matched Slate & Sky Scrim */}
        <div
          className="absolute inset-0 z-10 pointer-events-none"
          style={{
            backgroundImage:
              'radial-gradient(circle at 50% 25%, rgba(2, 132, 199, 0.24), transparent 65%), linear-gradient(180deg, rgba(15, 23, 42, 0.42) 0%, rgba(12, 74, 110, 0.48) 55%, rgba(15, 23, 42, 0.64) 100%)',
          }}
        />

        {/* Subtle Ambient Glows */}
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
            Institutional Alliances &bull; ECN &amp; UNILORIN
          </div>

          <p className="text-sky-200/95 font-bold uppercase tracking-[0.18em] text-[11px] md:text-xs mb-2 drop-shadow-[0_2px_8px_rgba(0,0,0,0.75)] animate-[fadeInUp_0.8s_ease-out_0.1s_both]">
            National &amp; International Synergy Driving NACHRED
          </p>

          <h1 className="text-3xl md:text-4xl lg:text-5xl font-black mb-3 tracking-tight leading-[1.15] text-white drop-shadow-[0_3px_14px_rgba(0,0,0,0.75)] animate-[fadeInUp_0.9s_ease-out_0.25s_both]">
            Our Collaborations &amp;{' '}
            <span className="text-sky-300 drop-shadow-[0_3px_14px_rgba(0,0,0,0.8)]">Partners</span>
          </h1>

          <p className="text-sm md:text-base text-slate-100 max-w-2xl mx-auto leading-relaxed font-medium drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)] animate-[fadeInUp_1s_ease-out_0.4s_both]">
            Working alongside energy research centres, river basin authorities, academic institutions, engineering bodies, and international organizations to advance sustainable hydropower in Nigeria.
          </p>
        </div>
      </section>

      {/* ============= 2. FLOATING METRICS BAR ============= */}
      <section className="max-w-6xl mx-auto px-4 -mt-6 relative z-20 mb-14">
        <Reveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 bg-slate-900/95 border border-slate-800/80 p-4 rounded-3xl shadow-2xl backdrop-blur-xl text-white">
            {partnerMetrics.map((metric) => (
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

      {/* ============= 3. INSTITUTIONAL, BASIN, ENGINEERING & GLOBAL PARTNERS ============= */}
      <section className="max-w-6xl mx-auto px-4 py-6">
        <Reveal>
          <div className="mb-10">
            <span className="text-xs font-bold text-sky-600 uppercase tracking-widest bg-sky-50 px-3 py-1 rounded-full border border-sky-100 inline-block mb-3">
              Strategic Ecosystem
            </span>
            <div className="flex items-center gap-4">
              <div className="w-1.5 h-7 bg-[#0284c7] rounded-full"></div>
              <h2 className="text-2xl md:text-3xl font-black text-slate-900 uppercase tracking-tight">
                Institutional &amp; <span className="text-[#0284c7]">Sector Partners</span>
              </h2>
              <div className="h-px bg-slate-200 flex-grow hidden sm:block"></div>
            </div>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {institutionalPartners.map((partner, index) => (
            <Reveal key={partner.name} delay={index * 80}>
              <div className="h-full bg-white rounded-3xl p-7 border border-slate-100 shadow-xl shadow-slate-100 hover:shadow-2xl hover:border-sky-300 hover-lift transition-all duration-300 group relative overflow-hidden flex flex-col justify-between">
                <div className="absolute -top-16 -right-16 w-32 h-32 bg-sky-50 rounded-full opacity-0 group-hover:opacity-100 group-hover:scale-150 transition-all duration-700 pointer-events-none"></div>

                <div className="relative">
                  <div className="flex items-center justify-between gap-3 mb-5">
                    <div className="w-12 h-12 rounded-2xl bg-sky-50 border border-sky-100 text-[#0284c7] group-hover:bg-[#0284c7] group-hover:text-white group-hover:rotate-6 transition-all duration-300 flex items-center justify-center shrink-0">
                      <Globe2 size={20} />
                    </div>
                    <span className="text-[10px] font-black uppercase tracking-widest text-[#0369a1] bg-sky-50 border border-sky-200/80 px-3 py-1 rounded-full">
                      {partner.short}
                    </span>
                  </div>

                  <h3 className="text-sm md:text-base font-black text-slate-900 leading-snug group-hover:text-[#0284c7] transition-colors">
                    {partner.name}
                  </h3>
                </div>

                <div className="mt-6 pt-3.5 border-t border-slate-100 relative flex items-center justify-between gap-2">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    {partner.category}
                  </span>

                  {partner.url && (
                    <a
                      href={partner.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[11px] font-bold text-[#0284c7] hover:text-[#0369a1] transition-colors"
                    >
                      <span>Website</span>
                      <ExternalLink size={12} />
                    </a>
                  )}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ============= 4. SISTER ECN ENERGY RESEARCH CENTRES ============= */}
      <section className="max-w-6xl mx-auto px-4 pt-14 pb-6">
        <Reveal>
          <div className="bg-white rounded-3xl p-8 md:p-12 border border-slate-100 shadow-xl shadow-slate-100">
            <div className="mb-8">
              <span className="text-xs font-bold text-sky-600 uppercase tracking-widest bg-sky-50 px-3 py-1 rounded-full border border-sky-100 inline-block mb-3">
                Energy Commission of Nigeria Network
              </span>
              <div className="flex items-center gap-4">
                <div className="w-1.5 h-7 bg-[#0284c7] rounded-full"></div>
                <h2 className="text-2xl md:text-3xl font-black text-slate-900 uppercase tracking-tight">
                  Sister <span className="text-[#0284c7]">Energy Research Centres</span>
                </h2>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {ecnCentres.map((centre, index) => (
                <div
                  key={centre.name}
                  style={{ transitionDelay: `${index * 40}ms` }}
                  className="flex items-start gap-4 bg-slate-50/85 hover:bg-white p-5 rounded-2xl border border-slate-100 hover:border-sky-300 hover:shadow-md transition-all duration-300 group"
                >
                  <div className="w-11 h-11 rounded-xl bg-sky-50 text-[#0284c7] group-hover:bg-[#0284c7] group-hover:text-white flex items-center justify-center shrink-0 mt-0.5 transition-colors">
                    <Building2 size={19} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span className="text-[10px] font-extrabold uppercase tracking-widest text-sky-600">
                        {centre.short}
                      </span>
                      {centre.url && (
                        <a
                          href={centre.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-[11px] font-bold text-[#0284c7] hover:text-[#0369a1] transition-colors shrink-0"
                        >
                          <span>Visit</span>
                          <ExternalLink size={12} />
                        </a>
                      )}
                    </div>
                    <h3 className="text-xs sm:text-sm font-black text-slate-900 leading-snug group-hover:text-[#0284c7] transition-colors">
                      {centre.name}
                    </h3>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </section>

      {/* ============= 5. COLLABORATION CTA BANNER ============= */}
      <section className="max-w-6xl mx-auto px-4 pt-10">
        <Reveal delay={120}>
          <div
            className="relative rounded-3xl p-8 sm:p-12 text-center text-white overflow-hidden shadow-2xl border border-sky-400/20"
            style={{
              backgroundImage:
                'radial-gradient(circle at 50% 15%, rgba(2, 132, 199, 0.35), transparent 60%), linear-gradient(135deg, #082f49 0%, #0c4a6e 55%, #0f172a 100%)',
            }}
          >
            <div className="relative z-10 max-w-2xl mx-auto">
              <div className="inline-flex items-center gap-2 bg-slate-950/55 border border-sky-300/30 px-4 py-1.5 rounded-full text-[11px] font-bold uppercase tracking-wider text-sky-200 mb-5 backdrop-blur-sm">
                <Zap size={13} className="text-sky-300" />
                <span>Joint Research &amp; Partnerships</span>
              </div>

              <h2 className="text-2xl sm:text-3xl font-black uppercase tracking-tight mb-3">
                Collaborate With <span className="text-sky-300">NACHRED</span>
              </h2>

              <p className="text-xs sm:text-sm text-sky-100/90 leading-relaxed mb-7">
                Interested in joint hydropower research, technical workshops, or institutional partnership with NACHRED at the University of Ilorin?
              </p>

              <Link
                to="/contact"
                onClick={() => handleNavigate('contact')}
                className="inline-flex items-center gap-2 bg-[#0284c7] hover:bg-sky-500 text-white font-bold px-7 py-3.5 rounded-xl text-xs uppercase tracking-wider transition-all duration-300 shadow-lg hover:-translate-y-0.5 cursor-pointer"
              >
                <span>Get In Touch With Us</span>
                <ArrowRight size={15} />
              </Link>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
};

export default Partners;