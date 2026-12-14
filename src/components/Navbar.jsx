// src/components/Navbar.jsx
import React, { useState, useEffect, useRef } from 'react';
import { ChevronDown, Menu, X, ExternalLink } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

const ABOUT_LINKS = [
  { to: '/about/history', label: 'History' },
  { to: '/about/management', label: 'The Management' },
  { to: '/about/departments', label: 'Departments and Units' },
  { to: '/about/partners', label: 'Partners' },
];

const LIBRARY_LINKS = [
  { to: '/library/reports', label: 'Reports' },
  { to: '/library/publications', label: 'Publications' },
  { to: '/library/patents', label: 'Patents & Innovation' },
  { to: '/library/projects', label: 'Research Projects' },
  { to: '/library/contributions', label: 'Contributions' },
  { to: '/library/gallery', label: 'Gallery' },
];

const ECN_NEWS_URL = 'https://www.energy.gov.ng/news.html';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null); // 'about' | 'news' | 'library' | null
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [newsModalOpen, setNewsModalOpen] = useState(false);
  const { pathname } = useLocation();
  const navRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close dropdowns and mobile drawer on route change
  useEffect(() => {
    setOpenDropdown(null);
    setMobileMenuOpen(false);
  }, [pathname]);

  // Close dropdown when clicking outside
  useEffect(() => {
    const onPointerDown = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setOpenDropdown(null);
      }
    };
    document.addEventListener('mousedown', onPointerDown);
    document.addEventListener('touchstart', onPointerDown, { passive: true });
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      document.removeEventListener('touchstart', onPointerDown);
    };
  }, []);

  // Close ECN News modal on Escape key and lock background scroll while open
  useEffect(() => {
    if (!newsModalOpen) return;

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setNewsModalOpen(false);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [newsModalOpen]);

  const toggleDropdown = (key) => {
    setOpenDropdown((prev) => (prev === key ? null : key));
  };

  const handleOpenEcnNews = () => {
    setOpenDropdown(null);
    setMobileMenuOpen(false);
    setNewsModalOpen(true);
  };

  const linkBase =
    'relative font-extrabold transition-colors duration-200 whitespace-nowrap py-1.5';
  const isActive = (path) => pathname === path;

  return (
    <>
      <header
        ref={navRef}
        className={`sticky top-0 left-0 right-0 z-50 w-full max-w-full font-sans transition-all duration-300 border-b ${
          scrolled
            ? 'bg-white/95 backdrop-blur-md shadow-lg shadow-[#06182c]/10 border-sky-200/80'
            : 'bg-white/95 backdrop-blur-sm shadow-sm border-sky-100'
        }`}
      >
        <div
          className={`max-w-7xl mx-auto px-4 sm:px-6 flex justify-between items-center gap-4 transition-all duration-300 ${
            scrolled ? 'py-2 md:py-3' : 'py-3 md:py-4'
          }`}
        >
          {/* Logo Area - Responsive Sizes */}
          <div className="flex items-center gap-2 sm:gap-4 shrink-0 min-w-0">
            
            {/* Logos Container - Shrinks on small screens */}
            <div className="flex items-center gap-0 shrink-0">
              <a 
                href="https://energy.gov.ng/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="transition-transform duration-300 hover:scale-105 z-10"
              >
                <img
                  src="/images/ecn-logo.png"
                  alt="Energy Commission of Nigeria Logo"
                  className="h-10 sm:h-16 md:h-20 w-auto object-contain"
                />
              </a>

              <Link 
                to="/" 
                className="-ml-2 sm:-ml-5 md:-ml-8 transition-transform duration-300 hover:scale-105 shrink-0 z-20"
              >
                <img
                  src="/images/nachred-logo.png"
                  alt="NACHRED Logo"
                  className="h-8 sm:h-12 md:h-16 w-auto object-contain rounded-full border border-slate-100 shadow-sm"
                />
              </Link>
            </div>

            {/* Text Container - Dynamic based on screen size */}
            <Link to="/" className="flex flex-col min-w-0 group">
              {/* Mobile & Tablet View (Visible from sm to md) */}
              <div className="flex md:hidden flex-col">
                <span className="text-[12px] sm:text-[14px] font-black text-[#06182c] uppercase leading-tight tracking-wider group-hover:text-[#0284c7] transition-colors">
                  NACHRED
                </span>
                <p className="text-[8px] sm:text-[9px] font-extrabold text-[#64748b] uppercase tracking-widest mt-0.5">
                  University of Ilorin Campus
                </p>
              </div>

              {/* Desktop View (Visible from md and up) */}
              <div className="hidden md:flex flex-col">
                <span className="text-[13px] lg:text-[14px] font-black text-[#06182c] uppercase leading-[1.15] tracking-normal group-hover:text-[#0284c7] transition-colors">
                  National Centre for Hydropower<br/>Research and Development
                </span>
                <p className="text-[10px] font-extrabold text-[#64748b] uppercase tracking-widest mt-1">
                  University of Ilorin Campus
                </p>
              </div>
            </Link>
          </div>

          {/* Desktop Navigation Links (Hidden below lg) */}
          <nav className="hidden lg:flex items-center gap-4 xl:gap-6 text-xs md:text-sm font-extrabold text-[#06182c] uppercase tracking-wider">
            <Link
              to="/"
              className={`${linkBase} ${
                isActive('/')
                  ? 'text-[#0284c7] after:content-[""] after:absolute after:-bottom-1 after:left-0 after:w-full after:h-1 after:bg-gradient-to-r after:from-[#0284c7] after:to-cyan-400 after:rounded-full'
                  : 'hover:text-[#0284c7]'
              }`}
            >
              Home
            </Link>

            {/* About Us Dropdown */}
            <div className="relative">
              <button
                type="button"
                aria-expanded={openDropdown === 'about'}
                onClick={() => toggleDropdown('about')}
                className={`relative flex items-center gap-1.5 font-extrabold hover:text-[#0284c7] transition-colors py-2 uppercase text-xs md:text-sm tracking-wider cursor-pointer whitespace-nowrap ${
                  pathname.startsWith('/about')
                    ? 'text-[#0284c7] after:content-[""] after:absolute after:-bottom-1 after:left-0 after:w-full after:h-1 after:bg-gradient-to-r after:from-[#0284c7] after:to-cyan-400 after:rounded-full'
                    : ''
                }`}
              >
                About Us
                <ChevronDown
                  size={15}
                  strokeWidth={2.75}
                  className={`transition-transform duration-200 ${
                    openDropdown === 'about' ? 'rotate-180 text-[#0284c7]' : ''
                  }`}
                />
              </button>

              <div
                className={`absolute top-full left-0 mt-1 w-56 bg-white shadow-xl shadow-[#06182c]/10 border border-sky-100 rounded-2xl transition-all duration-200 flex flex-col py-2.5 normal-case tracking-normal font-bold text-sm z-50 ${
                  openDropdown === 'about'
                    ? 'opacity-100 visible translate-y-0'
                    : 'opacity-0 invisible -translate-y-1 pointer-events-none'
                }`}
              >
                {ABOUT_LINKS.map((item) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    className={`px-4 py-2.5 font-bold transition-colors ${
                      isActive(item.to)
                        ? 'bg-sky-50 text-[#0284c7] border-l-2 border-[#0284c7]'
                        : 'text-slate-700 hover:bg-sky-50 hover:text-[#0284c7]'
                    }`}
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>

            {/* News Dropdown (SEPARATED) */}
            <div className="relative">
              <button
                type="button"
                aria-expanded={openDropdown === 'news'}
                onClick={() => toggleDropdown('news')}
                className={`relative flex items-center gap-1.5 font-extrabold hover:text-[#0284c7] transition-colors py-2 uppercase text-xs md:text-sm tracking-wider cursor-pointer whitespace-nowrap ${
                  newsModalOpen || isActive('/news')
                    ? 'text-[#0284c7] after:content-[""] after:absolute after:-bottom-1 after:left-0 after:w-full after:h-1 after:bg-gradient-to-r after:from-[#0284c7] after:to-cyan-400 after:rounded-full'
                    : ''
                }`}
              >
                News
                <ChevronDown
                  size={15}
                  strokeWidth={2.75}
                  className={`transition-transform duration-200 ${
                    openDropdown === 'news' ? 'rotate-180 text-[#0284c7]' : ''
                  }`}
                />
              </button>

              <div
                className={`absolute top-full left-0 mt-1 w-56 bg-white shadow-xl shadow-[#06182c]/10 border border-sky-100 rounded-2xl transition-all duration-200 flex flex-col py-2.5 normal-case tracking-normal font-bold text-sm z-50 ${
                  openDropdown === 'news'
                    ? 'opacity-100 visible translate-y-0'
                    : 'opacity-0 invisible -translate-y-1 pointer-events-none'
                }`}
              >
                <button
                  type="button"
                  onClick={handleOpenEcnNews}
                  className="w-full text-left px-4 py-2.5 font-bold text-slate-700 hover:bg-sky-50 hover:text-[#0284c7] transition-colors cursor-pointer"
                >
                  ECN News
                </button>

                {/* Separated NACHRED News Link */}
                <Link
                  to="/news"
                  onClick={() => setOpenDropdown(null)}
                  className={`px-4 py-2.5 font-bold transition-colors ${
                    isActive('/news')
                      ? 'bg-sky-50 text-[#0284c7] border-l-2 border-[#0284c7]'
                      : 'text-slate-700 hover:bg-sky-50 hover:text-[#0284c7]'
                  }`}
                >
                  NACHRED News
                </Link>
              </div>
            </div>

            {/* Library Dropdown */}
            <div className="relative">
              <button
                type="button"
                aria-expanded={openDropdown === 'library'}
                onClick={() => toggleDropdown('library')}
                className={`relative flex items-center gap-1.5 font-extrabold hover:text-[#0284c7] transition-colors py-2 uppercase text-xs md:text-sm tracking-wider cursor-pointer whitespace-nowrap ${
                  pathname.startsWith('/library')
                    ? 'text-[#0284c7] after:content-[""] after:absolute after:-bottom-1 after:left-0 after:w-full after:h-1 after:bg-gradient-to-r after:from-[#0284c7] after:to-cyan-400 after:rounded-full'
                    : ''
                }`}
              >
                Library
                <ChevronDown
                  size={15}
                  strokeWidth={2.75}
                  className={`transition-transform duration-200 ${
                    openDropdown === 'library' ? 'rotate-180 text-[#0284c7]' : ''
                  }`}
                />
              </button>

              <div
                className={`absolute top-full right-0 mt-1 w-64 bg-white shadow-xl shadow-[#06182c]/10 border border-sky-100 rounded-2xl transition-all duration-200 flex flex-col py-2.5 normal-case tracking-normal font-bold text-sm z-50 ${
                  openDropdown === 'library'
                    ? 'opacity-100 visible translate-y-0'
                    : 'opacity-0 invisible -translate-y-1 pointer-events-none'
                }`}
              >
                {LIBRARY_LINKS.map((item) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    className={`px-4 py-2.5 font-bold transition-colors ${
                      isActive(item.to)
                        ? 'bg-sky-50 text-[#0284c7] border-l-2 border-[#0284c7]'
                        : 'text-slate-700 hover:bg-sky-50 hover:text-[#0284c7]'
                    }`}
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>

            <Link
              to="/contact"
              className={`${linkBase} ${
                isActive('/contact')
                  ? 'text-[#0284c7] after:content-[""] after:absolute after:-bottom-1 after:left-0 after:w-full after:h-1 after:bg-gradient-to-r after:from-[#0284c7] after:to-cyan-400 after:rounded-full'
                  : 'hover:text-[#0284c7]'
              }`}
            >
              Contact Us
            </Link>
          </nav>

          {/* Mobile Menu Toggle Button */}
          <button
            type="button"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="lg:hidden p-2 rounded-xl border border-sky-200/80 text-[#06182c] hover:bg-sky-50 hover:text-[#0284c7] hover:border-sky-300 transition-colors cursor-pointer shrink-0"
          >
            {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {/* Mobile & Tablet Drawer Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-white border-t border-sky-100 shadow-xl max-h-[calc(100vh-5rem)] overflow-y-auto">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex flex-col gap-1 text-sm font-bold text-[#06182c]">
              <Link
                to="/"
                className={`px-3.5 py-2.5 rounded-xl uppercase tracking-wider text-xs font-extrabold ${
                  isActive('/') ? 'bg-sky-50 text-[#0284c7]' : 'hover:bg-sky-50/60'
                }`}
              >
                Home
              </Link>

              {/* Mobile About Us Accordion */}
              <div className="border-t border-slate-100 pt-1 mt-1">
                <button
                  type="button"
                  onClick={() => toggleDropdown('mobile-about')}
                  className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl uppercase tracking-wider text-xs font-extrabold text-[#06182c] hover:bg-sky-50/60 cursor-pointer"
                >
                  <span className={pathname.startsWith('/about') ? 'text-[#0284c7]' : ''}>
                    About Us
                  </span>
                  <ChevronDown
                    size={16}
                    className={`transition-transform duration-200 ${
                      openDropdown === 'mobile-about' ? 'rotate-180 text-[#0284c7]' : ''
                    }`}
                  />
                </button>
                {openDropdown === 'mobile-about' && (
                  <div className="pl-4 pr-2 pb-2 flex flex-col gap-1">
                    {ABOUT_LINKS.map((item) => (
                      <Link
                        key={item.to}
                        to={item.to}
                        className={`px-3 py-2 rounded-xl text-sm ${
                          isActive(item.to)
                            ? 'bg-sky-50 text-[#0284c7]'
                            : 'text-slate-600 hover:bg-sky-50 hover:text-[#0284c7]'
                        }`}
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              {/* Mobile News Accordion (SEPARATED) */}
              <div className="border-t border-slate-100 pt-1 mt-1">
                <button
                  type="button"
                  onClick={() => toggleDropdown('mobile-news')}
                  className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl uppercase tracking-wider text-xs font-extrabold text-[#06182c] hover:bg-sky-50/60 cursor-pointer"
                >
                  <span className={newsModalOpen || isActive('/news') ? 'text-[#0284c7]' : ''}>
                    News
                  </span>
                  <ChevronDown
                    size={16}
                    className={`transition-transform duration-200 ${
                      openDropdown === 'mobile-news' ? 'rotate-180 text-[#0284c7]' : ''
                    }`}
                  />
                </button>
                {openDropdown === 'mobile-news' && (
                  <div className="pl-4 pr-2 pb-2 flex flex-col gap-1">
                    <button
                      type="button"
                      onClick={handleOpenEcnNews}
                      className="w-full text-left px-3 py-2 rounded-xl text-sm text-slate-600 hover:bg-sky-50 hover:text-[#0284c7] cursor-pointer"
                    >
                      ECN News
                    </button>
                    {/* Separated NACHRED News Mobile Link */}
                    <Link
                      to="/news"
                      className={`px-3 py-2 rounded-xl text-sm ${
                        isActive('/news')
                          ? 'bg-sky-50 text-[#0284c7]'
                          : 'text-slate-600 hover:bg-sky-50 hover:text-[#0284c7]'
                      }`}
                    >
                      NACHRED News
                    </Link>
                  </div>
                )}
              </div>

              {/* Mobile Library Accordion */}
              <div className="border-t border-slate-100 pt-1 mt-1">
                <button
                  type="button"
                  onClick={() => toggleDropdown('mobile-library')}
                  className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl uppercase tracking-wider text-xs font-extrabold text-[#06182c] hover:bg-sky-50/60 cursor-pointer"
                >
                  <span className={pathname.startsWith('/library') ? 'text-[#0284c7]' : ''}>
                    Library
                  </span>
                  <ChevronDown
                    size={16}
                    className={`transition-transform duration-200 ${
                      openDropdown === 'mobile-library' ? 'rotate-180 text-[#0284c7]' : ''
                    }`}
                  />
                </button>
                {openDropdown === 'mobile-library' && (
                  <div className="pl-4 pr-2 pb-2 flex flex-col gap-1">
                    {LIBRARY_LINKS.map((item) => (
                      <Link
                        key={item.to}
                        to={item.to}
                        className={`px-3 py-2 rounded-xl text-sm ${
                          isActive(item.to)
                            ? 'bg-sky-50 text-[#0284c7]'
                            : 'text-slate-600 hover:bg-sky-50 hover:text-[#0284c7]'
                        }`}
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              <Link
                to="/contact"
                className={`px-3.5 py-2.5 rounded-xl uppercase tracking-wider text-xs font-extrabold border-t border-slate-100 pt-2.5 mt-1 ${
                  isActive('/contact') ? 'bg-sky-50 text-[#0284c7]' : 'hover:bg-sky-50/60'
                }`}
              >
                Contact Us
              </Link>
            </div>
          </div>
        )}
      </header>

      {/* Large ECN News Iframe Prompt Modal */}
      {newsModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="ecn-news-modal-title"
          className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-6 bg-[#06182c]/80 backdrop-blur-sm"
          onClick={() => setNewsModalOpen(false)}
        >
          <div
            className="w-full max-w-6xl h-[88vh] bg-white rounded-3xl shadow-2xl border border-sky-200 flex flex-col overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Top Bar */}
            <div className="px-4 sm:px-6 py-4 bg-[#06182c] text-white flex flex-wrap items-center justify-between gap-3 border-b border-sky-900/70 shrink-0">
              <div className="min-w-0">
                <span className="text-[10px] font-bold uppercase tracking-widest text-cyan-300 block">
                  Energy Commission of Nigeria (ECN)
                </span>
                <h2
                  id="ecn-news-modal-title"
                  className="text-sm sm:text-base font-black tracking-wide truncate"
                >
                  ECN News
                </h2>
              </div>

              <div className="flex items-center gap-2.5 shrink-0">
                <a
                  href={ECN_NEWS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-[#0284c7] hover:bg-sky-500 text-white font-bold text-xs uppercase tracking-wider px-4 py-2.5 rounded-xl transition-colors shadow-sm"
                >
                  <span>Visit ECN News Page</span>
                  <ExternalLink size={14} />
                </a>

                <button
                  type="button"
                  onClick={() => setNewsModalOpen(false)}
                  className="inline-flex items-center gap-1.5 bg-slate-800 hover:bg-rose-600 text-slate-200 hover:text-white border border-slate-700 hover:border-rose-500 font-bold text-xs uppercase tracking-wider px-4 py-2.5 rounded-xl transition-colors cursor-pointer"
                >
                  <X size={15} />
                  <span>Cancel</span>
                </button>
              </div>
            </div>

            {/* Embedded Iframe Preview */}
            <div className="relative flex-grow w-full bg-slate-100">
              <iframe
                src={ECN_NEWS_URL}
                title="Energy Commission of Nigeria News"
                className="w-full h-full border-0"
                loading="lazy"
              />
            </div>

            {/* Bottom Action Bar */}
            <div className="px-4 sm:px-6 py-3 bg-slate-50 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-600 shrink-0">
              <p>
                Source: <span className="font-semibold text-slate-800">{ECN_NEWS_URL}</span>
              </p>
              <div className="flex items-center gap-3">
                <a
                  href={ECN_NEWS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold text-[#0284c7] hover:underline inline-flex items-center gap-1"
                >
                  <span>Visit ECN News Page</span>
                  <ExternalLink size={13} />
                </a>
                <button
                  type="button"
                  onClick={() => setNewsModalOpen(false)}
                  className="font-bold text-slate-700 hover:text-slate-900 cursor-pointer"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;