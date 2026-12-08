// src/pages/Home.jsx
import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';

// High-resolution Hydroelectric Dam & Water Flow hero photographs (1920x1080 / 16:9)
const HERO_IMAGES = [
  {
    src: 'https://images.pexels.com/photos/27623570/pexels-photo-27623570.jpeg?auto=compress&cs=tinysrgb&w=1920',
    label: 'Hydroelectric Dam & Water Reservoir',
  },
  {
    src: 'https://images.pexels.com/photos/35516917/pexels-photo-35516917.jpeg?auto=compress&cs=tinysrgb&w=1920',
    label: 'Hydroelectric Dam Spillway & River Discharge',
  },
  {
    src: 'https://images.pexels.com/photos/29000120/pexels-photo-29000120.jpeg?auto=compress&cs=tinysrgb&w=1920',
    label: 'Flowing Hydroelectric Dam Infrastructure',
  },
];

// Dedicated hydropower & small-hydro plant images for Recent Contribution & Events
const ACTIVITY_IMAGES = [
  'https://images.pexels.com/photos/29000311/pexels-photo-29000311.jpeg?auto=compress&cs=tinysrgb&w=1200',
  'https://images.pexels.com/photos/19882802/pexels-photo-19882802.jpeg?auto=compress&cs=tinysrgb&w=1200',
  'https://images.pexels.com/photos/31670393/pexels-photo-31670393.jpeg?auto=compress&cs=tinysrgb&w=1200',
];

const FACILITY_IMAGE =
  'https://images.pexels.com/photos/29000311/pexels-photo-29000311.jpeg?auto=compress&cs=tinysrgb&w=1400';

const CONTACT_BANNER_IMAGE =
  'https://images.pexels.com/photos/35516917/pexels-photo-35516917.jpeg?auto=compress&cs=tinysrgb&w=1400';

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

export default function Home({ setTab, news }) {
  const [currentHeroImage, setCurrentHeroImage] = useState(0);
  const [selectedActivity, setSelectedActivity] = useState(null);
  const [scrollY, setScrollY] = useState(0);

  // Smoothly transition across 3 hero photographs every 5 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentHeroImage((prev) => (prev + 1) % HERO_IMAGES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  // Subtle parallax depth on scroll
  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const activities = [
    {
      title: '2-Day Workshop on Small Hydropower Development',
      date: 'Nov 23 – 24, 2021',
      location: 'UNILORIN Auditorium',
      desc: 'Small Hydropower Development for Off-Grid Electrification: An Indigenization Approach, jointly organized by NACHRED (ECN) and Rhocom Technology Ltd.',
    },
    {
      title: '5 kW Cross-Flow Small Hydropower System',
      date: 'University of Ilorin Dam',
      location: 'Ilorin, Kwara State',
      desc: 'Developed using the spill of the University of Ilorin Dam with intake structures, powerhouse, and tailrace to power campus equipment.',
    },
    {
      title: 'Technology & Innovation Expo Participation',
      date: '2018 – 2024',
      location: 'National Exhibition',
      desc: 'Annual participation in the Technology and Innovation Expo organized by the Federal Ministry of Innovation, Science and Technology.',
    },
  ];

  const displayNews = news && news.length > 0 ? news : activities;

  const executiveTeam = [
    {
      id: 'director',
      initials: 'OA',
      name: 'Prof. Omodele Abiodun A. Eletta',
      title: 'Director, NACHRED',
      role: 'Director, NACHRED\nUniversity of Ilorin • Energy Commission of Nigeria',
      sizeClass: 'w-full max-w-md md:scale-105 z-10',
    },
    {
      id: 'ag-director',
      initials: 'OO',
      name: 'Dr. Oluwatoyin Olugbemi',
      title: 'Ag. Director',
      role: 'Ag. Director\nNational Centre for Hydropower Research & Development',
      sizeClass: 'w-full max-w-sm',
    },
  ];

  const partners = [
    {
      name: 'ECN',
      subtitle: 'Energy Commission of Nigeria',
      badge: 'ECN',
    },
    {
      name: 'UNILORIN',
      subtitle: 'University of Ilorin, Ilorin',
      badge: 'UI',
    },
    {
      name: 'NCAM',
      subtitle: 'Agric Mechanization Centre',
      badge: 'NCAM',
    },
    {
      name: 'N-HYPPADEC',
      subtitle: 'Hydro Power Areas Dev. Comm.',
      badge: 'HYP',
    },
    {
      name: 'NHPA',
      subtitle: 'Nigeria Hydropower Assoc.',
      badge: 'NHPA',
    },
    {
      name: 'UNIDO',
      subtitle: 'UN Industrial Dev. Org.',
      badge: 'UNIDO',
    },
  ];

  const metrics = [
    {
      label: 'Apex Body',
      value: 'Energy Commission of Nigeria',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M3 21h18M5 21V7l7-4 7 4v14M9 10h.01M12 10h.01M15 10h.01M9 14h.01M12 14h.01M15 14h.01" />
        </svg>
      ),
    },
    {
      label: 'Location',
      value: 'University of Ilorin, Kwara',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 21s-7-6.2-7-12a7 7 0 1114 0c0 5.8-7 12-7 12z" />
          <circle cx="12" cy="9" r="2.5" />
        </svg>
      ),
    },
    {
      label: 'Core Mandate',
      value: 'Hydropower & Manpower Dev.',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M13 2L4 14h7l-1 8 10-12h-7l0-8z" />
        </svg>
      ),
    },
  ];

  const handleNavigate = (tabName) => {
    if (typeof setTab === 'function') {
      setTab(tabName);
    }
  };

  if (selectedActivity) {
    return (
      <div className="bg-slate-50 min-h-screen w-full max-w-full text-slate-800 font-sans selection:bg-sky-500 selection:text-white py-16 px-4 overflow-x-clip">
        <div className="max-w-4xl mx-auto animate-[fadeInUp_0.5s_ease-out]">
          <button
            type="button"
            onClick={() => setSelectedActivity(null)}
            className="mb-8 text-xs font-bold text-sky-600 uppercase tracking-wider flex items-center gap-2 hover:text-sky-800 transition cursor-pointer hover:-translate-x-1 duration-300"
          >
            ← Back to Home
          </button>

          <div className="bg-white rounded-3xl p-8 md:p-12 border border-slate-100 shadow-xl">
            <span className="text-xs font-bold text-sky-600 uppercase tracking-wider block mb-2">
              {selectedActivity.date} • {selectedActivity.location || 'University of Ilorin'}
            </span>
            <h1 className="text-3xl font-black text-slate-900 mb-6">
              {selectedActivity.title}
            </h1>

            <div className="w-full h-80 md:h-96 rounded-2xl overflow-hidden mb-8 shadow-inner relative bg-slate-900 group">
              <img
                src={selectedActivity.matchedImage}
                alt={selectedActivity.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
              />
            </div>

            <p className="text-base font-medium text-slate-700 leading-relaxed mb-4">
              {selectedActivity.desc}
            </p>
            <p className="text-sm text-slate-600 leading-relaxed mb-6">
              The National Centre for Hydropower Research and Development (NACHRED), under the Energy Commission of Nigeria (ECN) at the University of Ilorin, advances indigenous hydropower technology, turbine design, manpower development, and sustainable water resource management.
            </p>

            <Link
              to="/library/contributions"
              onClick={() => handleNavigate('contributions')}
              className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#0284c7] hover:text-[#0369a1]"
            >
              <span>View All Contributions</span>
              <span>→</span>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-slate-50 min-h-screen w-full max-w-full text-slate-800 font-sans selection:bg-sky-500 selection:text-white overflow-x-clip">
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 34s linear infinite;
        }
        .animate-marquee:hover {
          animation-play-state: paused;
        }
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
          50% { opacity: 0.8; transform: scale(1.1); }
        }
        @keyframes bounceIn {
          0% { opacity: 0; transform: scale(0.88); }
          60% { opacity: 1; transform: scale(1.03); }
          100% { opacity: 1; transform: scale(1); }
        }
        @keyframes ripple {
          0% { box-shadow: 0 0 0 0 rgba(2, 132, 199, 0.45); }
          70% { box-shadow: 0 0 0 18px rgba(2, 132, 199, 0); }
          100% { box-shadow: 0 0 0 0 rgba(2, 132, 199, 0); }
        }
        .animate-float { animation: floatY 4.5s ease-in-out infinite; }
        .animate-float-slow { animation: floatY 6.5s ease-in-out infinite; }
        .animate-pulse-glow { animation: pulseGlow 3.8s ease-in-out infinite; }
        .animate-bounce-in { animation: bounceIn 0.7s cubic-bezier(0.34, 1.56, 0.64, 1) both; }
        .animate-ripple { animation: ripple 2.5s ease-out infinite; }
        .hover-lift {
          transition: transform 0.35s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.35s ease;
        }
        .hover-lift:hover {
          transform: translateY(-6px);
          box-shadow: 0 20px 40px -18px rgba(3, 105, 161, 0.35);
        }
      `}</style>

      {/* ============= 1. HERO BANNER WITH 3 TRANSITIONING IMAGES UNDER LIGHT GRADIENT ============= */}
      <section className="relative text-white py-32 px-4 text-center overflow-hidden bg-slate-900">
        {HERO_IMAGES.map((slide, index) => (
          <div
            key={slide.src}
            className={`absolute inset-0 bg-cover bg-center z-0 transition-opacity duration-[1800ms] ease-in-out ${
              index === currentHeroImage ? 'opacity-90' : 'opacity-0'
            }`}
            style={{
              backgroundImage: `url("${slide.src}")`,
              transform:
                index === currentHeroImage
                  ? `scale(1.06) translateY(${scrollY * 0.12}px)`
                  : 'scale(1.02)',
              transition: 'opacity 1.8s ease-in-out, transform 7s ease-out',
            }}
          />
        ))}

        {/* Light Blue-Slate Gradient Overlay so background photos stay bright and text stays crisp */}
        <div
          className="absolute inset-0 z-10 pointer-events-none"
          style={{
            backgroundImage:
              'radial-gradient(circle at 50% 25%, rgba(2, 132, 199, 0.22), transparent 65%), linear-gradient(180deg, rgba(12, 74, 110, 0.34) 0%, rgba(15, 23, 42, 0.52) 100%)',
          }}
        />

        {/* Subtle Ambient Glows */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-sky-400/15 rounded-full blur-3xl z-10 pointer-events-none animate-pulse-glow"></div>
        <div className="absolute bottom-10 right-10 w-72 h-72 bg-blue-300/10 rounded-full blur-3xl z-10 pointer-events-none animate-float-slow"></div>
        <div className="absolute top-20 left-10 w-56 h-56 bg-sky-200/10 rounded-full blur-3xl z-10 pointer-events-none animate-float"></div>

        <div
          className="max-w-4xl mx-auto relative z-20"
          style={{
            transform: `translateY(${scrollY * 0.18}px)`,
            opacity: Math.max(0, 1 - scrollY / 650),
          }}
        >
          <div className="inline-flex items-center gap-2 bg-slate-900/75 border border-sky-300/40 px-4 py-1.5 rounded-full text-xs font-semibold tracking-wider text-sky-200 mb-8 backdrop-blur-md shadow-md animate-bounce-in">
            <span className="w-2 h-2 rounded-full bg-sky-300 animate-pulse"></span>
            Official Research Centre • ECN &amp; UNILORIN
          </div>

          <p className="text-sky-200 font-bold uppercase tracking-widest text-xs mb-4 drop-shadow-[0_2px_8px_rgba(0,0,0,0.75)] animate-[fadeInUp_0.8s_ease-out_0.1s_both]">
            Welcome To NACHRED
          </p>

          <h1 className="text-3xl md:text-5xl lg:text-6xl font-black mb-6 tracking-tight leading-[1.15] text-white drop-shadow-[0_3px_14px_rgba(0,0,0,0.75)] animate-[fadeInUp_0.9s_ease-out_0.25s_both]">
            Hydropower Resources &amp;{' '}
            <span className="text-sky-300 drop-shadow-[0_3px_14px_rgba(0,0,0,0.8)]">
              Technology Development
            </span>
          </h1>

          <p className="text-base md:text-lg text-white mb-10 font-medium max-w-2xl mx-auto leading-relaxed drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)] animate-[fadeInUp_1s_ease-out_0.4s_both]">
            A world-class centre for the advancement of knowledge in hydropower technology and management under the Energy Commission of Nigeria at the University of Ilorin.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 animate-[fadeInUp_1.1s_ease-out_0.55s_both]">
            <Link
              to="/about/history"
              onClick={() => handleNavigate('history')}
              className="bg-sky-600 hover:bg-sky-500 text-white font-semibold px-8 py-4 rounded-xl text-xs uppercase tracking-wider transition-all duration-300 shadow-lg shadow-slate-950/35 hover:-translate-y-1 hover:shadow-sky-500/40 active:translate-y-0 cursor-pointer hover:scale-105 animate-ripple inline-flex items-center justify-center"
            >
              Explore NACHRED Mandate
            </Link>
            <Link
              to="/library/projects"
              onClick={() => handleNavigate('projects')}
              className="bg-slate-900/80 hover:bg-slate-900 text-white border border-white/25 font-semibold px-8 py-4 rounded-xl text-xs uppercase tracking-wider backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-sky-300 hover:text-sky-200 cursor-pointer group inline-flex items-center gap-2 justify-center"
            >
              <span>Research Project</span>
              <span className="inline-block group-hover:translate-x-1.5 transition-transform duration-300">→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* ============= 2. FLOATING METRICS BAR WITH CUSTOM SVG ICONS ============= */}
      <section className="max-w-7xl mx-auto px-4 -mt-8 relative z-20 mb-12">
        <Reveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 bg-slate-900/95 border border-slate-800/80 p-4 rounded-3xl shadow-2xl backdrop-blur-xl text-white">
            {metrics.map((metric) => (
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

      {/* ============= 3. DIRECTOR'S WELCOME ADDRESS (BELOW METRICS BAR) ============= */}
      <section className="max-w-7xl mx-auto px-4 py-8">
        <Reveal>
          <div className="bg-white rounded-3xl p-8 md:p-12 border border-slate-100 shadow-xl shadow-slate-100 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Director Institutional Card */}
            <div className="lg:col-span-4 flex flex-col items-center">
              <div className="w-full max-w-xs rounded-2xl overflow-hidden border-2 border-sky-200 shadow-lg bg-slate-900 group">
                <div className="w-full h-64 overflow-hidden relative bg-gradient-to-br from-[#06182c] via-[#0c4a6e] to-[#0284c7] flex flex-col items-center justify-center p-6 text-center">
                  <div className="w-24 h-24 rounded-full bg-white/15 border-2 border-cyan-300/60 backdrop-blur-md flex items-center justify-center text-white text-2xl font-black tracking-wider shadow-lg group-hover:scale-105 transition-transform duration-500">
                    OA
                  </div>
                  <span className="mt-4 text-[10px] font-bold uppercase tracking-widest text-cyan-200 bg-[#06182c]/60 px-3 py-1 rounded-full border border-cyan-300/25">
                    Office of the Director
                  </span>
                </div>
                <div className="bg-[#0369a1] text-white px-4 py-3.5 text-left">
                  <p className="text-sm font-black tracking-tight leading-snug">
                    Prof. Omodele Abiodun A. Eletta
                  </p>
                  <p className="text-xs font-medium italic text-sky-100 mt-0.5">
                    Director, NACHRED
                  </p>
                </div>
              </div>
            </div>

            {/* Welcome Address Copy */}
            <div className="lg:col-span-8 space-y-5">
              <div>
                <span className="text-xs font-bold text-sky-600 uppercase tracking-widest bg-sky-50 px-3 py-1 rounded-full border border-sky-100 inline-block mb-3">
                  Director&apos;s Message
                </span>
                <h2 className="text-2xl md:text-3xl font-black text-[#0369a1] tracking-tight">
                  Welcome Address
                </h2>
              </div>

              <p className="text-sm md:text-base text-slate-600 leading-relaxed">
                Energy is essential for socio-economic development and industrial growth of any nation. No doubt, Nigeria is blessed with abundant fossil fuel reserves. However, the need for other sources of energy such as wind, water, sun and biomass is now attracting attention due to the world energy crisis of the 1970s. Among the alternative energy sources, renewable energy of which hydropower is a cardinal, requires serious consideration. In response to this, the Federal Government established the National Centre for Hydropower Research and Development (NACHRED) under the Energy Commission of Nigeria (ECN).
              </p>
            </div>
          </div>
        </Reveal>
      </section>

      {/* ============= 4. VISION / MISSION / MANDATE CARDS ============= */}
      <section className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              title: 'Our Vision',
              text: 'To be a World Class Centre for the advancement of knowledge in hydropower technology and management.',
              to: '/about/history',
              targetTab: 'history',
              icon: (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path>
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path>
                </svg>
              ),
            },
            {
              title: 'Our Mission',
              text: 'To conduct research and training that will enhance the development and application of hydropower as an important component of diverse energy sources for a stable energy sector in Nigeria.',
              to: '/about/history',
              targetTab: 'history',
              icon: (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path>
                </svg>
              ),
            },
            {
              title: 'Our Mandate',
              text: 'Train high-level manpower, identify and assess national hydropower resources, provide advisory & research facilities, and disseminate R&D findings.',
              to: '/about/history',
              targetTab: 'history',
              icon: (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path>
                </svg>
              ),
            },
          ].map((card, i) => (
            <Reveal key={card.title} delay={i * 120}>
              <Link
                to={card.to}
                onClick={() => handleNavigate(card.targetTab)}
                className="h-full bg-white rounded-3xl p-8 border border-slate-100 shadow-xl shadow-slate-100 hover:shadow-2xl hover-lift transition-all duration-300 group flex flex-col justify-start relative overflow-hidden cursor-pointer block"
              >
                <div className="absolute -top-16 -right-16 w-32 h-32 bg-sky-50 rounded-full opacity-0 group-hover:opacity-100 group-hover:scale-150 transition-all duration-700 pointer-events-none"></div>
                <div className="relative">
                  <div className="w-14 h-14 bg-sky-50 rounded-2xl flex items-center justify-center mb-6 text-[#0284c7] group-hover:bg-[#0284c7] group-hover:text-white group-hover:rotate-6 group-hover:scale-110 transition-all duration-500 shadow-sm">
                    {card.icon}
                  </div>
                  <h3 className="text-lg font-black text-slate-900 uppercase tracking-wider mb-3 group-hover:text-[#0284c7] transition-colors">
                    {card.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed font-normal">{card.text}</p>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ============= 5. BACKGROUND / HISTORICAL CONTEXT SECTION ============= */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <Reveal>
          <div className="bg-white rounded-3xl p-8 md:p-12 border border-slate-100 shadow-xl shadow-slate-100 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="w-full h-full min-h-[350px] rounded-2xl overflow-hidden shadow-inner relative group bg-slate-900">
              <img
                src={FACILITY_IMAGE}
                alt="Hydroelectric Power Plant & River Basin Research Facility"
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000 ease-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-transparent"></div>
              <div className="absolute bottom-4 left-4 right-4 p-4 rounded-xl bg-slate-900/65 backdrop-blur-md border border-white/10 text-white translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
                <p className="text-xs font-bold text-sky-400">NACHRED Building • University of Ilorin</p>
                <p className="text-[11px] text-slate-300">Kilometre 18, Ajase-Ipo Road, Ilorin, Kwara State</p>
              </div>
            </div>

            <div className="space-y-6">
              <div>
                <span className="text-xs font-bold text-sky-600 uppercase tracking-widest bg-sky-50 px-3 py-1 rounded-full border border-sky-100 inline-block mb-3 hover:scale-105 transition-transform duration-300">
                  Historical Context
                </span>
                <h3 className="text-2xl md:text-3xl font-black text-slate-900 uppercase tracking-tight">
                  Background of <span className="text-[#0284c7]">NACHRED</span>
                </h3>
              </div>

              <p className="text-sm text-slate-600 leading-relaxed">
                Established by the Federal Government in <strong>July 2008</strong> and formally commenced in <strong>December 2008</strong> at the University of Ilorin, NACHRED operates under the Energy Commission of Nigeria (ECN)—created under the supervision of then ECN Director-General Prof. Abubakar Sani Sambo with Prof. Bolaji Abdulfatai Sule appointed as pioneer Director.
              </p>

              <p className="text-sm text-slate-600 leading-relaxed">
                Following initial operations at the UNILORIN Mini Campus in August 2009 and relocation to its permanent site along Kilometre 18, Ajase-Ipo Road, Ilorin, the Centre serves as one of six specialized ECN research centres dedicated to hydropower resource assessment, equipment development, environmental research, and high-level manpower training.
              </p>

              <div className="pt-4">
                <Link
                  to="/about/history"
                  onClick={() => handleNavigate('history')}
                  className="inline-flex items-center gap-3 bg-slate-900 hover:bg-[#0284c7] text-white font-semibold px-6 py-3.5 rounded-xl text-xs uppercase tracking-wider transition-all duration-300 shadow-md cursor-pointer hover:-translate-y-1 hover:shadow-xl group"
                >
                  <span>Read Full Mandate &amp; History</span>
                  <span className="text-base group-hover:translate-x-2 transition-transform duration-300">→</span>
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* ============= 6. EXECUTIVE TEAM ============= */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <Reveal>
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h3 className="text-2xl md:text-3xl font-black text-slate-900 uppercase tracking-wider mb-3">Executive Team</h3>
            <p className="text-sm text-slate-500 leading-relaxed">
              Leadership guiding hydropower research, engineering innovation, and institutional governance at NACHRED.
            </p>
          </div>
        </Reveal>

        <div className="flex flex-wrap justify-center items-center gap-8 max-w-5xl mx-auto mb-8">
          {executiveTeam.map((member, i) => (
            <Reveal key={member.id} delay={i * 150}>
              <div
                className={`${member.sizeClass} bg-white rounded-3xl p-4 shadow-xl border-2 border-sky-300 flex flex-col justify-between group hover:shadow-2xl hover:border-sky-500 transition-all duration-500 hover:-translate-y-2`}
              >
                <div className="w-full h-60 bg-gradient-to-br from-[#06182c] via-[#0c4a6e] to-[#0284c7] rounded-2xl overflow-hidden mb-4 border border-sky-200 relative flex flex-col items-center justify-center p-6 text-center">
                  <div className="w-24 h-24 rounded-full bg-white/15 border-2 border-cyan-300/60 backdrop-blur-md flex items-center justify-center text-white text-2xl font-black tracking-wider shadow-lg group-hover:scale-110 transition-transform duration-500">
                    {member.initials}
                  </div>
                  <span className="mt-4 text-[10px] font-bold uppercase tracking-widest text-cyan-200 bg-[#06182c]/60 px-3 py-1 rounded-full border border-cyan-300/25">
                    {member.title}
                  </span>
                </div>

                <div className="mt-auto">
                  <div className="bg-[#0369a1] text-white text-center font-black text-xs sm:text-sm py-3 px-2 rounded-xl uppercase tracking-wider mb-2 shadow-inner group-hover:bg-sky-600 transition-colors duration-500">
                    {member.name}
                  </div>
                  <div className="bg-[#0c4a6e] text-sky-100 text-center font-medium text-[10px] sm:text-xs py-3 px-2 rounded-xl uppercase tracking-wide leading-relaxed whitespace-pre-line shadow-inner">
                    {member.role}
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={200}>
          <div className="text-center mt-6">
            <Link
              to="/about/management"
              onClick={() => handleNavigate('management')}
              className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-[#0284c7] hover:text-sky-700 bg-sky-50 hover:bg-sky-100/80 px-6 py-3 rounded-2xl border border-sky-200 transition-all shadow-sm cursor-pointer group hover:-translate-y-1 hover:shadow-md"
            >
              <span>Meet the Full NACHRED Team</span>
              <span className="group-hover:translate-x-2 transition-transform duration-300">→</span>
            </Link>
          </div>
        </Reveal>
      </section>

      {/* ============= 7. RECENT CONTRIBUTION & EVENTS ============= */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <Reveal>
          <div className="text-center max-w-2xl mx-auto mb-12">
            <Link
              to="/library/contributions"
              onClick={() => handleNavigate('contributions')}
              className="inline-block group"
            >
              <h3 className="text-2xl md:text-3xl font-black text-slate-900 group-hover:text-[#0284c7] transition-colors uppercase tracking-wider mb-3">
                Recent Contribution &amp; Events
              </h3>
            </Link>
            <p className="text-sm text-slate-500 leading-relaxed">
              Key workshops, hydropower installations, and national exhibitions led by the Centre.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {displayNews.map((item, idx) => {
            const matchedImage = ACTIVITY_IMAGES[idx % ACTIVITY_IMAGES.length];
            return (
              <Reveal key={idx} delay={idx * 130}>
                <div className="h-full bg-white rounded-3xl border border-slate-100 shadow-xl shadow-slate-100 hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 flex flex-col overflow-hidden group">
                  <div className="w-full h-48 overflow-hidden relative bg-slate-900">
                    <img
                      src={matchedImage}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000 ease-out"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                    <div className="absolute top-3 right-3 bg-slate-900/75 backdrop-blur-md text-white text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full group-hover:bg-sky-600 transition-colors duration-300">
                      {item.location || 'Ilorin'}
                    </div>
                  </div>

                  <div className="p-8 flex flex-col justify-between flex-grow">
                    <div>
                      <span className="text-[11px] text-sky-600 font-bold uppercase tracking-wider block mb-3">
                        {item.date}
                      </span>
                      <h4 className="font-bold text-slate-900 text-base mb-3 leading-snug group-hover:text-[#0284c7] transition-colors duration-300">
                        {item.title}
                      </h4>
                      <p className="text-sm text-slate-500 leading-relaxed mb-6 font-normal">
                        {item.desc}
                      </p>
                    </div>

                    <div className="flex items-center justify-between gap-3 pt-2 border-t border-slate-100">
                      <button
                        type="button"
                        onClick={() => setSelectedActivity({ ...item, matchedImage })}
                        className="text-xs font-bold text-slate-600 hover:text-[#0284c7] transition-colors cursor-pointer"
                      >
                        Quick View
                      </button>

                      <Link
                        to="/library/contributions"
                        onClick={() => handleNavigate('contributions')}
                        className="text-xs font-extrabold uppercase tracking-wider text-[#0284c7] hover:text-[#0369a1] inline-flex items-center gap-1 group/link"
                      >
                        <span>Contributions</span>
                        <span className="group-hover/link:translate-x-1 transition-transform">→</span>
                      </Link>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* ============= 8. OFFICIAL CONTACT CHANNELS ============= */}
      <section className="max-w-7xl mx-auto px-4 py-8">
        <Reveal>
          <div className="bg-white rounded-3xl shadow-xl shadow-slate-100 border border-slate-100 overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-2">
              <div className="relative min-h-[350px] lg:min-h-full overflow-hidden group bg-slate-900">
                <img
                  src={CONTACT_BANNER_IMAGE}
                  alt="Hydroelectric Dam & River Resource Assessment"
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-[1500ms] ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/40 to-transparent"></div>
                <div className="absolute bottom-0 left-0 p-8 text-white">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-sky-400 mb-1 block animate-pulse">
                    National Centre for Hydropower Research &amp; Development
                  </span>
                  <h3 className="text-xl font-black uppercase tracking-wide mb-1">
                    University of Ilorin
                  </h3>
                  <p className="text-xs text-slate-300">Ilorin, Kwara State, Nigeria</p>
                </div>
              </div>

              <div className="p-8 md:p-12">
                <h3 className="text-lg font-black text-slate-900 mb-6 uppercase tracking-wider">
                  Official Contact Channels
                </h3>
                <div className="space-y-4 mb-8">
                  <div className="flex items-start gap-4 p-4 rounded-2xl bg-slate-50 border border-slate-100 hover:border-sky-200 transition-colors">
                    <div className="w-10 h-10 rounded-xl bg-sky-50 text-[#0284c7] flex items-center justify-center shrink-0 font-bold">📍</div>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-slate-900">Address</p>
                      <p className="text-xs text-slate-600 mt-0.5">NACHRED Building, University of Ilorin, Ilorin, Nigeria</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4 p-4 rounded-2xl bg-slate-50 border border-slate-100 hover:border-sky-200 transition-colors">
                    <div className="w-10 h-10 rounded-xl bg-sky-50 text-[#0284c7] flex items-center justify-center shrink-0 font-bold">✉️</div>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-slate-900">Email Inquiries</p>
                      <p className="text-xs text-slate-600 mt-0.5 break-all">director.nachred@unilorin.edu.ng ; nachredilorin@gmail.com</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4 p-4 rounded-2xl bg-slate-50 border border-slate-100 hover:border-sky-200 transition-colors">
                    <div className="w-10 h-10 rounded-xl bg-sky-50 text-[#0284c7] flex items-center justify-center shrink-0 font-bold">📞</div>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-slate-900">Phone</p>
                      <p className="text-xs text-slate-600 mt-0.5">+2348035817674</p>
                    </div>
                  </div>
                </div>
                <Link
                  to="/contact"
                  onClick={() => handleNavigate('contact')}
                  className="block w-full text-center bg-[#0284c7] hover:bg-sky-700 text-white font-semibold py-4 rounded-xl text-xs uppercase tracking-wider transition-all duration-300 shadow-lg shadow-sky-900/20 hover:-translate-y-0.5 cursor-pointer"
                >
                  Get In Touch With Us →
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* ============= 9. OUR TRUSTED PARTNERS (CONTAINED WHITE CARD MARQUEE) ============= */}
      <section className="py-20 px-4">
        <Reveal>
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h3 className="text-2xl md:text-3xl font-black text-slate-900 uppercase tracking-wider mb-3">
              Our Trusted Partners
            </h3>
            <p className="text-sm text-slate-500">
              Collaborating with leading institutions to accelerate sustainable energy solutions.
            </p>
          </div>

          <div className="relative max-w-5xl mx-auto bg-white rounded-3xl shadow-xl shadow-slate-200/60 border border-slate-100 py-10 overflow-hidden">
            {/* Soft left & right edge fade masks */}
            <div className="absolute top-0 left-0 w-16 sm:w-24 h-full bg-gradient-to-r from-white via-white/80 to-transparent z-10 pointer-events-none"></div>
            <div className="absolute top-0 right-0 w-16 sm:w-24 h-full bg-gradient-to-l from-white via-white/80 to-transparent z-10 pointer-events-none"></div>

            <div className="flex w-max animate-marquee gap-6 px-6">
              {[...partners, ...partners].map((partner, idx) => (
                <div
                  key={idx}
                  className="w-56 bg-slate-50/80 hover:bg-white border border-slate-100 hover:border-sky-300 rounded-2xl p-7 flex flex-col items-center text-center shrink-0 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-sky-900/5 group"
                >
                  <div className="w-20 h-20 rounded-2xl bg-white border border-slate-100 shadow-sm flex items-center justify-center mb-4 p-3 group-hover:scale-105 group-hover:border-sky-200 transition-all duration-300">
                    <span className="text-sm font-black tracking-wider text-[#0284c7]">
                      {partner.badge}
                    </span>
                  </div>
                  <h4 className="text-sm font-black text-slate-900 uppercase tracking-wide group-hover:text-[#0284c7] transition-colors">
                    {partner.name}
                  </h4>
                  <p className="text-xs text-slate-500 mt-1 leading-snug">
                    {partner.subtitle}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}