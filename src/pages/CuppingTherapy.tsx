import React, { useState } from 'react';
import { ShieldCheck, AlertCircle, Calendar, MessageCircle, CheckCircle2 } from 'lucide-react';
import { CONTACT_INFO } from '../data/healthcareData';

const CUPPING_IMAGE = '/src/assets/images/cupping_therapy_clinic_1792228798582.jpg';

interface CuppingTherapyProps {
  onOpenBooking: (service?: string) => void;
}

export const CuppingTherapy: React.FC<CuppingTherapyProps> = ({ onOpenBooking }) => {
  const [activeTechnique, setActiveTechnique] = useState<'static' | 'gliding'>('static');

  return (
    <div className="flex flex-col min-h-screen bg-[#FFF5F5]">
      {/* 1. Hero — Signature Warm Terracotta Coral & Rose Theme */}
      <section className="bg-gradient-to-br from-[#FFEDD5] via-[#FFF1F2] to-[#FFE4E6] py-14 md:py-20 border-b border-rose-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-5">
              <span className="inline-block text-xs font-bold uppercase tracking-wider text-[#C2410C] bg-white px-3.5 py-1 rounded-full border border-orange-200 shadow-2xs">
                HOLISTIC MYOFASCIAL THERAPY
              </span>
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#9A3412] tracking-tight leading-tight">
                Cupping Therapy
              </h1>
              <p className="text-base text-slate-700 leading-relaxed max-w-xl">
                A traditional therapeutic modality utilizing specialized negative-pressure glass or medical-grade cups applied to targeted muscle groups to promote localized circulation and ease myofascial stiffness.
              </p>

              <div className="flex flex-wrap gap-3.5 pt-2">
                <button
                  type="button"
                  onClick={() => onOpenBooking('Cupping Therapy')}
                  className="min-h-[48px] bg-[#C2410C] hover:bg-[#9A3412] text-white px-6 py-3 rounded-2xl font-bold shadow flex items-center gap-2 cursor-pointer"
                >
                  <Calendar className="w-4 h-4 text-orange-200" />
                  <span>Enquire About Cupping Therapy</span>
                </button>
                <a
                  href={`https://wa.me/91${CONTACT_INFO.primaryPhone}?text=Hello%20Rajmunni%20Healthcare%2C%20I%20would%20like%20to%20enquire%20about%20Cupping%20Therapy.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[48px] bg-[#25D366] hover:bg-[#20ba59] text-white px-5 py-3 rounded-2xl font-bold flex items-center gap-2"
                >
                  <MessageCircle className="w-4 h-4 fill-current" />
                  <span>WhatsApp Enquiry</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-3xl overflow-hidden shadow-2xl border-4 border-white bg-slate-100 aspect-[4/3]">
                <img
                  src={CUPPING_IMAGE}
                  alt="Sanitized clinical cupping therapy setting at Rajmunni Healthcare"
                  className="w-full h-full object-cover"
                  loading="eager"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Overview of the Procedure & Interactive Technique Toggle */}
      <section className="py-16 md:py-20 bg-gradient-to-b from-white via-[#FFF1F2]/50 to-[#FFEDD5]/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <div className="space-y-4">
              <span className="text-xs font-bold uppercase tracking-wider text-[#C2410C]">
                Clinical Procedure
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#9A3412]">
                Understanding the Cupping Method
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                During a session, smooth cups are placed on the skin, creating gentle suction. This negative pressure pulls the skin and superficial muscle layers upward, encouraging blood flow to dense, tight fascial tissues.
              </p>

              {/* Interactive Technique Selector */}
              <div className="bg-[#FFF1F2] p-5 rounded-2xl border border-rose-200 space-y-4">
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setActiveTechnique('static')}
                    className={`flex-1 min-h-[44px] px-3 py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                      activeTechnique === 'static'
                        ? 'bg-[#C2410C] text-white shadow-xs'
                        : 'bg-white text-slate-700 border border-rose-200'
                    }`}
                  >
                    Static Cupping
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTechnique('gliding')}
                    className={`flex-1 min-h-[44px] px-3 py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                      activeTechnique === 'gliding'
                        ? 'bg-[#C2410C] text-white shadow-xs'
                        : 'bg-white text-slate-700 border border-rose-200'
                    }`}
                  >
                    Gliding / Moving Cupping
                  </button>
                </div>

                {activeTechnique === 'static' ? (
                  <p className="text-xs text-slate-700 leading-relaxed">
                    <strong>Static Cupping:</strong> Sanitized cups remain stationary over key muscular trigger points for 5 to 15 minutes to release deep localized myofascial tension in the back, shoulders, or calves.
                  </p>
                ) : (
                  <p className="text-xs text-slate-700 leading-relaxed">
                    <strong>Gliding / Moving Cupping:</strong> Natural botanical oils are applied before placing gentle-suction cups, allowing smooth gliding motion along muscle fibers to relax broad muscular zones.
                  </p>
                )}
              </div>

              <div className="bg-[#FFF7ED] p-5 rounded-2xl border border-orange-200 space-y-2 mt-4">
                <h4 className="text-xs font-bold text-[#9A3412] uppercase tracking-wide">
                  Appointment &amp; Scheduling Process
                </h4>
                <ul className="text-xs text-slate-700 space-y-1.5 list-disc list-inside">
                  <li>Initial verbal screening and skin integrity check by our consultant.</li>
                  <li>Review of personal health history and medical contraindications.</li>
                  <li>Customized session length and cup placement suited to comfort.</li>
                  <li>Post-session hydration and aftercare guidance.</li>
                </ul>
              </div>
            </div>

            {/* Hygiene & Safety Focus */}
            <div className="bg-gradient-to-br from-[#FFF1F2] to-[#FFEDD5] p-8 rounded-3xl border border-rose-200 space-y-5 shadow-sm">
              <div className="w-12 h-12 rounded-2xl bg-[#C2410C] text-white flex items-center justify-center shadow-xs">
                <ShieldCheck className="w-6 h-6 text-orange-100" />
              </div>
              <h3 className="text-xl font-bold text-[#9A3412]">
                Practitioner Hygiene &amp; Sanitation Protocols
              </h3>
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                Patient safety and sterility are strictly upheld at Rajmunni Healthcare. We follow strict clinical infection-control standards:
              </p>
              <ul className="text-xs text-slate-700 space-y-2.5">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#C2410C] shrink-0 mt-0.5" />
                  <span>Individualized sanitized cups sterilized using medical-grade disinfectant between patients.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#C2410C] shrink-0 mt-0.5" />
                  <span>Single-use disposable linens and skin preparation pads for every session.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#C2410C] shrink-0 mt-0.5" />
                  <span>Practitioners wear clean protective gloves and adhere to clinical hand hygiene.</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Skin Marks, Risks, and Candid Information */}
      <section className="py-16 bg-[#FFF1F2] border-t border-rose-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="text-center space-y-3">
            <span className="text-xs font-bold uppercase tracking-wider text-[#BE123C]">
              Patient Education &amp; Expectations
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#9A3412]">
              Temporary Marks &amp; What to Expect
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 max-w-2xl mx-auto">
              Transparent, factual information on physical reactions following cupping therapy.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white p-6 rounded-2xl border border-rose-200 shadow-sm space-y-3">
              <h4 className="text-sm font-bold text-[#9A3412]">Temporary Circular Marks (Ecchymosis)</h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                Suction causes blood vessels near the surface to dilate, often leaving benign circular discoloration ranging from light pink to deep purple. <strong>These are not bruises caused by blunt trauma</strong> and typically fade naturally within 3 to 10 days.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-rose-200 shadow-sm space-y-3">
              <h4 className="text-sm font-bold text-[#9A3412]">Mild Post-Session Sensations</h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                Patients may feel temporary mild soreness or warmth in the treated areas, akin to the sensation following a deep-tissue sports massage. Staying hydrated and avoiding chilly drafts is advised.
              </p>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 border-2 border-rose-200 text-xs text-slate-700 space-y-2">
            <div className="font-bold text-[#BE123C] flex items-center gap-2 text-sm">
              <AlertCircle className="w-4 h-4 text-[#BE123C]" />
              <span>Scientific &amp; Ethical Healthcare Perspective</span>
            </div>
            <p className="leading-relaxed">
              At Rajmunni Healthcare, we adhere strictly to scientific communication. Cupping therapy is used as an adjunctive physical technique to support local circulation and muscular tension relief. <strong>We do not claim that cupping removes systemic toxins, cleanses internal organs, or cures medical diseases.</strong> Suitability must be verified through our consultation physiotherapists, particularly for patients with bleeding disorders, sensitive skin, or who are pregnant.
            </p>
          </div>

          <div className="text-center pt-4">
            <button
              type="button"
              onClick={() => onOpenBooking('Cupping Therapy')}
              className="min-h-[48px] bg-[#C2410C] hover:bg-[#9A3412] text-white px-8 py-3.5 rounded-2xl font-bold text-sm shadow cursor-pointer"
            >
              Enquire About Cupping Therapy
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
