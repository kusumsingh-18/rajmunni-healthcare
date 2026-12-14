import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, MapPin, MessageCircle, Clock, ShoppingBag } from 'lucide-react';
import { CONTACT_INFO } from '../data/healthcareData';

export const TopBar: React.FC = () => {
  return (
    <div className="bg-gradient-to-r from-[#145C43] via-[#135D58] to-[#173B63] text-white text-xs py-2 px-4 border-b border-white/15 relative z-50">
      <div className="max-w-7xl mx-auto flex flex-row items-center justify-between gap-2">
        {/* Left: Location & Hours Notice */}
        <div className="flex items-center gap-2 sm:gap-3.5 text-emerald-100 min-w-0">
          <a
            href={CONTACT_INFO.mainAddress.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 sm:gap-1.5 hover:text-white transition-colors min-w-0"
            title="Get Google Maps Directions to Rajmunni Healthcare"
          >
            <MapPin className="w-3.5 h-3.5 text-[#5EBC45] shrink-0" />
            <span className="truncate max-w-[130px] sm:max-w-none">
              Shishu Dangi, Matigara, WB
            </span>
          </a>
          <span className="hidden lg:inline text-emerald-400/60" aria-hidden="true">·</span>
          <span className="hidden lg:flex items-center gap-1.5 text-emerald-100">
            <Clock className="w-3.5 h-3.5 text-[#5EBC45]" />
            <span>Consultations by Prior Appointment</span>
          </span>
          <span className="hidden xl:inline text-emerald-400/60" aria-hidden="true">·</span>
          <Link
            to="/ayurvedic-store"
            className="hidden xl:flex items-center gap-1 text-amber-200 hover:text-white transition-colors"
            title="View Ayurvedic Medicine Store & IMC Products"
          >
            <ShoppingBag className="w-3.5 h-3.5 text-amber-300" />
            <span>Ayurvedic Store</span>
          </Link>
        </div>

        {/* Right: Direct Phone & WhatsApp links */}
        <div className="flex items-center gap-2 sm:gap-3 text-emerald-100 shrink-0">
          <div className="flex items-center gap-1 sm:gap-1.5">
            <Phone className="w-3.5 h-3.5 text-[#5EBC45] shrink-0" />
            <a
              href={`tel:${CONTACT_INFO.primaryPhone}`}
              className="font-semibold hover:text-white transition-colors font-mono tabular-nums text-[11px] sm:text-xs"
              title="Call primary appointment line"
            >
              89270 15850
            </a>
            <span className="hidden sm:inline text-emerald-400/60">/</span>
            <a
              href={`tel:${CONTACT_INFO.secondaryPhone}`}
              className="font-medium hover:text-white transition-colors font-mono tabular-nums hidden sm:inline"
              title="Call secondary line"
            >
              90936 76582
            </a>
          </div>

          <a
            href={`https://wa.me/91${CONTACT_INFO.primaryPhone}?text=Hello%20Rajmunni%20Healthcare%2C%20I%20would%20like%20to%20enquire%20about%20an%20appointment.`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp Rajmunni Healthcare"
            className="flex items-center gap-1 bg-[#25D366] text-white font-semibold px-2 sm:px-2.5 py-1 rounded-full hover:bg-[#20ba59] transition-colors shrink-0"
          >
            <MessageCircle className="w-3.5 h-3.5 fill-current" />
            <span className="hidden sm:inline">WhatsApp</span>
          </a>
        </div>
      </div>
    </div>
  );
};
