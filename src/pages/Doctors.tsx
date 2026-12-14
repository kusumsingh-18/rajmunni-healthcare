import React from 'react';
import { Calendar, MessageCircle, ShieldCheck, CheckCircle2, Award, BookOpen, Star } from 'lucide-react';
import { DOCTORS, CONTACT_INFO } from '../data/healthcareData';

interface DoctorsProps {
  onOpenBooking: (doctorName?: string) => void;
}

export const Doctors: React.FC<DoctorsProps> = ({ onOpenBooking }) => {
  const doctorThemes = [
    {
      avatarBg: 'from-[#145C43] to-[#21A179]',
      ring: 'ring-emerald-100',
      borderHover: 'hover:border-[#21A179]',
      roleText: 'text-[#145C43]',
      btnBg: 'bg-[#145C43] hover:bg-[#0e4431]',
      chipBg: 'bg-[#E7F6EF] border-emerald-200 text-[#145C43]'
    },
    {
      avatarBg: 'from-[#1D4ED8] to-[#0284C7]',
      ring: 'ring-blue-100',
      borderHover: 'hover:border-[#1D4ED8]',
      roleText: 'text-[#1D4ED8]',
      btnBg: 'bg-[#1D4ED8] hover:bg-[#1E40AF]',
      chipBg: 'bg-[#DBEAFE] border-blue-200 text-[#1E3A8A]'
    },
    {
      avatarBg: 'from-[#6D28D9] to-[#BE185D]',
      ring: 'ring-violet-100',
      borderHover: 'hover:border-[#6D28D9]',
      roleText: 'text-[#6D28D9]',
      btnBg: 'bg-[#6D28D9] hover:bg-[#5B21B6]',
      chipBg: 'bg-[#EDE9FE] border-violet-200 text-[#5B21B6]'
    }
  ];

  return (
    <div className="flex flex-col min-h-screen bg-[#EEF6FF]">
      {/* 1. Header — Signature Deep Sapphire & Vibrant Teal Theme */}
      <section className="bg-gradient-to-br from-[#DBEAFE] via-[#E0F2FE] to-[#D1FAE5]/70 py-14 md:py-20 border-b border-blue-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-white border border-blue-200 text-[#1E3A8A] text-xs font-bold uppercase tracking-wider shadow-2xs">
            <ShieldCheck className="w-4 h-4 text-[#0284C7]" />
            <span>QUALIFIED CLINICAL PRACTITIONERS</span>
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#173B63] tracking-tight">
            Our Consultation Doctors &amp; Clinical Team
          </h1>
          <p className="text-base text-slate-700 max-w-2xl mx-auto leading-relaxed">
            Meet the experienced clinical practitioners at Rajmunni Healthcare. Every consultation is conducted with diagnostic rigor, evidence-based therapy, and compassionate patient care.
          </p>
        </div>
      </section>

      {/* 2. Doctor Profiles */}
      <section className="py-16 md:py-24 bg-gradient-to-b from-[#F0F7FF] via-[#F7FBFF] to-[#ECFDF5]/60 border-b border-blue-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {DOCTORS.map((doc, idx) => {
            const theme = doctorThemes[idx % doctorThemes.length];

            return (
              <div
                key={idx}
                className={`bg-gradient-to-br from-white via-white to-[#F4F9FF] rounded-3xl border border-blue-200/80 shadow-md p-6 sm:p-10 transition-all duration-300 ${theme.borderHover} hover:shadow-xl`}
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                  <div className="lg:col-span-4 flex flex-col items-center lg:items-start text-center lg:text-left space-y-4 border-b lg:border-b-0 lg:border-r border-slate-200/80 pb-6 lg:pb-0 lg:pr-8">
                    <div className={`w-24 h-24 sm:w-28 sm:h-28 rounded-3xl bg-gradient-to-br ${theme.avatarBg} text-white flex items-center justify-center font-bold text-3xl sm:text-4xl shadow-lg ring-4 ${theme.ring}`}>
                      {doc.initials}
                    </div>

                    <div>
                      <div className="flex items-center justify-center lg:justify-start gap-1.5 mb-1">
                        <span className={`text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-md border ${theme.chipBg}`}>
                          Verified Practitioner
                        </span>
                      </div>
                      <h2 className="text-2xl font-extrabold text-slate-900">{doc.name}</h2>
                      <p className={`text-sm font-semibold mt-0.5 ${theme.roleText}`}>{doc.role}</p>
                      <p className="text-xs text-slate-500 mt-1">Rajmunni Healthcare, Matigara</p>
                    </div>

                    {doc.additionalInfo && (
                      <div className="w-full bg-[#FFF9F0] border border-amber-200 p-2.5 rounded-xl text-left flex items-start gap-2">
                        <Star className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                        <div>
                          <strong className="text-[11px] font-bold text-amber-900 block">Professional Background:</strong>
                          <span className="text-xs text-amber-800 font-medium">{doc.additionalInfo}</span>
                        </div>
                      </div>
                    )}

                    <div className="w-full pt-3 flex flex-col gap-2.5">
                      <button
                        type="button"
                        onClick={() => onOpenBooking(`Consultation with ${doc.name}`)}
                        className={`w-full min-h-[48px] flex items-center justify-center gap-2 ${theme.btnBg} text-white py-3 px-4 rounded-xl text-xs sm:text-sm font-bold shadow transition-all cursor-pointer`}
                      >
                        <Calendar className="w-4 h-4 opacity-90" />
                        <span>Request Consultation Slot</span>
                      </button>

                      <a
                        href={`https://wa.me/91${CONTACT_INFO.primaryPhone}?text=Hello%20Rajmunni%20Healthcare%2C%20I%20would%20like%20to%20request%20a%20consultation%20with%20${encodeURIComponent(doc.name)}.`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full min-h-[44px] flex items-center justify-center gap-1.5 py-2.5 px-4 bg-emerald-50 hover:bg-emerald-100 text-[#145C43] border border-emerald-200 rounded-xl text-xs font-semibold transition-colors"
                      >
                        <MessageCircle className="w-4 h-4 fill-current" />
                        <span>WhatsApp Clinic Desk</span>
                      </a>
                    </div>
                  </div>

                  <div className="lg:col-span-8 space-y-6">
                    <div>
                      <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                        Clinical Focus &amp; Practice
                      </h3>
                      <p className="text-sm text-slate-700 leading-relaxed">
                        {doc.bio}
                      </p>
                    </div>

                    <div className="space-y-2">
                      <div className={`flex items-center gap-2 text-xs font-bold uppercase tracking-wider ${theme.roleText}`}>
                        <Award className="w-4 h-4" />
                        <span>Verified Educational Qualifications</span>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                        {doc.qualifications.map((q, i) => (
                          <div
                            key={i}
                            className="bg-[#FFF9F0] p-2.5 rounded-xl border border-amber-100 font-semibold text-slate-800 flex items-center gap-2"
                          >
                            <span>{q}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#173B63]">
                        <BookOpen className="w-4 h-4 text-[#173B63]" />
                        <span>Professional Memberships &amp; Affiliations</span>
                      </div>
                      <div className="space-y-1.5 text-xs text-slate-700">
                        {doc.memberships.map((m, i) => (
                          <div key={i} className="flex items-start gap-2 bg-slate-50 p-2.5 rounded-xl border border-slate-100">
                            <CheckCircle2 className="w-4 h-4 text-[#21A179] shrink-0 mt-0.5" />
                            <span className="font-medium text-slate-800">{m}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="pt-2 border-t border-slate-100">
                      <span className="text-xs font-bold text-slate-800 block mb-2">Key Areas of Practice:</span>
                      <div className="flex flex-wrap gap-2 text-xs text-slate-700">
                        {doc.specialtyFocus.map((spec, i) => (
                          <span key={i} className={`border font-medium px-3 py-1 rounded-lg ${theme.chipBg}`}>
                            {spec}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}

          <div className="bg-white p-6 rounded-2xl border border-blue-200 text-xs text-slate-600 space-y-2 text-center max-w-2xl mx-auto shadow-xs">
            <div className="font-bold text-[#173B63] flex items-center justify-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-[#21A179]" />
              <span>Professional Ethics &amp; Medical Transparency</span>
            </div>
            <p>
              In accordance with professional healthcare transparency standards, all practitioner qualifications, designations, and affiliations are listed exactly as verified without ungrounded marketing claims.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};
