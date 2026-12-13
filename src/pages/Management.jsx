// src/pages/Management.jsx
import React, { useState, useEffect, useRef } from 'react';
import { X } from 'lucide-react';

// 1. HERO IMAGE
const MANAGEMENT_HERO_IMAGE = '/images/hero-4.jpg';

// 2. GROUP PICTURES
const GROUP_PICTURES = [
  { title: 'Researchers & Unit Heads', image: '/images/researchers-group.jpg' },
  { title: 'NACHRED Technical Staff', image: '/images/technical-group.jpg' },
  { title: 'NACHRED Admin Staff', image: '/images/admin-group.jpg' },
  { title: 'NACHRED Management Group', image: '/images/management-group.jpg' },
  { title: 'All NACHRED Staff', image: '/images/all-staff-group.jpg' },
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

const Management = () => {
  const [scrollY, setScrollY] = useState(0);
  const [zoomedImage, setZoomedImage] = useState(null);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // 1. Top Executive Team
  const executiveTeam = [
    {
      name: 'DR. KINGSLEY TOCHUKWU UDEH SAN',
      role: 'Minister of Innovation, Science and Technology',
      subtitle: 'Federal Republic of Nigeria',
      image: '/images/team-1.jpg',
      isLarge: true,
    },
    {
      name: 'DR. MUSTAPHA ABDULLAHI',
      role: 'Director General / Chief Executive Officer',
      subtitle: 'Energy Commission of Nigeria',
      image: '/images/team-2.jpg',
      isLarge: false,
    },
  ];

  // 2. NACHRED Staff Directory
  const nachredStaffTop = {
    name: 'Prof. Omodele Abiodun A. Eletta',
    role: 'Director',
    subtitle: 'National Centre for Hydropower Research & Development',
    image: '/images/staff-1.jpg',
  };

  const nachredStaffGrid = [
    { name: 'Qosum Tokunbo JIMOH', role: 'Head of General Services', image: '/images/staff-2.jpg' },
    { name: 'ZUBAIR SULEIMAN KAYODE', role: 'Finance Officer / Finance and Accounts', image: '/images/staff-3.jpg' },
    { name: 'Engr. Dr LADOKUN, Laniyi L', role: 'Deputy Director/Head of Research and Training', image: '/images/staff-4.jpg' },
    { name: 'Abdulrasaq Apalando MOHAMMED', role: 'Deputy Director and Head of Administration (Human Resources)', image: '/images/staff-5.jpg' },
     { name: 'Engr. Dr. Balogun Abass', role: 'Head of Procurement', image: '/images/staff-6.jpg' },
  ];

  return (
    <div className="font-sans bg-white text-slate-800 selection:bg-[#3B7BF6] selection:text-white pb-24 overflow-x-clip relative">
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
          transform: translateY(-5px);
          box-shadow: 0 20px 40px -18px rgba(37, 99, 235, 0.3);
        }
      `}</style>

      {/* ============= 1. SUB-HERO BANNER ============= */}
      <section className="relative text-white py-20 px-4 text-center overflow-hidden bg-[#0B1120]">
        <div
          className="absolute inset-0 bg-cover bg-center z-0"
          style={{
            backgroundImage: `url("${MANAGEMENT_HERO_IMAGE}")`,
            transform: `scale(1.06) translateY(${scrollY * 0.08}px)`,
            transition: 'transform 0.2s ease-out',
          }}
        />

        {/* DARK SLATE / MIDNIGHT GRADIENT OVERLAY */}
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
            Meet The Team Driving NACHRED Forward
          </p>

          <h1 className="text-3xl md:text-4xl lg:text-5xl font-black mb-3 tracking-tight leading-[1.15] text-white drop-shadow-[0_3px_14px_rgba(0,0,0,0.75)] animate-[fadeInUp_0.9s_ease-out_0.25s_both]">
            Management &amp;{' '}
            <span className="text-[#4B89FF] drop-shadow-[0_3px_14px_rgba(0,0,0,0.85)]">Staff</span>
          </h1>

          <p className="text-sm md:text-base text-slate-200 max-w-2xl mx-auto leading-relaxed font-medium drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)] animate-[fadeInUp_1s_ease-out_0.4s_both]">
            Dedicated researchers, engineers, administrators, and support personnel advancing hydropower research and manpower development at the University of Ilorin.
          </p>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-6 pt-14 relative z-20">
        {/* --- SECTION 1: EXECUTIVE TEAM --- */}
        <section className="mb-20">
          <Reveal>
            <div className="text-center mb-10">
              <h2 className="text-2xl md:text-3xl font-black text-slate-900 mb-2 uppercase tracking-wider">
                Executive Team
              </h2>
              <p className="text-sm text-slate-500 max-w-2xl mx-auto">
                Apex national and leadership authority guiding the overarching strategic vision of ECN and NACHRED. Click on any image to zoom.
              </p>
            </div>
          </Reveal>

          <div className="flex flex-col md:flex-row justify-center items-center md:items-start gap-6 md:gap-8 max-w-4xl mx-auto">
            {executiveTeam.map((exec, index) => (
              <Reveal key={index} delay={index * 140} className="w-full flex justify-center">
                <div
                  className={`bg-white rounded-3xl p-3 border-2 shadow-xl w-full relative group hover-lift transition-all duration-300 cursor-pointer ${
                    exec.isLarge ? 'border-[#0066CC]/40 max-w-md z-10' : 'border-[#0066CC]/20 max-w-[320px] md:mt-12'
                  }`}
                  onClick={() => setZoomedImage(exec.image)}
                >
                  <div
                    className={`w-full bg-slate-100 rounded-2xl overflow-hidden mb-4 relative ${
                      exec.isLarge ? 'h-80' : 'h-64'
                    }`}
                  >
                    <img
                      src={exec.image}
                      alt={exec.name}
                      className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>

                  <div className="bg-[#0052A3] text-white text-center font-black text-xs sm:text-sm py-3.5 px-4 rounded-xl uppercase tracking-wide mb-2 shadow-sm">
                    {exec.name}
                  </div>

                  <div className="bg-[#0066CC] text-white text-center font-bold text-[10px] sm:text-xs py-3 px-4 rounded-xl uppercase tracking-wide leading-relaxed shadow-sm">
                    {exec.role}
                    <br />
                    <span className="font-medium text-blue-100">{exec.subtitle}</span>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* --- SECTION 2: NACHRED TEAM --- */}
        <section className="mb-20">
          <Reveal>
            <div className="text-center mb-10">
              <h2 className="text-2xl md:text-3xl font-black text-slate-900 mb-2 uppercase tracking-wider">
                MANAGEMENT TEAM
              </h2>
              <p className="text-sm text-slate-500 max-w-2xl mx-auto">
                Heads of units, secretaries, and officers driving NACHRED&apos;s day-to-day operations and research. Click on any image to zoom.
              </p>
            </div>
          </Reveal>

          {/* Top Central Leader */}
          <div className="flex justify-center mb-12">
            <Reveal>
              <div
                className="bg-white rounded-3xl p-3 border-2 border-[#0066CC]/40 shadow-xl max-w-sm w-full group hover:-translate-y-1 transition-transform duration-300 cursor-pointer"
                onClick={() => setZoomedImage(nachredStaffTop.image)}
              >
                <div className="w-full h-72 bg-slate-100 rounded-2xl overflow-hidden mb-4 relative">
                  <img
                    src={nachredStaffTop.image}
                    alt={nachredStaffTop.name}
                    className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="bg-[#0066CC] text-white text-center font-black text-xs sm:text-sm py-3.5 px-4 rounded-xl uppercase tracking-wide mb-2 shadow-sm">
                  {nachredStaffTop.name}
                </div>
                <div className="bg-[#0052A3] text-white text-center font-bold text-[10px] sm:text-xs py-3 px-4 rounded-xl uppercase tracking-wide leading-relaxed shadow-sm">
                  {nachredStaffTop.role}
                  <br />
                  <span className="font-medium text-blue-100">{nachredStaffTop.subtitle}</span>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Grid of other staff */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {nachredStaffGrid.map((staff, index) => (
              <Reveal key={index} delay={index * 100}>
                <div
                  className="bg-white rounded-2xl p-3 border border-blue-100 shadow-md hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group h-full flex flex-col cursor-pointer"
                  onClick={() => setZoomedImage(staff.image)}
                >
                  <div className="w-full h-52 bg-slate-100 rounded-xl overflow-hidden mb-4 relative">
                    <img
                      src={staff.image}
                      alt={staff.name}
                      className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="bg-[#0066CC] text-white text-center font-black text-[10px] py-2.5 px-2 rounded-lg uppercase tracking-wide mb-2 mt-auto">
                    {staff.name}
                  </div>
                  <div className="bg-[#0052A3] text-white text-center font-bold text-[9px] py-2 px-2 rounded-lg uppercase tracking-wide leading-tight">
                    {staff.role}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* --- SECTION 3: STAFF GALLERY & GROUP PICTURES --- */}
        <section className="mb-20">
          <Reveal>
            <div className="text-center mb-10">
              <h2 className="text-2xl md:text-3xl font-black text-slate-900 mb-2 uppercase tracking-wider">
                NACHRED Group Pictures
              </h2>
              <p className="text-sm text-slate-500 max-w-2xl mx-auto">
                Group photographs of our dedicated researchers, technical staff, administrative team, and management. Click on any image to zoom.
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {GROUP_PICTURES.map((group, index) => (
              <Reveal key={index} delay={index * 100} className={index === 4 ? 'md:col-span-2' : ''}>
                <div
                  className="bg-white rounded-2xl p-4 border border-blue-100 shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group flex flex-col h-full cursor-pointer"
                  onClick={() => setZoomedImage(group.image)}
                >
                  <div className="w-full aspect-[4/3] bg-slate-200 rounded-xl overflow-hidden mb-5 relative flex items-center justify-center">
                    <img
                      src={group.image}
                      alt={group.title}
                      className="w-full h-full object-contain group-hover:scale-[1.02] transition-transform duration-500"
                    />
                  </div>
                  <div className="bg-[#0066CC] text-white text-center font-black text-sm sm:text-base py-3.5 px-6 rounded-xl uppercase tracking-wide mt-auto shadow-sm group-hover:bg-[#0052A3] transition-colors">
                    {group.title}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </section>
      </div>

      {/* --- ZOOM MODAL --- */}
      {zoomedImage && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-900/90 backdrop-blur-md p-4 sm:p-8 animate-[fadeInUp_0.3s_ease-out]"
          onClick={() => setZoomedImage(null)}
        >
          <button
            className="absolute top-6 right-6 text-white hover:text-red-400 bg-white/10 hover:bg-white/20 p-2 rounded-full transition-colors cursor-pointer"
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

export default Management;