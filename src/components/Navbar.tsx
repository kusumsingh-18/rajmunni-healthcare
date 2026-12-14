import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown, Calendar, Phone } from 'lucide-react';
import { Logo } from './Logo';
import { CONTACT_INFO } from '../data/healthcareData';

interface NavbarProps {
  onOpenBooking: (prefillService?: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenBooking }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesDropdownOpen, setServicesDropdownOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 15);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
    setServicesDropdownOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const handlePointerDown = (event: PointerEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setServicesDropdownOpen(false);
      }
    };
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
        setServicesDropdownOpen(false);
      }
    };
    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  const serviceCategories = [
    {
      title: 'Physiotherapy & Rehabilitation',
      path: '/physiotherapy',
      desc: 'Joint mobility, pain relief & post-injury recovery',
      accent: 'text-[#1D4ED8]'
    },
    {
      title: 'Naturopathy & Yoga Center',
      path: '/naturopathy-yoga',
      desc: 'Natural diet, hydrotherapy, mud packs & yoga',
      accent: 'text-[#145C43]'
    },
    {
      title: 'Chiropractic Services',
      path: '/chiropractic',
      desc: 'Spinal alignment & postural correction',
      accent: 'text-[#5B21B6]'
    },
    {
      title: 'Cupping Therapy',
      path: '/cupping-therapy',
      desc: 'Myofascial tension relief with sanitized glass cups',
      accent: 'text-[#C2410C]'
    },
    {
      title: 'Ayurvedic Medicine Store',
      path: '/ayurvedic-store',
      desc: 'Pure IMC botanical juices, tablets & wellness remedies',
      accent: 'text-[#B45309]'
    },
    {
      title: 'Prosthetics & Orthotics',
      path: '/prosthetics-orthotics',
      desc: 'Supportive braces, calipers & mobility devices',
      accent: 'text-[#0E7490]'
    },
    {
      title: 'View All Services (Directory)',
      path: '/services',
      desc: 'Complete grouped index of all 27+ treatments',
      isHighlight: true,
      accent: 'text-[#145C43]'
    }
  ];

  const isServicesActive =
    location.pathname === '/services' ||
    location.pathname === '/physiotherapy' ||
    location.pathname === '/chiropractic' ||
    location.pathname === '/cupping-therapy' ||
    location.pathname === '/naturopathy-yoga' ||
    location.pathname === '/ayurvedic-store' ||
    location.pathname === '/prosthetics-orthotics';

  return (
    <header
      className={`sticky top-0 z-40 bg-white/95 backdrop-blur-md transition-all duration-200 border-b border-emerald-200/70 ${
        scrolled ? 'shadow-sm pb-2' : 'pb-2.5 sm:pb-3'
      }`}
    >
      <div className="h-1 w-full bg-gradient-to-r from-[#10B981] via-[#3B82F6] to-[#F59E0B] mb-2" />
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 flex items-center justify-between gap-2 sm:gap-4">
        <Link
          to="/"
          className="min-w-0 flex-1 lg:flex-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[#145C43] rounded-md"
        >
          <Logo size="md" showSubtitle={true} />
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-4 text-sm font-medium text-slate-700">
          <Link
            to="/"
            className={`px-3 py-1.5 rounded-xl transition-all hover:text-[#145C43] hover:bg-[#E7F6EF]/60 whitespace-nowrap ${
              location.pathname === '/' ? 'text-[#145C43] font-bold bg-[#E7F6EF]' : ''
            }`}
          >
            Home
          </Link>

          <Link
            to="/about"
            className={`px-3 py-1.5 rounded-xl transition-all hover:text-[#B45309] hover:bg-amber-50 whitespace-nowrap ${
              location.pathname === '/about' ? 'text-[#B45309] font-bold bg-amber-50' : ''
            }`}
          >
            About
          </Link>

          {/* Services Dropdown */}
          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              onClick={() => setServicesDropdownOpen(!servicesDropdownOpen)}
              onMouseEnter={() => setServicesDropdownOpen(true)}
              className={`flex items-center gap-1 px-3 py-1.5 rounded-xl transition-all hover:text-[#1D4ED8] hover:bg-blue-50 whitespace-nowrap cursor-pointer ${
                isServicesActive ? 'text-[#1D4ED8] font-bold bg-blue-50' : ''
              }`}
              aria-expanded={servicesDropdownOpen}
              aria-haspopup="true"
            >
              <span>Services</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-200 ${
                  servicesDropdownOpen ? 'rotate-180 text-[#1D4ED8]' : 'text-slate-400'
                }`}
              />
            </button>

            {servicesDropdownOpen && (
              <div
                onMouseLeave={() => setServicesDropdownOpen(false)}
                className="absolute top-full -left-4 mt-1 w-80 bg-white rounded-2xl shadow-xl border border-slate-200/90 py-2 z-50 animate-in fade-in slide-in-from-top-1 duration-150"
              >
                <div className="px-4 py-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-400 border-b border-slate-100 flex items-center justify-between">
                  <span>Our Medical Divisions</span>
                  <Link
                    to="/services"
                    className="text-[11px] text-[#145C43] font-semibold hover:underline lowercase"
                  >
                    all services
                  </Link>
                </div>
                <div className="py-1">
                  {serviceCategories.map((item) => (
                    <Link
                      key={item.path}
                      to={item.path}
                      className={`block px-4 py-2.5 transition-colors ${
                        item.isHighlight
                          ? 'bg-emerald-50/70 border-t border-slate-100 text-[#145C43] font-semibold hover:bg-emerald-100/60'
                          : location.pathname === item.path
                          ? 'bg-slate-50 font-semibold'
                          : 'text-slate-700 hover:bg-slate-50'
                      }`}
                      onClick={() => setServicesDropdownOpen(false)}
                    >
                      <div className={`text-sm font-semibold ${item.accent}`}>{item.title}</div>
                      <div className="text-[11px] text-slate-500 line-clamp-1">{item.desc}</div>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          <Link
            to="/ayurvedic-store"
            className={`px-3 py-1.5 rounded-xl transition-all hover:text-[#B45309] hover:bg-amber-50 whitespace-nowrap ${
              location.pathname === '/ayurvedic-store' ? 'text-[#B45309] font-bold bg-amber-50' : ''
            }`}
          >
            Ayurvedic Store
          </Link>

          <Link
            to="/doctors"
            className={`px-3 py-1.5 rounded-xl transition-all hover:text-[#0E7490] hover:bg-cyan-50 whitespace-nowrap ${
              location.pathname === '/doctors' ? 'text-[#0E7490] font-bold bg-cyan-50' : ''
            }`}
          >
            Doctors
          </Link>

          <Link
            to="/contact"
            className={`px-3 py-1.5 rounded-xl transition-all hover:text-[#0F766E] hover:bg-teal-50 whitespace-nowrap ${
              location.pathname === '/contact' ? 'text-[#0F766E] font-bold bg-teal-50' : ''
            }`}
          >
            Contact
          </Link>
        </nav>

        {/* Action Zone */}
        <div className="hidden sm:flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => onOpenBooking()}
            className="flex items-center gap-2 bg-gradient-to-r from-[#059669] via-[#10B981] to-[#0284C7] hover:from-[#047857] hover:to-[#0369A1] text-white px-5 py-2.5 rounded-xl text-sm font-bold shadow-sm hover:shadow transition-all whitespace-nowrap cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#10B981] focus:ring-offset-2"
          >
            <Calendar className="w-4 h-4 text-emerald-100" />
            <span>Book an Appointment</span>
          </button>
        </div>

        {/* Mobile Controls (touch targets >= 44px) */}
        <div className="flex items-center gap-1.5 sm:gap-2 lg:hidden shrink-0">
          <button
            type="button"
            onClick={() => onOpenBooking()}
            className="flex sm:hidden items-center gap-1 bg-[#145C43] text-white px-2.5 min-h-[40px] rounded-xl text-xs font-bold cursor-pointer shrink-0"
            aria-label="Quick appointment"
          >
            <Calendar className="w-3.5 h-3.5" />
            <span>Book</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="min-w-[44px] min-h-[44px] flex items-center justify-center text-slate-700 hover:text-[#145C43] focus:outline-none focus:ring-2 focus:ring-[#145C43] rounded-xl cursor-pointer shrink-0"
            aria-expanded={mobileMenuOpen}
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-t border-slate-200 px-4 pt-3 pb-6 max-h-[calc(100dvh-5.5rem)] overflow-y-auto overscroll-contain shadow-2xl">
          <div className="flex flex-col space-y-1 text-base font-medium text-slate-800">
            <Link
              to="/"
              className={`min-h-[44px] px-3 py-2.5 rounded-xl flex items-center transition-colors ${
                location.pathname === '/' ? 'text-[#145C43] font-bold bg-[#E7F6EF]' : 'hover:bg-slate-50'
              }`}
            >
              Home
            </Link>

            <Link
              to="/about"
              className={`min-h-[44px] px-3 py-2.5 rounded-xl flex items-center transition-colors ${
                location.pathname === '/about' ? 'text-[#B45309] font-bold bg-amber-50' : 'hover:bg-slate-50'
              }`}
            >
              About
            </Link>

            <div className="pt-1 pb-1">
              <Link
                to="/services"
                className={`min-h-[44px] flex items-center justify-between px-3 py-2.5 rounded-xl transition-colors ${
                  isServicesActive ? 'text-[#1D4ED8] font-bold bg-blue-50' : 'hover:bg-slate-50'
                }`}
              >
                <span>Services (All Categories)</span>
                <span className="text-xs text-[#145C43] font-semibold">View All &rarr;</span>
              </Link>
              <div className="pl-4 mt-1 space-y-0.5 text-sm">
                <Link to="/physiotherapy" className="min-h-[40px] flex items-center py-1.5 text-[#1D4ED8] font-medium">
                  Physiotherapy & Rehabilitation
                </Link>
                <Link to="/naturopathy-yoga" className="min-h-[40px] flex items-center py-1.5 text-[#145C43] font-medium">
                  Naturopathy & Yoga
                </Link>
                <Link to="/chiropractic" className="min-h-[40px] flex items-center py-1.5 text-[#5B21B6] font-medium">
                  Chiropractic Services
                </Link>
                <Link to="/cupping-therapy" className="min-h-[40px] flex items-center py-1.5 text-[#C2410C] font-medium">
                  Cupping Therapy
                </Link>
                <Link to="/ayurvedic-store" className="min-h-[40px] flex items-center py-1.5 text-[#B45309] font-medium">
                  Ayurvedic Medicine Store
                </Link>
                <Link to="/prosthetics-orthotics" className="min-h-[40px] flex items-center py-1.5 text-[#0E7490] font-medium">
                  Prosthetics & Orthotics
                </Link>
              </div>
            </div>

            <Link
              to="/doctors"
              className={`min-h-[44px] px-3 py-2.5 rounded-xl flex items-center transition-colors ${
                location.pathname === '/doctors' ? 'text-[#0E7490] font-bold bg-cyan-50' : 'hover:bg-slate-50'
              }`}
            >
              Doctors
            </Link>

            <Link
              to="/gallery"
              className={`min-h-[44px] px-3 py-2.5 rounded-xl flex items-center transition-colors ${
                location.pathname === '/gallery' ? 'text-[#9333EA] font-bold bg-fuchsia-50' : 'hover:bg-slate-50'
              }`}
            >
              Hospital Photo Showcase
            </Link>

            <Link
              to="/contact"
              className={`min-h-[44px] px-3 py-2.5 rounded-xl flex items-center transition-colors ${
                location.pathname === '/contact' ? 'text-[#0F766E] font-bold bg-teal-50' : 'hover:bg-slate-50'
              }`}
            >
              Contact &amp; Chambers
            </Link>
          </div>

          <div className="mt-5 pt-4 border-t border-slate-200 flex flex-col gap-2.5">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenBooking();
              }}
              className="w-full min-h-[48px] flex items-center justify-center gap-2 bg-[#145C43] text-white py-3 rounded-xl font-bold shadow cursor-pointer"
            >
              <Calendar className="w-4 h-4 text-[#5EBC45]" />
              <span>Book an Appointment</span>
            </button>
            <a
              href={`tel:${CONTACT_INFO.primaryPhone}`}
              className="w-full min-h-[44px] flex items-center justify-center gap-1.5 py-2.5 px-3 border border-slate-300 rounded-xl text-xs font-semibold text-slate-700 hover:bg-slate-50"
            >
              <Phone className="w-3.5 h-3.5 text-[#145C43]" />
              <span>Call Clinic ({CONTACT_INFO.primaryPhoneDisplay})</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
