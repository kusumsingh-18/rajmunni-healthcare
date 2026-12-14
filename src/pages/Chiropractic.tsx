import React, { useState } from 'react';
import { Bone, AlertCircle, Calendar, MessageCircle, ChevronRight } from 'lucide-react';
import { CONTACT_INFO } from '../data/healthcareData';

const CHIROPRACTIC_IMAGE = '/src/assets/images/chiropractic_assessment_1792228798198.jpg';

interface ChiropracticProps {
  onOpenBooking: (service?: string) => void;
}

export const Chiropractic: React.FC<ChiropracticProps> = ({ onOpenBooking }) => {
  const [selectedFocus, setSelectedFocus] = useState<string | null>(null);

  const steps = [
    {
      step: '01',
      title: 'Detailed Clinical History',
      desc: 'Review of symptom onset, spinal history, previous traumas, imaging (X-rays/MRIs), and occupational ergonomics.'
    },
    {
      step: '02',
      title: 'Spinal & Postural Examination',
      desc: 'Palpation of vertebral segments, range of motion tests, and orthopedic tests to identify restricted biomechanical joints.'
    },
    {
      step: '03',
      title: 'Suitability Assessment',
      desc: 'Screening for contraindications (osteoporosis, active fractures, inflammatory pathology) before any spinal procedures are considered.'
    },
    {
      step: '04',
      title: 'Individualized Mobilization Plan',
      desc: 'Gentle, controlled spinal and joint mobilizations accompanied by tailored postural corrective exercises.'
    }
  ];

  const focusAreas = [
    {
      title: 'Back and Neck Discomfort',
      desc: 'Assessing mechanical tension, vertebral joint stiffness, and compensatory muscle spasms throughout the spine.'
    },
    {
      title: 'Joint Discomfort',
      desc: 'Non-invasive extremity and sacroiliac joint mobilizations to restore comfortable everyday movement.'
    },
    {
      title: 'Sciatica-Related Symptoms',
      desc: 'Targeting lumbar and pelvic imbalances that contribute to nerve impingement along the sciatic pathway.'
    },
    {
      title: 'Posture-Related Concerns',
      desc: 'Structural adjustments and corrective neuromuscular drills to counter desk-bound forward posture.'
    },
    {
      title: 'Sports-Related Musculoskeletal Concerns',
      desc: 'Restoring optimal kinetic chain movement after athletic strains and repetitive stress.'
    },
    {
      title: 'Mobility Difficulties',
      desc: 'Gentle joint decompression techniques designed to promote flexible and fluid spinal movement.'
    }
  ];

  return (
    <div className="flex flex-col min-h-screen bg-[#FAF8FF]">
      {/* 1. Hero — Signature Royal Indigo & Soft Lavender Theme */}
      <section className="bg-gradient-to-br from-[#EDE9FE] via-[#F5F3FF] to-[#E0E7FF] py-14 md:py-20 border-b border-violet-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-5">
              <span className="inline-block text-xs font-bold uppercase tracking-wider text-[#5B21B6] bg-white px-3.5 py-1 rounded-full border border-violet-200 shadow-2xs">
                SPINAL &amp; JOINT MOBILITY
              </span>
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#312E81] tracking-tight leading-tight">
                Chiropractic Services — Move Better, Feel Better, Live Better
              </h1>
              <p className="text-base text-slate-700 leading-relaxed max-w-xl">
                Gentle spinal assessment, joint mobilization, and postural realignment protocols at Rajmunni Healthcare, structured to relieve mechanical tension and promote spinal health.
              </p>

              <div className="flex flex-wrap gap-3.5 pt-2">
                <button
                  type="button"
                  onClick={() => onOpenBooking('Chiropractic Services')}
                  className="min-h-[48px] bg-[#5B21B6] hover:bg-[#4C1D95] text-white px-6 py-3 rounded-2xl font-bold shadow flex items-center gap-2 cursor-pointer"
                >
                  <Calendar className="w-4 h-4 text-violet-200" />
                  <span>Enquire About Chiropractic Care</span>
                </button>
                <a
                  href={`https://wa.me/91${CONTACT_INFO.primaryPhone}?text=Hello%20Rajmunni%20Healthcare%2C%20I%20would%20like%20to%20enquire%20about%20Chiropractic%20assessment.`}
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
                  src={CHIROPRACTIC_IMAGE}
                  alt="Chiropractic clinical assessment room at Rajmunni Healthcare"
                  className="w-full h-full object-cover"
                  loading="eager"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Process: Consultation and Assessment */}
      <section className="py-16 md:py-24 bg-gradient-to-b from-white via-[#F5F3FF]/60 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
            <span className="text-xs font-bold uppercase tracking-wider text-[#5B21B6] bg-violet-50 px-3.5 py-1 rounded-full border border-violet-200 inline-block">
              Clinical Protocol
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#312E81]">
              Our Consultation and Assessment Process
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Chiropractic evaluation at Rajmunni Healthcare adheres to rigorous clinical safety screening. We never perform adjustments without prior mechanical and orthopaedic assessment.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((st) => (
              <div
                key={st.step}
                className="bg-gradient-to-br from-[#F5F3FF] via-white to-[#EDE9FE]/70 p-6 rounded-2xl border border-violet-200/90 flex flex-col justify-between hover:shadow-md transition-shadow"
              >
                <div className="space-y-3">
                  <span className="text-xs font-mono font-bold text-[#6D28D9]">
                    Step {st.step}
                  </span>
                  <h3 className="text-base font-bold text-[#312E81]">{st.title}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">{st.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Concerns Addressed (Interactive Cards) */}
      <section className="py-16 md:py-20 bg-[#F5F3FF] border-y border-violet-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12 space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-[#5B21B6]">
              Specific Focus
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#312E81]">
              Concerns Evaluated in Chiropractic Care
            </h2>
            <p className="text-xs sm:text-sm text-slate-600">
              Tap a spinal or joint area below to schedule an assessment for that symptom.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {focusAreas.map((f, i) => {
              const active = selectedFocus === f.title;
              return (
                <button
                  key={i}
                  type="button"
                  onClick={() => setSelectedFocus(active ? null : f.title)}
                  className={`text-left p-6 rounded-2xl border shadow-xs space-y-2 transition-all cursor-pointer ${
                    active
                      ? 'bg-[#5B21B6] text-white border-[#5B21B6] shadow-lg'
                      : 'bg-white text-slate-900 border-violet-100 hover:border-violet-400'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div
                      className={`w-9 h-9 rounded-xl flex items-center justify-center ${
                        active ? 'bg-white/20 text-white' : 'bg-[#EDE9FE] text-[#5B21B6]'
                      }`}
                    >
                      <Bone className="w-4 h-4" />
                    </div>
                    <ChevronRight className={`w-4 h-4 ${active ? 'text-white rotate-90' : 'text-violet-400'} transition-transform`} />
                  </div>
                  <h4 className="text-base font-bold pt-1">{f.title}</h4>
                  <p className={`text-xs leading-relaxed ${active ? 'text-violet-100' : 'text-slate-600'}`}>
                    {f.desc}
                  </p>
                </button>
              );
            })}
          </div>

          {selectedFocus && (
            <div className="mt-6 bg-white border-2 border-[#5B21B6] rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-md">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#5B21B6]">
                  Selected Chiropractic Focus
                </span>
                <h3 className="text-base font-bold text-slate-900">{selectedFocus}</h3>
              </div>
              <button
                type="button"
                onClick={() => onOpenBooking(`Chiropractic: ${selectedFocus}`)}
                className="min-h-[44px] bg-[#5B21B6] hover:bg-[#4C1D95] text-white px-5 py-2.5 rounded-xl text-xs font-bold cursor-pointer"
              >
                Book Assessment for This Concern
              </button>
            </div>
          )}

          {/* Explicit Ethical Disclaimer */}
          <div className="mt-12 bg-white rounded-2xl p-6 border border-violet-200 text-xs text-slate-700 space-y-2 shadow-sm">
            <div className="flex items-center gap-2 font-bold text-[#312E81] text-sm">
              <AlertCircle className="w-4 h-4 text-[#5B21B6]" />
              <span>Ethical Scope of Practice &amp; Suitability Notice</span>
            </div>
            <p className="leading-relaxed">
              Chiropractic services are not a universal cure and are not appropriate for all clinical presentations. Treatment suitability varies significantly between individuals based on age, bone density, vascular status, and diagnosed medical conditions. Our consultation physiotherapists screen each patient thoroughly, and alternative conservative modalities or medical referrals will be recommended if spinal mobilization is contraindicated.
            </p>
          </div>
        </div>
      </section>

      {/* 4. Action Banner */}
      <section className="py-16 bg-gradient-to-r from-[#4338CA] to-[#6D28D9] text-white text-center">
        <div className="max-w-3xl mx-auto px-4 space-y-4">
          <h3 className="text-2xl sm:text-3xl font-extrabold">
            Have Questions About Spinal Alignment?
          </h3>
          <p className="text-xs sm:text-sm text-violet-100">
            Schedule an assessment with our consultation team in Matigara or Khaprail to explore whether chiropractic care fits your recovery goals.
          </p>
          <div className="pt-2">
            <button
              type="button"
              onClick={() => onOpenBooking('Chiropractic Consultation')}
              className="min-h-[48px] bg-white text-[#4338CA] hover:bg-violet-50 px-7 py-3.5 rounded-2xl font-bold shadow text-sm cursor-pointer"
            >
              Request Assessment Appointment
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
