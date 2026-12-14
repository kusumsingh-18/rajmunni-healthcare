import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  Search,
  ChevronRight,
  Info
} from 'lucide-react';

interface ServicesDirectoryProps {
  onOpenBooking: (serviceName?: string) => void;
}

interface ServiceEntry {
  name: string;
  category: 'Physiotherapy & Rehabilitation' | 'Naturopathy & Wellness' | 'Specialized Treatments' | 'Products & Equipment';
  desc: string;
  path: string;
}

const GROUPED_SERVICES: ServiceEntry[] = [
  {
    name: 'Physiotherapy',
    category: 'Physiotherapy & Rehabilitation',
    desc: 'Clinical manual therapy, joint mobilization, and therapeutic movement to restore physical function.',
    path: '/physiotherapy'
  },
  {
    name: 'Exercise Therapy',
    category: 'Physiotherapy & Rehabilitation',
    desc: 'Targeted strengthening, flexibility, and dynamic functional exercises tailored to individual mobility goals.',
    path: '/physiotherapy'
  },
  {
    name: 'Pain Management',
    category: 'Physiotherapy & Rehabilitation',
    desc: 'Evidence-based non-invasive physical modalities (IFT, TENS, ultrasound, heat/cold therapy) for acute and chronic discomfort.',
    path: '/physiotherapy'
  },
  {
    name: 'Posture Correction',
    category: 'Physiotherapy & Rehabilitation',
    desc: 'Ergonomic alignment programs targeting neck, shoulder, and spinal strain caused by desk jobs and sedentary habits.',
    path: '/physiotherapy'
  },
  {
    name: 'Mobility Improvement',
    category: 'Physiotherapy & Rehabilitation',
    desc: 'Gentle passive and active stretching regimens to restore fluid everyday motion for elderly and recovering patients.',
    path: '/physiotherapy'
  },
  {
    name: 'Muscle Strengthening',
    category: 'Physiotherapy & Rehabilitation',
    desc: 'Progressive resistance training designed to strengthen stabilizing muscles around vulnerable joints.',
    path: '/physiotherapy'
  },
  {
    name: 'Injury Rehabilitation',
    category: 'Physiotherapy & Rehabilitation',
    desc: 'Staged clinical rehabilitation for sprains, muscle tears, dislocations, and post-fracture recovery.',
    path: '/physiotherapy'
  },
  {
    name: 'Sports Injury Treatment',
    category: 'Physiotherapy & Rehabilitation',
    desc: 'Conditioning, neuromuscular retraining, and functional return-to-sport protocols for athletes and runners.',
    path: '/physiotherapy'
  },
  {
    name: 'Neurological Rehabilitation',
    category: 'Physiotherapy & Rehabilitation',
    desc: 'Rehabilitation support for stroke recovery, hemiplegia, Parkinsonism, and peripheral nerve injury management.',
    path: '/physiotherapy'
  },
  {
    name: 'Home Visits by Appointment',
    category: 'Physiotherapy & Rehabilitation',
    desc: 'Convenient bedside consultation and physiotherapy care for elderly or bedridden patients in Matigara and Siliguri.',
    path: '/contact'
  },
  {
    name: 'Naturopathy',
    category: 'Naturopathy & Wellness',
    desc: 'Holistic healing philosophy emphasizing nature’s recuperative power through water, earth, nutrition, and lifestyle balance.',
    path: '/naturopathy-yoga'
  },
  {
    name: 'Yoga Therapy',
    category: 'Naturopathy & Wellness',
    desc: 'Individualized therapeutic asanas, pranayama breathing, and restorative alignment under Patanjali yoga principles.',
    path: '/naturopathy-yoga'
  },
  {
    name: 'Hydrotherapy',
    category: 'Naturopathy & Wellness',
    desc: 'Controlled warm and cool water applications (spinal sprays, hip baths, compresses) to stimulate healthy circulation.',
    path: '/naturopathy-yoga'
  },
  {
    name: 'Mud Therapy',
    category: 'Naturopathy & Wellness',
    desc: 'Therapeutic mineral-rich clay packs applied over the abdomen or eyes to dissipate localized heat and soothe tissues.',
    path: '/naturopathy-yoga'
  },
  {
    name: 'Herbal Therapy',
    category: 'Naturopathy & Wellness',
    desc: 'Botanical infusions, fresh herbal decoctions, and external poultices to support innate physiological vitality.',
    path: '/naturopathy-yoga'
  },
  {
    name: 'Steam Bath',
    category: 'Naturopathy & Wellness',
    desc: 'Warm botanical steam treatments that encourage gentle perspiration, ease muscular stiffness, and induce relaxation.',
    path: '/naturopathy-yoga'
  },
  {
    name: 'Diet & Nutrition Guidance',
    category: 'Naturopathy & Wellness',
    desc: 'Unrefined, seasonal, nutrient-dense meal coaching tailored to support metabolic health and digestive vitality.',
    path: '/naturopathy-yoga'
  },
  {
    name: 'Lifestyle Guidance',
    category: 'Naturopathy & Wellness',
    desc: 'Circadian habit coaching, sleep hygiene, and active daily routines to replace sedentary patterns.',
    path: '/naturopathy-yoga'
  },
  {
    name: 'Stress Management',
    category: 'Naturopathy & Wellness',
    desc: 'Guided progressive muscle relaxation, somatic breathing techniques, and natural mindful unwinding.',
    path: '/naturopathy-yoga'
  },
  {
    name: 'Acupressure',
    category: 'Naturopathy & Wellness',
    desc: 'Targeted pressure point stimulation along traditional energy meridians to relieve muscular tension and promote calm.',
    path: '/naturopathy-yoga'
  },
  {
    name: 'Color Therapy',
    category: 'Naturopathy & Wellness',
    desc: 'Gentle chromotherapy utilizing natural light spectrums to support biological calm and emotional equilibrium.',
    path: '/naturopathy-yoga'
  },
  {
    name: 'Clinical Dietetics & Nutrition',
    category: 'Naturopathy & Wellness',
    desc: 'Personalized clinical diet plans, metabolic nourishment, and medical nutrition counseling by A.K. Singh (DNHE).',
    path: '/doctors'
  },
  {
    name: 'Psychological Counseling & Mental Wellness',
    category: 'Naturopathy & Wellness',
    desc: 'Compassionate psychological counseling, stress reduction, and behavioral health support by A.K. Singh (M.Sc. Psy., Ex Counsellor Moksha Foundation).',
    path: '/doctors'
  },
  {
    name: 'Chiropractic Services',
    category: 'Specialized Treatments',
    desc: 'Clinical spinal alignment and joint mobilization assessments to ease mechanical nerve compression and restore spinal posture.',
    path: '/chiropractic'
  },
  {
    name: 'Cupping Therapy',
    category: 'Specialized Treatments',
    desc: 'Traditional sanitized glass cup suction therapy to ease localized myofascial stiffness and promote superficial microcirculation.',
    path: '/cupping-therapy'
  },
  {
    name: 'Blood Collection',
    category: 'Specialized Treatments',
    desc: 'Safe, hygienic clinic and home-visit blood sample collection also available by appointment for routine diagnostic testing.',
    path: '/contact'
  },
  {
    name: 'Ayurvedic and IMC Products',
    category: 'Products & Equipment',
    desc: 'Authentic botanical juices (Aloe Vera, Giloy, Tulsi, Amla), traditional Chyawanprash, and herbal wellness formulations.',
    path: '/ayurvedic-store'
  },
  {
    name: 'Prosthetics & Orthotics',
    category: 'Products & Equipment',
    desc: 'Orthopaedic footwear, spinal orthoses, knee/ankle braces, standing frames, walking calipers, and prosthetic fittings.',
    path: '/prosthetics-orthotics'
  }
];

const CATEGORY_THEMES: Record<string, { heading: string; badge: string; cardBorder: string; btn: string; link: string }> = {
  'Physiotherapy & Rehabilitation': {
    heading: 'text-[#1E3A8A]',
    badge: 'text-[#1D4ED8] bg-blue-50 border-blue-200',
    cardBorder: 'border-blue-100 hover:border-[#1D4ED8]',
    btn: 'bg-[#1D4ED8] hover:bg-[#1E40AF]',
    link: 'text-[#1D4ED8]'
  },
  'Naturopathy & Wellness': {
    heading: 'text-[#064E3B]',
    badge: 'text-[#145C43] bg-emerald-50 border-emerald-200',
    cardBorder: 'border-emerald-100 hover:border-[#145C43]',
    btn: 'bg-[#145C43] hover:bg-[#0e4431]',
    link: 'text-[#145C43]'
  },
  'Specialized Treatments': {
    heading: 'text-[#4C1D95]',
    badge: 'text-[#6D28D9] bg-violet-50 border-violet-200',
    cardBorder: 'border-violet-100 hover:border-[#6D28D9]',
    btn: 'bg-[#6D28D9] hover:bg-[#5B21B6]',
    link: 'text-[#6D28D9]'
  },
  'Products & Equipment': {
    heading: 'text-[#78350F]',
    badge: 'text-[#B45309] bg-amber-50 border-amber-200',
    cardBorder: 'border-amber-100 hover:border-[#B45309]',
    btn: 'bg-[#B45309] hover:bg-[#92400E]',
    link: 'text-[#B45309]'
  }
};

export const ServicesDirectory: React.FC<ServicesDirectoryProps> = ({ onOpenBooking }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState<string>('All');

  const categoryNames = [
    'All',
    'Physiotherapy & Rehabilitation',
    'Naturopathy & Wellness',
    'Specialized Treatments',
    'Products & Equipment'
  ] as const;

  const categoryDescriptions: Record<string, string> = {
    'Physiotherapy & Rehabilitation': 'Evidence-based physical therapy, spine care, and customized recovery programs.',
    'Naturopathy & Wellness': 'Holistic healing utilizing diet, hydrotherapy, mud therapy, and Patanjali yoga.',
    'Specialized Treatments': 'Targeted spinal mobilization and traditional cupping therapy for localized comfort.',
    'Products & Equipment': 'Pure Ayurvedic remedies and clinical mobility braces, calipers, and prosthetics.'
  };

  const filteredServices = useMemo(() => {
    return GROUPED_SERVICES.filter((srv) => {
      const matchCat = activeCategory === 'All' || srv.category === activeCategory;
      const matchSearch =
        srv.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        srv.desc.toLowerCase().includes(searchTerm.toLowerCase()) ||
        srv.category.toLowerCase().includes(searchTerm.toLowerCase());
      return matchCat && matchSearch;
    });
  }, [searchTerm, activeCategory]);

  const categoriesToDisplay = useMemo(() => {
    if (activeCategory !== 'All') {
      return [activeCategory];
    }
    return [
      'Physiotherapy & Rehabilitation',
      'Naturopathy & Wellness',
      'Specialized Treatments',
      'Products & Equipment'
    ];
  }, [activeCategory]);

  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-b from-[#F5F3FF]/40 via-[#F8FBFF] to-[#ECFDF5]/40">
      {/* Header — Multi-Chroma Hub */}
      <section className="bg-gradient-to-br from-[#EDE9FE] via-[#EAF4FF] to-[#E7F6EF] py-14 md:py-20 border-b border-slate-200/80">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-3">
          <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-white/95 border border-violet-200 text-[#5B21B6] text-xs font-bold uppercase tracking-wider shadow-2xs">
            <span>HEALTHCARE DIRECTORY</span>
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#173B63] tracking-tight">
            Our Healthcare Services
          </h1>
          <p className="text-sm sm:text-base text-slate-700 max-w-2xl mx-auto leading-relaxed">
            Organized into colour-coded clinical divisions. Browse comprehensive treatment descriptions or request an appointment directly.
          </p>
        </div>
      </section>

      {/* Interactive Controls Bar */}
      <section className="relative md:sticky md:top-[72px] z-30 bg-white/95 backdrop-blur-md border-b border-slate-200/90 py-3 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3.5" />
            <input
              type="text"
              placeholder="Search services (e.g. Spine, Posture, Mud, Braces...)"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full min-h-[44px] pl-9 pr-4 py-2 text-base sm:text-sm border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#145C43] bg-white"
            />
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 md:pb-0 scrollbar-none">
            {categoryNames.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`min-h-[44px] px-3.5 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-colors cursor-pointer shrink-0 ${
                  activeCategory === cat
                    ? 'bg-[#173B63] text-white shadow-xs'
                    : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                }`}
              >
                {cat === 'All' ? `All Services (${GROUPED_SERVICES.length})` : cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Main Content Area */}
      <section className="py-10 md:py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {categoriesToDisplay.map((catName) => {
            const items = filteredServices.filter((s) => s.category === catName);
            if (items.length === 0) return null;
            const palette = CATEGORY_THEMES[catName] || CATEGORY_THEMES['Physiotherapy & Rehabilitation'];

            return (
              <div key={catName} className="space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 border-b border-slate-200 pb-3">
                  <div>
                    <h2 className={`text-xl sm:text-2xl font-bold ${palette.heading}`}>
                      {catName}
                    </h2>
                    <p className="text-xs text-slate-500 mt-0.5">
                      {categoryDescriptions[catName]}
                    </p>
                  </div>
                  <span className={`text-xs font-semibold px-3 py-1 rounded-full border self-start sm:self-auto ${palette.badge}`}>
                    {items.length} {items.length === 1 ? 'service' : 'services'}
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                  {items.map((srv, idx) => (
                    <div
                      key={idx}
                      className={`bg-gradient-to-b from-white via-white to-slate-50/70 rounded-2xl border ${palette.cardBorder} p-5 shadow-xs hover:shadow-md transition-all duration-150 flex flex-col justify-between`}
                    >
                      <div className="space-y-2">
                        <h3 className="text-base font-bold text-slate-900">
                          {srv.name}
                        </h3>
                        <p className="text-xs text-slate-600 leading-relaxed">
                          {srv.desc}
                        </p>
                      </div>

                      <div className="pt-4 mt-3 border-t border-slate-100 flex items-center justify-between">
                        <Link
                          to={srv.path}
                          className={`text-xs font-semibold hover:underline flex items-center gap-1 py-1.5 ${palette.link}`}
                        >
                          <span>Learn More</span>
                          <ChevronRight className="w-3.5 h-3.5" />
                        </Link>

                        <button
                          type="button"
                          onClick={() => onOpenBooking(srv.name)}
                          className={`min-h-[40px] text-xs ${palette.btn} text-white px-3.5 py-1.5 rounded-xl font-semibold transition-colors cursor-pointer`}
                        >
                          Enquire
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}

          {filteredServices.length === 0 && (
            <div className="text-center py-16 bg-white rounded-3xl border border-dashed border-slate-300 p-8 space-y-3 max-w-md mx-auto">
              <Info className="w-10 h-10 text-slate-300 mx-auto" />
              <h3 className="text-base font-bold text-slate-800">No services found</h3>
              <p className="text-xs text-slate-500">Try adjusting your keywords or clearing the category filter.</p>
              <button
                type="button"
                onClick={() => {
                  setSearchTerm('');
                  setActiveCategory('All');
                }}
                className="text-xs font-bold text-[#145C43] underline cursor-pointer"
              >
                Reset Search
              </button>
            </div>
          )}

          <div className="bg-gradient-to-r from-[#E7F6EF] to-[#EAF4FF] rounded-3xl p-6 border border-emerald-200/80 text-xs text-slate-700 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <strong className="text-[#145C43] block text-sm mb-0.5">Need help choosing the right service?</strong>
              <span>Our clinical coordinator can guide you based on your symptoms and current mobility.</span>
            </div>
            <button
              type="button"
              onClick={() => onOpenBooking('General Healthcare Consultation')}
              className="min-h-[44px] bg-[#145C43] hover:bg-[#0e4431] text-white px-5 py-2.5 rounded-xl font-semibold text-xs transition-colors shrink-0 cursor-pointer"
            >
              Consult Our Team
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
