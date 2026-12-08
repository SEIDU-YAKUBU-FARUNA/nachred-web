// src/pages/Contributions.jsx
import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  Zap,
  Briefcase,
  GraduationCap,
  Users,
  Award,
  Lightbulb,
  Wrench,
  ArrowRight,
} from 'lucide-react';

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

const Contributions = ({ setTab }) => {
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

  const contributionsData = [
    {
      id: 1,
      eyebrow: 'PILOT INFRASTRUCTURE',
      title: 'Development of a 5kW Small Hydropower Plant',
      description:
        'A small hydropower plant was developed with all the intake structures, the power house and the tailrace at the University of Ilorin. The plant has generated almost 5kW and has been used to power machine tools, TV, satellite decoder system and fan.',
      highlight:
        'Complete civil & electromechanical setup (intake structures, powerhouse, and tailrace) demonstrated on campus at the University of Ilorin.',
      caption: 'University of Ilorin • 5kW Small Hydropower Demonstration',
      icon: <Zap size={18} />,
      image:
        'https://images.unsplash.com/photo-1548337138-e87d889cc369?auto=format&fit=crop&q=80&w=1200',
    },
    {
      id: 2,
      eyebrow: 'TECHNICAL ADVISORY',
      title: 'Consultancy Services',
      description:
        'Consultancy works has been done on various aspects of hydropower technology.',
      highlight:
        'Technical guidance and advisory support across small and medium hydropower engineering applications.',
      caption: 'Hydropower Engineering & Technical Advisory',
      icon: <Briefcase size={18} />,
      image:
        'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&q=80&w=1200',
    },
    {
      id: 3,
      eyebrow: 'CAPACITY BUILDING',
      title: 'Diploma in Hydropower Management & Technology',
      description:
        'A Diploma in Hydropower Management and Technology is being developed with the Centre for Open and Distance Learning, University of Ilorin to provide a platform for training and capacity development in hydropower technology.',
      highlight:
        'Developed in collaboration with the Centre for Open and Distance Learning (CODL), University of Ilorin.',
      caption: 'UNILORIN CODL • Hydropower Training & Capacity Platform',
      icon: <GraduationCap size={18} />,
      image:
        'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&q=80&w=1200',
    },
    {
      id: 4,
      eyebrow: '18TH – 19TH SEPTEMBER 2012',
      title: '2-Day Workshop on Operational Impact (2012)',
      description:
        "A workshop on Operational Impact of Hydropower Generation on Host Communities and Lowland Areas in Kwara, Kogi, Kebbi and Niger States was organized by ECN and NACHRED on 18th-19th September 2012. It brought out the plight of the communities in hydropower producing areas and a bill was further developed for the establishment of HYPPADEC.",
      highlight:
        'Focused on host and lowland communities across Kwara, Kogi, Kebbi, and Niger States, supporting legislative groundwork for HYPPADEC.',
      caption: 'ECN & NACHRED Workshop • Host Communities & HYPPADEC',
      icon: <Users size={18} />,
      image:
        'https://images.unsplash.com/photo-1515169067868-5387ec356754?auto=format&fit=crop&q=80&w=1200',
    },
    {
      id: 5,
      eyebrow: '10TH – 11TH SEPTEMBER 2013',
      title: '15kW Mobile Solar Inverter Exhibition (2013)',
      description:
        "Our 15kW mobile solar Inverter was exhibited at the National Office for Technological Acquisition and Promotion (NOTAP) National Exhibition tagged: 'Investors and Innovators Techmart for Commercialization', held at NOTAP Arena, Blantyre Street, Abuja on the 10th to 11th September, 2013.",
      highlight:
        'Showcased at NOTAP Arena, Abuja under "Investors and Innovators Techmart for Commercialization".',
      caption: 'NOTAP Techmart Exhibition, Abuja • 15kW Mobile Solar Inverter',
      icon: <Lightbulb size={18} />,
      image:
        'https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&q=80&w=1200',
    },
    {
      id: 6,
      eyebrow: '2018 – 2024',
      title: 'Annual Technology & Innovation Expo (2018 – 2024)',
      description:
        'Annual participation of the Technology and Innovation Expo (2018 – 2024); organized by the Federal Ministry of Innovation, Science and Technology, Nigeria.',
      highlight:
        'Sustained national exhibition presence organized by the Federal Ministry of Innovation, Science and Technology, Nigeria.',
      caption: 'Federal Ministry of Innovation, Science & Technology Expo',
      icon: <Award size={18} />,
      image:
        'https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&q=80&w=1200',
    },
    {
      id: 7,
      eyebrow: '23RD – 24TH NOVEMBER 2021',
      title: '2-Day Workshop on Indigenization (2021)',
      description:
        'A Two-Day Workshop And Exhibition On Small Hydropower Development For Off-Grid Electrification: An Indigenization Approach was organized at the University Of Ilorin Auditorium On 23rd – 24th November, 2021 Jointly Organised By The National Centre For Hydropower Research And Development (Energy Commission Of Nigeria) And Rhocom Technology Ltd.',
      highlight:
        'Jointly organized by NACHRED (Energy Commission of Nigeria) and Rhocom Technology Ltd at the University of Ilorin Auditorium.',
      caption: 'University of Ilorin Auditorium • Off-Grid Small Hydropower',
      icon: <Wrench size={18} />,
      image:
        'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&q=80&w=1200',
    },
  ];

  const impactMetrics = [
    {
      label: 'Campus Hydro Pilot',
      value: '5 kW Small Hydropower Plant',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M13 2L4 14h7l-1 8 10-12h-7l0-8z" />
        </svg>
      ),
    },
    {
      label: 'Key Milestones',
      value: '7 Sector & Policy Initiatives',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
    },
    {
      label: 'Institutional Base',
      value: 'UNILORIN & ECN',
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
            Other Relevant Contributions To The Energy Sector
          </p>

          <h1 className="text-3xl md:text-4xl lg:text-5xl font-black mb-3 tracking-tight leading-[1.15] text-white drop-shadow-[0_3px_14px_rgba(0,0,0,0.75)] animate-[fadeInUp_0.9s_ease-out_0.25s_both]">
            Our <span className="text-sky-300 drop-shadow-[0_3px_14px_rgba(0,0,0,0.8)]">Contributions</span>
          </h1>

          <p className="text-sm md:text-base text-slate-100 max-w-2xl mx-auto leading-relaxed font-medium drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)] animate-[fadeInUp_1s_ease-out_0.4s_both]">
            NACHRED&apos;s contributions extend beyond academic research into practical applications, policy development, and national capacity building.
          </p>
        </div>
      </section>

      {/* ============= 2. FLOATING METRICS BAR ============= */}
      <section className="max-w-6xl mx-auto px-4 -mt-6 relative z-20 mb-14">
        <Reveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 bg-slate-900/95 border border-slate-800/80 p-4 rounded-3xl shadow-2xl backdrop-blur-xl text-white">
            {impactMetrics.map((metric) => (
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

      {/* ============= 3. MILESTONES IN ALTERNATING EDITORIAL TEMPLATE ============= */}
      <section className="max-w-6xl mx-auto px-4 py-6">
        <div className="bg-white rounded-3xl p-6 sm:p-10 md:p-14 border border-slate-100 shadow-xl shadow-slate-100 space-y-16 md:space-y-20">
          {contributionsData.map((item, index) => {
            const mediaFirstOnDesktop = index % 2 === 1;

            return (
              <Reveal key={item.id} delay={index * 70}>
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                  {/* Text Column */}
                  <div
                    className={`lg:col-span-6 space-y-4 ${
                      mediaFirstOnDesktop ? 'lg:order-2' : 'lg:order-1'
                    }`}
                  >
                    <div className="inline-flex items-center gap-2 bg-sky-50 border border-sky-200/80 text-[#0284c7] px-3 py-1 rounded-md text-[11px] font-extrabold uppercase tracking-wider">
                      {item.icon}
                      <span>{item.eyebrow}</span>
                    </div>

                    <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight leading-snug">
                      {item.title}
                    </h2>

                    <p className="text-sm text-slate-600 leading-relaxed">
                      {item.description}
                    </p>

                    <div className="bg-sky-50/70 border-l-4 border-[#0284c7] rounded-r-xl p-4 text-xs sm:text-sm text-slate-700 leading-relaxed">
                      <span className="font-bold text-[#0369a1]">Key Highlight: </span>
                      {item.highlight}
                    </div>
                  </div>

                  {/* Image Card Column */}
                  <div
                    className={`lg:col-span-6 ${
                      mediaFirstOnDesktop ? 'lg:order-1' : 'lg:order-2'
                    }`}
                  >
                    <div className="bg-white rounded-2xl border border-slate-200/80 shadow-md overflow-hidden group hover:shadow-xl hover:border-sky-300 transition-all duration-300">
                      <div className="h-56 sm:h-64 overflow-hidden relative bg-slate-100">
                        <img
                          src={item.image}
                          alt={item.title}
                          loading="lazy"
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/35 via-transparent to-transparent"></div>
                      </div>
                      <div className="px-4 py-3 bg-slate-50/90 border-t border-slate-100 text-center">
                        <p className="text-xs font-medium text-slate-500">
                          {item.caption}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* ============= 4. COLLABORATION CTA BANNER ============= */}
      <section className="max-w-6xl mx-auto px-4 pt-12">
        <Reveal delay={120}>
          <div
            className="relative rounded-3xl p-8 sm:p-12 text-center text-white overflow-hidden shadow-2xl border border-sky-400/20"
            style={{
              backgroundImage:
                'radial-gradient(circle at 50% 15%, rgba(2, 132, 199, 0.35), transparent 60%), linear-gradient(135deg, #082f49 0%, #0c4a6e 55%, #0f172a 100%)',
            }}
          >
            <div className="relative z-10 max-w-2xl mx-auto">
              <span className="inline-block bg-slate-950/55 border border-sky-300/30 px-4 py-1.5 rounded-full text-[11px] font-bold uppercase tracking-wider text-sky-200 mb-5 backdrop-blur-sm">
                Research &amp; Capacity Building
              </span>

              <h2 className="text-2xl sm:text-3xl font-black uppercase tracking-tight mb-3">
                Explore NACHRED <span className="text-sky-300">Initiatives</span>
              </h2>

              <p className="text-xs sm:text-sm text-sky-100/90 leading-relaxed mb-7">
                Learn more about our research projects, partner institutions, or connect with our team for collaborative energy solutions.
              </p>

              <div className="flex flex-wrap items-center justify-center gap-4">
                <Link
                  to="/library/projects"
                  onClick={() => handleNavigate('projects')}
                  className="inline-flex items-center gap-2 bg-[#0284c7] hover:bg-sky-500 text-white font-bold px-6 py-3.5 rounded-xl text-xs uppercase tracking-wider transition-all duration-300 shadow-lg hover:-translate-y-0.5 cursor-pointer"
                >
                  <span>Research Projects</span>
                  <ArrowRight size={15} />
                </Link>
                <Link
                  to="/contact"
                  onClick={() => handleNavigate('contact')}
                  className="inline-flex items-center gap-2 bg-slate-900/75 hover:bg-slate-900 text-white border border-white/25 font-bold px-6 py-3.5 rounded-xl text-xs uppercase tracking-wider transition-all duration-300 hover:-translate-y-0.5 cursor-pointer"
                >
                  <span>Contact Us</span>
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
};

export default Contributions;