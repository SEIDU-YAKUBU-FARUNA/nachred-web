// src/pages/Gallery.jsx
import React, { useState, useEffect, useRef } from 'react';
import { Camera, Maximize2, X, ChevronLeft, ChevronRight, Award, Cpu } from 'lucide-react';

// 1. HERO IMAGE
const GALLERY_HERO_IMAGE = '/images/library.jpg';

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

// 2. ORGANIZED DATA GROUPS
const DAM_IMAGES = [
  { id: 1, src: '/images/hero-1.jpg', caption: 'Hydropower Dam Infrastructure' },
  { id: 2, src: '/images/hero-2.jpg', caption: 'Nachred Building' },
  { id: 3, src: '/images/hero-3.jpg', caption: 'The DG ECN, Dr. Mustapha Abdullahi at the Centre’s SHP station at the University Dam' },
  { id: 4, src: '/images/hero-4.jpg', caption: 'All NACHRED staff' },
  { id: 5, src: '/images/hero-5.jpg', caption: 'NACHRED Solar Mini Grid' },
  { id: 6, src: '/images/hero-dam.jpg', caption: 'Dam Water Release' },
  { id: 7, src: '/images/hero-dam1.jpg', caption: 'Dam Infrastructure View' },
  { id: 8, src: '/images/library.jpg', caption: 'NACHRED Library Overview' },
  { id: 9, src: '/images/background.jpg', caption: 'NACHRED Facility Grounds' },
  { id: 10, src: '/images/contact-banner.jpg', caption: 'NACHRED Building Environment' },
  { id: 11, src: '/images/dg-shp.jpg', caption: 'DG ECN at the Centre SHP station' },
];

const STAFF_GROUPS = [
  { id: 16, src: '/images/admin-group.jpg', caption: 'NACHRED Admin Staff' },
  { id: 17, src: '/images/all-staff-group.jpg', caption: 'All NACHRED Staff' },
  { id: 18, src: '/images/management-group.jpg', caption: 'NACHRED Management Group' },
  { id: 19, src: '/images/researchers-group.jpg', caption: 'Researchers & Unit Heads' },
  { id: 20, src: '/images/technical-group.jpg', caption: 'NACHRED Technical Staff' },
];

const EQUIPMENT_CAD = [
  { id: 27, src: '/images/savonius.jpg', caption: 'Double Stage Savonius Hydrokinetic Turbine', type: 'Equipment' },
  { id: 28, src: '/images/pelton-split.jpg', caption: 'Pelton wheel turbine Split cups', type: 'Equipment' },
  { id: 29, src: '/images/crossflow.jpg', caption: '5kW Indigenously Fabricated Crossflow Turbine', type: 'Equipment' },
  { id: 30, src: '/images/pelton.jpg', caption: 'Pelton Wheel Turbine system', type: 'Equipment' },
  { id: 31, src: '/images/unilorin-shp.jpg', caption: 'Small Hydropower Station at UNILORIN Dam', type: 'Equipment' },
  { id: 32, src: '/images/archimedes.jpg', caption: 'Archimedes Screw Turbine', type: 'Equipment' },
  { id: 33, src: '/images/pumped-storage.jpg', caption: 'Pumped Storage Hydropower Demonstration Set-up', type: 'Equipment' },
  { id: 34, src: '/images/waterwheel-1.jpg', caption: 'Waterwheel Turbine - View 1', type: 'Equipment' },
  { id: 35, src: '/images/waterwheel-2.jpg', caption: 'Waterwheel Turbine - View 2', type: 'Equipment' },
  { id: 36, src: '/images/crossflow-1.jpg', caption: 'Improved 5 kW Cross-flow Turbine CAD', type: 'CAD Design' },
  { id: 37, src: '/images/crossflow-2.jpg', caption: 'Cross-flow Turbine CAD Design', type: 'CAD Design' },
  { id: 38, src: '/images/fuelless-1.jpg', caption: 'Fuelless Generator CAD Model', type: 'CAD Design' },
  { id: 39, src: '/images/fuelless-2.jpg', caption: 'Fuelless Generator Schematic', type: 'CAD Design' },
];

// 3. DSC FIELD INSPECTION & FACILITY IMAGES
const DSC_FIELD_GALLERY = [
  { id: 40, src: '/images/DSC_0944.jpg', caption: 'NACHRED SHP Field Inspection', type: 'Field Visit' },
  { id: 41, src: '/images/DSC_0948.jpg', caption: 'Site Inspection at Hydropower Station', type: 'Field Visit' },
  { id: 42, src: '/images/DSC_0962 (1).jpg', caption: 'NACHRED Library Interior', type: 'Facility' },
  { id: 43, src: '/images/DSC_0963.jpg', caption: 'NACHRED Library Interior', type: 'Facility' },
  { id: 44, src: '/images/DSC_0967 (1).jpg', caption: 'Technical Workshop & Testing', type: 'Facility' },
  { id: 45, src: '/images/DSC_0971.jpg', caption: 'Research Office Operations', type: 'Facility' },
  { id: 46, src: '/images/DSC_0983.jpg', caption: 'Directorate & Research Workspace', type: 'Facility' },
  { id: 47, src: '/images/DSC_0985.jpg', caption: 'Outdoor Equipment Setup', type: 'Equipment' },
  { id: 48, src: '/images/DSC_0987.jpg', caption: 'Turbine Testing Rig', type: 'Equipment' },
  { id: 49, src: '/images/DSC_0988 (1).jpg', caption: 'Pumped Storage Demo Setup', type: 'Equipment' },
  { id: 50, src: '/images/DSC_0988.jpg', caption: 'Hydropower Demonstration Unit', type: 'Equipment' },
  { id: 51, src: '/images/DSC_0991.jpg', caption: 'Outdoor Electrical Infrastructure', type: 'Facility' },
  { id: 52, src: '/images/DSC_0992.jpg', caption: 'NACHRED Station Building', type: 'Facility' },
  { id: 53, src: '/images/DSC_0993.jpg', caption: 'Crossflow Turbine Installation', type: 'Equipment' },
  { id: 54, src: '/images/DSC_0994.jpg', caption: 'Hydro Turbine Assembly', type: 'Equipment' },
  { id: 55, src: '/images/DSC_0996.jpg', caption: 'Turbine Runner Wheel', type: 'Equipment' },
  { id: 56, src: '/images/DSC_1001.jpg', caption: 'Penstock & Water Channel', type: 'Equipment' },
  { id: 57, src: '/images/DSC_1004.jpg', caption: 'Turbine Casing & Piping', type: 'Equipment' },
  { id: 58, src: '/images/DSC_1005 (1).jpg', caption: 'Dual Runner Turbine Setup', type: 'Equipment' },
  { id: 59, src: '/images/DSC_1005.jpg', caption: 'Hydro Turbine Testing Unit', type: 'Equipment' },
  { id: 60, src: '/images/DSC_1007 (1).jpg', caption: 'Archimedes Screw Turbine Assembly', type: 'Equipment' },
  { id: 61, src: '/images/DSC_1007.jpg', caption: 'Screw Turbine System View', type: 'Equipment' },
];

// 4. COMBINED ARRAY FOR LIGHTBOX NAVIGATION
const ALL_IMAGES = [
  ...DAM_IMAGES,
  ...STAFF_GROUPS,
  ...EQUIPMENT_CAD,
  ...DSC_FIELD_GALLERY,
];

const Gallery = () => {
  const [scrollY, setScrollY] = useState(0);
  const [lightboxIndex, setLightboxIndex] = useState(null);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Keyboard navigation & scroll lock when lightbox is open
  useEffect(() => {
    if (lightboxIndex === null) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null);
      } else if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) => (prev + 1) % ALL_IMAGES.length);
      } else if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) => (prev - 1 + ALL_IMAGES.length) % ALL_IMAGES.length);
      }
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [lightboxIndex]);

  const galleryMetrics = [
    { label: 'Visual Archive', value: `${ALL_IMAGES.length} Featured Plates`, icon: <Camera className="w-5 h-5" /> },
    { label: 'Engineering', value: 'Turbines & CAD', icon: <Cpu className="w-5 h-5" /> },
    { label: 'Field & Lab', value: 'Inspections & Prototypes', icon: <Award className="w-5 h-5" /> },
  ];

  const activeLightboxItem = lightboxIndex !== null ? ALL_IMAGES[lightboxIndex] : null;

  // Layout spans for the creative bento arrangement in Field Inspections & Prototypes
  const getDscLayoutClass = (index) => {
    switch (index) {
      case 0:
        return 'md:col-span-2 md:row-span-2';
      case 1:
        return 'md:col-span-2 md:row-span-1';
      case 6:
        return 'md:col-span-2 md:row-span-1';
      case 9:
        return 'md:col-span-2 md:row-span-1';
      case 14:
        return 'md:col-span-2 md:row-span-1';
      default:
        return 'md:col-span-1 md:row-span-1';
    }
  };

  return (
    <div className="bg-white min-h-screen w-full max-w-full text-slate-800 font-sans selection:bg-[#3B7BF6] selection:text-white pb-24 overflow-x-clip">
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
      `}</style>

      {/* ============= 1. HERO BANNER ============= */}
      <section className="relative text-white py-20 px-4 text-center overflow-hidden bg-[#0B1120]">
        <div
          className="absolute inset-0 bg-cover bg-center z-0 opacity-90"
          style={{
            backgroundImage: `url("${GALLERY_HERO_IMAGE}")`,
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

        <div
          className="max-w-4xl mx-auto relative z-20"
          style={{
            transform: `translateY(${scrollY * 0.1}px)`,
            opacity: Math.max(0.2, 1 - scrollY / 500),
          }}
        >
          <p className="text-[#93C5FD] font-bold uppercase tracking-[0.18em] text-[11px] md:text-xs mb-2 drop-shadow-[0_2px_8px_rgba(0,0,0,0.75)] animate-[fadeInUp_0.8s_ease-out_0.1s_both]">
            Visual Insights into Our Work
          </p>

          <h1 className="text-3xl md:text-4xl lg:text-5xl font-black mb-3 tracking-tight leading-[1.15] text-white drop-shadow-[0_3px_14px_rgba(0,0,0,0.75)] animate-[fadeInUp_0.9s_ease-out_0.25s_both]">
            Media <span className="text-[#4B89FF] drop-shadow-[0_3px_14px_rgba(0,0,0,0.8)]">Gallery</span>
          </h1>

          <p className="text-sm md:text-base text-slate-100 max-w-2xl mx-auto leading-relaxed font-medium drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)] animate-[fadeInUp_1s_ease-out_0.4s_both]">
            A comprehensive visual archive of NACHRED's engineering innovations, group milestones, facility infrastructure, and field inspections.
          </p>
        </div>
      </section>

      {/* ============= 2. FLOATING METRICS BAR ============= */}
      <section className="max-w-6xl mx-auto px-4 -mt-6 relative z-20 mb-14">
        <Reveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 bg-[#0B1120]/95 border border-slate-800/80 p-4 rounded-3xl shadow-2xl backdrop-blur-xl text-white">
            {galleryMetrics.map((metric) => (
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

      <div className="max-w-7xl mx-auto px-4 relative z-20 space-y-20">
        
        {/* ============= SECTION A: THE DAM & FACILITY FEATURE ============= */}
        <section>
          <Reveal>
            <div className="flex items-center gap-4 mb-8">
              <div className="w-1.5 h-8 bg-[#3B7BF6] rounded-full"></div>
              <h2 className="text-2xl md:text-3xl font-black text-slate-900 uppercase tracking-tight">
                Facility &amp; <span className="text-[#3B7BF6]">Hydro Infrastructure</span>
              </h2>
              <div className="h-px bg-slate-200 flex-grow hidden sm:block"></div>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6">
            <div className="md:col-span-8 md:row-span-2">
              <Reveal>
                <button
                  onClick={() => setLightboxIndex(ALL_IMAGES.findIndex(i => i.id === DAM_IMAGES[0].id))}
                  className="w-full h-[350px] md:h-[600px] rounded-3xl overflow-hidden relative group cursor-pointer border border-slate-200 shadow-xl"
                >
                  <img src={DAM_IMAGES[0].src} alt={DAM_IMAGES[0].caption} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent opacity-70 group-hover:opacity-90 transition-opacity"></div>
                  <div className="absolute bottom-6 left-6 right-6 flex justify-between items-end">
                    <div>
                      <span className="bg-[#3B7BF6] text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider mb-2 inline-block shadow-sm">Featured</span>
                      <h3 className="text-white font-black text-lg md:text-2xl text-left leading-tight drop-shadow-md">{DAM_IMAGES[0].caption}</h3>
                    </div>
                    <div className="w-10 h-10 bg-white/20 backdrop-blur-md rounded-xl flex items-center justify-center text-white"><Maximize2 size={18} /></div>
                  </div>
                </button>
              </Reveal>
            </div>

            <div className="md:col-span-4 flex flex-col gap-4 md:gap-6">
              {DAM_IMAGES.slice(1, 5).map((item, i) => (
                <Reveal key={item.id} delay={i * 100} className="flex-1">
                  <button
                    onClick={() => setLightboxIndex(ALL_IMAGES.findIndex(img => img.id === item.id))}
                    className="w-full h-full min-h-[140px] rounded-3xl overflow-hidden relative group cursor-pointer border border-slate-200 shadow-md"
                  >
                    <img src={item.src} alt={item.caption} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent opacity-60 group-hover:opacity-90 transition-opacity"></div>
                    <h3 className="absolute bottom-4 left-4 right-4 text-white font-bold text-xs md:text-sm text-left leading-snug">{item.caption}</h3>
                  </button>
                </Reveal>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-6 gap-4 mt-4 md:mt-6">
            {DAM_IMAGES.slice(5).map((item, i) => (
              <Reveal key={item.id} delay={i * 80}>
                <button
                  onClick={() => setLightboxIndex(ALL_IMAGES.findIndex(img => img.id === item.id))}
                  className="w-full h-32 md:h-40 rounded-2xl overflow-hidden relative group cursor-pointer border border-slate-200 shadow-sm"
                >
                  <img src={item.src} alt={item.caption} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                  <div className="absolute inset-0 bg-slate-950/30 group-hover:bg-slate-950/10 transition-colors"></div>
                </button>
              </Reveal>
            ))}
          </div>
        </section>

        {/* ============= SECTION B: GROUP PHOTOS ============= */}
        <section>
          <Reveal>
            <div className="flex items-center gap-4 mb-8">
              <div className="w-1.5 h-8 bg-[#3B7BF6] rounded-full"></div>
              <h2 className="text-2xl md:text-3xl font-black text-slate-900 uppercase tracking-tight">
                Institutional <span className="text-[#3B7BF6]">Group Photos</span>
              </h2>
              <div className="h-px bg-slate-200 flex-grow hidden sm:block"></div>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {STAFF_GROUPS.map((item, i) => (
              <Reveal key={item.id} delay={i * 80} className={i === 0 ? 'md:col-span-2' : ''}>
                <button
                  onClick={() => setLightboxIndex(ALL_IMAGES.findIndex(img => img.id === item.id))}
                  className="w-full h-[250px] md:h-[300px] rounded-3xl overflow-hidden relative group cursor-pointer border border-slate-200 shadow-md"
                >
                  <img src={item.src} alt={item.caption} className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700" />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-900/20 to-transparent opacity-80 group-hover:opacity-100 transition-opacity"></div>
                  <div className="absolute bottom-5 left-5 right-5 flex justify-between items-end">
                    <h3 className="text-white font-black text-sm md:text-base leading-snug drop-shadow-md text-left">{item.caption}</h3>
                    <div className="w-8 h-8 bg-white/20 backdrop-blur-md rounded-lg flex items-center justify-center text-white shrink-0"><Maximize2 size={14} /></div>
                  </div>
                </button>
              </Reveal>
            ))}
          </div>
        </section>

        {/* ============= SECTION C: INDIGENOUS EQUIPMENT & CAD ============= */}
        <section>
          <Reveal>
            <div className="flex items-center gap-4 mb-8">
              <div className="w-1.5 h-8 bg-[#3B7BF6] rounded-full"></div>
              <h2 className="text-2xl md:text-3xl font-black text-slate-900 uppercase tracking-tight">
                Equipment, Turbines &amp; <span className="text-[#3B7BF6]">CAD Models</span>
              </h2>
              <div className="h-px bg-slate-200 flex-grow hidden sm:block"></div>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {EQUIPMENT_CAD.map((item, i) => (
              <Reveal key={item.id} delay={i * 50}>
                <button
                  onClick={() => setLightboxIndex(ALL_IMAGES.findIndex(img => img.id === item.id))}
                  className="w-full h-full bg-slate-50 rounded-3xl border border-slate-200 shadow-md hover:shadow-xl hover:border-[#3B7BF6] hover:-translate-y-1 transition-all duration-300 group cursor-pointer flex flex-col overflow-hidden p-3"
                >
                  <div className="w-full h-48 bg-white rounded-2xl overflow-hidden mb-3 relative flex items-center justify-center border border-slate-100">
                    <img src={item.src} alt={item.caption} className="w-full h-full object-contain p-2 group-hover:scale-105 transition-transform duration-500" />
                  </div>
                  <div className="mt-auto px-1 text-left">
                    <span className="inline-block bg-[#3B7BF6]/10 text-[#3B7BF6] text-[9px] font-black px-2 py-0.5 rounded-md uppercase tracking-wider mb-2">
                      {item.type}
                    </span>
                    <h3 className="text-slate-900 font-bold text-xs leading-snug group-hover:text-[#3B7BF6] transition-colors">{item.caption}</h3>
                  </div>
                </button>
              </Reveal>
            ))}
          </div>
        </section>

        {/* ============= SECTION D: CREATIVE BENTO FIELD INSPECTIONS & PROTOTYPES ============= */}
        <section>
          <Reveal>
            <div className="flex items-center gap-4 mb-8">
              <div className="w-1.5 h-8 bg-[#3B7BF6] rounded-full"></div>
              <h2 className="text-2xl md:text-3xl font-black text-slate-900 uppercase tracking-tight">
                Field Inspections &amp; <span className="text-[#3B7BF6]">Prototypes</span>
              </h2>
              <div className="h-px bg-slate-200 flex-grow hidden sm:block"></div>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-4 auto-rows-[220px] md:auto-rows-[260px] gap-4 md:gap-6">
            {DSC_FIELD_GALLERY.map((item, i) => {
              const layoutClass = getDscLayoutClass(i);
              return (
                <Reveal key={item.id} delay={i * 40} className={`${layoutClass} h-full`}>
                  <button
                    onClick={() => setLightboxIndex(ALL_IMAGES.findIndex(img => img.id === item.id))}
                    className="w-full h-full rounded-3xl overflow-hidden relative group cursor-pointer border border-slate-200 shadow-md hover:shadow-2xl hover:border-[#3B7BF6] transition-all duration-300 bg-white p-3 flex flex-col items-center justify-center"
                  >
                    {/* Pure white background container so image blends seamlessly */}
                    <div className="w-full flex-grow flex items-center justify-center overflow-hidden bg-white">
                      <img
                        src={item.src}
                        alt={item.caption}
                        className="max-w-full max-h-full object-contain group-hover:scale-[1.03] transition-transform duration-700"
                      />
                    </div>
                    
                    {/* Clean bottom caption without dark blocky background */}
                    <div className="w-full pt-2 px-1 flex items-center justify-between gap-2 bg-white">
                      <h3 className="text-slate-900 font-black text-[11px] sm:text-xs md:text-sm leading-snug text-left truncate">
                        {item.caption}
                      </h3>
                      <div className="w-7 h-7 bg-slate-100 group-hover:bg-[#3B7BF6] group-hover:text-white text-slate-600 rounded-lg flex items-center justify-center shrink-0 transition-colors">
                        <Maximize2 size={13} />
                      </div>
                    </div>
                  </button>
                </Reveal>
              );
            })}
          </div>
        </section>

      </div>

      {/* ============= 4. FULL-SCREEN LIGHTBOX MODAL ============= */}
      {activeLightboxItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeLightboxItem.caption}
          className="fixed inset-0 z-[100] bg-slate-950/95 backdrop-blur-md flex items-center justify-center p-4 sm:p-8 animate-[fadeInUp_0.3s_ease-out]"
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="relative w-full max-w-7xl bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top Bar */}
            <div className="px-5 py-3.5 bg-slate-950 border-b border-slate-800 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className="bg-[#3B7BF6] text-white text-[10px] font-extrabold px-3 py-1 rounded-full uppercase tracking-wider">
                  NACHRED ARCHIVE
                </span>
                <span className="text-xs font-semibold text-slate-400">
                  {lightboxIndex + 1} / {ALL_IMAGES.length}
                </span>
              </div>

              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Close image preview"
                className="w-9 h-9 rounded-xl bg-slate-800 hover:bg-rose-600 text-slate-200 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            {/* Image Stage */}
            <div className="relative bg-black flex items-center justify-center max-h-[80vh] overflow-hidden p-4">
              <img
                src={activeLightboxItem.src}
                alt={activeLightboxItem.caption}
                className="max-h-[75vh] w-auto max-w-full object-contain"
              />

              {ALL_IMAGES.length > 1 && (
                <>
                  <button
                    type="button"
                    aria-label="Previous image"
                    onClick={() =>
                      setLightboxIndex((prev) => (prev - 1 + ALL_IMAGES.length) % ALL_IMAGES.length)
                    }
                    className="absolute left-3 sm:left-6 w-12 h-12 rounded-full bg-slate-900/80 hover:bg-[#3B7BF6] text-white border border-white/20 flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ChevronLeft size={24} />
                  </button>

                  <button
                    type="button"
                    aria-label="Next image"
                    onClick={() => setLightboxIndex((prev) => (prev + 1) % ALL_IMAGES.length)}
                    className="absolute right-3 sm:right-6 w-12 h-12 rounded-full bg-slate-900/80 hover:bg-[#3B7BF6] text-white border border-white/20 flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ChevronRight size={24} />
                  </button>
                </>
              )}
            </div>

            {/* Caption Footer */}
            <div className="px-6 py-4 bg-slate-900 border-t border-slate-800">
              <p className="text-sm sm:text-base font-bold text-white leading-snug text-center">
                {activeLightboxItem.caption}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Gallery;