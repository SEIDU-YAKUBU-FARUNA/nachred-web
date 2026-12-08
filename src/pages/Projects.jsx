// src/pages/Projects.jsx
import React, { useState, useEffect, useRef } from 'react';
import { CheckCircle2 } from 'lucide-react';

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

const Projects = () => {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const completedProjects = [
    'Retrofitting of Asa Water Supply Dam, Ilorin, Kwara State for Hydroelectric Power Generation',
    'Assessment of Hydroelectric Power Potential of Kampe (Omi) River Dam, Kogi State',
    'Adapting Dedicated Hydrodam for Electric Power Generation: University of Ilorin Case Study (Phase 1)',
    'Development of National data bank on Hydropower Resources (Phase 1)',
    'Assessment of Hydroelectric Potentials of Owu and Ero-Omola Falls in Kwara State, Nigeria',
    'Survey and Replacement of Incandescent Lamps with Compact Fluorescent Lamps in Selected Estates and Facilities in Ilorin, Kwara State, Nigeria',
    'Operational Impact of Hydropower Generation on Host Communities and Lowland Areas of River Niger and Kaduna (I)',
    'Evaluation of Sediment Management Scenarios Upstream Watershed of Jebba Reservoir Using SWAT Model',
    'Resource Assessment of Rivers in the Lower Niger River Basin For Hydrokinetic Energy Conversion Technology',
    'Assessment and Maintenance of ECN Solar Street Light Projects in the North Central Zone',
    'Impact of Climate Change on Streamflow of the Kainji Lake Basin',
    'Sustainable Sediment Management of Upper Watershed of Jebba Dam for Improved Power Generation',
    'Techno-Economic and Environmental Feasibility Study of Using Solar LED Streetlight in Nigeria: A Case in the City of Ilorin Kwara State',
    'Hydropower Potential Assessment of River Oshin at Budo Umoru and Environs in North Central Nigeria',
    'Assessment and Repair of Solar Streetlight in Township and Rural Communities (Kwara, Kogi, Osun, Oyo, Nassarawa and Ekiti States)',
    'Optimization of Energy Generation Based on Operations and Ecological Integrity Requirements',
    'Design, Construction and Installation of Stand-Alone Photovoltaic System for NACHRED Office Building',
    'Development of a 15kW Mobile Solar Inverter',
    'Construction of Solar Photovoltaic Farm for powering the energy needs of the Centre',
    'Construction of Mini Testing facility for Small hydropower and an Exhibition Ground',
    'Design, construction and Testing of 2 kW Axial-Flow Turbine system',
    'Design, Construction and Testing of an Overhead Tank Solar-Powered Pumped Storage Hydroelectric Power System for Stand-Alone Applications',
    'Development of a 5 kW Cross-flow Small Hydropower System using the Spill of University of Ilorin Dam, together with the intake structures, the power house and the tailrace structures',
    'Design, fabrication and testing of a Split-cup Pelton wheel hydro-turbine system for Pumped Storage Hydropower scheme',
    'Optimal Sizing of Hybrid Energy Systems for NACHRED Building and its Environs',
    'Development of Database on Foma-River Floodplain, Ilorin, South-western Nigeria',
    'Optimal Sizing of Hybrid Energy Systems for off-grid rural electrification in Nigeria: The Case of Budo Umoru and Environs',
    'Assessment and Modelling the Impact of Hydropower Reservoir Operations on the Ecological Integrity of Jebba Lake',
    'Design, Fabrication and Testing of a Double Stage Savonius Turbine for generation of power downstream of the UNILORIN Dam, Kwara State (2019)',
  ];

  const ongoingProjects = [
    {
      id: 1,
      title:
        'Design and Construction of a Prototype Waterwheel Hydropower System for Off-grid Electric Power Generation at Downstream of UNILORIN Dam',
      status: 'Design concept patented',
      description:
        'The research work involves the development of a water wheel hydropower system for generating electrical power from a moving body of water, which comprises of a water wheel turbine runner with blades or paddles, a 1:20 ratio gear system for speed increment, two 1000mm flywheel for storage and release of energy, a permanent magnet generator and other components.',
      images: [
        'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&q=80&w=1200',
        'https://images.unsplash.com/photo-1581092334651-ddf26d9a09d0?auto=format&fit=crop&q=80&w=1200',
      ],
      caption: 'Isometric view of the Waterwheel turbine system using CAD',
    },
    {
      id: 2,
      title:
        'Design, construction and testing of An Improved 5 kW Cross-flow Turbine System for Off-grid Electrification',
      status: 'Ongoing',
      description:
        'The research project involves the development of a typical cross-flow hydro turbine system with a permanent magnet generator for off-grid electrification. Cross flow turbine plays important role in renewable energy power generation and is capable of being used in a pico and micro hydro power generation plants, because of its low installation costs, low operational and maintenance costs. It is a reliable turbine for electrification in a rural areas and off-grid locations.',
      images: [
        'https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&q=80&w=1200',
        'https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&q=80&w=1200',
      ],
      caption: 'CAD Model of Improved 5 kW Cross-flow Turbine',
    },
    {
      id: 3,
      title: 'Development and Performance Evaluation of a 20 kVA Fuelless Generator',
      status: 'Concept patented',
      description:
        "This research work involves the development of a fuelless generator system. A fuelless generator system offers a renewable energy solution and can be used to generate electricity without the use of any fossil fuel. By harnessing the kinetic energy stored in the flywheels, this system can provide a reliable and consistent power supply. If successfully developed, it can be used for off-grid electrification. Additionally, the flywheel's ability to store energy can help stabilize the grid, store excess energy and provide backup power during outages or periods of high demand. Overall, this innovative technology has the potential to revolutionize the way we generate and distribute energy, promoting off-grid electrification and a cleaner environment.",
      images: [
        'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&q=80&w=1200',
        'https://images.unsplash.com/photo-1548337138-e87d889cc369?auto=format&fit=crop&q=80&w=1200',
      ],
      caption: 'Diagram of the fuelless generator using CAD',
    },
  ];

  const projectMetrics = [
    {
      label: 'Completed Initiatives',
      value: `${completedProjects.length} Research Projects`,
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
    },
    {
      label: 'Active R&D Pipeline',
      value: `${ongoingProjects.length} On-Going Systems`,
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M13 2L4 14h7l-1 8 10-12h-7l0-8z" />
        </svg>
      ),
    },
    {
      label: 'Testbed & Hub',
      value: 'UNILORIN Dam & NACHRED',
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
            Completed And Ongoing Initiatives
          </p>

          <h1 className="text-3xl md:text-4xl lg:text-5xl font-black mb-3 tracking-tight leading-[1.15] text-white drop-shadow-[0_3px_14px_rgba(0,0,0,0.75)] animate-[fadeInUp_0.9s_ease-out_0.25s_both]">
            Research <span className="text-sky-300 drop-shadow-[0_3px_14px_rgba(0,0,0,0.8)]">Projects</span>
          </h1>

          <p className="text-sm md:text-base text-slate-100 max-w-2xl mx-auto leading-relaxed font-medium drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)] animate-[fadeInUp_1s_ease-out_0.4s_both]">
            Advancing hydropower generation, turbine engineering, reservoir management, and off-grid renewable energy solutions across Nigeria.
          </p>
        </div>
      </section>

      {/* ============= 2. FLOATING METRICS BAR ============= */}
      <section className="max-w-6xl mx-auto px-4 -mt-6 relative z-20 mb-14">
        <Reveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 bg-slate-900/95 border border-slate-800/80 p-4 rounded-3xl shadow-2xl backdrop-blur-xl text-white">
            {projectMetrics.map((metric) => (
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

      {/* ============= 3. DG PHOTO HIGHLIGHT SECTION ============= */}
      <section className="max-w-6xl mx-auto px-4 mb-16">
        <Reveal>
          <div className="bg-white p-4 sm:p-5 rounded-3xl shadow-xl shadow-slate-100 border border-slate-100">
            <div className="w-full h-[360px] sm:h-[440px] md:h-[500px] rounded-2xl overflow-hidden relative group bg-slate-900">
              <img
                src="https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?auto=format&fit=crop&q=80&w=1600"
                alt="DG ECN at the Centre's SHP station"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-900/25 to-transparent"></div>
              <div className="absolute bottom-5 left-5 right-5 sm:bottom-6 sm:left-6 sm:right-6">
                <div className="bg-slate-950/75 border border-sky-300/30 inline-block px-4 py-2.5 rounded-xl backdrop-blur-md shadow-lg">
                  <p className="text-white font-bold text-xs sm:text-sm md:text-base">
                    The DG ECN, Dr. Mustapha Abdullahi at the Centre&apos;s SHP station at the University Dam
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* ============= 4. COMPLETED RESEARCH PROJECTS ============= */}
      <section className="max-w-6xl mx-auto px-4 mb-16">
        <Reveal>
          <div className="mb-8">
            <span className="text-xs font-bold text-sky-600 uppercase tracking-widest bg-sky-50 px-3 py-1 rounded-full border border-sky-100 inline-block mb-3">
              Completed Portfolio ({completedProjects.length})
            </span>
            <div className="flex items-center gap-4">
              <div className="w-1.5 h-7 bg-[#0284c7] rounded-full"></div>
              <h2 className="text-2xl md:text-3xl font-black text-slate-900 uppercase tracking-tight">
                Completed Research <span className="text-[#0284c7]">Projects</span>
              </h2>
              <div className="h-px bg-slate-200 flex-grow hidden sm:block"></div>
            </div>
          </div>
        </Reveal>

        <Reveal delay={80}>
          <div className="bg-white rounded-3xl shadow-xl shadow-slate-100 border border-slate-100 p-6 sm:p-8 md:p-10">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4">
              {completedProjects.map((project, index) => (
                <div
                  key={project}
                  className="flex items-start gap-3.5 p-3 rounded-2xl hover:bg-sky-50/60 transition-colors duration-200 group"
                >
                  <CheckCircle2
                    size={18}
                    className="text-[#0284c7] shrink-0 mt-0.5 group-hover:scale-110 transition-transform"
                  />
                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed group-hover:text-slate-900 transition-colors">
                    <span className="font-bold text-slate-400 mr-1.5">
                      {String(index + 1).padStart(2, '0')}.
                    </span>
                    {project}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </section>

      {/* ============= 5. ON-GOING RESEARCH PROJECTS ============= */}
      <section className="max-w-6xl mx-auto px-4">
        <Reveal>
          <div className="mb-8">
            <span className="text-xs font-bold text-sky-600 uppercase tracking-widest bg-sky-50 px-3 py-1 rounded-full border border-sky-100 inline-block mb-3">
              Active Innovation &amp; Prototypes
            </span>
            <div className="flex items-center gap-4">
              <div className="w-1.5 h-7 bg-[#0369a1] rounded-full"></div>
              <h2 className="text-2xl md:text-3xl font-black text-slate-900 uppercase tracking-tight">
                On-Going Research <span className="text-[#0284c7]">Projects</span>
              </h2>
              <div className="h-px bg-slate-200 flex-grow hidden sm:block"></div>
            </div>
          </div>
        </Reveal>

        <div className="space-y-10">
          {ongoingProjects.map((project, index) => (
            <Reveal key={project.id} delay={index * 90}>
              <div className="bg-white rounded-3xl shadow-xl shadow-slate-100 border border-slate-100 hover:border-sky-300 hover-lift transition-all duration-300 overflow-hidden">
                {/* Images Row */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 p-3 bg-slate-100/80">
                  {project.images.map((img, idx) => (
                    <div
                      key={img}
                      className="h-64 md:h-72 bg-white rounded-2xl overflow-hidden relative group"
                    >
                      <img
                        src={img}
                        alt={`${project.title} view ${idx + 1}`}
                        loading="lazy"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                    </div>
                  ))}
                </div>

                <div className="text-center py-2.5 px-4 bg-slate-50 border-y border-slate-100">
                  <p className="text-xs text-slate-500 italic font-medium">{project.caption}</p>
                </div>

                {/* Content */}
                <div className="p-6 sm:p-8">
                  <div className="flex flex-wrap items-center gap-3 mb-4">
                    <span className="bg-[#0284c7] text-white text-xs font-extrabold w-8 h-8 rounded-full flex items-center justify-center shrink-0 shadow-sm">
                      {project.id}
                    </span>
                    <h3 className="text-lg sm:text-xl font-black text-slate-900 leading-snug flex-grow">
                      {project.title}
                    </h3>
                    <span className="bg-sky-50 text-[#0369a1] border border-sky-200/80 text-[10px] font-extrabold px-3.5 py-1 rounded-full uppercase tracking-wider">
                      {project.status}
                    </span>
                  </div>

                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {project.description}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Projects;