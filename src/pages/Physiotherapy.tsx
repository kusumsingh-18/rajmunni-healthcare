import React, { useState } from 'react';
import {
  Calendar,
  CheckCircle2,
  ChevronRight,
  Phone,
  MessageCircle,
  AlertCircle
} from 'lucide-react';
import { CONTACT_INFO } from '../data/healthcareData';

const PHYSIO_IMAGE = '/src/assets/images/hero_physiotherapy_clinic_1792228796824.jpg';

interface PhysiotherapyProps {
  onOpenBooking: (service?: string) => void;
}

export const Physiotherapy: React.FC<PhysiotherapyProps> = ({ onOpenBooking }) => {
  const [selectedConcern, setSelectedConcern] = useState<string | null>(null);

  const physioServices = [
    {
      num: '01',
      title: 'Physiotherapy',
      subtitle: 'Clinical Musculoskeletal Care',
      desc: 'Comprehensive manual therapy, spinal mobilization, and therapeutic joint traction to restore natural biomechanical balance.'
    },
    {
      num: '02',
      title: 'Exercise Therapy',
      subtitle: 'Targeted Therapeutic Movement',
      desc: 'Active, passive, and resisted exercise protocols customized to safely challenge muscle groups and improve dynamic control.'
    },
    {
      num: '03',
      title: 'Pain Management',
      subtitle: 'Modalities & Electrotherapy',
      desc: 'Careful application of therapeutic ultrasound, TENS, IFT, cryotherapy, and moist heat to modulate localized discomfort.'
    },
    {
      num: '04',
      title: 'Posture Correction',
      subtitle: 'Ergonomic Alignment',
      desc: 'Targeting cervical strain, rounded shoulders, forward head syndrome, and lumbar hyperlordosis through postural re-education.'
    },
    {
      num: '05',
      title: 'Mobility Improvement',
      subtitle: 'Range of Motion Training',
      desc: 'Passive stretching, joint capsular glides, and proprioceptive drills to ease morning stiffness and maintain fluid movement.'
    },
    {
      num: '06',
      title: 'Muscle Strengthening',
      subtitle: 'Stabilization & Conditioning',
      desc: 'Progressive muscle overload regimens targeting stabilizing muscles around vulnerable joints such as the knee, hip, and shoulder.'
    },
    {
      num: '07',
      title: 'Injury Rehabilitation',
      subtitle: 'Post-Traumatic Recovery',
      desc: 'Structured multi-stage recovery after ligament tears, muscular strains, dislocations, or post-fracture immobilization.'
    },
    {
      num: '08',
      title: 'Sports Injury Treatment',
      subtitle: 'Athletic Conditioning',
      desc: 'Functional sport-specific drills, agility recovery, eccentric muscle training, and injury prevention education.'
    },
    {
      num: '09',
      title: 'Neurological Rehabilitation',
      subtitle: 'Neuro-Facilitation Support',
      desc: 'Dedicated rehabilitation support for stroke recovery, hemiplegia, Parkinsonian gait alterations, and nerve injury management.'
    },
    {
      num: '10',
      title: 'Personalized Treatment Plans',
      subtitle: 'One-on-One Assessment',
      desc: 'Every regimen is uniquely structured following in-depth consultation with Dr. Karan Singh (PT) or Dr. Sweeti Singh (PT).'
    },
    {
      num: '11',
      title: 'Home Visits by Appointment',
      subtitle: 'Bedside Care in Matigara & Siliguri',
      desc: 'For elderly or non-ambulatory patients unable to travel to the clinic, professional home visits are scheduled by advance consultation.'
    }
  ];

  const conditionsList = [
    'Neck Pain & Cervical Tension',
    'Lower Back Pain & Sciatica',
    'Fracture Rehabilitation',
    'Arthritis-Related Movement Difficulties',
    'Frozen Shoulder (Adhesive Capsulitis)',
    'Cervical & Lumbar Spondylosis',
    'Joint Pain & Morning Stiffness',
    'Muscle Weakness & Sarcopenia',
    'Mobility Difficulties in Elderly',
    'Sports-Related Musculoskeletal Injuries',
    'Stroke Rehabilitation Support',
    'Paralysis-Related Functional Support',
    'Nerve Injury Rehabilitation Support'
  ];

  const treatmentGoals = [
    { title: 'Supporting Mobility', desc: 'Working progressively to restore everyday functional range of motion in stiff joints.' },
    { title: 'Improving Strength', desc: 'Building muscular capacity to protect vulnerable skeletal structures from repetitive fatigue.' },
    { title: 'Supporting Functional Movement', desc: 'Retraining gait, balance, sit-to-stand transitions, and stair navigation.' },
    { title: 'Encouraging Better Posture', desc: 'Re-aligning spinal posture to diminish chronic muscular trigger points and strain.' },
    { title: 'Managing Musculoskeletal Discomfort', desc: 'Employing non-invasive physical modalities to ease everyday aches.' },
    { title: 'Rehabilitation After Injury', desc: 'Carefully staged transitions from acute tissue protection to resilient daily activity.' },
    { title: 'Supporting Daily Activities', desc: 'Promoting independent self-care, occupational endurance, and confidence.' }
  ];

  return (
    <div className="flex flex-col min-h-screen bg-[#F8FBFF]">
      {/* 1. Hero — Signature Electric Cobalt & Sky Blue Theme */}
      <section className="bg-gradient-to-br from-[#DBEAFE] via-[#EFF6FF] to-[#E0F2FE] py-16 md:py-24 border-b border-blue-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/95 border border-blue-200 text-xs font-bold uppercase tracking-wider text-[#1D4ED8] shadow-2xs">
                <span>RAJMUNNI HEALTHCARE</span>
                <span className="text-slate-300" aria-hidden="true">·</span>
                <span className="text-[#0284C7]">PHYSIOTHERAPY HOSPITAL</span>
              </div>

              <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#1E3A8A] tracking-tight leading-tight">
                Restore &bull; Rehabilitate &bull; Rebuild
              </h1>

              <div className="text-lg font-bold text-[#1D4ED8]">
                Healthy Movement, Better Life
              </div>

              <p className="text-base text-slate-700 leading-relaxed max-w-xl">
                Our modern physiotherapy department provides dedicated physical therapy, post-surgical recovery, spinal care, and personalized rehabilitation under qualified consultation physiotherapists in Matigara, Darjeeling.
              </p>

              <div className="flex flex-wrap gap-3.5 pt-2">
                <button
                  type="button"
                  onClick={() => onOpenBooking('Physiotherapy Consultation')}
                  className="min-h-[48px] bg-[#1D4ED8] hover:bg-[#1E40AF] text-white px-6 py-3.5 rounded-2xl font-bold shadow-md hover:shadow-lg transition-all flex items-center gap-2 cursor-pointer"
                >
                  <Calendar className="w-4 h-4 text-sky-200" />
                  <span>Book Physiotherapy Assessment</span>
                </button>
                <a
                  href={`tel:${CONTACT_INFO.primaryPhone}`}
                  className="min-h-[48px] bg-white border border-blue-200 hover:bg-blue-50 text-[#1E3A8A] px-5 py-3.5 rounded-2xl font-bold flex items-center gap-2 font-mono shadow-xs"
                >
                  <Phone className="w-4 h-4 text-[#1D4ED8]" />
                  <span>{CONTACT_INFO.primaryPhoneDisplay}</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-3xl overflow-hidden shadow-2xl border-4 border-white bg-slate-100 aspect-[4/3]">
                <img
                  src={PHYSIO_IMAGE}
                  alt="Clinical physiotherapy rehabilitation session at Rajmunni Healthcare"
                  className="w-full h-full object-cover"
                  loading="eager"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. 11 Detailed Services */}
      <section className="py-16 md:py-24 bg-gradient-to-b from-white via-[#EFF6FF]/60 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
            <span className="text-xs font-bold uppercase tracking-wider text-[#1D4ED8] bg-blue-50 px-3.5 py-1 rounded-full border border-blue-200 inline-block">
              Specialized Divisions
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1E3A8A]">
              Our 11 Core Physiotherapy &amp; Rehabilitation Services
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Every service is delivered using clinical evidence, patient education, and safe, progressive exercises tailored to your individual condition.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {physioServices.map((srv) => (
              <div
                key={srv.num}
                className="bg-gradient-to-br from-white via-[#EFF6FF]/70 to-[#E0F2FE]/60 hover:from-[#EFF6FF] hover:to-[#DBEAFE]/70 border border-blue-200/80 hover:border-blue-400 rounded-2xl p-6 transition-all duration-200 flex flex-col justify-between group shadow-xs hover:shadow-md"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono font-bold text-[#1D4ED8]">
                      {srv.num}.
                    </span>
                    <span className="text-[11px] font-semibold text-[#0284C7] uppercase tracking-wider">
                      {srv.subtitle}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 group-hover:text-[#1D4ED8] transition-colors">
                    {srv.title}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {srv.desc}
                  </p>
                </div>

                <div className="pt-4 mt-4 border-t border-blue-200/60 flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => onOpenBooking(srv.title)}
                    className="text-xs font-bold text-[#1D4ED8] hover:text-[#1E40AF] flex items-center gap-1 cursor-pointer py-1.5"
                  >
                    <span>Request Assessment</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                  <a
                    href={`https://wa.me/91${CONTACT_INFO.primaryPhone}?text=Hello%20Rajmunni%20Healthcare%2C%20I%20am%20enquiring%20about%20${encodeURIComponent(srv.title)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[11px] font-semibold text-slate-600 hover:text-[#1D4ED8]"
                  >
                    WhatsApp Enquiry
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Interactive Conditions & Concerns */}
      <section className="py-16 md:py-20 bg-[#EFF6FF] border-y border-blue-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-10 space-y-3">
            <span className="text-xs font-bold uppercase tracking-wider text-[#1D4ED8]">
              Interactive Condition Selector
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1E3A8A]">
              Conditions and Functional Concerns Evaluated
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Tap any condition below to quickly request a targeted assessment or WhatsApp our physiotherapy desk.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
            {conditionsList.map((cond, i) => {
              const isSelected = selectedConcern === cond;
              return (
                <button
                  key={i}
                  type="button"
                  onClick={() => setSelectedConcern(isSelected ? null : cond)}
                  className={`min-h-[48px] text-left p-4 rounded-xl border shadow-xs transition-all cursor-pointer flex items-center justify-between gap-3 ${
                    isSelected
                      ? 'bg-[#1D4ED8] text-white border-[#1D4ED8]'
                      : 'bg-white text-slate-800 border-blue-100 hover:border-blue-400'
                  }`}
                >
                  <span className="text-xs font-semibold">{cond}</span>
                  <ChevronRight className={`w-4 h-4 shrink-0 ${isSelected ? 'text-white rotate-90' : 'text-blue-400'} transition-transform`} />
                </button>
              );
            })}
          </div>

          {selectedConcern && (
            <div className="mt-6 bg-white border-2 border-[#1D4ED8] rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-md animate-in fade-in duration-150">
              <div className="space-y-1">
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#1D4ED8]">
                  Selected Concern
                </span>
                <h3 className="text-base font-bold text-slate-900">{selectedConcern}</h3>
                <p className="text-xs text-slate-600">
                  Schedule a 1-on-1 evaluation with Dr. Karan Singh (PT) or Dr. Sweeti Singh (PT).
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                <button
                  type="button"
                  onClick={() => onOpenBooking(`Physiotherapy: ${selectedConcern}`)}
                  className="min-h-[44px] bg-[#1D4ED8] hover:bg-[#1E40AF] text-white px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer"
                >
                  <Calendar className="w-3.5 h-3.5" />
                  <span>Book Slot Now</span>
                </button>
                <a
                  href={`https://wa.me/91${CONTACT_INFO.primaryPhone}?text=${encodeURIComponent(`Hello Rajmunni Healthcare, I would like a physiotherapy assessment for: ${selectedConcern}`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[44px] bg-[#25D366] hover:bg-[#20ba59] text-white px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5"
                >
                  <MessageCircle className="w-3.5 h-3.5 fill-current" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>
          )}

          {/* Clinical Suitability Box */}
          <div className="mt-10 bg-white p-5 rounded-2xl border border-blue-200/90 text-xs text-slate-700 space-y-2 shadow-sm">
            <div className="font-bold text-[#1D4ED8] flex items-center gap-1.5 text-sm">
              <AlertCircle className="w-4 h-4 text-[#1D4ED8]" />
              <span>Important Note on Treatment Suitability</span>
            </div>
            <p className="leading-relaxed">
              Treatment suitability, exercise dosage, and manual therapy techniques depend strictly on an appropriate assessment by a qualified physiotherapy professional. Not all conditions respond equally, and individualized diagnostic evaluations are required prior to starting any treatment regimen.
            </p>
          </div>
        </div>
      </section>

      {/* 4. Treatment Goals */}
      <section className="py-16 md:py-24 bg-gradient-to-b from-white via-[#F0F9FF]/60 to-[#EFF6FF]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
            <span className="text-xs font-bold uppercase tracking-wider text-[#1D4ED8]">
              Realistic Outcomes
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1E3A8A]">
              Possible Treatment Goals &amp; Benefits
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              We present these objectives as realistic, collaborative goals tailored to your baseline functional capacity, rather than guaranteed medical outcomes.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {treatmentGoals.map((g, i) => (
              <div key={i} className="p-5 rounded-2xl border border-blue-100 bg-[#EFF6FF]/60 space-y-2">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#1D4ED8] shrink-0" />
                  <h4 className="text-sm font-bold text-slate-900">{g.title}</h4>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {g.desc}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-14 bg-gradient-to-r from-[#1E3A8A] via-[#1D4ED8] to-[#0284C7] text-white rounded-3xl p-8 sm:p-10 flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
            <div className="space-y-2 text-center md:text-left">
              <h3 className="text-xl sm:text-2xl font-bold">Need a Clinical Movement Evaluation?</h3>
              <p className="text-xs sm:text-sm text-blue-100 max-w-xl">
                Consult with Dr. Karan Singh (PT) or Dr. Sweeti Singh (PT) at our main clinic in Shishu Dangi or our peripheral chambers.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onOpenBooking('Physiotherapy & Rehabilitation')}
              className="min-h-[48px] bg-white text-[#1E3A8A] hover:bg-blue-50 px-6 py-3.5 rounded-2xl font-bold text-sm shadow-md transition-all shrink-0 cursor-pointer"
            >
              Book Physiotherapy Slot
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
