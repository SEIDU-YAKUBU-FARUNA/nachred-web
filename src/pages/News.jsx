// src/pages/News.jsx
import React, { useState, useEffect, useRef } from 'react';
import { Calendar, X, Maximize2, ArrowRight } from 'lucide-react';

// 1. HERO IMAGE
const NEWS_HERO_IMAGE = '/images/library.jpg';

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

// 2. COMPLETE NEWS DATA (All 45 Events)
const NEWS_DATA = [
  { id: 1, title: '3rd Yusuf Sagaya Annual Engineering Lecture', date: '2024', desc: 'The Director of NACHRED, Prof. Omodele A. A. Eletta and some staff at the 3rd Yusuf Sagaya Annual Engineering Lecture in Ilorin, Nigeria.', image: '/images/news/yusuf-sagaya.jpg', featured: true },
  { id: 2, title: 'DG ECN Meets New NACHRED Director', date: '2024', desc: 'The DG Energy Commission of Nigeria, Dr. Mustapha Abdullahi with the new Director of the National Centre for Hydropower Research and Development, Prof. Omodele A. Eletta.', image: '/images/news/dg-new-director.jpg' },
  { id: 3, title: 'Arrival at Tunde Idiagbon International Airport', date: '11th October, 2024', desc: 'Arrival of the DG ECN, Dr. Mustapha Abdullahi at Tunde Idiagbon International Airport Ilorin Kwara State, flanked by the Ag. Director NACHRED Dr Oluwatoyin Olugbemi, Alhaji Jimoh Q. T. and Dr Jude Asogwa, Director, Renewable Energy.', image: '/images/news/airport-arrival.jpg' },
  { id: 4, title: 'Arrival at University of Ilorin Senate Building', date: '11th October, 2024', desc: 'Arrival of the DG ECN, Dr. Mustapha Abdullahi at the University of Ilorin Senate Building.', image: '/images/news/senate-arrival.jpg' },
  { id: 5, title: 'Meeting with UNILORIN Vice Chancellor', date: '11th October, 2024', desc: 'The DG ECN, Dr. Mustapha Abdullahi (middle), Dr. Oluwatoyin Olugbemi (left) and the Vice Chancellor University of Ilorin, Prof. Wahab, Egbewole.', image: '/images/news/vc-meeting.jpg' },
  { id: 6, title: 'Past & Present NACHRED Leadership', date: '11th October, 2024', desc: 'Prof. A. W. Salami (immediate past Director, NACHRED), The DG ECN, Dr. Mustapha Abdullahi, the Vice Chancellor University of Ilorin, Prof. Wahab, Egbewole and Dr. Oluwatoyin Olugbemi (Ag. Director, NACHRED).', image: '/images/news/past-director.jpg' },
  { id: 7, title: 'DG ECN and Ag. Director NACHRED', date: '11th October, 2024', desc: 'The DG ECN, Dr. Mustapha Abdullahi and Dr. Oluwatoyin Olugbemi (Ag. Director, NACHRED).', image: '/images/news/dg-adj.jpg' },
  { id: 8, title: 'ECN Leadership Team Visit', date: '11th October, 2024', desc: 'The DG ECN, Dr. Mustapha Abdullahi, Dr. Jude Asogwa, Director RE ECN, Prof. A. W. Salami (immediate past Director, NACHRED), and Dr. Oluwatoyin Olugbemi (Ag. Director, NACHRED).', image: '/images/news/nacred-team.jpg' },
  { id: 9, title: 'Tour of NACHRED Permanent Site', date: '11th October, 2024', desc: 'The DG ECN, Dr. Mustapha Abdullahi, Prof. A. W. Salami (immediate past Director, NACHRED), and Dr. Oluwatoyin Olugbemi (Ag. Director, NACHRED) at the NACHRED Permanent Site under Construction.', image: '/images/news/permanent-site.jpg' },
  { id: 10, title: 'Group Photo at NACHRED Permanent Site', date: '11th October, 2024', desc: 'The DG ECN, Dr. Mustapha Abdullahi, his entourage and the hosts in a group photo at the NACHRED Permanent site under construction.', image: '/images/news/group-site.jpg' },
  { id: 11, title: 'NACHRED Delegation Visits Kwara State Ministry of Water Resources', date: '2024', desc: 'A delegation from NACHRED, led by the Director, Prof. Omodele A.A. Eletta, visited the Permanent Secretary, Kwara State Ministry of Water Resources, Mrs. Christiana O. Asonibare, to discuss a potential collaboration between the Kwara State Government and the United Nations Industrial Development Organization (UNIDO) on setting up a small-scale hydropower station in the state.', image: '/images/news/water-resources.jpg' },
  { id: 12, title: 'DG ECN Tours UNILORIN Small Hydropower Station', date: '2024', desc: 'The DG Energy Commission of Nigeria, Engr. Dr. Mustapha Abdullahi takes a site tour of the NACHRED Small Hydropower Station at the University of Ilorin, Kwara State Nigeria.', image: '/images/news/shp-tour.jpg' },
  { id: 13, title: 'DG ECN Courtesy Visit to VC UNILORIN', date: '2024', desc: 'The DG Energy Commission of Nigeria, Engr. Dr. Mustapha Abdullahi pays a courtesy visit to the Vice Chancellor of the University of Ilorin, Prof. Wahab Olasupo Egbewole.', image: '/images/news/vc-courtesy.jpg' },
  { id: 14, title: 'Centre Director with Hon. Minister and DG ECN', date: '2024', desc: 'The new Centre Director (Front row; 4th from the left), Prof. Mrs. Omodele Eletta and the erstwhile Hon. Minister Mr. Nnaji and the DG ECN, Dr. Mustapha Abdullahi.', image: '/images/news/hon-minister.jpg' },
  { id: 15, title: 'Technical Tour at PEDI Ilesha', date: '2024', desc: 'NACHRED delegation on a technical tour at PEDI Ilesha.', image: '/images/news/pedi-ilesha.jpg' },
  { id: 16, title: 'Technical Tour at EMDI Akure', date: '2024', desc: 'NACHRED delegation on a technical tour at EMDI Akure.', image: '/images/news/emdi-akure.jpg' },
  { id: 17, title: 'Technical Tour at PEEMADI, Okene', date: '2024', desc: 'NACHRED Delegation on a technical tour at PEEMADI, Okene.', image: '/images/news/peemadi-okene.jpg' },
  { id: 18, title: 'NACHRED Delegates at State Ministry of Water Resources', date: '2024', desc: 'The Centre Director Prof. Omodele A. Eletta (5th from right), other Centre delegates at the State Ministry of Water Resources.', image: '/images/news/state-ministry.jpg' },
  { id: 19, title: 'MoU Signing with Office of the Surveyor General', date: '2024', desc: 'Prof. Omodele Eletta signing the MoU with the Office of the Surveyor General. From left: Dr. Oluwatoyin Olugbemi, Barrister Mrs. Yaro, Surveyor Ahmed, Prof. Omodele Eletta (Centre Director), Surveyor Duniyan (Rep. the Surveyor General), Barrister Mrs. Amali, Engr. Dr. Ladokun, L. Laniyi.', image: '/images/news/mou-signing.jpg' },
  { id: 20, title: 'Meeting with NAPTIN DG', date: '2024', desc: 'Meeting with the DG National Power Training Institute NAPTIN to initiate collaboration with NACHRED. From left: Engr. Dr. Ladokun, L.L., Dr. Olugbemi, Barrister Mrs Yaro, DG NAPTIN Engr. Nagode, NACHRED Director, Prof. Omodele A. A. Eletta and Engr. Aliyu (in charge NAPTIN Training).', image: '/images/news/naptin-meeting.jpg' },
  { id: 21, title: 'NACHRED Team at River Oro, Lafiagi', date: '2024', desc: 'NACHRED team at River Oro in Lafiagi, Kwara State. From left: Engr. Dr. Ladokun, L. L., Surv. Adedayo, I. T., Engr. Dr. Mohammed, A. A., Mr. Sunday Roland & Mr. Ita D. E.', image: '/images/news/river-oro.jpg' },
  { id: 22, title: 'Discharge Measurements & Drone Setup in Lafiagi', date: '2024', desc: 'Taking the discharge measurements in Lafiagi. Figure 17(b): Setting up the NACHRED Drone at Ero-Omola River in Osi L.G.A. Kwara State.', image: '/images/news/drone-setup.jpg' },
  { id: 23, title: 'NACHRED Special Visit to Kwara State Government', date: '2024', desc: 'NACHRED Special Visit to the Kwara State Government. From right: Alhaji Jimoh, Q. T., Hon. Commissioner for Water Resources, Hon. Usman Yunusa-Lade, the Senior Special Assistant (SSA) on Special Duties to the Governor, Alhaji Abdulrazaq Jiddah, Mr. Saadu M. B. & Engr. Dr. Ladokun, L. L.', image: '/images/news/kwara-gov-visit.jpg' },
  { id: 24, title: 'UNIDO Workshop in Abuja', date: '2024', desc: 'The Centre Director, Prof. Omodele A. Eletta (First from left), Dr. Ladokun, L. L. and other participants at the UNIDO Workshop in Abuja.', image: '/images/news/unido-workshop.jpg' },
  { id: 25, title: 'ECN Energy Update in Kigali, Rwanda', date: '2024', desc: 'The erstwhile Minister for Science, Technology and Innovation, Chief Uche Geoffrey Nnaji, the DG ECN, Dr. Abdullahi Mustapha, NACHRED Director (Front row, 3rd from left) and other Centre Directors, Directors of the Commission at the ECN Energy Update in Kigali, Rwanda.', image: '/images/news/kigali-update.jpg' },
  { id: 26, title: 'Visit to UNILORIN Centre for Open and Distant Learning', date: '2024', desc: 'NACHRED Director, Prof. Omodele A. Eletta and other staff at an official visit to the University of Ilorin, Centre for Open and Distant Learning.', image: '/images/news/codl-visit.jpg' },
  { id: 27, title: 'Visitors from Chemical Engineering Department, UNILORIN', date: '2024', desc: 'NACHRED Director, Prof. Omodele A. A. Eletta, receiving visitors from the Chemical Engineering Department of the University of Ilorin.', image: '/images/news/chem-eng-visitors.jpg' },
  { id: 28, title: 'Visitors from NIEEE', date: '2024', desc: 'Prof. Omodele A. Eletta and visitors from the Nigeria Institute for Electrical and Electronic Engineers (NIEEE).', image: '/images/news/nieee-visitors.jpg' },
  { id: 29, title: 'Visitors from N-HYPPADEC', date: '2024', desc: 'NACHRED Director, Prof. Omodele A. Eletta and other staff together with visitors from N-HYPPADEC as they deliver the special message from their newly re-appointed Chairman/CEO Alhaji Abubakar Sadiq Yelwa.', image: '/images/news/nhyppadec-visitors.jpg' },
  { id: 30, title: 'Research Staff at Asa Dam', date: '2024', desc: 'Prof. Omodele Eletta (6th from left) and other research staff at Asa Dam, Kwara State.', image: '/images/news/asa-dam.jpg' },
  { id: 31, title: 'Group Picture with Federal Training Centre Facilitators', date: '2024', desc: 'NACHRED Director, Prof. Omodele Eletta and other staff taking a group picture with special facilitators from the Federal Training Centre, Ilorin, Kwara State.', image: '/images/news/fed-training.jpg' },
  { id: 32, title: 'AFRICA 2025 International Hydropower Conference', date: '2024', desc: 'NACHRED Director, Prof. Omodele A. Eletta at AFRICA 2025 International Hydropower Conference in Ghana.', image: '/images/news/africa-2025.jpg' },
  { id: 33, title: 'Delegation from Forum of Heads of FG Establishments', date: '2024', desc: 'Prof. Omodele A. Eletta, receiving a delegation from the Forum of Heads of FG Establishments in Kwara State.', image: '/images/news/forum-heads.jpg' },
  { id: 34, title: 'FETiCON 2025 Distinguished Service Award', date: '2024', desc: 'Prof. Omodele Eletta receiving the FETiCON 2025 Distinguished Service Award.', image: '/images/news/feticon-award.jpg' },
  { id: 35, title: 'Special Visit by NASENI, EMDI, and PEDI', date: '2024', desc: 'Special visit by NASENI and two of her Centres EMDI, PEDI led by Dr Ajani. Their team was led by Engr. Dr Ajani (Left).', image: '/images/news/naseni-visit.jpg' },
  { id: 36, title: 'COREN State Technical Committee Visit', date: '2024', desc: 'COREN State Technical Committee on a technical visit to NACHRED.', image: '/images/news/coren-visit.jpg' },
  { id: 37, title: 'Visit of NIWE National Chairman', date: '2024', desc: 'Visit of the 9th National Chairman of Nigeria Institution of Water Engineers (NIWE) Engr. Temitope Aboyeji to NACHRED.', image: '/images/news/niwe-chairman.jpg' },
  { id: 38, title: 'Courtesy Visit of National Productivity Centre', date: '2024', desc: 'The management staff of National Productivity Centre on a courtesy visit to NACHRED.', image: '/images/news/npc-visit.jpg' },
  { id: 39, title: 'Geography Department Staff and Students Visit', date: '2024', desc: 'Prof. Eletta with the Staff and students of Geography Department, University of Ilorin.', image: '/images/news/geography-visit.jpg' },
  { id: 40, title: 'Courtesy Visit of MD Agricultural and Rural Mechanization Training Institute', date: '2024', desc: 'Courtesy Visit of the MD Agricultural and Rural Mechanization Training Institute to NACHRED.', image: '/images/news/armti-visit.jpg' },
  { id: 41, title: 'Special Webinar on Hydropower Sustainability Council', date: '2024', desc: 'Special Webinar of Nigeria Hydropower Professional Association in collaboration with NACHRED on Establishing Nigeria Hydropower Sustainability Council.', image: '/images/news/nhpa-webinar.jpg' },
  { id: 42, title: 'NSE Chairman Inauguration', date: '2024', desc: 'NACHRED Director, Prof. Omodele A. Eletta together with the Nigeria Society of Engineers Chairman, Engr. Ahemed Kazeem Jatto on his inauguration day.', image: '/images/news/nse-chairman.jpg' },
  { id: 43, title: 'Inauguration of 9th NIWE National Chairman', date: '2024', desc: 'NACHRED ably represented at the inauguration of the 9th NIWE National Chairman at the Banquet Hall, Government House, Ilorin, Kwara State.', image: '/images/news/niwe-inauguration.jpg' },
  { id: 44, title: '3rd Annual Quiz and Debate Competition', date: '2024', desc: 'Prof. Omodele A. Eletta at the 3rd Annual Quiz and Debate Competition for Engineering Students at the Kwara State Polytechnic, Ilorin, Kwara State.', image: '/images/news/quiz-competition.jpg' },
  { id: 45, title: 'Keynote Address at Quiz and Debate Competition', date: '2024', desc: 'Prof. Omodele A. Eletta delivering a keynote address at the 3rd Annual Quiz and Debate Competition for Engineering Students at the Kwara State Polytechnic, Ilorin, Kwara State.', image: '/images/news/keynote-address.jpg' },
];

const News = () => {
  const [scrollY, setScrollY] = useState(0);
  const [selectedNews, setSelectedNews] = useState(null);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const featuredNews = NEWS_DATA.find(item => item.featured);
  const otherNews = NEWS_DATA.filter(item => !item.featured);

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
            backgroundImage: `url("${NEWS_HERO_IMAGE}")`,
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
            Latest Updates &amp; Events
          </p>

          <h1 className="text-3xl md:text-4xl lg:text-5xl font-black mb-3 tracking-tight leading-[1.15] text-white drop-shadow-[0_3px_14px_rgba(0,0,0,0.75)] animate-[fadeInUp_0.9s_ease-out_0.25s_both]">
            NACHRED <span className="text-[#4B89FF] drop-shadow-[0_3px_14px_rgba(0,0,0,0.8)]">Newsroom</span>
          </h1>

          <p className="text-sm md:text-base text-slate-100 max-w-2xl mx-auto leading-relaxed font-medium drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)] animate-[fadeInUp_1s_ease-out_0.4s_both]">
            Stay informed with the latest activities, site visits, official meetings, and milestones from the National Centre for Hydropower Research and Development.
          </p>
        </div>
      </section>

      {/* ============= 2. FEATURED NEWS ============= */}
      <section className="max-w-6xl mx-auto px-4 -mt-8 relative z-20 mb-16">
        <Reveal>
          <div 
            className="bg-white rounded-3xl p-4 sm:p-6 shadow-2xl border border-slate-100 flex flex-col md:flex-row gap-6 items-center cursor-pointer group hover-lift"
            onClick={() => setSelectedNews(featuredNews)}
          >
            <div className="w-full md:w-1/2 h-72 md:h-96 rounded-2xl overflow-hidden relative bg-slate-100">
              <img
                src={featuredNews.image}
                alt={featuredNews.title}
                className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute top-4 left-4 bg-[#3B7BF6] text-white text-xs font-black px-4 py-1.5 rounded-full uppercase tracking-wider shadow-md">
                Featured News
              </div>
            </div>
            
            <div className="w-full md:w-1/2 md:pl-4">
              <div className="flex items-center gap-2 text-[#3B7BF6] font-bold text-xs uppercase tracking-wider mb-3">
                <Calendar size={14} />
                <span>{featuredNews.date}</span>
              </div>
              <h2 className="text-2xl md:text-3xl font-black text-slate-900 leading-tight mb-4 group-hover:text-[#3B7BF6] transition-colors">
                {featuredNews.title}
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed mb-6 line-clamp-4">
                {featuredNews.desc}
              </p>
              <div className="inline-flex items-center gap-2 text-sm font-bold text-[#3B7BF6]">
                <span>Read Full Story</span>
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* ============= 3. NEWS GRID ============= */}
      <section className="max-w-6xl mx-auto px-4">
        <Reveal>
          <div className="flex items-center gap-4 mb-8 border-b border-slate-200 pb-4">
            <div className="w-1.5 h-7 bg-[#3B7BF6] rounded-full"></div>
            <h2 className="text-2xl md:text-3xl font-black text-slate-900 uppercase tracking-tight">
              Recent <span className="text-[#3B7BF6]">Highlights</span>
            </h2>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {otherNews.map((item, index) => (
            <Reveal key={item.id} delay={index * 50}>
              <div 
                className="bg-white rounded-3xl border border-slate-200 shadow-lg hover:shadow-2xl hover:border-[#3B7BF6] hover:-translate-y-2 transition-all duration-300 group overflow-hidden flex flex-col h-full cursor-pointer"
                onClick={() => setSelectedNews(item)}
              >
                <div className="w-full h-56 bg-slate-100 overflow-hidden relative">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover object-top group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute top-3 right-3 w-8 h-8 bg-slate-900/60 rounded-lg border border-white/20 backdrop-blur-md flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <Maximize2 size={14} />
                  </div>
                </div>

                <div className="p-6 flex flex-col flex-grow">
                  <div className="flex items-center gap-2 text-[#3B7BF6] font-bold text-[10px] uppercase tracking-wider mb-2">
                    <Calendar size={12} />
                    <span>{item.date}</span>
                  </div>
                  <h3 className="text-lg font-black text-slate-900 leading-snug mb-3 group-hover:text-[#3B7BF6] transition-colors line-clamp-2">
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed line-clamp-3 mt-auto">
                    {item.desc}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ============= 4. LIGHTBOX MODAL WITH FULL TEXT ============= */}
      {selectedNews && (
        <div 
          className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/90 backdrop-blur-md p-4 sm:p-8 animate-[fadeInUp_0.3s_ease-out]"
          onClick={() => setSelectedNews(null)}
        >
          <button 
            className="absolute top-6 right-6 text-white hover:text-red-400 bg-white/10 hover:bg-white/20 p-2 rounded-full transition-colors cursor-pointer z-10"
            onClick={() => setSelectedNews(null)}
          >
            <X size={32} />
          </button>

          <div 
            className="w-full max-w-6xl bg-white rounded-3xl overflow-hidden shadow-2xl flex flex-col md:flex-row max-h-[90vh]"
            onClick={(e) => e.stopPropagation()} 
          >
            {/* Image Side */}
            <div className="w-full md:w-3/5 bg-slate-900 flex items-center justify-center p-4 relative">
              <img 
                src={selectedNews.image} 
                alt={selectedNews.title} 
                className="w-full h-full max-h-[85vh] object-contain rounded-xl"
              />
            </div>

            {/* Text Side (Full Story) */}
            <div className="w-full md:w-2/5 p-6 sm:p-8 overflow-y-auto bg-white flex flex-col">
              <div className="flex items-center gap-2 text-[#3B7BF6] font-bold text-xs uppercase tracking-wider mb-4 border-b border-slate-100 pb-3">
                <Calendar size={14} />
                <span>{selectedNews.date}</span>
              </div>
              
              <h2 className="text-xl sm:text-2xl font-black text-slate-900 leading-tight mb-4">
                {selectedNews.title}
              </h2>
              
              <p className="text-sm text-slate-600 leading-relaxed mb-6 flex-grow">
                {selectedNews.desc}
              </p>

              <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 text-xs text-slate-500">
                <p className="font-bold text-[#3B7BF6] uppercase tracking-wider mb-1">NACHRED Media</p>
                <p>National Centre for Hydropower Research and Development, University of Ilorin.</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default News;