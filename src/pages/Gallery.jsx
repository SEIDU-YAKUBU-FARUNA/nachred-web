// src/pages/Gallery.jsx
import React, { useState, useEffect, useRef } from 'react';
import { Camera, Maximize2, X, ChevronLeft, ChevronRight } from 'lucide-react';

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

const GALLERY_ITEMS = [
  {
    id: 1,
    src: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&q=80&w=1200',
    caption: 'Axial flow Hydrokinetic turbine System with Venturi and Stability Enhancers using CAD',
    type: 'CAD Design',
    gridClass: 'md:col-span-1',
    heightClass: 'h-72 sm:h-80',
  },
  {
    id: 2,
    src: 'https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&q=80&w=1200',
    caption: 'Isometric view of the Waterwheel turbine system using CAD',
    type: 'CAD Design',
    gridClass: 'md:col-span-1',
    heightClass: 'h-72 sm:h-80',
  },
  {
    id: 3,
    src: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&q=80&w=1200',
    caption: 'Diagram of the fuelless generator using CAD',
    type: 'CAD Design',
    gridClass: 'md:col-span-1',
    heightClass: 'h-72 sm:h-80',
  },
  {
    id: 4,
    src: 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&q=80&w=1200',
    caption: 'Design and Construction of a 220V, 50Hz, 5000VA Solar Inverter',
    type: 'Hardware',
    gridClass: 'md:col-span-1',
    heightClass: 'h-72 sm:h-80',
  },
  {
    id: 5,
    src: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&q=80&w=1200',
    caption: 'Structural and Hydrodynamic Modeling of A Prototype Hybrid Kinetic Energy Hydro Turbine',
    type: 'CAD Design',
    gridClass: 'md:col-span-1',
    heightClass: 'h-72 sm:h-80',
  },
  {
    id: 6,
    src: 'https://images.unsplash.com/photo-1581092334651-ddf26d9a09d0?auto=format&fit=crop&q=80&w=1200',
    caption: 'Isometric view of the Waterwheel turbine system using CAD',
    type: 'CAD Design',
    gridClass: 'md:col-span-1',
    heightClass: 'h-72 sm:h-80',
  },
  {
    id: 7,
    src: 'https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?auto=format&fit=crop&q=80&w=1600',
    caption: 'The DG ECN, Dr. Mustapha Abdullahi at the Centre’s SHP station at the University Dam',
    type: 'Event',
    gridClass: 'md:col-span-3',
    heightClass: 'h-80 sm:h-96 md:h-[440px]',
  },
];

const CATEGORIES = ['All', 'CAD Design', 'Hardware', 'Event'];

const Gallery = () => {
  const [scrollY, setScrollY] = useState(0);
  const [activeCategory, setActiveCategory] = useState('All');
  const [lightboxIndex, setLightboxIndex] = useState(null);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const filteredItems =
    activeCategory === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.type === activeCategory);

  // Keyboard navigation & scroll lock when lightbox is open
  useEffect(() => {
    if (lightboxIndex === null) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null);
      } else if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) => (prev + 1) % filteredItems.length);
      } else if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) => (prev - 1 + filteredItems.length) % filteredItems.length);
      }
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [lightboxIndex, filteredItems.length]);

  const galleryMetrics = [
    {
      label: 'Visual Archive',
      value: `${GALLERY_ITEMS.length} Featured Plates`,
      icon: <Camera className="w-5 h-5" />,
    },
    {
      label: 'Engineering & CAD',
      value: 'Turbines, Inverters & Models',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
        </svg>
      ),
    },
    {
      label: 'Field Installations',
      value: 'UNILORIN Dam SHP Station',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M13 2L4 14h7l-1 8 10-12h-7l0-8z" />
        </svg>
      ),
    },
  ];

  const activeLightboxItem = lightboxIndex !== null ? filteredItems[lightboxIndex] : null;

  return (
    <div className="bg-slate-50 min-h-screen w-full max-w-full text-slate-800 font-sans selection:bg-sky-500 selection:text-white pb-24 overflow-x-clip">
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
      `}</style>

      {/* ============= 1. HERO BANNER WITH BACKGROUND IMAGE & LIGHT GRADIENT ============= */}
      <section className="relative text-white py-28 px-4 text-center overflow-hidden bg-slate-900">
        <div
          className="absolute inset-0 bg-cover bg-center z-0 opacity-85"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&q=80&w=2000')",
            transform: `scale(1.06) translateY(${scrollY * 0.12}px)`,
            transition: 'transform 0.2s ease-out',
          }}
        />

        {/* Light Blue-Slate Gradient Overlay */}
        <div
          className="absolute inset-0 z-10 pointer-events-none"
          style={{
            backgroundImage:
              'radial-gradient(circle at 50% 25%, rgba(2, 132, 199, 0.22), transparent 65%), linear-gradient(180deg, rgba(12, 74, 110, 0.36) 0%, rgba(15, 23, 42, 0.56) 100%)',
          }}
        />

        {/* Ambient Blue Orbs */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-sky-400/15 rounded-full blur-3xl z-10 pointer-events-none animate-pulse-glow"></div>
        <div className="absolute bottom-8 right-10 w-64 h-64 bg-blue-300/10 rounded-full blur-3xl z-10 pointer-events-none animate-float-slow"></div>
        <div className="absolute top-16 left-10 w-52 h-52 bg-sky-200/10 rounded-full blur-3xl z-10 pointer-events-none animate-float"></div>

        <div
          className="max-w-4xl mx-auto relative z-20"
          style={{
            transform: `translateY(${scrollY * 0.16}px)`,
            opacity: Math.max(0, 1 - scrollY / 650),
          }}
        >
          <div className="inline-flex items-center gap-2 bg-slate-900/75 border border-sky-300/40 px-4 py-1.5 rounded-full text-xs font-semibold tracking-wider text-sky-200 mb-6 backdrop-blur-md shadow-md animate-bounce-in">
            <Camera size={14} className="text-sky-300" />
            <span>Visual Insights into Our Work</span>
          </div>

          <h1 className="text-3xl md:text-5xl lg:text-6xl font-black mb-6 uppercase tracking-tight leading-[1.15] text-white drop-shadow-[0_3px_14px_rgba(0,0,0,0.75)] animate-[fadeInUp_0.85s_ease-out_0.15s_both]">
            Media <span className="text-sky-300 drop-shadow-[0_3px_14px_rgba(0,0,0,0.8)]">Gallery</span>
          </h1>

          <p className="text-base md:text-lg text-white max-w-2xl mx-auto leading-relaxed font-medium drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)] animate-[fadeInUp_0.95s_ease-out_0.3s_both]">
            CAD engineering schematics, prototype hydropower turbines, renewable hardware builds, and official field inspections.
          </p>
        </div>
      </section>

      {/* ============= 2. FLOATING METRICS BAR ============= */}
      <section className="max-w-6xl mx-auto px-4 -mt-8 relative z-20 mb-12">
        <Reveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 bg-slate-900/95 border border-slate-800/80 p-4 rounded-3xl shadow-2xl backdrop-blur-xl text-white">
            {galleryMetrics.map((metric) => (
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

      {/* ============= 3. INTRO CARD, FILTERS & GALLERY GRID ============= */}
      <section className="max-w-6xl mx-auto px-4 relative z-20">
        {/* Intro & Category Filter Bar */}
        <div className="bg-white p-6 sm:p-8 rounded-3xl shadow-xl shadow-slate-100 border border-slate-100 mb-8 flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6">
          <div>
            <span className="text-xs font-bold text-sky-600 uppercase tracking-widest bg-sky-50 px-3 py-1 rounded-full border border-sky-100 inline-block mb-2">
              Visual Archive
            </span>
            <h2 className="text-xl md:text-2xl font-black text-slate-900 uppercase tracking-tight mb-1.5">
              NACHRED Photo &amp; <span className="text-[#0284c7]">Design Archive</span>
            </h2>
            <p className="text-xs sm:text-sm text-slate-600">
              Explore our CAD designs, hardware innovations, and on-site project photos. Click any frame to inspect in full view.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap items-center gap-2">
            {CATEGORIES.map((category) => {
              const isSelected = activeCategory === category;
              const count =
                category === 'All'
                  ? GALLERY_ITEMS.length
                  : GALLERY_ITEMS.filter((i) => i.type === category).length;

              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`px-4 py-2 rounded-xl text-xs font-extrabold uppercase tracking-wider transition-all duration-200 cursor-pointer flex items-center gap-2 ${
                    isSelected
                      ? 'bg-[#0284c7] text-white shadow-md shadow-sky-600/20'
                      : 'bg-slate-100 text-slate-700 hover:bg-sky-50 hover:text-[#0284c7]'
                  }`}
                >
                  <span>{category}</span>
                  <span
                    className={`text-[10px] px-1.5 py-0.5 rounded-full ${
                      isSelected ? 'bg-white/20 text-white' : 'bg-white text-slate-500'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {filteredItems.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setLightboxIndex(idx)}
              className={`group relative overflow-hidden rounded-3xl bg-slate-900 shadow-xl shadow-slate-200/70 border border-slate-200/80 hover:border-sky-400 text-left cursor-pointer transition-all duration-500 hover:-translate-y-1.5 focus:outline-none focus:ring-2 focus:ring-sky-500 ${
                activeCategory === 'All' ? item.gridClass : 'md:col-span-1'
              }`}
            >
              <img
                src={item.src}
                alt={item.caption}
                loading="lazy"
                className={`w-full ${
                  activeCategory === 'All' ? item.heightClass : 'h-72 sm:h-80'
                } object-cover group-hover:scale-105 transition-transform duration-700 ease-out`}
              />

              {/* Readability Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/35 to-transparent opacity-85 group-hover:opacity-95 transition-opacity duration-300" />

              {/* Top Expand Pill */}
              <div className="absolute top-4 right-4 w-9 h-9 rounded-xl bg-slate-900/70 border border-white/15 backdrop-blur-md text-white flex items-center justify-center opacity-80 group-hover:opacity-100 group-hover:bg-[#0284c7] group-hover:border-sky-300 transition-all duration-300">
                <Maximize2 size={15} />
              </div>

              {/* Caption & Category Badge */}
              <div className="absolute inset-x-0 bottom-0 p-6 flex flex-col justify-end">
                <div className="transform translate-y-1 group-hover:translate-y-0 transition-transform duration-300">
                  <span className="inline-block bg-[#0284c7] text-white text-[10px] font-extrabold px-3 py-1 rounded-full uppercase tracking-wider mb-3 shadow-sm">
                    {item.type}
                  </span>
                  <h3 className="text-white font-bold text-sm sm:text-base leading-snug drop-shadow-sm">
                    {item.caption}
                  </h3>
                </div>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* ============= 4. FULL-SCREEN LIGHTBOX MODAL ============= */}
      {activeLightboxItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeLightboxItem.caption}
          className="fixed inset-0 z-[100] bg-slate-950/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="relative w-full max-w-5xl bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top Bar */}
            <div className="px-5 py-3.5 bg-slate-950/80 border-b border-slate-800 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className="bg-[#0284c7] text-white text-[10px] font-extrabold px-3 py-1 rounded-full uppercase tracking-wider">
                  {activeLightboxItem.type}
                </span>
                <span className="text-xs font-semibold text-slate-400">
                  {lightboxIndex + 1} / {filteredItems.length}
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
            <div className="relative bg-black flex items-center justify-center max-h-[70vh] overflow-hidden">
              <img
                src={activeLightboxItem.src}
                alt={activeLightboxItem.caption}
                className="max-h-[70vh] w-auto max-w-full object-contain"
              />

              {filteredItems.length > 1 && (
                <>
                  <button
                    type="button"
                    aria-label="Previous image"
                    onClick={() =>
                      setLightboxIndex((prev) => (prev - 1 + filteredItems.length) % filteredItems.length)
                    }
                    className="absolute left-3 sm:left-4 w-10 h-10 rounded-full bg-slate-900/80 hover:bg-[#0284c7] text-white border border-white/15 flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ChevronLeft size={20} />
                  </button>

                  <button
                    type="button"
                    aria-label="Next image"
                    onClick={() => setLightboxIndex((prev) => (prev + 1) % filteredItems.length)}
                    className="absolute right-3 sm:right-4 w-10 h-10 rounded-full bg-slate-900/80 hover:bg-[#0284c7] text-white border border-white/15 flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ChevronRight size={20} />
                  </button>
                </>
              )}
            </div>

            {/* Caption Footer */}
            <div className="px-6 py-4 bg-slate-900 border-t border-slate-800">
              <p className="text-sm sm:text-base font-bold text-white leading-snug">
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