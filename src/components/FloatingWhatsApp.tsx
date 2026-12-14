import React, { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, ChevronRight, Activity, Leaf, Bone, Sparkles, ShoppingBag, ShieldCheck, Home } from 'lucide-react';
import { CONTACT_INFO } from '../data/healthcareData';

export const FloatingWhatsApp: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: PointerEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('pointerdown', handleClickOutside);
    return () => document.removeEventListener('pointerdown', handleClickOutside);
  }, []);

  const prefilledOptions = [
    {
      title: 'General Enquiry',
      desc: 'Hospital timings, locations & appointments',
      icon: MessageCircle,
      message: 'Hello Rajmunni Healthcare, I would like to make a general enquiry about your services.'
    },
    {
      title: 'Physiotherapy Appointment',
      desc: 'Joint pain, spine rehab & exercise therapy',
      icon: Activity,
      message: 'Hello Dr. Karan Singh / Dr. Sweeti Singh, I would like to enquire about a Physiotherapy consultation and assessment.'
    },
    {
      title: 'Naturopathy & Yoga',
      desc: 'Herbal diet, hydrotherapy & wellness routines',
      icon: Leaf,
      message: 'Hello Rajmunni Healthcare, I am interested in Naturopathy treatment and Yoga therapy programs.'
    },
    {
      title: 'Chiropractic Services',
      desc: 'Spine alignment & postural assessments',
      icon: Bone,
      message: 'Hello Rajmunni Healthcare, I would like to consult regarding Chiropractic spine and joint services.'
    },
    {
      title: 'Cupping Therapy',
      desc: 'Sanitized vacuum cup muscular release',
      icon: Sparkles,
      message: 'Hello, I would like to enquire about the cupping therapy procedure and slot availability.'
    },
    {
      title: 'Ayurvedic Medicine & IMC',
      desc: 'Product availability & herbal orders',
      icon: ShoppingBag,
      message: 'Hello Rajmunni Healthcare Ayurvedic Store, I would like to check availability for IMC Ayurvedic products.'
    },
    {
      title: 'Prosthetics & Orthotics',
      desc: 'Braces, calipers & mobility equipment',
      icon: ShieldCheck,
      message: 'Hello, I have an enquiry regarding Orthotic Braces / Prosthetic equipment and fitting assessment.'
    },
    {
      title: 'Home-Visit Enquiry',
      desc: 'In-home physiotherapy by prior booking',
      icon: Home,
      message: 'Hello Rajmunni Healthcare, I would like to enquire about home-visit physiotherapy for a patient.'
    }
  ];

  const getWhatsAppHref = (msg: string) =>
    `https://wa.me/91${CONTACT_INFO.primaryPhone}?text=${encodeURIComponent(msg)}`;

  return (
    <div ref={containerRef} className="fixed bottom-4 right-4 sm:bottom-6 sm:right-5 z-40 flex flex-col items-end">
      {/* Popover Menu with Specific Pre-filled Enquiries */}
      {isOpen && (
        <div className="mb-3 w-[calc(100vw-2rem)] max-w-sm bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden">
          <div className="bg-[#145C43] text-white p-4 flex items-center justify-between">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-8 h-8 rounded-full bg-[#25D366] flex items-center justify-center text-white shrink-0">
                <MessageCircle className="w-5 h-5 fill-current" />
              </div>
              <div className="min-w-0">
                <h4 className="text-sm font-bold truncate">Chat with Rajmunni Healthcare</h4>
                <p className="text-[11px] text-emerald-100 truncate">Select an enquiry to start WhatsApp chat</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="w-9 h-9 flex items-center justify-center text-emerald-200 hover:text-white rounded-md hover:bg-emerald-800 transition-colors cursor-pointer shrink-0"
              aria-label="Close WhatsApp options"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="max-h-[52dvh] overflow-y-auto overscroll-contain p-2 space-y-1 divide-y divide-slate-100">
            {prefilledOptions.map((opt, i) => {
              const Icon = opt.icon;
              return (
                <a
                  key={i}
                  href={getWhatsAppHref(opt.message)}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setIsOpen(false)}
                  className="w-full text-left p-2.5 rounded-xl hover:bg-[#E7F6EF] flex items-center justify-between gap-3 group transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-7 h-7 rounded-lg bg-emerald-50 text-[#145C43] flex items-center justify-center group-hover:bg-[#145C43] group-hover:text-white transition-colors shrink-0">
                      <Icon className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-xs font-semibold text-slate-900 group-hover:text-[#145C43]">
                        {opt.title}
                      </div>
                      <div className="text-[11px] text-slate-500 line-clamp-1">{opt.desc}</div>
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-[#145C43] transition-transform group-hover:translate-x-0.5 shrink-0" />
                </a>
              );
            })}
          </div>

          <div className="p-3 bg-slate-50 border-t border-slate-100 text-center">
            <a
              href={getWhatsAppHref('Hello Rajmunni Healthcare, I would like to connect.')}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setIsOpen(false)}
              className="text-xs font-semibold text-[#145C43] hover:text-[#0e4431] flex items-center justify-center gap-1.5 mx-auto"
            >
              <span>Or click here for general quick chat</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      )}

      {/* Main Floating Trigger Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2.5 bg-[#25D366] hover:bg-[#20ba59] text-white px-4 py-3 rounded-full shadow-lg hover:shadow-xl hover:scale-105 active:scale-95 transition-all duration-200 cursor-pointer focus:outline-none focus:ring-4 focus:ring-emerald-300"
        aria-label="Contact Rajmunni Healthcare on WhatsApp"
        aria-expanded={isOpen}
      >
        <MessageCircle className="w-6 h-6 fill-current" />
        <span className="text-xs font-bold tracking-wide uppercase hidden sm:inline">
          {isOpen ? 'Close Menu' : 'WhatsApp Us'}
        </span>
      </button>
    </div>
  );
};
