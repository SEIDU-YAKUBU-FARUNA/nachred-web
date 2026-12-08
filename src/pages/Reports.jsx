// src/pages/Reports.jsx
import React, { useState, useEffect, useRef } from 'react';
import { FileText, User } from 'lucide-react';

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

const Reports = () => {
  const [scrollY, setScrollY] = useState(0);
  const [expandedIds, setExpandedIds] = useState({});

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleExpand = (id) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const reportsData = [
    {
      id: 1,
      title: 'Survey and Replacement of Incadescent Lamps with Compact Fluorescent Lamps in Selected Estates and Facilities in Ilorin, Kwara State, Nigeria',
      authors: 'K. R. Ajao, H. A. Ajimotokan, M. K. Garba and B. F. Sule',
      summary:
        'The project involved the surveying of organized, medium-sized residential estates facilities that were currently using incandescent lamps and replace same with Compact Fluorescent Lamps (CFLs) with a view of achieving savings in energy consumption. Questionnaires were administered to capture needed data to establish the connection between electricity consumption, electricity saving, waste and the type of lighting in use in the estates and facilities under this pilot scheme. The survey showed a preponderance of use of pin-type incandescent lamps to the screw-type. Over 27,000 CFLs were replaced in all the estates surveyed. This exercise has successfully reduced electricity consumption considerably and overall, more than 30% energy saving was achieved.',
    },
    {
      id: 2,
      title: 'Assessment of Impact of 2010 Flood on Communities along the Lower River Niger in Kogi Local Government Area of Kogi State Nigeria',
      authors: 'A. Usman, I. P. Ifabiyi, K. A. Adeniran, A. A. Akande, A. W. Salami and M. A. Ayansola',
      summary:
        'The aim of the study was to assess the impact of 2010 flood on communities along the lower river Niger in Kogi local government area of Kogi state in Nigeria. The incidence and impact of flood in the lower part of river Niger is fast becoming an annual occurrence. The methods adopted in the study involved observation; administration of questionnaire, village square discussion and photographs with video coverage. It was concluded that the flood along the lower valley of river Niger was induced by low pressure, as a result of long drought in the early part of the year and which caused excessive rainfall may have been responsible for the flood.',
    },
    {
      id: 3,
      title: 'Potential Hydroelectric Power Development at Kampe (Omi) River Dam, Kogi State, Nigeria',
      authors: 'A. W. Salami, B. F. Sule and K. M. Lawal',
      summary:
        'The aim of the study was to establish how to retrofit hydropower generation to Kampe (Omi) multipurpose reservoir using optimization technique. The theoretical evaluation of the hydropower potential of the dam revealed that with 50% and 75% of the estimated excess water in the dam, 3.62 MW and 5.43 MW of hydropower can be generated respectively.',
    },
    {
      id: 4,
      title: 'Systematic Development of an Hydroelectric Generator at the University of Ilorin Dam, Ilorin, Nigeria (Phase I)',
      authors:
        'Akoshile, C. O., Salami, A. W., Bilewu, S. O., Falaiye, O. A., Ibiyemi, T. F., Olorunmaiye, J. A., Olaoye, J. O., Adeleke, O. O., Ajibola, T. B., Sule, B. F., Aweda, J. O. and Adedayo, I. T.',
      summary:
        'This project involved the channeling of the excess water through a penstock for hydropower generation. Hydrological and electro-mechanical assessment was carried out. The hydropower potential of the dam was estimated with generator and turbine efficiencies of 95% and 80% respectively; water supply requirement of 0.05 m3/s at 50%, 75% and 90% reliability as 108, 52 and 34 kW respectively.',
    },
    {
      id: 5,
      title: 'Development of a National Data Bank for Hydropower Resources and Facilities',
      authors: 'Oje, K. and Garba, M. K.',
      summary:
        'The aim of the study was to identify hydropower resources and develop a data bank that can be access globally. The results showed the distribution of hydropower resources all the country.',
    },
    {
      id: 6,
      title: 'Retrofitting Asa Water Supply Dam for Hydroelectric Power Generation',
      authors: 'S. O. Bilewu, A. W. Salami, B. F. Sule, O. O. Adeleke, A. Usman and M. O. Jimoh',
      summary:
        'The aim of the study was to retrofit Asa dam for hydroelectric power generation. It was concluded that this arrangement has the potential to produce about 1.17MW of electricity. This is about half the power requirement of the Asa treatment plant which currently runs on public power supply from the IBEDC.',
    },
    {
      id: 7,
      title: 'Assessment of Hydroelectric Potentials at the Owu and Ero-Omola Falls in Kwara State',
      authors: 'B.F. Sule, K. M. Lawal and K. A. Adeniran',
      summary:
        'The study involved the assessment of hydropower potential of Owu and Ero-omola falls in Kwara state. It was discovered that Owu fall with a hydraulic head of 95.5 m has a potential hydro capacity of 8.81 MW while the Ero-omola fall with an averages discharge of 22.8m3/s and a hydraulic head of 59.4m has a potential hydropower capacity of 8.64MW.',
    },
    {
      id: 8,
      title: 'Resource Assessment of Hydrokinetic Energy Conversion Technology in Lower River Niger Basin',
      authors: 'L. L. Ladokun, A. G. Adeogun, K. R. Ajao and B. F. Sule',
      summary:
        'This study involved a comprehensive resource assessment of the hydrokinetic power potential of the Lower Niger River basin. The total theoretical hydrokinetic power potential of the watershed is 9.925 GW and the total technically recoverable resource is 868.5MW.',
    },
    {
      id: 9,
      title: 'Assessment and Repair of Solar Streetlights in Township and Rural Communities (Kwara, Kogi, Osun, Oyo, Nassarawa and Ekiti States)',
      authors: 'A.S. Oladeji, B. F. Sule, A. Balogun, I. T. Adedayo and B. N. Lawal',
      summary:
        'The study focused on assessment and repair of solar streetlights in town and rural communities of Kwara, Kogi, Osun, Oyo, Nassarawa and Ekiti States. There was no reasonable matching between the PV, battery and the dc load (LED) to the extent that the project only works during the dry season when there is high insolation.',
    },
    {
      id: 10,
      title: 'Impact of Climate Change on Streamflow of the Kainji Lake Basin',
      authors: 'A. A. Mohammed, A. W. Salami, O. G. Okeola, B. F. Sule and A. G. Adeogun',
      summary:
        'This report presents an evaluation of the impacts of climate change on the streamflow in the Kainji Lake basin. Hydro-meteorological data were obtained from NIMET, NIWA and hydrological unit of Kainji hydropower station. These include the minimum and maximum temperature, evaporation, precipitation, runoff and water level for some selected locations in the river Niger catchment in Nigeria and upstream countries. The ANN model results revealed that there was positive relationship between the actual and forecasted runoff for all the selected locations.',
    },
    {
      id: 11,
      title: 'Optimization of Energy Generation at the Kainji Hydropower Reservoir',
      authors: 'A.A. Mohammed, B. F. Sule, A. W. Salami and A. G. Adeogun',
      summary:
        'This study was carried out to optimize energy generation at Kainji hydropower dam in Nigeria using operations and ecological requirement constraints. Optimization approach was used to optimize mean total annual energy generation subject to operation and ecological constraints. Results showed that the optimization approach will increase the total annual energy generation at the station by over 1%.',
    },
    {
      id: 12,
      title: 'Sustainable Sediment Management of Upper Watershed of Jebba Dam for Improved Power Generation',
      authors: 'A.G. Adeogun, B. F. Sule, A.W. Salami, U. T. Bakare and A. A. Mohammed',
      summary:
        'The study investigated the hydrological processes and sediment transport mechanism at the upstream catchments of hydropower reservoirs in Nigeria. The result showed that annual sediment yield in the watershed was estimated as 255.8tons/ha/yr producing about 8.31x 109 tons of sediment between 1985 and 2010.',
    },
    {
      id: 13,
      title: 'Techno-Economic and Environmental Feasibility Study of using Solar Led Streetlight in Nigeria: A Case in the City of Ilorin Kwara State',
      authors: 'A.S. Oladeji, B. F. Sule and O. S. Balogun',
      summary:
        'This work presents techno-economic feasibility study of using solar energy and LED lights for street lightning in Nigeria using the City of Ilorin as a case study. The resells showed that the LED solar street lights additionally save USD 293, 674 in addition to other saving: national electric grid energy.',
    },
    {
      id: 14,
      title: 'Hydropower Potential Assessment of River Oshin at Budo Umoru and Environs in North Central Nigeria',
      authors: 'A. S. Oladeji, A. A. Mohammed, O. S. Balogun, M. F. Akorede and B. F. Sule',
      summary:
        'The assessed the hydropower potential of river Oshin at Babaloma in Ifelodun, Kwara State, Nigeria. A hydrological gauge station was installed along the river section to measure the daily water level for a period of one year (January to December, 2017). The hydropower potential of the river at the sub-basin 9 was estimated as 363.36 kW which is in the range mini hydropower plants (MHP).',
    },
    {
      id: 15,
      title: 'Application of GIS and Site Observations to Complement the Prediction of Magnitude of Flood along Foma River Areas Ilorin Kwara State',
      authors: 'A.A. Chindo, B. F. Sule, O. S. Balogun, A. W. Salami, A. Balogun and I. T. Adedayo',
      summary:
        'This study made use of the Geographical Information System (GIS) tools to derive cross-sectional variables that were significant in complementing the prediction of the magnitude of flood along Foma-river areas. The predictive accuracy of the ordered logit model approximated 81%. While a 10% error in classification was resulting from the harmonization of the precision and the recall values.',
    },
    {
      id: 16,
      title: 'Assessment and Modelling of the Impact of Hydropower Operations on the Ecological Integrity of Jebba Lake, Nigeria',
      authors: 'NACHRED Research Team',
      summary:
        'The technical report focuses on the assessment and modelling of the impact of hydropower operations on the ecological integrity of Jebba Lake, Nigeria.',
    },
    {
      id: 17,
      title: 'Design, Modelling and Simulation of Prototype Darreius-Savonius Hybrid Hydrokinetic Turbine System for Off-grid Power Generation',
      authors: 'NACHRED Research Team',
      summary:
        'The technical report focuses on design, modelling and simulation of prototype Darreius-Savonius Hybrid Hydrokinetic Turbine System for Off-grid Power Generation.',
    },
    {
      id: 18,
      title: 'Hybrid Renewable Energy System for Off-grid Rural Electrification',
      authors: 'NACHRED Research Team',
      summary:
        'The technical report focuses on development of hybrid energy systems for off-grid power generation.',
    },
    {
      id: 19,
      title: 'Development of Small Hydropower System at the Downstream of University of Ilorin Earth Dam',
      authors: 'NACHRED Research Team',
      summary:
        'The technical report focuses on developing small hydropower systems at the downstream of the University of Ilorin earth dam.',
    },
    {
      id: 20,
      title: 'Technical Transaction on A 2-Day Workshop and Exhibition on Small Hydropower Development for Off-grid Electrification: An Indigenization Approach',
      authors: 'NACHRED',
      summary:
        'The technical report focuses on the presentations and recommendations of the 2-day NACHRED workshop on indigenization of the small hydropower technology.',
    },
  ];

  const reportMetrics = [
    {
      label: 'Technical Archive',
      value: `${reportsData.length} Reports`,
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
      ),
    },
    {
      label: 'Core Domains',
      value: 'Hydropower, Floods & Solar',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M13 2L4 14h7l-1 8 10-12h-7l0-8z" />
        </svg>
      ),
    },
    {
      label: 'Institutional Base',
      value: 'NACHRED & UNILORIN',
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
            <span className="w-2 h-2 rounded-full bg-sky-300 animate-pulse"></span>
            Research &amp; Development Outputs
          </div>

          <h1 className="text-3xl md:text-5xl lg:text-6xl font-black mb-6 uppercase tracking-tight leading-[1.15] text-white drop-shadow-[0_3px_14px_rgba(0,0,0,0.75)] animate-[fadeInUp_0.85s_ease-out_0.15s_both]">
            Technical <span className="text-sky-300 drop-shadow-[0_3px_14px_rgba(0,0,0,0.8)]">Reports</span>
          </h1>

          <p className="text-base md:text-lg text-white max-w-2xl mx-auto leading-relaxed font-medium drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)] animate-[fadeInUp_0.95s_ease-out_0.3s_both]">
            Field assessments, feasibility studies, reservoir models, and engineering reports produced by NACHRED researchers.
          </p>
        </div>
      </section>

      {/* ============= 2. FLOATING METRICS BAR ============= */}
      <section className="max-w-6xl mx-auto px-4 -mt-8 relative z-20 mb-12">
        <Reveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 bg-slate-900/95 border border-slate-800/80 p-4 rounded-3xl shadow-2xl backdrop-blur-xl text-white">
            {reportMetrics.map((metric) => (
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

      {/* ============= 3. INTRO CARD & REPORTS LIST ============= */}
      <section className="max-w-6xl mx-auto px-4 relative z-20">
        <div className="bg-white p-6 sm:p-8 rounded-3xl shadow-xl shadow-slate-100 border border-slate-100 mb-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div>
            <span className="text-xs font-bold text-sky-600 uppercase tracking-widest bg-sky-50 px-3 py-1 rounded-full border border-sky-100 inline-block mb-2">
              Technical Archive
            </span>
            <h2 className="text-xl md:text-2xl font-black text-slate-900 uppercase tracking-tight mb-1.5">
              NACHRED Technical Reports <span className="text-[#0284c7]">Database</span>
            </h2>
            <p className="text-xs sm:text-sm text-slate-600">
              Explore the extensive research, surveys, and technical assessments conducted by the Centre.
            </p>
          </div>

          <div className="bg-sky-50 text-[#0369a1] border border-sky-200/80 px-6 py-3.5 rounded-2xl flex items-center gap-3 font-extrabold text-xs uppercase tracking-wider shrink-0 shadow-sm">
            <FileText size={18} className="text-[#0284c7]" />
            <span>{reportsData.length} Documents</span>
          </div>
        </div>

        <div className="space-y-6">
          {reportsData.map((report) => {
            const isExpanded = Boolean(expandedIds[report.id]);
            const isLongSummary = report.summary.length > 240;

            return (
              <div
                key={report.id}
                className="bg-white rounded-3xl shadow-xl shadow-slate-100 border border-slate-100 hover:border-sky-300 hover-lift transition-all duration-300 group overflow-hidden"
              >
                <div className="p-6 sm:p-8 flex items-start gap-4 sm:gap-6">
                  <div className="w-11 h-11 sm:w-12 sm:h-12 bg-slate-900 text-sky-300 border border-sky-400/20 rounded-2xl flex items-center justify-center font-black text-base sm:text-lg shrink-0 shadow-sm group-hover:bg-[#0284c7] group-hover:text-white transition-colors duration-300">
                    {report.id}
                  </div>

                  <div className="flex-grow min-w-0">
                    <h3 className="text-base sm:text-lg font-black text-slate-900 mb-2 leading-snug group-hover:text-[#0284c7] transition-colors">
                      {report.title}
                    </h3>

                    <div className="flex items-start gap-2 mb-4">
                      <User size={14} className="text-[#0284c7] shrink-0 mt-0.5" />
                      <p className="text-xs font-semibold text-slate-500 leading-relaxed">
                        {report.authors}
                      </p>
                    </div>

                    <p
                      className={`text-xs sm:text-sm text-slate-600 leading-relaxed ${
                        isLongSummary && !isExpanded ? 'line-clamp-3' : ''
                      }`}
                    >
                      {report.summary}
                    </p>
                  </div>
                </div>

                <div className="bg-slate-50/90 px-6 sm:px-8 py-3.5 border-t border-slate-100 flex justify-between items-center gap-4">
                  <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                    Technical Report
                  </span>

                  {isLongSummary && (
                    <button
                      type="button"
                      onClick={() => toggleExpand(report.id)}
                      className="text-xs font-bold text-[#0284c7] hover:text-[#0369a1] transition-colors cursor-pointer"
                    >
                      {isExpanded ? 'Show Less' : 'Read More'}
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};

export default Reports;