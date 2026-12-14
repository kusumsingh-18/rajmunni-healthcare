import React, { useState } from 'react';
import {
  ShieldCheck,
  Phone,
  MessageCircle,
  AlertCircle,
  Calendar,
  X
} from 'lucide-react';
import { PROSTHETICS_EQUIPMENT, EquipmentItem, CONTACT_INFO } from '../data/healthcareData';

const PROSTHETICS_HERO = '/src/assets/images/prosthetics_orthotics_lab_1792228799597.jpg';

interface ProstheticsOrthoticsProps {
  onOpenBooking: (service?: string) => void;
}

export const ProstheticsOrthotics: React.FC<ProstheticsOrthoticsProps> = ({ onOpenBooking }) => {
  const [selectedItem, setSelectedItem] = useState<EquipmentItem | null>(null);

  const buildEquipmentWhatsAppHref = (item: EquipmentItem) => {
    const text = `Hello Rajmunni Healthcare, I would like to enquire about Medical Equipment: ${item.name} (${item.category}). Please share fitting evaluation details.`;
    return `https://wa.me/91${CONTACT_INFO.equipmentPhone1}?text=${encodeURIComponent(text)}`;
  };

  return (
    <div className="flex flex-col min-h-screen bg-[#ECFEFF]/40">
      {/* 1. Hero — Signature Ocean Cyan & Deep Slate Teal Theme */}
      <section className="bg-gradient-to-br from-[#CFFAFE] via-[#ECFEFF] to-[#E0F2FE] py-14 md:py-20 border-b border-cyan-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white border border-cyan-300 text-xs font-bold uppercase tracking-wider text-[#0E7490] shadow-2xs">
                <span>RAJMUNNI HEALTHCARE</span>
                <span className="text-slate-300" aria-hidden="true">·</span>
                <span className="text-[#155E75]">MEDICAL EQUIPMENT DIVISION</span>
              </div>

              <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#164E63] tracking-tight leading-tight">
                Find the Right Equipment for Your Needs
              </h1>

              <div className="text-lg font-bold text-[#0E7490]">
                Medical Equipment — Prosthetics &amp; Orthotics
              </div>

              <p className="text-base text-slate-700 leading-relaxed max-w-xl">
                Custom and semi-custom orthotic braces, supportive footwear, spinal orthoses, standing frames, leg calipers, and prosthetic solutions engineered to restore mobility, stabilize joints, and support functional independence.
              </p>

              <div className="bg-white p-4 rounded-2xl border border-cyan-200 text-xs text-slate-700 space-y-1.5 shadow-sm">
                <div className="font-bold text-[#0E7490] flex items-center gap-1.5">
                  <Phone className="w-4 h-4 text-[#0E7490]" />
                  <span>Dedicated Equipment Helpline Numbers:</span>
                </div>
                <div className="text-sm font-mono font-bold text-slate-900">
                  <a href={`tel:${CONTACT_INFO.equipmentPhone1}`} className="hover:text-[#0E7490]">
                    +91 {CONTACT_INFO.equipmentPhone1}
                  </a>{' '}
                  / {' '}
                  <a href={`tel:${CONTACT_INFO.equipmentPhone2}`} className="hover:text-[#0E7490]">
                    +91 {CONTACT_INFO.equipmentPhone2}
                  </a>
                </div>
                <div className="text-[11px] text-slate-500">
                  Call for clinical fitting appointments, sizing measurements &amp; trial evaluations.
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-3xl overflow-hidden shadow-2xl border-4 border-white bg-white aspect-[4/3]">
                <img
                  src={PROSTHETICS_HERO}
                  alt="Clinical orthotics and prosthetics demonstration room at Rajmunni Healthcare"
                  className="w-full h-full object-cover"
                  loading="eager"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. 8 Equipment Catalogue Cards */}
      <section className="py-16 md:py-24 bg-gradient-to-b from-white via-[#ECFEFF]/60 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
            <span className="text-xs font-bold uppercase tracking-wider text-[#0E7490] bg-cyan-50 px-3.5 py-1 rounded-full border border-cyan-200 inline-block">
              Equipment Catalog
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#164E63]">
              Our 8 Prosthetic &amp; Orthotic Specialities
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Every assistive device is fitted following individualized anatomical measurements and functional gait assessments by our clinical rehabilitation team.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {PROSTHETICS_EQUIPMENT.map((eq) => (
              <div
                key={eq.id}
                className="bg-gradient-to-b from-white via-white to-[#ECFEFF]/60 rounded-3xl border border-cyan-200/80 hover:border-[#0E7490] p-5 shadow-xs hover:shadow-lg transition-all flex flex-col justify-between group"
              >
                <div className="space-y-3">
                  <div
                    onClick={() => setSelectedItem(eq)}
                    className="h-36 bg-gradient-to-b from-[#CFFAFE]/70 to-[#ECFEFF] rounded-2xl border border-cyan-200/80 flex flex-col items-center justify-center text-center p-3 cursor-pointer"
                  >
                    <ShieldCheck className="w-8 h-8 text-[#0E7490] mb-1" />
                    <span className="text-xs font-bold text-[#164E63] line-clamp-1">{eq.name}</span>
                    <span className="text-[10px] text-[#0E7490] font-semibold">{eq.category}</span>
                    <span className="mt-2 text-[10px] bg-white text-slate-600 px-2.5 py-0.5 rounded border border-cyan-200">
                      Tap for Fitting Specs
                    </span>
                  </div>

                  <div>
                    <h3 className="text-base font-bold text-slate-900 group-hover:text-[#0E7490] transition-colors">
                      {eq.name}
                    </h3>
                    <p className="text-xs text-slate-600 mt-1 line-clamp-3 leading-relaxed">
                      {eq.description}
                    </p>
                  </div>

                  <div className="text-[11px] text-slate-600 bg-cyan-50/50 p-2.5 rounded-xl border border-cyan-100 space-y-1">
                    <strong className="text-[#164E63] block">General Purpose:</strong>
                    <p className="line-clamp-2">{eq.purpose}</p>
                  </div>
                </div>

                <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => setSelectedItem(eq)}
                    className="text-xs font-bold text-[#0E7490] hover:underline py-2 cursor-pointer"
                  >
                    Fitting Details
                  </button>

                  <a
                    href={buildEquipmentWhatsAppHref(eq)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[40px] flex items-center gap-1 bg-[#25D366] hover:bg-[#20ba59] text-white text-xs font-semibold px-3 py-1.5 rounded-xl transition-colors"
                  >
                    <MessageCircle className="w-3.5 h-3.5 fill-current" />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Clinical Assessment & Fitting Notice */}
      <section className="py-16 bg-[#ECFEFF] border-t border-cyan-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-cyan-200 shadow-sm space-y-4">
            <div className="flex items-center gap-3 text-[#0E7490]">
              <AlertCircle className="w-6 h-6 shrink-0" />
              <h3 className="text-lg font-bold text-[#164E63]">
                Fitting, Sizing &amp; Prescription Notice
              </h3>
            </div>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Proper medical equipment selection requires precise physical evaluation. Sizing, weight capacity, biomechanical hinges, and materials must correspond directly to the patient's height, limb contours, joint rigidity, and functional goals.
            </p>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              We urge patients and caregivers to schedule an in-person measurement and consultation before acquiring braces, calipers, or prostheses to prevent pressure sores, skin breakdown, or gait impairment.
            </p>

            <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center gap-3 text-xs font-semibold">
              <span className="text-slate-500">Contact our Orthotist &amp; Prosthetics Coordinator:</span>
              <a
                href={`tel:${CONTACT_INFO.equipmentPhone1}`}
                className="min-h-[40px] inline-flex items-center bg-[#0E7490] text-white px-3.5 py-1.5 rounded-xl font-mono"
              >
                {CONTACT_INFO.equipmentPhone1}
              </a>
              <a
                href={`tel:${CONTACT_INFO.equipmentPhone2}`}
                className="min-h-[40px] inline-flex items-center bg-[#164E63] text-white px-3.5 py-1.5 rounded-xl font-mono"
              >
                {CONTACT_INFO.equipmentPhone2}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Equipment Detail & Fitting Modal */}
      {selectedItem && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-2 sm:p-4 bg-slate-900/60 backdrop-blur-xs overflow-y-auto"
          role="dialog"
          aria-modal="true"
          onClick={() => setSelectedItem(null)}
        >
          <div
            className="bg-white rounded-3xl shadow-2xl border border-cyan-200 w-full max-w-lg max-h-[90dvh] overflow-y-auto overscroll-contain p-5 sm:p-6 space-y-5 my-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between border-b border-slate-100 pb-3">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#0E7490]">
                  {selectedItem.category}
                </span>
                <h3 className="text-xl font-bold text-[#164E63]">{selectedItem.name}</h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedItem(null)}
                aria-label="Close equipment specifications"
                className="w-10 h-10 flex items-center justify-center text-slate-400 hover:text-slate-700 rounded-xl cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3 text-xs text-slate-700">
              <div>
                <strong className="block text-slate-900 mb-0.5">Clinical Description:</strong>
                <p className="leading-relaxed text-slate-600">{selectedItem.description}</p>
              </div>
              <div>
                <strong className="block text-slate-900 mb-0.5">Primary Purpose:</strong>
                <p className="leading-relaxed text-slate-600">{selectedItem.purpose}</p>
              </div>
              <div className="bg-cyan-50 p-3.5 rounded-xl border border-cyan-200 text-cyan-950">
                <strong className="block mb-0.5">Measurement &amp; Fitting Requirement:</strong>
                <span>{selectedItem.fittingNote}</span>
              </div>
            </div>

            <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={() => {
                  const name = selectedItem.name;
                  setSelectedItem(null);
                  onOpenBooking(`Fitting Assessment: ${name}`);
                }}
                className="min-h-[44px] flex items-center gap-1.5 bg-[#0E7490] hover:bg-[#155E75] text-white px-4 py-2 rounded-xl text-xs font-bold cursor-pointer"
              >
                <Calendar className="w-4 h-4" />
                <span>Book Fitting Slot</span>
              </button>
              <a
                href={buildEquipmentWhatsAppHref(selectedItem)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setSelectedItem(null)}
                className="min-h-[44px] flex items-center gap-1.5 bg-[#25D366] hover:bg-[#20ba59] text-white px-4 py-2 rounded-xl text-xs font-bold"
              >
                <MessageCircle className="w-4 h-4 fill-current" />
                <span>WhatsApp Helpline</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
