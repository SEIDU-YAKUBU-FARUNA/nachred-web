// src/pages/Home.jsx
import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';

// 1. HERO IMAGES
const HERO_IMAGES = [
  { src: '/images/hero-1.jpg', label: 'Hydropower Image 1' },
  { src: '/images/hero-2.jpg', label: 'Hydropower Image 2' },
  { src: '/images/hero-3.jpg', label: 'Hydropower Image 3' },
  { src: '/images/hero-4.jpg', label: 'Hydropower Image 4' },
  { src: '/images/hero-5.jpg', label: 'Hydropower Image 5' },
];

// 2. OTHER SECTION IMAGES
const WELCOME_IMAGE = '/images/welcome.jpg';
const BACKGROUND_IMAGE = '/images/background.jpg';
const CONTACT_BANNER_IMAGE = '/images/contact-banner.jpg';

// Contribution page actual images mapped to home cards
const ACTIVITY_IMAGES = [
  '/images/researchers1-group.jpg', // 2-Day Workshop on Small Hydropower
  '/images/unilorin-shp.jpg',       // 5 kW Cross-Flow System
  '/images/hon-minister1.jpg',       // Tech & Innovation Expo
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

export default function Home({ setTab, news }) {
  const [currentHeroImage, setCurrentHeroImage] = useState(0);
  const [selectedActivity, setSelectedActivity] = useState(null);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentHeroImage((prev) => (prev + 1) % HERO_IMAGES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const activities = [
    {
      title: 'Two-Day Workshop on the Indigenisation of Hydropower Technology',
      date: '23rd – 24th Nov, 2021',
      location: 'UNILORIN Auditorium',
      desc: 'A Two-Day Workshop And Exhibition On Small Hydropower Development For Off-Grid Electrification: An Indigenization Approach was organized at the University Of Ilorin Auditorium.',
    },
    {
      title: 'Development of a 5kW Small Hydropower Plant',
      date: 'University of Ilorin Dam',
      location: 'Ilorin, Kwara State',
      desc: 'A small hydropower plant was developed with all the intake structures, the power house and the tailrace at the University of Ilorin.',
    },
    {
      title: 'Annual Technology & Innovation Expo (2018 – 2024)',
      date: '2018 – 2024',
      location: 'National Exhibition',
      desc: 'Annual participation of the Technology and Innovation Expo (2018 – 2024); organized by the Federal Ministry of Innovation, Science and Technology, Nigeria.',
    },
  ];

  const displayNews = news && news.length > 0 ? news : activities;

  // 3. EXECUTIVE TEAM DATA
  const executiveTeam = [
    {
      id: 'director',
      name: 'DR. KINGSLEY TOCHUKWU UDEH (SAN)',
      title: 'MINISTER OF INNOVATION, SCIENCE AND TECHNOLOGY',
      subtitle: 'FEDERAL REPUBLIC OF NIGERIA',
      image: '/images/team-1.jpg',
      sizeClass: 'w-full max-w-lg md:scale-105 z-10',
      titleClass: 'bg-[#0052A3] text-white',
      nameClass: 'bg-[#0066CC] text-white',
    },
    {
      id: 'ag-director',
      name: 'DR. MUSTAPHA ABDULLAHI',
      title: 'DIRECTOR GENERAL / CHIEF EXECUTIVE OFFICER, FNSE, CEng, MIMechE',
      subtitle: 'ENERGY COMMISSION OF NIGERIA',
      image: '/images/team-2.jpg',
      sizeClass: 'w-full max-w-sm',
      titleClass: 'bg-[#0052A3] text-white',
      nameClass: 'bg-[#0066CC] text-white',
    },
  ];

  // ALL TRUSTED PARTNERS WITH LOGOS & LINKS
  const partners = [
    { name: 'ECN', subtitle: 'Energy Commission of Nigeria', badge: 'ECN', logo: '/images/ecn-logo.png', url: 'https://energy.gov.ng/' },
    { name: 'UNILORIN', subtitle: 'University of Ilorin', badge: 'UI', logo: '/images/University-of-Ilorin-logo-icon.png', url: 'https://www.unilorin.edu.ng/' },
    { name: 'NCAM', subtitle: 'Agric Mechanization Centre', badge: 'NCAM', logo: '/images/NCAM.png', url: 'https://ncam.gov.ng/' },
    { name: 'LNRBDA', subtitle: 'Lower Niger Basin Authority', badge: 'LNRBDA', logo: '/images/LNRBDA.png', url: 'http://www.lnrbda.gov.ng/' },
    { name: 'N-HYPPADEC', subtitle: 'Hydro Power Areas Dev. Comm.', badge: 'HYP', logo: '/images/HYPPADEC.png', url: 'https://www.nhyppadec.gov.ng/' },
    { name: 'UNIDO', subtitle: 'UN Industrial Dev. Org.', badge: 'UNIDO', logo: '/images/UNIDO.png', url: 'https://www.unido.org/sub-sites/unido-worldwide/africa/offices/nigeria' },
    { name: 'NCEE', subtitle: 'Centre for Energy & Environment', badge: 'NCEE', logo: '/images/ncee-logo.png', url: 'https://ncee.org.ng/' },
    { name: 'SERC', subtitle: 'Sokoto Energy Research Centre', badge: 'SERC', logo: '/images/serc.png', url: 'https://serc.energy.gov.ng/pages/about/about-serc.html' },
    { name: 'NCEEC', subtitle: 'Energy Efficiency & Conservation', badge: 'NCEEC', logo: '/images/NCEEC.png', url: 'https://nceec-gov-ng.webflow.io/' },
    { name: 'NCERD', subtitle: 'Energy Research & Dev. (UNN)', badge: 'NCERD', logo: '/images/NCERD.png', url: 'https://energyresearch.unn.edu.ng/' },
    { name: 'NCPRD', subtitle: 'Petroleum Research & Dev. (ATBU)', badge: 'NCPRD', logo: '/images/logo-atbu.png', url: 'https://atbu.edu.ng/directorates-and-centers/' },
    { name: 'NHPA', subtitle: 'Nigeria Hydropower Assoc.', badge: 'NHPA', logo: null, url: 'https://nhpa.org.ng/' },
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
      <div className="bg-slate-50 min-h-screen w-full max-w-full text-slate-800 font-sans selection:bg-[#0066CC] selection:text-white py-16 px-4 overflow-x-clip">
        <div className="max-w-4xl mx-auto animate-[fadeInUp_0.5s_ease-out]">
          <button
            type="button"
            onClick={() => setSelectedActivity(null)}
            className="mb-8 text-xs font-bold text-[#0066CC] uppercase tracking-wider flex items-center gap-2 hover:text-[#0052A3] transition cursor-pointer hover:-translate-x-1 duration-300"
          >
            ← Back to Home
          </button>

          <div className="bg-white rounded-3xl p-8 md:p-12 border border-blue-100/80 shadow-xl">
            <span className="text-xs font-bold text-[#0066CC] uppercase tracking-wider block mb-2">
              {selectedActivity.date} • {selectedActivity.location || 'University of Ilorin'}
            </span>
            <h1 className="text-3xl font-black text-slate-900 mb-6">
              {selectedActivity.title}
            </h1>

            <div className="w-full h-80 md:h-96 rounded-2xl overflow-hidden mb-8 shadow-inner relative bg-[#06182c] group">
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
              className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#0066CC] hover:text-[#0052A3]"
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
    <div className="bg-slate-50 min-h-screen w-full max-w-full text-slate-800 font-sans selection:bg-[#0066CC] selection:text-white overflow-x-clip">
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 45s linear infinite;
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
          0%, 100% { opacity: 0.35; transform: scale(1); }
          50% { opacity: 0.7; transform: scale(1.08); }
        }
        @keyframes bounceIn {
          0% { opacity: 0; transform: scale(0.88); }
          60% { opacity: 1; transform: scale(1.03); }
          100% { opacity: 1; transform: scale(1); }
        }
        @keyframes ripple {
          0% { box-shadow: 0 0 0 0 rgba(0, 102, 204, 0.45); }
          70% { box-shadow: 0 0 0 18px rgba(0, 102, 204, 0); }
          100% { box-shadow: 0 0 0 0 rgba(0, 102, 204, 0); }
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
          box-shadow: 0 20px 40px -18px rgba(0, 102, 204, 0.35);
        }
      `}</style>

      {/* ============= 1. HERO BANNER ============= */}
      <section className="relative text-white py-32 px-4 text-center overflow-hidden bg-[#06182c]">
        {HERO_IMAGES.map((slide, index) => (
          <div
            key={slide.src}
            className={`absolute inset-0 bg-cover bg-center z-0 transition-opacity duration-[1800ms] ease-in-out ${
              index === currentHeroImage ? 'opacity-100' : 'opacity-0'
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

        <div
          className="absolute inset-0 z-10 pointer-events-none"
          style={{
            backgroundImage:
              'linear-gradient(to bottom, rgba(6, 24, 44, 0.4) 0%, rgba(6, 24, 44, 0) 40%, rgba(6, 24, 44, 0) 60%, rgba(6, 24, 44, 0.5) 100%)',
          }}
        />

        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-[#0066CC]/10 rounded-full blur-3xl z-10 pointer-events-none animate-pulse-glow"></div>
        <div className="absolute bottom-10 right-10 w-72 h-72 bg-sky-300/10 rounded-full blur-3xl z-10 pointer-events-none animate-float-slow"></div>
        <div className="absolute top-20 left-10 w-56 h-56 bg-[#0066CC]/10 rounded-full blur-3xl z-10 pointer-events-none animate-float"></div>

        <div
          className="max-w-4xl mx-auto relative z-20"
          style={{
            transform: `translateY(${scrollY * 0.18}px)`,
            opacity: Math.max(0, 1 - scrollY / 650),
          }}
        >
          <p className="text-sky-200 font-bold uppercase tracking-widest text-xs mb-4 drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)] animate-[fadeInUp_0.8s_ease-out_0.1s_both]">
            Welcome To NACHRED
          </p>

          <h1 className="text-3xl md:text-5xl lg:text-6xl font-black mb-6 tracking-tight leading-[1.15] text-white drop-shadow-[0_4px_18px_rgba(0,0,0,0.9)] animate-[fadeInUp_0.9s_ease-out_0.25s_both]">
            Hydropower Resources &amp;{' '}
            <span className="text-[#3b82f6] drop-shadow-[0_4px_18px_rgba(0,0,0,0.95)]">
              Technology Development
            </span>
          </h1>

          <p className="text-base md:text-lg text-white mb-10 font-medium max-w-2xl mx-auto leading-relaxed drop-shadow-[0_2px_14px_rgba(0,0,0,0.9)] animate-[fadeInUp_1s_ease-out_0.4s_both]">
            A world-class Centre for the advancement of knowledge in hydropower technology and management under the Energy Commission of Nigeria at the University of Ilorin.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 animate-[fadeInUp_1.1s_ease-out_0.55s_both]">
            <Link
              to="/about/history"
              onClick={() => handleNavigate('history')}
              className="bg-[#0066CC]/90 hover:bg-[#0052A3] text-white font-semibold px-8 py-4 rounded-xl text-xs uppercase tracking-wider transition-all duration-300 shadow-lg shadow-[#06182c]/40 hover:-translate-y-1 hover:shadow-[#0066CC]/45 active:translate-y-0 cursor-pointer hover:scale-105 animate-ripple inline-flex items-center justify-center border border-sky-200/35"
            >
              Our Mandate
            </Link>
            <Link
              to="/library/projects"
              onClick={() => handleNavigate('projects')}
              className="bg-[#06182c]/70 hover:bg-[#06182c]/90 text-white border border-sky-200/35 font-semibold px-8 py-4 rounded-xl text-xs uppercase tracking-wider backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-sky-200 hover:text-sky-200 cursor-pointer group inline-flex items-center gap-2 justify-center"
            >
              <span>Research Project</span>
              <span className="inline-block group-hover:translate-x-1.5 transition-transform duration-300">→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* ============= 2. FLOATING METRICS BAR ============= */}
      <section className="max-w-7xl mx-auto px-4 -mt-8 relative z-20 mb-12">
        <Reveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 bg-[#06182c]/95 border border-[#0066CC]/40 p-4 rounded-3xl shadow-2xl backdrop-blur-xl text-white">
            {metrics.map((metric) => (
              <div
                key={metric.label}
                className="flex items-center gap-4 p-4 rounded-2xl bg-[#0052A3]/25 border border-[#0066CC]/30 hover:bg-[#0066CC]/30 hover:border-sky-300/50 hover:-translate-y-1 transition-all duration-300 group"
              >
                <div className="w-10 h-10 rounded-xl bg-[#0066CC]/25 border border-sky-300/30 flex items-center justify-center text-sky-300 shrink-0 group-hover:scale-110 group-hover:rotate-6 transition-transform duration-300">
                  {metric.icon}
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-widest text-sky-200/75 font-semibold">{metric.label}</p>
                  <p className="text-xs md:text-sm font-bold text-white">{metric.value}</p>
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      {/* ============= 3. DIRECTOR'S WELCOME ADDRESS ============= */}
      <section className="max-w-7xl mx-auto px-4 py-8">
        <Reveal>
          <div className="bg-white rounded-3xl p-8 md:p-12 border border-blue-100/80 shadow-xl shadow-blue-950/5 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-4 flex flex-col items-center w-full">
              <div className="w-full max-w-xs rounded-2xl overflow-hidden border-2 border-[#0066CC]/40 shadow-lg group">
                <img
                  src={WELCOME_IMAGE}
                  alt="Director's Welcome"
                  className="w-full h-64 object-cover object-top group-hover:scale-105 transition-transform duration-500"
                />
                <div className="bg-[#0066CC] text-white px-4 py-3.5 text-left">
                  <p className="text-sm font-black tracking-tight leading-snug">
                    Prof. Omodele Abiodun A. Eletta
                  </p>
                  <p className="text-xs font-medium italic text-sky-100 mt-0.5">
                    Director, NACHRED
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-8 space-y-5">
              <div>
                <span className="text-[10px] font-black text-[#0066CC] uppercase tracking-widest bg-[#e0f2fe] px-3 py-1.5 rounded-full inline-block mb-3">
                  DIRECTOR'S MESSAGE
                </span>
                <h2 className="text-3xl md:text-4xl font-black text-[#0052A3] tracking-tight">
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

      {/* ============= 4. VISION / MISSION / MANDATE ============= */}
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
                className="h-full bg-white rounded-3xl p-8 border border-blue-100/80 shadow-xl shadow-blue-950/5 hover:shadow-2xl hover-lift transition-all duration-300 group flex flex-col justify-start relative overflow-hidden cursor-pointer block"
              >
                <div className="absolute -top-16 -right-16 w-32 h-32 bg-blue-50 rounded-full opacity-0 group-hover:opacity-100 group-hover:scale-150 transition-all duration-700 pointer-events-none"></div>
                <div className="relative">
                  <div className="w-14 h-14 bg-blue-50 rounded-2xl flex items-center justify-center mb-6 text-[#0066CC] group-hover:bg-[#0066CC] group-hover:text-white group-hover:rotate-6 group-hover:scale-110 transition-all duration-500 shadow-sm">
                    {card.icon}
                  </div>
                  <h3 className="text-lg font-black text-slate-900 uppercase tracking-wider mb-3 group-hover:text-[#0066CC] transition-colors">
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
          <div className="bg-white rounded-3xl p-8 md:p-12 border border-blue-100/80 shadow-xl shadow-blue-950/5 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="w-full h-full min-h-[350px] rounded-2xl overflow-hidden shadow-inner relative group bg-[#06182c]">
              <img
                src={BACKGROUND_IMAGE}
                alt="NACHRED Background"
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000 ease-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#06182c]/85 via-transparent to-transparent"></div>
              <div className="absolute bottom-4 left-4 right-4 p-4 rounded-xl bg-[#06182c]/75 backdrop-blur-md border border-sky-300/20 text-white translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
                <p className="text-xs font-bold text-sky-300">NACHRED Building • University of Ilorin</p>
                <p className="text-[11px] text-slate-200">Kilometre 18, Ajase-Ipo Road, Ilorin, Kwara State</p>
              </div>
            </div>

            <div className="space-y-6">
              <div>
                <span className="text-xs font-bold text-[#0066CC] uppercase tracking-widest bg-blue-50 px-3 py-1 rounded-full border border-blue-100 inline-block mb-3 hover:scale-105 transition-transform duration-300">
                  Historical Context
                </span>
                <h3 className="text-2xl md:text-3xl font-black text-slate-900 uppercase tracking-tight">
                  Background and Establishment of <span className="text-[#0066CC]">NACHRED</span>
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
                  className="inline-flex items-center gap-3 bg-[#06182c] hover:bg-[#0066CC] text-white font-semibold px-6 py-3.5 rounded-xl text-xs uppercase tracking-wider transition-all duration-300 shadow-md cursor-pointer hover:-translate-y-1 hover:shadow-xl group"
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
            <h3 className="text-2xl md:text-3xl font-black text-slate-900 uppercase tracking-wider mb-3">Institutional Leadership and Oversight</h3>
          </div>
        </Reveal>

        <div className="flex flex-wrap justify-center items-center gap-8 max-w-5xl mx-auto mb-12">
          {executiveTeam.map((member, i) => (
            <Reveal key={member.id} delay={i * 150}>
              <div
                className={`${member.sizeClass} bg-white rounded-3xl p-3 sm:p-4 shadow-xl border-2 border-[#0066CC]/45 flex flex-col justify-between group hover:shadow-2xl hover:border-[#0066CC] transition-all duration-500`}
              >
                <div className="w-full h-[340px] sm:h-[400px] rounded-2xl overflow-hidden mb-4 border border-blue-100 relative bg-slate-50">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700"
                  />
                </div>

                <div className={`${member.nameClass} text-center font-black text-xs sm:text-sm py-3.5 px-4 rounded-xl uppercase tracking-wide mb-2 shadow-sm`}>
                  {member.name}
                </div>

                <div className={`${member.titleClass} text-center font-bold text-[10px] sm:text-xs py-3 px-4 rounded-xl uppercase tracking-wide leading-relaxed shadow-sm`}>
                  {member.title}
                  <br />
                  <span className="font-medium text-sky-100">{member.subtitle}</span>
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
              className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-wider text-[#0066CC] hover:text-white bg-blue-50 hover:bg-[#0066CC] px-8 py-3.5 rounded-full border-2 border-[#0066CC] transition-all shadow-sm cursor-pointer group hover:-translate-y-1 hover:shadow-lg"
            >
              <span>MEET THE NACHRED MANAGEMENT TEAM</span>
              <span className="group-hover:translate-x-1.5 transition-transform duration-300">→</span>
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
              <h3 className="text-2xl md:text-3xl font-black text-slate-900 group-hover:text-[#0066CC] transition-colors uppercase tracking-wider mb-3">
                Activities, Events &amp; Milestones
              </h3>
            </Link>
            <p className="text-sm text-slate-500 leading-relaxed">
              Highlights of NACHRED&apos;s research activities, technological developments, capacity-building programmes, collaborations and contributions to hydropower development in Nigeria.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {displayNews.map((item, idx) => {
            const matchedImage = ACTIVITY_IMAGES[idx % ACTIVITY_IMAGES.length];
            return (
              <Reveal key={idx} delay={idx * 130}>
                <div className="h-full bg-white rounded-3xl border border-blue-100/80 shadow-xl shadow-blue-950/5 hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 flex flex-col overflow-hidden group">
                  <div className="w-full h-48 overflow-hidden relative bg-[#06182c]">
                    <img
                      src={matchedImage}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000 ease-out"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#06182c]/65 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                    <div className="absolute top-3 right-3 bg-[#06182c]/80 backdrop-blur-md text-white text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full group-hover:bg-[#0066CC] transition-colors duration-300">
                      {item.location || 'Ilorin'}
                    </div>
                  </div>

                  <div className="p-8 flex flex-col justify-between flex-grow">
                    <div>
                      <span className="text-[11px] text-[#0066CC] font-bold uppercase tracking-wider block mb-3">
                        {item.date}
                      </span>
                      <h4 className="font-bold text-slate-900 text-base mb-3 leading-snug group-hover:text-[#0066CC] transition-colors duration-300">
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
                        className="text-xs font-bold text-slate-600 hover:text-[#0066CC] transition-colors cursor-pointer"
                      >
                        Quick View
                      </button>

                      <Link
                        to="/library/contributions"
                        onClick={() => handleNavigate('contributions')}
                        className="text-xs font-extrabold uppercase tracking-wider text-[#0066CC] hover:text-[#0052A3] inline-flex items-center gap-1 group/link"
                      >
                        <span>Other Events and Milestones</span>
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
          <div className="bg-white rounded-3xl shadow-xl shadow-blue-950/5 border border-blue-100/80 overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-2">
              <div className="relative min-h-[350px] lg:min-h-full overflow-hidden group bg-[#06182c]">
                <img
                  src={CONTACT_BANNER_IMAGE}
                  alt="Contact Banner"
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-[1500ms] ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#06182c]/60 via-[#06182c]/20 to-transparent"></div>
                <div className="absolute bottom-0 left-0 p-8 text-white">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-sky-300 mb-1 block animate-pulse">
                    National Centre for Hydropower Research &amp; Development
                  </span>
                  <h3 className="text-xl font-black uppercase tracking-wide mb-1">
                    University of Ilorin
                  </h3>
                  <p className="text-xs text-sky-100/85">Ilorin, Kwara State, Nigeria</p>
                </div>
              </div>

              <div className="p-8 md:p-12">
                <h3 className="text-lg font-black text-slate-900 mb-6 uppercase tracking-wider">
                  Official Contact Channels
                </h3>
                <div className="space-y-4 mb-8">
                  <div className="flex items-start gap-4 p-4 rounded-2xl bg-slate-50 border border-slate-100 hover:border-[#0066CC]/35 transition-colors">
                    <div className="w-10 h-10 rounded-xl bg-blue-50 text-[#0066CC] flex items-center justify-center shrink-0 font-bold">📍</div>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-slate-900">Address</p>
                      <p className="text-xs text-slate-600 mt-0.5">NACHRED Building, University of Ilorin, Ilorin, Nigeria</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4 p-4 rounded-2xl bg-slate-50 border border-slate-100 hover:border-[#0066CC]/35 transition-colors">
                    <div className="w-10 h-10 rounded-xl bg-blue-50 text-[#0066CC] flex items-center justify-center shrink-0 font-bold">✉️</div>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-slate-900">Email Inquiries</p>
                      <p className="text-xs text-slate-600 mt-0.5 break-all">director.nachred@unilorin.edu.ng</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4 p-4 rounded-2xl bg-slate-50 border border-slate-100 hover:border-[#0066CC]/35 transition-colors">
                    <div className="w-10 h-10 rounded-xl bg-blue-50 text-[#0066CC] flex items-center justify-center shrink-0 font-bold">📞</div>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-slate-900">Phone</p>
                      <p className="text-xs text-slate-600 mt-0.5">+2348035817674</p>
                    </div>
                  </div>
                </div>
                <Link
                  to="/contact"
                  onClick={() => handleNavigate('contact')}
                  className="block w-full text-center bg-[#0066CC] hover:bg-[#0052A3] text-white font-semibold py-4 rounded-xl text-xs uppercase tracking-wider transition-all duration-300 shadow-lg shadow-[#0066CC]/25 hover:-translate-y-0.5 cursor-pointer"
                >
                  Get In Touch With Us →
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* ============= 9. OUR TRUSTED PARTNERS (ALL LOGOS IN MARQUEE WITH LINKS) ============= */}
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

          <div className="relative max-w-6xl mx-auto bg-white rounded-3xl shadow-xl shadow-blue-950/5 border border-blue-100/80 py-10 overflow-hidden">
            <div className="absolute top-0 left-0 w-16 sm:w-24 h-full bg-gradient-to-r from-white via-white/80 to-transparent z-10 pointer-events-none"></div>
            <div className="absolute top-0 right-0 w-16 sm:w-24 h-full bg-gradient-to-l from-white via-white/80 to-transparent z-10 pointer-events-none"></div>

            <div className="flex w-max animate-marquee gap-6 px-6">
              {[...partners, ...partners].map((partner, idx) => (
                <a
                  key={idx}
                  href={partner.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-52 bg-slate-50/80 hover:bg-white border border-slate-100 hover:border-[#0066CC]/50 rounded-2xl p-6 flex flex-col items-center text-center shrink-0 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-[#0066CC]/10 group cursor-pointer"
                >
                  <div className="w-20 h-20 rounded-2xl bg-white border border-blue-100 shadow-sm flex items-center justify-center mb-4 p-3 group-hover:scale-105 group-hover:border-[#0066CC]/40 transition-all duration-300 overflow-hidden">
                    {partner.logo ? (
                      <img
                        src={partner.logo}
                        alt={partner.name}
                        className="w-full h-full object-contain"
                      />
                    ) : (
                      <span className="text-sm font-black tracking-wider text-[#0066CC]">
                        {partner.badge}
                      </span>
                    )}
                  </div>
                  <h4 className="text-xs sm:text-sm font-black text-slate-900 uppercase tracking-wide group-hover:text-[#0066CC] transition-colors">
                    {partner.name}
                  </h4>
                  <p className="text-[11px] text-slate-500 mt-1 leading-snug">
                    {partner.subtitle}
                  </p>
                </a>
              ))}
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}