import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, CheckCircle2 } from 'lucide-react';
import { CONTACT_INFO, DOCTORS } from '../data/healthcareData';

const HERO_IMAGE = '/src/assets/images/hero_physiotherapy_clinic_1792228796824.jpg';

interface AboutProps {
  onOpenBooking: (service?: string) => void;
}

export const About: React.FC<AboutProps> = ({ onOpenBooking }) => {
  return (
    <div className="flex flex-col min-h-screen bg-[#FFFDF7]">
      {/* Hero Header — Signature Warm Amber & Forest Sage Theme */}
      <section className="bg-gradient-to-br from-[#FEF3C7] via-[#FFF8EF] to-[#E7F6EF] py-16 md:py-24 border-b border-amber-200/80">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-white/95 border border-amber-300 text-[#B45309] text-xs font-bold uppercase tracking-wider shadow-2xs">
            <span>ABOUT RAJMUNNI HEALTHCARE</span>
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#145C43] tracking-tight">
            Multispeciality Physiotherapy &amp; Naturopathy Hospital
          </h1>
          <p className="text-base sm:text-lg text-slate-700 max-w-3xl mx-auto leading-relaxed">
            Serving patients across Shishu Dangi, Matigara, Siliguri, and the greater Darjeeling district with compassionate physical rehabilitation and natural healing traditions.
          </p>
          <div className="text-xs text-[#B45309] font-semibold tracking-wide italic">
            "Your Health, Our Priority" &bull; "Natural Healing, Better Living" &bull; "Heal &bull; Restore &bull; Live Better"
          </div>
        </div>
      </section>

      {/* Main Philosophy Section */}
      <section className="py-16 md:py-20 bg-gradient-to-br from-white via-[#FFFBEB]/50 to-[#ECFDF5]/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-5">
              <span className="text-xs font-bold uppercase tracking-wider text-[#B45309] bg-amber-50 px-3 py-1 rounded-full border border-amber-200 inline-block">
                Integrated Clinical Model
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#173B63]">
                Bridging Modern Physical Science and Natural Healing
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                Rajmunni Healthcare was founded on a simple yet profound understanding: musculoskeletal conditions, chronic pain, and mobility restrictions cannot be solved in isolation. They require a cohesive approach that addresses biomechanics, muscular strength, nutrition, and lifestyle habits.
              </p>
              <p className="text-sm text-slate-600 leading-relaxed">
                Our hospital houses dedicated departments for <strong>Physiotherapy &amp; Rehabilitation</strong>, <strong>Chiropractic Alignment</strong>, <strong>Cupping Therapy</strong>, <strong>Naturopathy &amp; Yoga</strong>, <strong>Prosthetics &amp; Orthotics</strong>, and an authentic <strong>Ayurvedic Medicine Store</strong>.
              </p>

              <div className="space-y-3 pt-2">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#D97706] shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-sm font-bold text-slate-900">Thorough Initial Assessment</h4>
                    <p className="text-xs text-slate-600">Every treatment starts with a detailed physical evaluation by a consultation physiotherapist.</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#145C43] shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-sm font-bold text-slate-900">Safe, Supervised Therapies</h4>
                    <p className="text-xs text-slate-600">All modalities—from electrotherapy and spinal traction to hydrotherapy and mud packs—follow strict clinical sanitation and patient safety protocols.</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#1D4ED8] shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-sm font-bold text-slate-900">Empowerment for Self-Care</h4>
                    <p className="text-xs text-slate-600">We train patients on home exercise ergonomics, mindful posture, and dietary habits so they retain long-term mobility gains.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-3xl overflow-hidden shadow-xl border border-amber-200">
                <img
                  src={HERO_IMAGE}
                  alt="Modern physiotherapy clinic room at Rajmunni Healthcare"
                  className="w-full h-80 sm:h-96 object-cover"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />
                <div className="p-6 bg-[#FFF8EF] border-t border-amber-200/80 text-xs text-slate-700 space-y-2">
                  <div className="font-bold text-[#B45309] text-sm">Patient-First Ethics</div>
                  <p>
                    We never prescribe unnecessary long-term packages without clear functional clinical milestones. Treatment plans are reviewed regularly against verifiable mobility improvements.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Hospital Chambers & Locations (3 Cards cleanly aligned) */}
      <section className="py-16 bg-gradient-to-br from-[#FEF3C7]/70 via-[#FFF8EF] to-[#FFF0E8] border-y border-amber-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12 space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-[#B45309] bg-white px-3.5 py-1 rounded-full border border-amber-200 inline-block shadow-2xs">
              Accessibility &amp; Locations
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#173B63]">
              Main Hospital &amp; Consultation Chambers
            </h2>
            <p className="text-sm text-slate-600">
              Patients can consult with our team at our main hospital in Matigara or at our consultation chambers in Matigara, Khaprail, and Sector 37D, Gurgaon.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Main Hospital */}
            <div className="bg-white p-6 rounded-3xl border-2 border-[#145C43] shadow-sm flex flex-col justify-between">
              <div>
                <span className="text-[11px] font-bold uppercase text-[#145C43] tracking-wider block mb-1">
                  Primary Center
                </span>
                <h3 className="text-base font-bold text-slate-900 mb-2">
                  {CONTACT_INFO.mainAddress.title}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed mb-4">
                  {CONTACT_INFO.mainAddress.street}, {CONTACT_INFO.mainAddress.district} – {CONTACT_INFO.mainAddress.pincode}
                </p>
              </div>
              <a
                href={CONTACT_INFO.mainAddress.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-bold text-[#145C43] hover:underline flex items-center gap-1 py-1"
              >
                <MapPin className="w-3.5 h-3.5" />
                <span>Directions on Google Maps</span>
              </a>
            </div>

            {/* Chamber I, Chamber II & Chamber III */}
            {CONTACT_INFO.chambers.map((ch) => {
              const formattedLocation =
                [ch.address, ch.landmark, ch.district].filter(Boolean).join(', ') +
                (ch.pincode ? ` – ${ch.pincode}` : '');
              return (
                <div
                  key={ch.id}
                  className="bg-white p-6 rounded-3xl border border-amber-200 hover:border-amber-400 shadow-sm flex flex-col justify-between transition-colors"
                >
                  <div>
                    <span className="text-[11px] font-bold uppercase text-[#B45309] tracking-wider block mb-1">
                      Consultation Chamber
                    </span>
                    <h3 className="text-base font-bold text-slate-900 mb-2">
                      {ch.name}
                    </h3>
                    <p className="text-xs text-slate-600 leading-relaxed mb-3">
                      {formattedLocation}
                    </p>
                    {ch.phone && ch.phoneDisplay && (
                      <a
                        href={`tel:${ch.phone}`}
                        className="inline-block text-xs font-mono font-bold text-[#145C43] hover:underline mb-3"
                      >
                        {ch.phoneDisplay}
                      </a>
                    )}
                  </div>
                  <a
                    href={ch.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-bold text-[#B45309] hover:underline flex items-center gap-1 py-1"
                  >
                    <MapPin className="w-3.5 h-3.5" />
                    <span>View Map Location</span>
                  </a>
                </div>
              );
            })}
          </div>

          <div className="mt-8 text-center text-xs text-slate-600">
            Note: All chamber consultations are conducted by prior appointment to ensure practitioner presence.
          </div>
        </div>
      </section>

      {/* Doctors Preview */}
      <section className="py-16 md:py-24 bg-[#E7F6EF]/60 border-b border-emerald-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12 space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-[#145C43] bg-white px-3.5 py-1 rounded-full border border-emerald-200 inline-block shadow-2xs">
              Clinical Team
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#173B63]">
              Our Consultation Doctors &amp; Clinical Practitioners
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {DOCTORS.map((doc, i) => (
              <div key={i} className="p-6 bg-gradient-to-b from-white via-white to-[#FFFBEB]/60 rounded-3xl border border-emerald-200/80 flex flex-col justify-between hover:border-amber-300 hover:shadow-lg transition-all">
                <div>
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#B45309] to-[#145C43] text-white flex items-center justify-center font-bold text-lg shadow-2xs">
                      {doc.initials}
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-slate-900">{doc.name}</h3>
                      <p className="text-xs font-semibold text-[#B45309]">{doc.role}</p>
                    </div>
                  </div>
                  {doc.additionalInfo && (
                    <div className="mb-3 bg-amber-50 border border-amber-200/80 px-2.5 py-1 rounded-lg text-[11px] text-amber-900 font-semibold">
                      {doc.additionalInfo}
                    </div>
                  )}
                  <p className="text-xs text-slate-600 leading-relaxed mb-4 line-clamp-3">
                    {doc.bio}
                  </p>
                </div>
                <div className="pt-3 border-t border-slate-100 flex justify-between items-center">
                  <Link to="/doctors" className="text-xs font-semibold text-[#145C43] hover:underline">
                    View Credentials &rarr;
                  </Link>
                  <button
                    type="button"
                    onClick={() => onOpenBooking(`Consultation with ${doc.name}`)}
                    className="min-h-[40px] text-xs bg-[#B45309] hover:bg-[#92400E] text-white font-bold px-3.5 py-1.5 rounded-xl transition-colors cursor-pointer"
                  >
                    Book Slot
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
