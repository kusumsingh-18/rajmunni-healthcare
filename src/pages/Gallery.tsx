import React from 'react';
import { Camera, Calendar, Phone, Sparkles } from 'lucide-react';
import { ClinicGallerySection } from '../components/ClinicGallerySection';
import { CONTACT_INFO } from '../data/healthcareData';

interface GalleryProps {
  onOpenBooking: (service?: string) => void;
}

export const Gallery: React.FC<GalleryProps> = ({ onOpenBooking }) => {
  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-b from-[#FDF4FF] via-white to-[#FFF0E8]/40">
      {/* Sunset Rose, Fuchsia & Royal Violet Hero Banner */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#FDF4FF] via-[#FCE7F3] to-[#F2ECFF] py-14 md:py-20 border-b border-fuchsia-200/80">
        <div className="absolute -top-20 -right-20 w-80 h-80 rounded-full bg-[#DB2777]/15 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-20 -left-20 w-80 h-80 rounded-full bg-[#9333EA]/15 blur-3xl pointer-events-none" />

        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/95 border border-fuchsia-200 text-xs font-bold uppercase tracking-wider text-[#9333EA] shadow-2xs">
            <Camera className="w-4 h-4 text-[#DB2777]" />
            <span>Rajmunni Healthcare</span>
            <span className="text-slate-300" aria-hidden="true">·</span>
            <span className="text-[#DB2777]">Photo Gallery</span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#4A1D6E] tracking-tight leading-tight">
            Inside Our Hospital, Therapies &amp; Wellness Camps
          </h1>

          <p className="text-sm sm:text-base text-slate-700 max-w-2xl mx-auto leading-relaxed">
            Explore real moments from our physiotherapy unit, naturopathy &amp; yoga center, Ayurvedic store, and patient awareness programs in Matigara &amp; Siliguri.
          </p>

          <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => onOpenBooking('Hospital Visit & Consultation')}
              className="min-h-[44px] px-6 py-2.5 rounded-2xl bg-gradient-to-r from-[#9333EA] to-[#DB2777] hover:opacity-95 text-white text-xs sm:text-sm font-bold shadow-md flex items-center gap-2 transition-all cursor-pointer"
            >
              <Calendar className="w-4 h-4" />
              <span>Book an Appointment</span>
            </button>

            <a
              href={`tel:${CONTACT_INFO.primaryPhone}`}
              className="min-h-[44px] px-5 py-2.5 rounded-2xl bg-white hover:bg-fuchsia-50 text-[#4A1D6E] border border-fuchsia-200 text-xs sm:text-sm font-bold shadow-xs flex items-center gap-2 transition-colors font-mono"
            >
              <Phone className="w-4 h-4 text-[#DB2777]" />
              <span>{CONTACT_INFO.primaryPhoneDisplay}</span>
            </a>
          </div>
        </div>
      </section>

      {/* Dynamic Gallery + Owner Photo Upload Section */}
      <ClinicGallerySection />

      <section className="py-10 md:py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Friendly Banner for Clinic Visits */}
          <div className="bg-gradient-to-r from-[#6B21A8] via-[#9333EA] to-[#DB2777] text-white rounded-3xl p-7 sm:p-10 shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-1.5 text-center md:text-left">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-200">
                <Sparkles className="w-4 h-4" />
                <span>Visit Rajmunni Healthcare</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-extrabold">
                Experience Compassionate Care at Shishu Dangi, Matigara
              </h2>
              <p className="text-xs sm:text-sm text-fuchsia-100 max-w-xl">
                Walk in by prior appointment for clinical physiotherapy, spinal care, cupping, naturopathy, or Ayurvedic consultations.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onOpenBooking('Clinic Visit')}
              className="min-h-[44px] px-6 py-3 rounded-2xl bg-white hover:bg-amber-50 text-[#6B21A8] font-extrabold text-sm shadow-md shrink-0 cursor-pointer transition-colors"
            >
              Schedule a Visit
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
