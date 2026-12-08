// src/pages/Management.jsx
import React, { useState, useEffect, useRef } from 'react';
import { MapPin, Mail } from 'lucide-react';

const MANAGEMENT_HERO_IMAGE =
  'https://images.pexels.com/photos/1108572/pexels-photo-1108572.jpeg?auto=compress&cs=tinysrgb&w=1920';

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

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // 1. Top Executive Team
  const executiveTeam = [
    {
      name: "Prof. Omodele Abiodun A. Eletta",
      role: "Director, NACHRED",
      subtitle: "National Centre for Hydropower Research & Development",
      image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80"
    },
    {
      name: "Dr. Oluwatoyin OLUGBEMI",
      role: "Ag. Director",
      subtitle: "National Centre for Hydropower Research & Development",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80"
    }
  ];

  // 2. NACHRED Staff Directory
  const nachredStaff = [
    { name: "Stella Olatoun FOLAYAN", role: "Head of Administration (Human Resources)", image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80" },
    { name: "Abass BALOGUN", role: "Head of Procurement Unit", image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80" },
    { name: "Qosum Tokunbo JIMOH", role: "Head of General Services", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80" },
    { name: "Abdulrasaq Apalando MOHAMMED", role: "Chief Research Officer", image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80" },
    { name: "Akinola Sunday OLADEJI", role: "Chief Research Officer", image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80" },
    { name: "Laniyi, Laniran LADOKUN", role: "Chief Research Officer", image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80" },
    { name: "Abdulrasak Ayinla CHINDO", role: "Chief Research Officer", image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80" },
    { name: "Isa AROWOLO", role: "Driver Mechanic", room: "Reception", image: "https://images.unsplash.com/photo-1552058544-f2b08422138a?auto=format&fit=crop&q=80" },
    { name: "Adedayo I. Thomas", role: "Assistant Chief Tech", image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80" },
    { name: "Mohammed Bello SA’ADU", role: "Asst. Chief Admin. Officer", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80" },
    { name: "Sulaiman Olodan ZUNURAIN", role: "Assistant Chief Administrative officer", image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80" },
    { name: "Dorothy Uduak UKPE", role: "Administration/Chief Clerical Officer", image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80" },
    { name: "Dagba Taiye OLAYIWOLA", role: "Administrative Department/Chief Driver Mechanic", image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80" },
    { name: "Lateefat Oyebimpe HASSAN-AHMED", role: "Principal Legal Officer", image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80" },
    { name: "Usein Taiwo BAKARE", role: "Principal Research Officer", image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80" },
    { name: "Nasiru OYEDEJI", role: "Admin./Principal Admin. Officer", image: "https://images.unsplash.com/photo-1552058544-f2b08422138a?auto=format&fit=crop&q=80" },
    { name: "Mariam Olayinka YAHYA", role: "Principal Confidential Secretary", image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80" },
    { name: "Abisayo Ruth ADELAJA", role: "Senior Research Officer", image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80" },
    { name: "Mustapha Muhammad SABA", role: "Scientific Officer", image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80" },
    { name: "Samuel Dwado NAHUM", role: "Research Officer", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80" },
    { name: "Oladapo Stephen OLAJOLO", role: "Research officer", image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80" },
    { name: "Khalimat Ozichu ABDULKADIR", role: "Research officer", image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80" },
    { name: "Rebecca Omoyeni ADEDEJI", role: "Senior Confidential Secretary", image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80" },
    { name: "Oluwadamilola Jumoke OGUNLEYE", role: "Research Officer", image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80" },
    { name: "Ali Olasunkanmi ZAKARI", role: "Research Officer", image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80" },
    { name: "Daniel Ekpe ITA", role: "Research Officer", image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80" },
    { name: "Abiola Loretta OBAOYE", role: "Research Officer", image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80" },
    { name: "Aileru Toluwalashe Bernard", role: "Researcher", image: "https://images.unsplash.com/photo-1552058544-f2b08422138a?auto=format&fit=crop&q=80" },
    { name: "Zainab Ifeoluwa BELLO", role: "Administration/ Admin. Officer", image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80" },
    { name: "Mariam GEORGE", role: "Admin Officer", image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80" },
    { name: "Paul YASHIM", role: "Senior Executive Officer", image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80" },
    { name: "Dauda, Isiaq AYINDE", role: "Accountant", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80" },
    { name: "Abdur-Razaq Ishola ATANDA", role: "Auditor", image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80" },
    { name: "Omodele Bosede AREMU", role: "Social Welfare Officer", image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80" },
    { name: "Olorunleke ADEBISI", role: "Laboratory Technologist", image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80" },
    { name: "Dauda Sola ALIMI", role: "Senior Technical Officer", image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80" },
    { name: "Sunday Olusegun ROWLAND", role: "Higher Works Superintendent", image: "https://images.unsplash.com/photo-1552058544-f2b08422138a?auto=format&fit=crop&q=80" },
    { name: "Moshood Olayiwola SALIU", role: "Works Superintendent", image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80" }
  ];

  // 3. Finance & Account Staff
  const financeStaff = [
    {
      name: "Nicholas Ogako OCHEME",
      role: "Head, Finance and Account",
      room: "Room 13, NACHRED Building, KM 18, Ajase-Ipo Road, Ilorin",
      bio: "Graduate of Accountancy from Ambrose Alli University Ekpoma. Holds a Master's in Public Sector Accounting from Nasarawa State University, Keffi. Fellow of the Association of Chartered System Accountants USA, and member of ANAN.",
      email: null,
      image: "https://images.unsplash.com/photo-1556157382-97eda2d62296?auto=format&fit=crop&q=80"
    },
    {
      name: "Kayode Suleiman ZUBAIR",
      role: "Account and Finance / Assistant Chief Executive Officer",
      room: "Room 17, NACHRED Building, KM 18, Ajase-Ipo Road, Ilorin",
      bio: "Holds a BSc (Hons) in Accounting and a PG Diploma in Management. Certified National Accountant (CNA). Head of Other Charges and Advances Unit.",
      email: "zubairsk.nachred@abdulrahman.ng",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80"
    },
    {
      name: "Nusirat Kehinde MUHIBBU-DIN (IBRAHIM)",
      role: "Assistant Chief Administrative Officer (Store) / Finance",
      room: "Room 15, NACHRED Building, University of Ilorin",
      bio: "Saddled with responsibility of all activities related to store and other administrative responsibilities. Holds a Masters degree in Educational Administration and Planning.",
      email: "ibrahimnk.nachred@unilorin.edu.ng",
      image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80"
    },
    {
      name: "Abdulrahman, Olalekan LAWAL",
      role: "Principal Executive Officer (Central Pay Office)",
      room: "Room 09, NACHRED Building, University of Ilorin",
      bio: "Central Pay Officer in the Account section solely responsible for all Payments. Also responsible for balancing and reconciliation of all books of accounts.",
      email: "lawaloa.nachred@unilorin.edu.ng",
      image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80"
    },
    {
      name: "James Agwu UMAHI",
      role: "Accountant",
      room: "Room 17, NACHRED, University of Ilorin",
      bio: "Account officer at the National Centre for Hydropower Development. Attended Imo State University Owerri where he acquired a B.Sc. Economics (Hons).",
      email: "umahija.nachred@abdulrahman.ng",
      image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80"
    }
  ];

  return (
    <div className="font-sans bg-slate-50 text-slate-800 selection:bg-sky-500 selection:text-white pb-24 overflow-x-clip">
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
          transform: translateY(-5px);
          box-shadow: 0 20px 40px -18px rgba(3, 105, 161, 0.3);
        }
      `}</style>

      {/* ============= 1. SUB-HERO BANNER ============= */}
      <section className="relative text-white py-12 md:py-14 px-4 text-center overflow-hidden bg-slate-900">
        <div
          className="absolute inset-0 bg-cover bg-center z-0 opacity-90"
          style={{
            backgroundImage: `url("${MANAGEMENT_HERO_IMAGE}")`,
            transform: `scale(1.06) translateY(${scrollY * 0.08}px)`,
            transition: 'transform 0.2s ease-out',
          }}
        />

        {/* Reference-Matched Slate & Sky Scrim */}
        <div
          className="absolute inset-0 z-10 pointer-events-none"
          style={{
            backgroundImage:
              'radial-gradient(circle at 50% 25%, rgba(2, 132, 199, 0.24), transparent 65%), linear-gradient(180deg, rgba(15, 23, 42, 0.42) 0%, rgba(12, 74, 110, 0.48) 55%, rgba(15, 23, 42, 0.64) 100%)',
          }}
        />

        {/* Subtle Ambient Glows */}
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
            Leadership &amp; Directory &bull; ECN &amp; UNILORIN
          </div>

          <p className="text-sky-200/95 font-bold uppercase tracking-[0.18em] text-[11px] md:text-xs mb-2 drop-shadow-[0_2px_8px_rgba(0,0,0,0.75)] animate-[fadeInUp_0.8s_ease-out_0.1s_both]">
            Meet The Team Driving NACHRED Forward
          </p>

          <h1 className="text-3xl md:text-4xl lg:text-5xl font-black mb-3 tracking-tight leading-[1.15] text-white drop-shadow-[0_3px_14px_rgba(0,0,0,0.75)] animate-[fadeInUp_0.9s_ease-out_0.25s_both]">
            Management &amp;{' '}
            <span className="text-sky-300 drop-shadow-[0_3px_14px_rgba(0,0,0,0.8)]">Staff</span>
          </h1>

          <p className="text-sm md:text-base text-slate-100 max-w-2xl mx-auto leading-relaxed font-medium drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)] animate-[fadeInUp_1s_ease-out_0.4s_both]">
            Dedicated researchers, engineers, administrators, and support personnel advancing hydropower research and manpower development at the University of Ilorin.
          </p>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-6 pt-14 relative z-20">
        {/* --- SECTION 1: EXECUTIVE TEAM --- */}
        <section className="mb-20">
          <Reveal>
            <div className="text-center mb-10">
              <span className="text-xs font-bold text-sky-600 uppercase tracking-widest bg-sky-50 px-3 py-1 rounded-full border border-sky-100 inline-block mb-3">
                Leadership
              </span>
              <h2 className="text-2xl md:text-3xl font-black text-slate-900 mb-2 uppercase tracking-wider">
                Executive Team
              </h2>
              <p className="text-sm text-slate-500 max-w-2xl mx-auto">
                Leadership guiding the overarching strategic vision, research direction, and institutional governance of NACHRED.
              </p>
            </div>
          </Reveal>

          <div className="flex flex-col md:flex-row justify-center items-center md:items-end gap-6 md:gap-8 max-w-4xl mx-auto">
            {executiveTeam.map((exec, index) => (
              <Reveal key={index} delay={index * 140} className="w-full flex justify-center">
                <div
                  className={`bg-white rounded-3xl p-3 border-2 shadow-xl w-full relative group hover-lift transition-all duration-300 ${
                    index === 0 ? 'border-sky-400 max-w-sm z-10' : 'border-sky-200 max-w-[310px]'
                  }`}
                >
                  <div
                    className={`w-full bg-slate-100 rounded-2xl overflow-hidden mb-3 relative ${
                      index === 0 ? 'h-80' : 'h-64'
                    }`}
                  >
                    <img
                      src={exec.image}
                      alt={exec.name}
                      className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>

                  <div
                    className={`py-3 px-4 rounded-xl mb-2 text-center ${
                      index === 0 ? 'bg-[#0369a1]' : 'bg-[#0c4a6e]'
                    }`}
                  >
                    <h3 className="font-bold text-sm md:text-base text-white uppercase tracking-wide">
                      {exec.name}
                    </h3>
                  </div>

                  <div className="bg-sky-50 border border-sky-200 text-slate-900 py-2.5 px-4 rounded-xl text-center">
                    <p className="text-[10px] font-bold uppercase tracking-wider leading-tight">
                      {exec.role}
                      <br />
                      <span className="text-slate-500 font-semibold">{exec.subtitle}</span>
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* --- SECTION 2: NACHRED STAFF --- */}
        <section className="mb-16">
          <Reveal>
            <div className="flex items-center gap-3 mb-8 border-b border-slate-200 pb-4">
              <div className="w-1.5 h-6 bg-[#0284c7] rounded-full"></div>
              <h2 className="text-2xl font-bold text-slate-900 uppercase tracking-wide">
                NACHRED Staff
              </h2>
            </div>
          </Reveal>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {nachredStaff.map((staff, index) => (
              <Reveal key={index} delay={(index % 3) * 90}>
                <div className="h-full bg-white rounded-2xl shadow-sm border border-slate-100 hover:border-sky-200 hover:shadow-md hover-lift transition-all group overflow-hidden flex flex-col">
                  <div className="h-56 w-full relative overflow-hidden bg-slate-100">
                    <img
                      src={staff.image}
                      alt={staff.name}
                      loading="lazy"
                      className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/55 via-transparent to-transparent"></div>
                  </div>

                  <div className="p-5 flex flex-col flex-grow">
                    <h3 className="font-bold text-slate-900 text-lg group-hover:text-[#0284c7] transition-colors">
                      {staff.name}
                    </h3>
                    <p className="text-xs text-[#0369a1] font-bold uppercase mt-1">{staff.role}</p>

                    {staff.room && (
                      <div className="mt-auto pt-3">
                        <p className="text-[10px] text-slate-400 flex items-center gap-1">
                          <MapPin size={10} /> {staff.room}
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* --- SECTION 3: FINANCE & ACCOUNT OFFICE --- */}
        <section>
          <Reveal>
            <div className="flex items-center gap-3 mb-8 border-b border-slate-200 pb-4">
              <div className="w-1.5 h-6 bg-[#0369a1] rounded-full"></div>
              <h2 className="text-2xl font-bold text-slate-900 uppercase tracking-wide">
                Finance &amp; Account Office
              </h2>
            </div>
          </Reveal>

          <div className="grid md:grid-cols-2 gap-6">
            {financeStaff.map((staff, index) => (
              <Reveal key={index} delay={(index % 2) * 110}>
                <div className="h-full bg-white rounded-2xl shadow-sm border border-slate-100 hover:border-sky-200 hover:shadow-md hover-lift transition-all flex flex-col md:flex-row overflow-hidden">
                  <div className="md:w-1/3 h-48 md:h-auto relative overflow-hidden bg-slate-100">
                    <img
                      src={staff.image}
                      alt={staff.name}
                      loading="lazy"
                      className="w-full h-full object-cover object-top"
                    />
                  </div>

                  <div className="md:w-2/3 p-6 flex flex-col">
                    <h3 className="font-bold text-slate-900 text-lg leading-tight">{staff.name}</h3>
                    <p className="text-xs text-[#0369a1] font-bold uppercase mt-1 mb-3">{staff.role}</p>

                    <p className="text-sm text-slate-600 mb-4 flex-grow">{staff.bio}</p>

                    <div className="space-y-2 mt-auto pt-4 border-t border-slate-100">
                      <div className="flex items-center gap-2 text-xs text-slate-500">
                        <MapPin size={14} className="text-[#0284c7] shrink-0" />
                        <span>{staff.room}</span>
                      </div>
                      {staff.email && (
                        <div className="flex items-center gap-2 text-xs text-slate-500">
                          <Mail size={14} className="text-[#0284c7] shrink-0" />
                          <span className="break-all">{staff.email}</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default Management;