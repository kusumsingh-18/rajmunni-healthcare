import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, ArrowUpRight, ShieldCheck, Heart, Calendar, ExternalLink } from 'lucide-react';
import { Logo } from './Logo';
import { CONTACT_INFO, DOCTORS } from '../data/healthcareData';

interface FooterProps {
  onOpenBooking?: (service?: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenBooking }) => {
  return (
    <footer className="bg-gradient-to-br from-[#0F766E] via-[#11695D] to-[#1D4ED8]/90 text-slate-100 border-t border-emerald-400/30 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Top Grid: 4 Core Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/15">
          {/* Brand Column (lg:col-span-4) */}
          <div className="lg:col-span-4 space-y-4">
            <Logo size="lg" light={true} showSubtitle={true} />
            <p className="text-sm text-emerald-50 leading-relaxed max-w-md pt-1">
              Rajmunni Healthcare is an integrated multispeciality hospital bringing together modern clinical physiotherapy, post-injury rehabilitation, gentle chiropractic adjustments, traditional cupping, naturopathic therapies, psychological counseling, and authentic Ayurvedic medicine.
            </p>
            <div className="text-xs text-emerald-200 font-medium">
              Slogan: <span className="text-white italic">"Restore • Rehabilitate • Rebuild"</span> &bull; <span className="text-white italic">"Natural Healing for a Healthier Tomorrow"</span>
            </div>

            {/* Direct Contact Block */}
            <div className="pt-2 flex flex-col gap-2.5 text-xs text-emerald-100">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                <div className="w-6 h-6 rounded-lg bg-emerald-700/60 flex items-center justify-center shrink-0">
                  <Phone className="w-3.5 h-3.5 text-[#21A179]" />
                </div>
                <span>Appointments:</span>
                <a href={`tel:${CONTACT_INFO.primaryPhone}`} className="text-white font-mono font-bold hover:text-[#21A179] transition-colors">
                  {CONTACT_INFO.primaryPhoneDisplay}
                </a>
                <span className="text-emerald-400">|</span>
                <a href={`tel:${CONTACT_INFO.secondaryPhone}`} className="text-white font-mono hover:text-[#21A179] transition-colors">
                  {CONTACT_INFO.secondaryPhoneDisplay}
                </a>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <div className="w-6 h-6 rounded-lg bg-emerald-700/60 flex items-center justify-center shrink-0">
                  <Mail className="w-3.5 h-3.5 text-[#21A179]" />
                </div>
                <span>Email:</span>
                <a href={`mailto:${CONTACT_INFO.email}`} className="text-white hover:text-[#21A179] transition-colors break-all">
                  {CONTACT_INFO.email}
                </a>
              </div>

              <div className="flex items-start gap-2">
                <div className="w-6 h-6 rounded-lg bg-emerald-700/60 flex items-center justify-center shrink-0 mt-0.5">
                  <MapPin className="w-3.5 h-3.5 text-[#21A179]" />
                </div>
                <span>Shishu Dangi, Post Matigara, Darjeeling, West Bengal - 734010</span>
              </div>
            </div>

            {/* Appointment Trigger Button */}
            {onOpenBooking && (
              <div className="pt-3">
                <button
                  onClick={() => onOpenBooking()}
                  className="bg-[#21A179] hover:bg-[#1a8562] text-white px-5 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-2 shadow-sm cursor-pointer"
                >
                  <Calendar className="w-4 h-4 text-emerald-100" />
                  <span>Book an Appointment</span>
                </button>
              </div>
            )}
          </div>

          {/* Hospital Services Column (lg:col-span-3) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-sm font-bold uppercase tracking-wider text-[#21A179] flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#21A179]" />
              <span>Hospital Services</span>
            </h4>
            <ul className="space-y-2 text-xs text-emerald-100/90">
              <li>
                <Link to="/physiotherapy" className="hover:text-white hover:underline transition-colors">
                  Physiotherapy & Rehabilitation
                </Link>
              </li>
              <li>
                <Link to="/chiropractic" className="hover:text-white hover:underline transition-colors">
                  Chiropractic Spinal Services
                </Link>
              </li>
              <li>
                <Link to="/cupping-therapy" className="hover:text-white hover:underline transition-colors">
                  Cupping Therapy (Glass Cup)
                </Link>
              </li>
              <li>
                <Link to="/naturopathy-yoga" className="hover:text-white hover:underline transition-colors">
                  Naturopathy & Yoga Center
                </Link>
              </li>
              <li>
                <Link to="/ayurvedic-store" className="hover:text-white hover:underline transition-colors">
                  Ayurvedic Medicine Store (IMC)
                </Link>
              </li>
              <li>
                <Link to="/prosthetics-orthotics" className="hover:text-white hover:underline transition-colors">
                  Prosthetics &amp; Orthotics
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-white hover:underline transition-colors">
                  Blood Collection (Also Available)
                </Link>
              </li>
              <li className="pt-1">
                <Link to="/services" className="hover:text-white transition-colors text-emerald-300 font-semibold flex items-center gap-1">
                  <span>Explore All 27+ Treatments</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Clinical Team & Doctors (lg:col-span-3) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-sm font-bold uppercase tracking-wider text-[#21A179] flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#21A179]" />
              <span>Consultation Doctors</span>
            </h4>
            <div className="space-y-3 text-xs text-emerald-100/90">
              {DOCTORS.map((doc, idx) => (
                <div key={idx} className="bg-emerald-950/40 p-2.5 rounded-xl border border-emerald-800/40 space-y-1">
                  <div className="flex items-center justify-between">
                    <strong className="text-white font-semibold">{doc.name}</strong>
                    <span className="text-[10px] bg-emerald-800/80 text-emerald-200 px-1.5 py-0.5 rounded font-mono">
                      {doc.qualifications[0]}
                    </span>
                  </div>
                  <p className="text-[11px] text-emerald-200/80">{doc.role}</p>
                  {doc.additionalInfo && (
                    <span className="text-[10px] text-amber-300 block">{doc.additionalInfo}</span>
                  )}
                </div>
              ))}
              <div>
                <Link to="/doctors" className="text-xs text-emerald-300 font-semibold hover:underline flex items-center gap-1">
                  <span>View Verified Doctor Credentials</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>

          {/* Clinic Chambers (lg:col-span-2) */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-sm font-bold uppercase tracking-wider text-[#5EEAD4] flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#5EEAD4]" />
              <span>Clinic Locations</span>
            </h4>
            <div className="space-y-2.5 text-xs text-emerald-50">
              <div className="bg-white/10 p-2.5 rounded-xl border border-white/15 space-y-1">
                <strong className="text-white block font-semibold">Main Hospital &amp; Chamber I:</strong>
                <span className="text-[11px] block leading-relaxed">
                  Shishu Dangi &amp; Munni Singh Sadan (Near Primary School), Matigara, Darjeeling – 734010
                </span>
              </div>
              <div className="bg-white/10 p-2.5 rounded-xl border border-white/15 space-y-1">
                <strong className="text-white block font-semibold">Chamber II:</strong>
                <span className="text-[11px] block">Chunabhati, Khaprail, New Chumta, Matigara – 734009</span>
              </div>
              <div className="bg-white/10 p-2.5 rounded-xl border border-white/15 space-y-1">
                <strong className="text-white block font-semibold">Chamber III:</strong>
                <span className="text-[11px] block">Sector 37D, Gurgaon</span>
                <a
                  href={`tel:${CONTACT_INFO.chamber3Phone}`}
                  className="text-[11px] font-mono font-bold text-[#5EEAD4] hover:text-white transition-colors inline-block"
                >
                  {CONTACT_INFO.chamber3PhoneDisplay}
                </a>
              </div>
              <div className="pt-2 border-t border-white/15">
                <span className="text-[11px] text-[#5EEAD4] block font-semibold">Equipment Helpline:</span>
                <span className="text-xs font-mono text-white font-bold break-words">{CONTACT_INFO.equipmentPhoneDisplay}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Compact "Connect With Us" Social Area */}
        <div className="pt-6 border-t border-white/15 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold uppercase tracking-wider text-[#21A179]">
              Connect With Us
            </span>
            <span className="text-white/40 hidden sm:inline">&bull;</span>
            <span className="text-xs text-emerald-100/70 hidden sm:inline">
              Follow our official channels & verified directory
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Justdial */}
            <a
              href={CONTACT_INFO.justdialUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white/10 hover:bg-white text-white hover:text-[#0076D7] px-3.5 py-1.5 rounded-xl text-xs font-bold flex items-center gap-2 border border-white/15 hover:border-white transition-all shadow-2xs group"
              title="View Rajmunni Healthcare on Justdial"
            >
              <span className="bg-[#0076D7] text-white text-[10px] font-black px-1.5 py-0.5 rounded leading-none">JD</span>
              <span>Justdial</span>
              <ExternalLink className="w-3 h-3 text-white/60 group-hover:text-[#0076D7] transition-colors" />
            </a>

            {/* Instagram */}
            <a
              href={CONTACT_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white/10 hover:bg-gradient-to-r hover:from-[#833AB4] hover:via-[#FD1D1D] hover:to-[#F77737] text-white px-3.5 py-1.5 rounded-xl text-xs font-bold flex items-center gap-2 border border-white/15 hover:border-transparent transition-all shadow-2xs group"
              title="Follow Rajmunni Healthcare on Instagram"
            >
              <div className="w-4 h-4 rounded-md bg-gradient-to-tr from-[#FFDC80] via-[#FD1D1D] to-[#833AB4] flex items-center justify-center p-0.5">
                <svg className="w-full h-full fill-white" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
              </div>
              <span>Instagram</span>
              <ExternalLink className="w-3 h-3 text-white/60 group-hover:text-white transition-colors" />
            </a>

            {/* Facebook */}
            <a
              href={CONTACT_INFO.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white/10 hover:bg-[#1877F2] text-white px-3.5 py-1.5 rounded-xl text-xs font-bold flex items-center gap-2 border border-white/15 hover:border-[#1877F2] transition-all shadow-2xs group"
              title="Follow Rajmunni Healthcare on Facebook"
            >
              <div className="w-4 h-4 rounded-md bg-[#1877F2] flex items-center justify-center text-white">
                <svg className="w-3 h-3 fill-current" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
              </div>
              <span>Facebook</span>
              <ExternalLink className="w-3 h-3 text-white/60 group-hover:text-white transition-colors" />
            </a>
          </div>
        </div>

        {/* Bottom copyright row */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-emerald-200/70 pt-2">
          <p>
            &copy; {new Date().getFullYear()} Rajmunni Healthcare. All rights reserved. Shishu Dangi, Matigara, Darjeeling, West Bengal - 734010.
          </p>
          <div className="flex items-center gap-6">
            <Link to="/privacy-policy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link to="/doctors" className="hover:text-white transition-colors">
              Our Doctors
            </Link>
            <Link to="/contact" className="hover:text-white transition-colors">
              Chambers & Contact
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
