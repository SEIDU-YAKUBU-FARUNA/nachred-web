// src/pages/Research.jsx
import React, { useState, useEffect } from 'react';
import { FileText } from 'lucide-react';
import { reportsData } from '../data/nachredData';

// 1. HERO IMAGE
const RESEARCH_HERO_IMAGE = '/images/library.jpg';

const Research = () => {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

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
      `}</style>

      {/* ============= 1. HERO BANNER (Consistent Design System) ============= */}
      <section className="relative text-white py-20 px-4 text-center overflow-hidden bg-[#0B1120]">
        <div
          className="absolute inset-0 bg-cover bg-center z-0 opacity-90"
          style={{
            backgroundImage: `url("${RESEARCH_HERO_IMAGE}")`,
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
          <p className="text-[#93C5FD] font-bold uppercase tracking-[0.18em] text-[11px] md:text-xs mb-2 drop-shadow-[0_2px_8px_rgba(0,0,0,0.75)] animate-[fadeInUp_0.8s_ease-out_0.1s_both]">
            Scientific Inquiries &amp; Field Assessments
          </p>

          <h1 className="text-3xl md:text-4xl lg:text-5xl font-black mb-3 tracking-tight leading-[1.15] text-white drop-shadow-[0_3px_14px_rgba(0,0,0,0.75)] animate-[fadeInUp_0.9s_ease-out_0.25s_both]">
            Research &amp; <span className="text-[#4B89FF] drop-shadow-[0_3px_14px_rgba(0,0,0,0.8)]">Technical Reports</span>
          </h1>

          <p className="text-sm md:text-base text-slate-100 max-w-2xl mx-auto leading-relaxed font-medium drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)] animate-[fadeInUp_1s_ease-out_0.4s_both]">
            Comprehensive technical reports and research outputs produced by NACHRED scientists and engineers.
          </p>
        </div>
      </section>

      {/* ============= 2. REPORTS LIST ============= */}
      <div className="max-w-5xl mx-auto px-6 pt-16">
        
        <div className="bg-white rounded-3xl shadow-xl shadow-slate-100 border border-slate-100 p-8 md:p-12">
          
          <div className="flex items-center justify-between gap-4 mb-8 border-b border-slate-100 pb-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-[#3B7BF6]/5 border border-[#3B7BF6]/10 text-[#3B7BF6] rounded-2xl flex items-center justify-center shrink-0">
                <FileText size={24} />
              </div>
              <div>
                <h2 className="text-xl md:text-2xl font-black text-slate-900 uppercase tracking-tight">
                  Technical <span className="text-[#3B7BF6]">Reports Database</span>
                </h2>
                <p className="text-xs sm:text-sm text-slate-500 mt-1">
                  Explore the extensive research, surveys, and technical assessments conducted by the Centre.
                </p>
              </div>
            </div>
            
            <div className="bg-[#3B7BF6]/5 text-[#3B7BF6] border border-[#3B7BF6]/20 px-4 py-2 rounded-xl font-extrabold text-xs uppercase tracking-wider shrink-0 hidden sm:block">
              {reportsData.length} Documents
            </div>
          </div>

          <ul className="space-y-4">
            {reportsData.map((report, index) => (
              <li 
                key={index} 
                className="flex gap-4 text-sm text-slate-700 bg-slate-50/50 hover:bg-white p-4 rounded-2xl border border-transparent hover:border-[#3B7BF6]/30 hover:shadow-sm transition-all duration-300 pb-4 border-b border-slate-100 last:border-0"
              >
                <span className="font-black text-[#3B7BF6] shrink-0 w-6 text-right mt-0.5">
                  {index + 1}.
                </span>
                <span className="leading-relaxed">
                  {report}
                </span>
              </li>
            ))}
          </ul>
        </div>
        
      </div>
    </div>
  );
};

export default Research;