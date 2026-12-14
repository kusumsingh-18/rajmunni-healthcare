import React, { useState, useMemo } from 'react';
import {
  Leaf,
  Calendar,
  MessageCircle,
  CheckCircle2,
  AlertCircle,
  ChevronRight
} from 'lucide-react';
import { CONTACT_INFO, NATUROPATHY_SERVICES } from '../data/healthcareData';

const NATUROPATHY_IMAGE = '/src/assets/images/naturopathy_wellness_herbs_1792228798011.jpg';

interface NaturopathyYogaProps {
  onOpenBooking: (service?: string) => void;
}

const THERAPY_GROUPS: Record<string, string[]> = {
  'All Therapies': [],
  'Water, Mud & Steam': ['2', '3', '9', '11'],
  'Diet & Botanical': ['1', '4', '10', '14'],
  'Yoga, Acupressure & Lifestyle': ['5', '6', '7', '8', '12', '13', '15']
};

export const NaturopathyYoga: React.FC<NaturopathyYogaProps> = ({ onOpenBooking }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All Therapies');

  const filteredTherapies = useMemo(() => {
    const ids = THERAPY_GROUPS[selectedCategory];
    if (!ids || ids.length === 0) return NATUROPATHY_SERVICES;
    return NATUROPATHY_SERVICES.filter((srv) => ids.includes(srv.id));
  }, [selectedCategory]);

  const wellnessGoals = [
    { title: 'Relaxation & Recovery', desc: 'Easing somatic nervous system hyperarousal through restorative mud packs and breathing.' },
    { title: 'Functional Flexibility', desc: 'Gentle Patanjali yoga postures calibrated to protect joints while expanding range.' },
    { title: 'Nutrition Awareness', desc: 'Mindful consumption of unrefined, alkaline, seasonal, and whole natural foods.' },
    { title: 'Natural Movement Habits', desc: 'Cultivating daily routines that integrate active standing, gentle walking, and spinal stretches.' },
    { title: 'Circadian Balance', desc: 'Synchronizing sleep, hydration, and meal timings to the body’s innate biological rhythm.' }
  ];

  const enquiryCategories = [
    {
      name: 'Chronic Pain Concerns',
      desc: 'Exploring herbal compresses, hydrotherapy, and therapeutic movement to support joint and muscular ease.'
    },
    {
      name: 'Digestive Health Concerns',
      desc: 'Naturopathic dietary resets, gentle abdominal packs, and digestive enzyme-supporting botanicals.'
    },
    {
      name: 'Skin-Related Concerns',
      desc: 'Cooling mud therapy, purified hydration protocols, and Ayurvedic blood-cleansing herbs.'
    },
    {
      name: 'Stress & Anxiety Concerns',
      desc: 'Guided pranayama breathwork, meditative relaxation, and soothing herbal steam therapies.'
    },
    {
      name: 'Weight-Management Goals',
      desc: 'Structured caloric and nutrient adjustments combined with active functional yoga therapy.'
    },
    {
      name: 'Lifestyle-Related Concerns',
      desc: 'Assistance for sedentary desk professionals looking to establish restorative daily routines.'
    },
    {
      name: 'General Holistic Wellness',
      desc: 'Preventive vitality retreats and wellness consultations to maintain long-term balance.'
    }
  ];

  return (
    <div className="flex flex-col min-h-screen bg-[#ECFDF5]/40">
      {/* 1. Hero — Signature Lush Botanical Green & Sunset Peach Theme */}
      <section className="bg-gradient-to-br from-[#D1FAE5] via-[#ECFDF5] to-[#FFEDD5]/70 py-14 md:py-20 border-b border-emerald-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/95 border border-emerald-300 text-xs font-bold uppercase tracking-wider text-[#145C43] shadow-2xs">
                <span>Rajmunni Healthcare</span>
                <span className="text-slate-300" aria-hidden="true">·</span>
                <span className="text-[#EA580C]">Naturopathy &amp; Yoga Center</span>
              </div>

              <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#064E3B] tracking-tight leading-tight">
                Naturopathy Treatment
              </h1>

              <div className="text-xl font-bold text-[#15803D]">
                Natural Healing &bull; Better Living
              </div>

              <p className="text-base text-slate-700 leading-relaxed max-w-xl">
                Experience the gentle wisdom of nature. Our certified Naturopathy and Yoga center in Matigara offers evidence-informed dietary guidance, therapeutic earth and water treatments, and authentic Patanjali yoga therapy.
              </p>

              <div className="flex flex-wrap gap-3.5 pt-2">
                <button
                  type="button"
                  onClick={() => onOpenBooking('Naturopathy & Yoga Consultation')}
                  className="min-h-[48px] bg-[#145C43] hover:bg-[#0e4431] text-white px-6 py-3 rounded-2xl font-bold shadow flex items-center gap-2 cursor-pointer"
                >
                  <Calendar className="w-4 h-4 text-[#5EBC45]" />
                  <span>Book Naturopathy Consultation</span>
                </button>
                <a
                  href={`https://wa.me/91${CONTACT_INFO.primaryPhone}?text=Hello%20Rajmunni%20Healthcare%2C%20I%20would%20like%20to%20enquire%20about%20Naturopathy%20and%20Yoga%20sessions.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[48px] bg-[#25D366] hover:bg-[#20ba59] text-white px-5 py-3 rounded-2xl font-bold flex items-center gap-2"
                >
                  <MessageCircle className="w-4 h-4 fill-current" />
                  <span>WhatsApp Us</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-3xl overflow-hidden shadow-2xl border-4 border-white bg-slate-100 aspect-[4/3]">
                <img
                  src={NATUROPATHY_IMAGE}
                  alt="Herbal naturopathy and botanical medicine at Rajmunni Healthcare"
                  className="w-full h-full object-cover"
                  loading="eager"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Interactive Filter + 15 Naturopathy Services Grid */}
      <section className="py-16 md:py-24 bg-gradient-to-b from-white via-[#ECFDF5]/60 to-[#FFF7ED]/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-10 space-y-3">
            <span className="text-xs font-bold uppercase tracking-wider text-[#15803D] bg-emerald-50 px-3.5 py-1 rounded-full border border-emerald-200 inline-block">
              Natural Therapies
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#064E3B]">
              Our 15 Naturopathic &amp; Yoga Therapies
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Filter by modality type or explore all 15 natural treatments supervised by our qualified practitioners.
            </p>
          </div>

          <div className="flex items-center justify-start sm:justify-center gap-2 overflow-x-auto pb-4 mb-8 scrollbar-none">
            {Object.keys(THERAPY_GROUPS).map((group) => (
              <button
                key={group}
                type="button"
                onClick={() => setSelectedCategory(group)}
                className={`min-h-[44px] px-4 py-2 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap transition-all cursor-pointer shrink-0 ${
                  selectedCategory === group
                    ? 'bg-[#145C43] text-white shadow-sm'
                    : 'bg-[#ECFDF5] hover:bg-emerald-100 text-[#064E3B] border border-emerald-200'
                }`}
              >
                {group}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredTherapies.map((srv) => (
              <div
                key={srv.id}
                className="bg-gradient-to-br from-white via-[#ECFDF5]/70 to-[#D1FAE5]/40 hover:from-[#ECFDF5] hover:to-[#A7F3D0]/30 border border-emerald-200/90 rounded-2xl p-6 transition-all duration-200 flex flex-col justify-between group shadow-xs hover:shadow-md"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono font-bold text-[#145C43]">
                      {srv.id.padStart(2, '0')}.
                    </span>
                    <Leaf className="w-4 h-4 text-[#16A34A]" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 group-hover:text-[#145C43] transition-colors">
                    {srv.title}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {srv.desc}
                  </p>
                </div>

                <div className="pt-4 mt-4 border-t border-emerald-200/60 flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => onOpenBooking(srv.title)}
                    className="text-xs font-bold text-[#145C43] hover:text-[#064E3B] flex items-center gap-1 cursor-pointer py-1.5"
                  >
                    <span>Enquire Slot</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                  <a
                    href={`https://wa.me/91${CONTACT_INFO.primaryPhone}?text=Hello%20Rajmunni%20Healthcare%2C%20I%20am%20enquiring%20about%20${encodeURIComponent(srv.title)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[11px] font-semibold text-slate-600 hover:text-[#145C43]"
                  >
                    WhatsApp
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Wellness Goals & Enquiry Categories (Warm Peach Contrast Section) */}
      <section className="py-16 md:py-20 bg-[#FFF7ED] border-t border-orange-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5 space-y-6">
              <span className="text-xs font-bold uppercase tracking-wider text-[#EA580C]">
                Holistic Principles
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#064E3B]">
                Core Wellness Goals We Support
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Naturopathy looks beyond isolated complaints to strengthen overall biological resilience and self-healing equilibrium.
              </p>

              <div className="space-y-3">
                {wellnessGoals.map((w, i) => (
                  <div key={i} className="p-4 bg-white rounded-2xl border border-orange-200 shadow-2xs space-y-1">
                    <div className="text-xs font-bold text-[#145C43] flex items-center gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#16A34A]" />
                      <span>{w.title}</span>
                    </div>
                    <p className="text-xs text-slate-600 pl-5">{w.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <span className="text-xs font-bold uppercase tracking-wider text-[#145C43]">
                Consultation Enquiries
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#064E3B]">
                Enquiry Focus Areas
              </h2>
              <p className="text-xs sm:text-sm text-slate-600">
                Choose a focus area below to discuss customized natural programs with our certified team.
              </p>

              <div className="space-y-3">
                {enquiryCategories.map((cat, i) => (
                  <div
                    key={i}
                    className="p-5 bg-white rounded-2xl border border-orange-100 hover:border-emerald-300 shadow-2xs transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div>
                      <h4 className="text-sm font-bold text-slate-900">{cat.name}</h4>
                      <p className="text-xs text-slate-600 mt-1 max-w-lg">{cat.desc}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onOpenBooking(`Naturopathy Enquiry: ${cat.name}`)}
                      className="min-h-[44px] text-xs bg-[#145C43] text-white px-4 py-2 rounded-xl font-semibold hover:bg-[#0e4431] transition-colors shrink-0 cursor-pointer"
                    >
                      Enquire Focus
                    </button>
                  </div>
                ))}
              </div>

              <div className="mt-8 bg-white border border-amber-300 rounded-2xl p-5 text-xs text-amber-950 space-y-2 shadow-xs">
                <div className="flex items-center gap-2 font-bold text-amber-900">
                  <AlertCircle className="w-4 h-4 text-amber-700" />
                  <span>Medical Advisory on Persistent Symptoms</span>
                </div>
                <p className="leading-relaxed">
                  Natural therapies are designed to support lifestyle balance and complement proper medical supervision. <strong>Persistent, acute, or worsening medical symptoms require professional medical assessment</strong> by a medical doctor or specialist. Naturopathic therapies do not provide guaranteed cures, and individual suitability must be evaluated before beginning any intensive dietary or thermal program.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
