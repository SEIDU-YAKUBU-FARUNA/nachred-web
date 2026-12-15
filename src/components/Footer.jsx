// src/components/Footer.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Globe } from 'lucide-react';

const FacebookIcon = () => (
  <svg viewBox="0 0 24 24" className="w-6 h-6 fill-current" aria-hidden="true">
    <path d="M12 2C6.477 2 2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.879V14.89h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.989C18.343 21.129 22 16.99 22 12c0-5.523-4.477-10-10-10z" />
  </svg>
);

const XIcon = () => (
  <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current" aria-hidden="true">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

const InstagramIcon = () => (
  <svg viewBox="0 0 24 24" className="w-6 h-6 fill-none stroke-current" strokeWidth="2" aria-hidden="true">
    <rect x="3" y="3" width="18" height="18" rx="5" ry="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r="1" className="fill-current stroke-none" />
  </svg>
);

const Footer = () => {
  const socialLinks = [
    {
      name: 'Facebook',
      href: 'https://www.facebook.com',
      icon: FacebookIcon,
    },
    {
      name: 'X',
      href: 'https://x.com',
      icon: XIcon,
    },
    {
      name: 'Instagram',
      href: 'https://www.instagram.com',
      icon: InstagramIcon,
    },
  ];

  const quickLinks = [
    { label: 'Home', to: '/' },
    { label: 'History', to: '/about/history' },
    { label: 'The Management', to: '/about/management' },
    { label: 'Departments & Units', to: '/about/departments' },
    { label: 'Partners', to: '/about/partners' },
    { label: 'Research Projects', to: '/library/projects' },
    { label: 'Contact Us', to: '/contact' },
  ];

  const libraryLinks = [
    { label: 'Technical Reports', to: '/library/reports' },
    { label: 'Publications', to: '/library/publications' },
    { label: 'Patents & Innovation', to: '/library/patents' },
    { label: 'Contributions', to: '/library/contributions' },
    { label: 'Gallery', to: '/library/gallery' },
  ];

  return (
    <footer className="w-full max-w-full overflow-x-clip bg-slate-900 text-slate-300 font-sans border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-14 pb-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-slate-800">
          
          {/* Brand & Contact */}
          <div className="min-w-0 flex flex-col items-start">
            
            {/* Logos Container - Flush to the left edge */}
            <div className="flex items-center gap-0 mb-4 shrink-0">
              <a 
                href="https://energy.gov.ng/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="z-10"
              >
                <img
                  src="/images/ecn-logo.png"
                  alt="Energy Commission of Nigeria Logo"
                  className="h-14 sm:h-16 w-auto object-contain"
                />
              </a>
              <img
                src="/images/nachred-logo.png"
                alt="NACHRED Logo"
                className="-ml-3 sm:-ml-4 h-10 sm:h-12 w-auto object-contain rounded-full border border-slate-100 shadow-sm z-20"
              />
            </div>

            <p className="text-xs text-slate-400 leading-relaxed mb-5 text-left">
              National Centre for Hydropower Research and Development, University of Ilorin, Nigeria.
            </p>

            <div className="space-y-2.5 text-xs text-slate-300 text-left">
              <div className="flex items-start gap-2.5">
                <MapPin size={15} className="text-sky-400 shrink-0 mt-0.5" />
                <span>KM 18, Ilorin-Ajase Ipo Road, Adjacent to ARMTI, Ilorin, Kwara State</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone size={15} className="text-sky-400 shrink-0" />
                <span>+2348035817674</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail size={15} className="text-sky-400 shrink-0" />
                <span className="break-all">director.nachred@unilorin.edu.ng </span>
              </div>
                <div className="flex items-center gap-2.5">
                <Mail size={15} className="text-sky-400 shrink-0" />
                <span className="break-all"> director.nachred@energy.gov.ng </span>
              </div>
              <div className="flex items-center gap-2.5">
                <Globe size={15} className="text-sky-400 shrink-0" />
                <a href="https://nachred.energy.gov.ng/" target="_blank" rel="noopener noreferrer" className="hover:text-sky-300 transition-colors">
                    nachred.energy.gov.ng
                </a>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="min-w-0">
            <h3 className="text-xs font-black text-white uppercase tracking-widest mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-xs sm:text-sm">
              {quickLinks.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="text-slate-300 hover:text-sky-300 transition-colors inline-block py-0.5"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Library Links */}
          <div className="min-w-0">
            <h3 className="text-xs font-black text-white uppercase tracking-widest mb-4">
              Library &amp; Research
            </h3>
            <ul className="space-y-2.5 text-xs sm:text-sm">
              {libraryLinks.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="text-slate-300 hover:text-sky-300 transition-colors inline-block py-0.5"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Social Media Icons Only */}
          <div className="min-w-0">
            <h3 className="text-xs font-black text-white uppercase tracking-widest mb-4">
              Social Media
            </h3>
            <p className="text-xs text-slate-400 leading-relaxed mb-5">
              Connect with NACHRED across our official platforms.
            </p>

            <div className="flex items-center gap-4">
              {socialLinks.map((social) => {
                const IconComponent = social.icon;
                return (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.name}
                    className="w-10 h-10 rounded-full flex items-center justify-center text-slate-300 hover:text-white hover:bg-sky-600/20 transition-colors"
                  >
                    <IconComponent />
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        {/* Bottom Copyright Strip */}
        <div className="pt-6 flex flex-col sm:flex-row justify-between items-center gap-3 text-xs text-slate-400">
          <p className="text-center sm:text-left">
            &copy; {new Date().getFullYear()} NACHRED — National Centre for Hydropower Research and Development. All rights reserved.
          </p>
          <div className="flex space-x-4 mt-4 sm:mt-0">
            <a href="#" className="hover:text-sky-300 transition-colors">Sitemap</a>
            <a href="#" className="hover:text-sky-300 transition-colors">FAQ</a>
            <a href="#" className="hover:text-sky-300 transition-colors">Policies</a>
            <a href="#" className="hover:text-sky-300 transition-colors">Support</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;