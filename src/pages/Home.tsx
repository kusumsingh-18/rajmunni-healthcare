import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import {
  Calendar,
  Phone,
  MessageCircle,
  ArrowRight,
  Activity,
  Leaf,
  Bone,
  Sparkles,
  ShoppingBag,
  ShieldCheck,
  CheckCircle2,
  ChevronRight,
  ExternalLink,
  Camera,
  Droplets
} from 'lucide-react';
import { CONTACT_INFO, DOCTORS } from '../data/healthcareData';
import { FAQAccordion } from '../components/FAQAccordion';
import { JustdialReviewSection } from '../components/JustdialReviewSection';
import { ClinicGallerySection } from '../components/ClinicGallerySection';

const HERO_IMAGE = '/src/assets/images/hero_physiotherapy_clinic_1792228796824.jpg';

interface HomeProps {
  onOpenBooking: (service?: string) => void;
}

export const Home: React.FC<HomeProps> = ({ onOpenBooking }) => {
  const sixServices = [
    {
      id: 'physio',
      title: 'Physiotherapy & Rehabilitation',
      desc: 'Targeted physical therapy, spine and joint mobilization, exercise therapy, and post-injury functional recovery.',
      path: '/physiotherapy',
      icon: Activity,
      color: 'text-[#1D4ED8]',
      bg: 'bg-[#DBEAFE]',
      border: 'border-blue-200 hover:border-[#1D4ED8]',
      cardBg: 'bg-gradient-to-br from-white via-[#EFF6FF]/60 to-[#BFDBFE]/70 hover:to-[#BFDBFE]',
      tag: 'Movement & Mobility',
      tagBg: 'bg-blue-100/80 text-[#1D4ED8] border-blue-200',
      btnBg: 'bg-gradient-to-r from-[#2563EB] to-[#0284C7] hover:from-[#1D4ED8] hover:to-[#0369A1]'
    },
    {
      id: 'naturopathy',
      title: 'Naturopathy & Yoga',
      desc: 'Diet and nutrition therapy, hydrotherapy, mud packs, herbal treatments, and therapeutic Patanjali yoga.',
      path: '/naturopathy-yoga',
      icon: Leaf,
      color: 'text-[#059669]',
      bg: 'bg-[#A7F3D0]/80',
      border: 'border-emerald-200 hover:border-[#10B981]',
      cardBg: 'bg-gradient-to-br from-white via-[#ECFDF5]/60 to-[#A7F3D0]/70 hover:to-[#A7F3D0]',
      tag: 'Natural Healing',
      tagBg: 'bg-emerald-100/80 text-[#047857] border-emerald-200',
      btnBg: 'bg-gradient-to-r from-[#059669] to-[#10B981] hover:from-[#047857] hover:to-[#059669]'
    },
    {
      id: 'chiropractic',
      title: 'Chiropractic Services',
      desc: 'Gentle spinal and musculoskeletal assessments to relieve back, neck, and joint tension and restore mobility.',
      path: '/chiropractic',
      icon: Bone,
      color: 'text-[#7C3AED]',
      bg: 'bg-[#DDD6FE]/80',
      border: 'border-violet-200 hover:border-[#7C3AED]',
      cardBg: 'bg-gradient-to-br from-white via-[#F5F3FF]/70 to-[#DDD6FE]/80 hover:to-[#DDD6FE]',
      tag: 'Spinal Alignment',
      tagBg: 'bg-violet-100/80 text-[#6D28D9] border-violet-200',
      btnBg: 'bg-gradient-to-r from-[#7C3AED] to-[#6D28D9] hover:from-[#6D28D9] hover:to-[#5B21B6]'
    },
    {
      id: 'cupping',
      title: 'Cupping Therapy',
      desc: 'Sanitized glass cup suction therapy to ease localized myofascial tightness and encourage circulation.',
      path: '/cupping-therapy',
      icon: Sparkles,
      color: 'text-[#EA580C]',
      bg: 'bg-[#FED7AA]/80',
      border: 'border-orange-200 hover:border-[#EA580C]',
      cardBg: 'bg-gradient-to-br from-white via-[#FFF1F2]/60 to-[#FECDD3]/70 hover:to-[#FED7AA]',
      tag: 'Myofascial Release',
      tagBg: 'bg-orange-100/80 text-[#C2410C] border-orange-200',
      btnBg: 'bg-gradient-to-r from-[#EA580C] to-[#E11D48] hover:from-[#C2410C] hover:to-[#BE123C]'
    },
    {
      id: 'ayurveda',
      title: 'Ayurvedic Medicine Store',
      desc: 'Authentic IMC herbal juices, amla, giloy, aloe vera, and traditional Rasayana formulations with consultation guidance.',
      path: '/ayurvedic-store',
      icon: ShoppingBag,
      color: 'text-[#D97706]',
      bg: 'bg-[#FDE68A]/80',
      border: 'border-amber-200 hover:border-[#D97706]',
      cardBg: 'bg-gradient-to-br from-white via-[#FFFBEB]/70 to-[#FDE68A]/75 hover:to-[#FDE68A]',
      tag: 'Herbal Pharmacy',
      tagBg: 'bg-amber-100/80 text-[#B45309] border-amber-200',
      btnBg: 'bg-gradient-to-r from-[#D97706] to-[#EA580C] hover:from-[#B45309] hover:to-[#C2410C]'
    },
    {
      id: 'prosthetics',
      title: 'Prosthetics & Orthotics',
      desc: 'Orthopaedic shoes, spinal braces, knee/ankle orthoses, standing frames, leg calipers, and mobility aids.',
      path: '/prosthetics-orthotics',
      icon: ShieldCheck,
      color: 'text-[#0891B2]',
      bg: 'bg-[#A5F3FC]/80',
      border: 'border-cyan-200 hover:border-[#0891B2]',
      cardBg: 'bg-gradient-to-br from-white via-[#ECFEFF]/70 to-[#A5F3FC]/70 hover:to-[#A5F3FC]',
      tag: 'Assistive Devices',
      tagBg: 'bg-cyan-100/80 text-[#0E7490] border-cyan-200',
      btnBg: 'bg-gradient-to-r from-[#0891B2] to-[#0284C7] hover:from-[#0E7490] hover:to-[#0369A1]'
    }
  ];

  const fourHighlights = [
    {
      title: 'Personalized Care',
      desc: 'Individual one-on-one assessments ensuring treatment plans and exercises are tailored directly to your symptoms.',
      badgeColor: 'bg-gradient-to-br from-[#10B981] to-[#059669] text-white border-emerald-300 shadow-xs'
    },
    {
      title: 'Rehabilitation Support',
      desc: 'Step-by-step guidance for post-surgical recovery, sports strains, chronic back/neck discomfort, and mobility loss.',
      badgeColor: 'bg-gradient-to-br from-[#3B82F6] to-[#06B6D4] text-white border-blue-300 shadow-xs'
    },
    {
      title: 'Natural Wellness Approaches',
      desc: 'Evidence-informed naturopathic diets, hydrotherapy, mud applications, and therapeutic yoga to foster self-healing.',
      badgeColor: 'bg-gradient-to-br from-[#8B5CF6] to-[#EC4899] text-white border-violet-300 shadow-xs'
    },
    {
      title: 'Multiple Healthcare Services',
      desc: 'Integrated physiotherapy, spine care, cupping, Ayurvedic medicines, psychological counseling, and supportive orthotics under one roof.',
      badgeColor: 'bg-gradient-to-br from-[#F97316] to-[#F59E0B] text-white border-orange-300 shadow-xs'
    }
  ];

  return (
    <div className="flex flex-col min-h-screen">
      {/* SECTION 1 — HERO SECTION */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#CCFBF1] via-[#E0F2FE] to-[#FFE4D6] py-14 md:py-22 border-b border-emerald-200/80">
        <div className="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-[#34D399]/30 blur-3xl pointer-events-none" />
        <div className="absolute top-1/2 -right-24 w-96 h-96 rounded-full bg-[#38BDF8]/30 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 left-1/3 w-80 h-80 rounded-full bg-[#FB923C]/25 blur-3xl pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="lg:col-span-7 space-y-6"
            >
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/95 border border-emerald-200 text-xs font-bold text-[#0F766E] shadow-2xs backdrop-blur-xs">
                <span className="tracking-wide uppercase">Rajmunni Healthcare</span>
                <span className="text-slate-300" aria-hidden="true">·</span>
                <span className="text-slate-600 font-normal">Shishu Dangi, Matigara, WB</span>
              </div>

              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-[#173B63] leading-[1.12] tracking-tight">
                Move Better. <span className="text-[#059669]">Heal Naturally.</span>{' '}
                <span className="bg-gradient-to-r from-[#0D9488] via-[#10B981] to-[#0284C7] bg-clip-text text-transparent">
                  Live Better.
                </span>
              </h1>

              <p className="text-base sm:text-lg text-slate-700 leading-relaxed max-w-xl">
                Integrated multispeciality care combining clinical physiotherapy, gentle chiropractic alignment, naturopathy, psychological wellness, and authentic Ayurvedic medicines.
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <button
                  type="button"
                  onClick={() => onOpenBooking()}
                  className="min-h-[48px] bg-gradient-to-r from-[#059669] via-[#10B981] to-[#0284C7] hover:from-[#047857] hover:to-[#0369A1] text-white px-7 py-3.5 rounded-2xl font-bold shadow-md hover:shadow-lg transition-all flex items-center gap-2.5 cursor-pointer text-sm"
                >
                  <Calendar className="w-4 h-4 text-emerald-100" />
                  <span>Book an Appointment</span>
                </button>

                <Link
                  to="/services"
                  className="min-h-[48px] bg-white hover:bg-blue-50 text-[#173B63] border border-blue-200 hover:border-blue-400 px-6 py-3.5 rounded-2xl font-bold transition-all flex items-center gap-2 shadow-xs text-sm"
                >
                  <span>Explore Services</span>
                  <ArrowRight className="w-4 h-4 text-[#1D4ED8]" />
                </Link>

                <a
                  href="#clinic-gallery"
                  className="min-h-[48px] bg-white hover:bg-orange-50 text-[#C2410C] border border-orange-200 hover:border-orange-400 px-5 py-3.5 rounded-2xl font-bold transition-all flex items-center gap-2 shadow-2xs text-sm"
                >
                  <Camera className="w-4 h-4" />
                  <span>Clinic Photos</span>
                </a>
              </div>

              <div className="pt-4 border-t border-slate-200/80 flex flex-wrap items-center gap-y-2 gap-x-6 text-xs text-slate-700 font-medium">
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-[#21A179]" />
                  <span>Qualified Clinical Practitioners</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-[#1D4ED8]" />
                  <span>Consultations by Prior Appointment</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-[#C2410C]" />
                  <span>Matigara, Khaprail &amp; Gurgaon Chambers</span>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="lg:col-span-5"
            >
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white bg-slate-100 aspect-[4/3] sm:aspect-[16/11] group">
                <img
                  src={HERO_IMAGE}
                  alt="Consultation physiotherapy and rehabilitation session at Rajmunni Healthcare"
                  className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-500"
                  loading="eager"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#145C43]/80 via-transparent to-transparent opacity-60" />

                <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-md p-4 rounded-2xl border border-white/80 shadow-md flex items-center justify-between gap-2">
                  <div>
                    <strong className="text-[#173B63] block font-bold text-sm">Multispeciality Hospital</strong>
                    <span className="text-slate-600 text-xs">Shishu Dangi, Matigara, WB</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => onOpenBooking()}
                    className="min-h-[40px] bg-[#145C43] hover:bg-[#21A179] text-white px-4 py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer shrink-0"
                  >
                    Book Visit
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SECTION 2 — NATUROPATHY, AYURVEDA & BOTANICALS (Warm Amber & Peach) */}
      <section className="bg-gradient-to-r from-[#FFE4D6] via-[#FFF6E5] to-[#FEF08A]/45 py-14 md:py-20 border-b border-[#fcd9c7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-3xl p-6 sm:p-10 border border-orange-200/90 shadow-sm">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 space-y-4">
                <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#B45309] bg-amber-50 px-3.5 py-1 rounded-full border border-amber-200">
                  <span>NATUROPATHY &amp; AYURVEDIC PHARMACY</span>
                </div>

                <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#173B63] tracking-tight">
                  Pure Herbs &bull; Safe Guidance &bull; Better Living
                </h2>

                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed max-w-xl">
                  Explore authentic IMC Ayurvedic products, traditional Rasayanas, pure cold-pressed botanical juices, and herbal formulations dispensed from our Matigara hospital pharmacy. Consult with our practitioners regarding personalized usage and stock availability.
                </p>

                <div className="flex flex-wrap gap-2 text-xs pt-1">
                  <span className="bg-[#FEF3C7] border border-amber-300 text-amber-950 px-3 py-1.5 rounded-lg font-medium">
                    IMC Aloe Vera Juice
                  </span>
                  <span className="bg-[#E7F6EF] border border-emerald-300 text-emerald-950 px-3 py-1.5 rounded-lg font-medium">
                    IMC Giloy Juice
                  </span>
                  <span className="bg-[#FFF0E8] border border-orange-300 text-orange-950 px-3 py-1.5 rounded-lg font-medium">
                    IMC Tulsi &amp; Amla
                  </span>
                  <span className="bg-[#FEF3C7] border border-amber-300 text-amber-950 px-3 py-1.5 rounded-lg font-medium">
                    IMC Chyawanprash
                  </span>
                  <span className="bg-[#F2ECFF] border border-violet-300 text-violet-950 px-3 py-1.5 rounded-lg font-medium">
                    IMC Arthocare &amp; Brahmi
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-3">
                  <Link
                    to="/ayurvedic-store"
                    className="min-h-[44px] bg-[#B45309] hover:bg-[#92400E] text-white px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold shadow-xs flex items-center gap-2 transition-all"
                  >
                    <ShoppingBag className="w-4 h-4 text-amber-200" />
                    <span>Browse Herbal Catalogue</span>
                  </Link>

                  <a
                    href={`https://wa.me/91${CONTACT_INFO.primaryPhone}?text=Hello%20Rajmunni%20Healthcare%2C%20I%20would%20like%20to%20check%20availability%20for%20IMC%20Ayurvedic%20products.`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[44px] bg-[#25D366] hover:bg-[#20ba59] text-white px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold shadow-xs flex items-center gap-1.5 transition-colors"
                  >
                    <MessageCircle className="w-4 h-4 fill-current" />
                    <span>WhatsApp Product Enquiry</span>
                  </a>
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="relative rounded-2xl overflow-hidden shadow-md border border-orange-200/80 aspect-[4/3] bg-orange-50/50">
                  <img
                    src="/src/assets/images/naturopathy_wellness_herbs_1792228798011.jpg"
                    alt="Ayurvedic herbs and botanical medicine at Rajmunni Healthcare"
                    className="w-full h-full object-cover"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute bottom-3 left-3 right-3 bg-white/95 backdrop-blur-xs p-3 rounded-xl border border-orange-200 text-xs shadow-xs flex items-center justify-between">
                    <div>
                      <strong className="text-slate-900 block font-bold text-xs">Ayurvedic Pharmacy</strong>
                      <span className="text-slate-500 text-[11px]">Availability on Enquiry</span>
                    </div>
                    <Link
                      to="/ayurvedic-store"
                      className="text-xs font-bold text-[#B45309] hover:underline flex items-center gap-1"
                    >
                      <span>Explore</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3 — OUR SERVICES (Multi-Chroma Medical Cards on Mint Surface) */}
      <section className="py-16 md:py-24 bg-gradient-to-br from-[#D1FAE5]/85 via-[#E7F6EF] to-[#CFFAFE]/70 border-b border-[#cce9dc]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14 space-y-2.5">
            <span className="text-xs font-bold uppercase tracking-wider text-[#145C43] bg-white px-3.5 py-1 rounded-full border border-emerald-200 inline-block shadow-2xs">
              Core Offerings
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#173B63]">
              Our Healthcare Divisions
            </h2>
            <p className="text-sm text-slate-600">
              Each department features dedicated clinicians and a tailored colour-coded service guide for easy navigation on phone or desktop.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {sixServices.map((srv) => {
              const IconComp = srv.icon;
              return (
                <div
                  key={srv.id}
                  className={`${srv.cardBg} rounded-3xl border ${srv.border} p-7 shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1`}
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className={`w-14 h-14 rounded-2xl ${srv.bg} ${srv.color} flex items-center justify-center shadow-2xs group-hover:scale-105 transition-transform`}>
                        <IconComp className="w-7 h-7" />
                      </div>
                      <span className={`text-[11px] font-semibold px-2.5 py-1 rounded-full border ${srv.tagBg}`}>
                        {srv.tag}
                      </span>
                    </div>

                    <h3 className="text-xl font-bold text-slate-900 group-hover:text-[#173B63] transition-colors">
                      {srv.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {srv.desc}
                    </p>
                  </div>

                  <div className="pt-6 mt-6 border-t border-slate-100 flex items-center justify-between gap-2">
                    <Link
                      to={srv.path}
                      className={`text-xs font-bold ${srv.color} flex items-center gap-1 hover:underline py-2`}
                    >
                      <span>Open Department</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </Link>

                    <button
                      type="button"
                      onClick={() => onOpenBooking(srv.title)}
                      className={`min-h-[40px] text-xs ${srv.btnBg} text-white font-bold px-4 py-2 rounded-xl transition-all cursor-pointer shadow-2xs`}
                    >
                      Enquire
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Additional Service Highlight: Blood Collection */}
          <div className="mt-8 bg-gradient-to-r from-white via-[#FFF1F2]/90 to-[#FFE4E6]/80 rounded-3xl border border-rose-200 p-5 sm:p-6 shadow-xs flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div className="flex items-start sm:items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#E11D48] to-[#F43F5E] text-white flex items-center justify-center shrink-0 shadow-xs">
                <Droplets className="w-6 h-6" />
              </div>
              <div className="space-y-0.5">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-base sm:text-lg font-extrabold text-[#173B63]">
                    Blood Collection Service
                  </h3>
                  <span className="text-[10px] font-bold uppercase tracking-wider bg-rose-100 text-[#BE123C] border border-rose-200 px-2.5 py-0.5 rounded-full">
                    Also Available
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-slate-600">
                  Hygienic clinic &amp; home-visit blood sample collection is also available by prior appointment.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => onOpenBooking('Blood Collection')}
              className="min-h-[44px] bg-gradient-to-r from-[#E11D48] to-[#EA580C] hover:from-[#BE123C] hover:to-[#C2410C] text-white text-xs sm:text-sm font-bold px-5 py-2.5 rounded-xl transition-all cursor-pointer shadow-xs shrink-0"
            >
              Book Blood Collection
            </button>
          </div>

          <div className="mt-10 text-center">
            <Link
              to="/services"
              className="min-h-[48px] inline-flex items-center gap-2 text-sm font-bold text-[#145C43] hover:text-[#173B63] bg-white px-6 py-3 rounded-2xl shadow-xs hover:shadow-md transition-all border border-emerald-200"
            >
              <span>View All 27+ Grouped Treatments in Our Services Directory</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* SECTION 4 — DYNAMIC CLINIC PHOTO GALLERY & OWNER UPLOAD */}
      <ClinicGallerySection />

      {/* SECTION 5 — WHY CHOOSE US (Warm Cream & Pastel Accents) */}
      <section className="py-16 md:py-22 bg-gradient-to-br from-[#FFF4EC] via-[#FFFDF7] to-[#FEF3C7]/70 border-b border-[#faebd7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12 space-y-2.5">
            <span className="text-xs font-bold uppercase tracking-wider text-[#B45309] bg-white px-3.5 py-1 rounded-full border border-amber-200 inline-block shadow-2xs">
              Patient-Centered Practice
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#173B63]">
              Why Choose Rajmunni Healthcare
            </h2>
            <p className="text-sm text-slate-600">
              Clear clinical focus, patient education, multi-disciplinary care, and ethical healthcare guidance.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {fourHighlights.map((point, i) => {
              const cardGradients = [
                'bg-gradient-to-br from-white to-[#E7F6EF]/80 border-emerald-200/80 hover:border-emerald-400',
                'bg-gradient-to-br from-white to-[#DBEAFE]/70 border-blue-200/80 hover:border-blue-400',
                'bg-gradient-to-br from-white to-[#EDE9FE]/80 border-violet-200/80 hover:border-violet-400',
                'bg-gradient-to-br from-white to-[#FFEDD5]/80 border-orange-200/80 hover:border-orange-400'
              ];
              return (
                <div
                  key={i}
                  className={`${cardGradients[i % cardGradients.length]} p-7 rounded-3xl border shadow-xs space-y-3 hover:shadow-lg transition-all duration-200`}
                >
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-extrabold text-sm border ${point.badgeColor}`}>
                    0{i + 1}
                  </div>
                  <h3 className="text-base font-bold text-[#173B63] pt-1">
                    {point.title}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {point.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 6 — OUR DOCTORS (Soft Sky Blue Background) */}
      <section className="py-16 md:py-24 bg-gradient-to-br from-[#DBEAFE] via-[#EFF6FF] to-[#D1FAE5]/70 border-b border-[#cbe3fc]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14 space-y-2.5">
            <span className="text-xs font-bold uppercase tracking-wider text-[#1D4ED8] bg-white px-3.5 py-1 rounded-full border border-blue-200 inline-block shadow-2xs">
              Clinical Team
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#173B63]">
              Our Consultation Doctors &amp; Practitioners
            </h2>
            <p className="text-sm text-slate-600">
              Experienced physiotherapists and psychologist providing diagnostic clinical assessments, customized rehabilitation, and wellness plans.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {DOCTORS.map((doc, idx) => {
              const docAccents = [
                { card: 'bg-gradient-to-br from-white to-emerald-50/60 border-emerald-200/90 hover:border-emerald-400', avatar: 'from-[#145C43] to-[#21A179]', btn: 'bg-[#145C43] hover:bg-[#0e4431]', role: 'text-[#145C43]' },
                { card: 'bg-gradient-to-br from-white to-blue-50/60 border-blue-200/90 hover:border-blue-400', avatar: 'from-[#1D4ED8] to-[#0284C7]', btn: 'bg-[#1D4ED8] hover:bg-[#1E40AF]', role: 'text-[#1D4ED8]' },
                { card: 'bg-gradient-to-br from-white to-violet-50/60 border-violet-200/90 hover:border-violet-400', avatar: 'from-[#6D28D9] to-[#BE185D]', btn: 'bg-[#6D28D9] hover:bg-[#5B21B6]', role: 'text-[#6D28D9]' }
              ];
              const accent = docAccents[idx % docAccents.length];
              return (
              <div
                key={idx}
                className={`${accent.card} rounded-3xl border p-6 sm:p-7 flex flex-col justify-between hover:shadow-xl transition-all duration-200 group`}
              >
                <div>
                  <div className="flex items-center gap-4 mb-4">
                    <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${accent.avatar} text-white flex items-center justify-center font-bold text-xl shadow-xs group-hover:scale-105 transition-transform`}>
                      {doc.initials}
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-slate-900 group-hover:text-[#173B63] transition-colors">{doc.name}</h3>
                      <p className={`text-xs font-semibold ${accent.role}`}>{doc.role}</p>
                      <p className="text-[11px] text-slate-500">Rajmunni Healthcare</p>
                    </div>
                  </div>

                  {doc.additionalInfo && (
                    <div className="mb-3 bg-amber-50 border border-amber-200/80 px-2.5 py-1 rounded-lg text-[11px] text-amber-900 font-semibold">
                      {doc.additionalInfo}
                    </div>
                  )}

                  <div className="text-xs text-slate-600 space-y-2.5">
                    <div>
                      <strong className="text-slate-800 block text-[11px] uppercase tracking-wide">Qualifications:</strong>
                      <div className="flex flex-wrap gap-1 mt-1">
                        {doc.qualifications.map((q, i) => (
                          <span key={i} className="bg-slate-50 border border-slate-200 px-2 py-0.5 rounded text-[11px] text-slate-700 font-medium">
                            {q}
                          </span>
                        ))}
                      </div>
                    </div>

                    <p className="pt-2 border-t border-slate-200/70 leading-relaxed text-slate-600 line-clamp-3">
                      {doc.bio}
                    </p>
                  </div>
                </div>

                <div className="pt-5 mt-5 border-t border-slate-200/70 flex items-center justify-between">
                  <Link
                    to="/doctors"
                    className="text-xs font-semibold text-[#145C43] hover:underline"
                  >
                    Full Credentials &rarr;
                  </Link>

                  <button
                    type="button"
                    onClick={() => onOpenBooking(`Consultation with ${doc.name}`)}
                    className={`min-h-[40px] ${accent.btn} text-white text-xs font-bold px-4 py-2 rounded-xl transition-colors cursor-pointer shadow-2xs`}
                  >
                    Book Slot
                  </button>
                </div>
              </div>
              );
            })}
          </div>

          <div className="mt-10 text-center">
            <Link
              to="/doctors"
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[#145C43] hover:underline"
            >
              <span>View Complete Clinical Profiles, Designations &amp; Verified Memberships</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* SECTION 7 — PATIENT REVIEWS & JUSTDIAL INTEGRATION (Light Lavender) */}
      <JustdialReviewSection />

      {/* SECTION 8 — APPOINTMENT CTA & INTERACTIVE FAQS */}
      <section className="py-16 md:py-24 bg-gradient-to-b from-[#FFFDF9] via-[#EFF6FF]/60 to-[#D1FAE5]/55">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          <div className="bg-gradient-to-br from-[#0F766E] via-[#059669] to-[#0284C7] text-white rounded-3xl p-8 sm:p-12 shadow-2xl text-center space-y-6 relative overflow-hidden">
            <div className="absolute -top-16 -right-16 w-64 h-64 rounded-full bg-[#21A179]/20 blur-2xl pointer-events-none" />
            <div className="absolute -bottom-16 -left-16 w-64 h-64 rounded-full bg-[#F28B72]/20 blur-2xl pointer-events-none" />

            <div className="relative space-y-3">
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-200 bg-emerald-950/60 px-3.5 py-1 rounded-full border border-emerald-700/50 inline-block">
                GET IN TOUCH WITH OUR CLINIC
              </span>
              <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
                Ready to Begin Your Healing Journey?
              </h2>
              <p className="text-xs sm:text-sm text-emerald-100 max-w-xl mx-auto leading-relaxed">
                Call our reception directly or submit an appointment enquiry. We are located in Shishu Dangi, Matigara, Darjeeling.
              </p>
            </div>

            <div className="text-3xl sm:text-4xl font-extrabold font-mono text-white tracking-wide">
              <a href={`tel:${CONTACT_INFO.primaryPhone}`} className="hover:text-[#5EBC45] transition-colors">
                {CONTACT_INFO.primaryPhoneDisplay}
              </a>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3.5 pt-2">
              <a
                href={`tel:${CONTACT_INFO.primaryPhone}`}
                className="min-h-[48px] bg-white hover:bg-emerald-50 text-[#145C43] font-bold px-6 py-3 rounded-2xl text-xs sm:text-sm transition-all flex items-center gap-2 shadow-sm"
              >
                <Phone className="w-4 h-4 text-[#145C43]" />
                <span>Call 8927015850</span>
              </a>

              <button
                type="button"
                onClick={() => onOpenBooking()}
                className="min-h-[48px] bg-[#21A179] hover:bg-[#1a8562] text-white font-bold px-6 py-3 rounded-2xl text-xs sm:text-sm transition-all flex items-center gap-2 cursor-pointer shadow-md"
              >
                <Calendar className="w-4 h-4" />
                <span>Request Appointment</span>
              </button>

              <a
                href={`https://wa.me/91${CONTACT_INFO.primaryPhone}?text=Hello%20Rajmunni%20Healthcare%2C%20I%20would%20like%20to%20enquire%20about%20an%20appointment.`}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[48px] bg-[#25D366] hover:bg-[#20ba59] text-white font-bold px-6 py-3 rounded-2xl text-xs sm:text-sm transition-all flex items-center gap-2 shadow-sm"
              >
                <MessageCircle className="w-4 h-4 fill-current" />
                <span>WhatsApp Us</span>
              </a>

              <a
                href={CONTACT_INFO.justdialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[48px] bg-white/15 hover:bg-white/25 text-white border border-white/30 font-semibold px-5 py-3 rounded-2xl text-xs sm:text-sm transition-all flex items-center gap-2 shadow-xs"
                title="Review Rajmunni Healthcare on Justdial"
              >
                <span>Justdial Profile</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          <div className="pt-4">
            <FAQAccordion
              title="Frequently Asked Questions"
              subtitle="Clear, helpful answers for new and returning patients"
            />
          </div>
        </div>
      </section>
    </div>
  );
};
