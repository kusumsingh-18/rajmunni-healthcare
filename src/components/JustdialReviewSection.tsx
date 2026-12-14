import React from 'react';
import {
  Star,
  ExternalLink,
  ShieldCheck,
  MapPin
} from 'lucide-react';
import { JustdialLogo } from './JustdialLogo';
import { CONTACT_INFO } from '../data/healthcareData';

const JUSTDIAL_URL = 'https://jsdl.in/DT-99E2MQIAIIU';

export const JustdialReviewSection: React.FC = () => {
  return (
    <section id="reviews" className="py-16 md:py-24 bg-gradient-to-br from-[#EDE9FE] via-[#FDF2F8] to-[#E0F2FE] border-t border-b border-[#dfd1fa]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto space-y-2.5">
          <span className="text-xs font-bold uppercase tracking-wider text-[#5B21B6] bg-white px-3.5 py-1 rounded-full border border-purple-200 inline-block shadow-2xs">
            PATIENT EXPERIENCES &amp; REVIEWS
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#173B63] tracking-tight">
            What Our Patients Say
          </h2>
          <p className="text-xs sm:text-sm text-slate-600">
            Your feedback helps us continuously improve our patient care and hospital services.
          </p>
        </div>

        {/* Featured Justdial Card */}
        <div className="bg-white/95 rounded-3xl p-6 sm:p-10 border border-purple-200/90 shadow-lg">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            {/* Header Badge & Logo */}
            <div className="flex flex-wrap items-center justify-center gap-3">
              <JustdialLogo size="lg" />
              <span className="text-xs font-semibold text-slate-600 bg-purple-50/70 border border-purple-200 px-3 py-1 rounded-full flex items-center gap-1.5 shadow-2xs">
                <ShieldCheck className="w-4 h-4 text-blue-600" />
                <span>Verified Business Listing</span>
              </span>
            </div>

            <div className="space-y-2">
              <span className="text-xs font-bold uppercase tracking-wider text-[#0756A5]">
                FIND US ON JUSTDIAL
              </span>
              <h3 className="text-xl sm:text-2xl font-bold text-slate-900">
                Find Rajmunni Healthcare on Justdial
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed max-w-2xl mx-auto">
                Visit our official Justdial listing to read genuine customer reviews, check ratings, find location directions to our hospital in Shishu Dangi, Matigara, and share your experience with the community.
              </p>
            </div>

            {/* Feature Highlights Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 pt-2 text-left">
              <div className="bg-[#FFFBEB]/80 p-4 rounded-2xl border border-amber-200/80 shadow-2xs space-y-1.5">
                <div className="flex items-center gap-1 text-amber-500">
                  <Star className="w-4 h-4 fill-amber-400" />
                  <Star className="w-4 h-4 fill-amber-400" />
                  <Star className="w-4 h-4 fill-amber-400" />
                  <Star className="w-4 h-4 fill-amber-400" />
                  <Star className="w-4 h-4 fill-amber-400" />
                </div>
                <h4 className="text-xs font-bold text-slate-900">Genuine Patient Reviews</h4>
                <p className="text-[11px] text-slate-600 leading-relaxed">
                  Authentic ratings and feedback from verified patient visits.
                </p>
              </div>

              <div className="bg-[#EFF6FF]/80 p-4 rounded-2xl border border-blue-200/80 shadow-2xs space-y-1.5">
                <div className="w-6 h-6 rounded-lg bg-white text-[#0756A5] flex items-center justify-center shadow-2xs">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <h4 className="text-xs font-bold text-slate-900">Official Profile</h4>
                <p className="text-[11px] text-slate-600 leading-relaxed">
                  Verified hospital details, service catalogue, and operating hours.
                </p>
              </div>

              <div className="bg-[#ECFDF5]/80 p-4 rounded-2xl border border-emerald-200/80 shadow-2xs space-y-1.5">
                <div className="w-6 h-6 rounded-lg bg-white text-[#145C43] flex items-center justify-center shadow-2xs">
                  <MapPin className="w-4 h-4" />
                </div>
                <h4 className="text-xs font-bold text-slate-900">Chamber Location</h4>
                <p className="text-[11px] text-slate-600 leading-relaxed">
                  Map directions to Shishu Dangi, Post Matigara, Darjeeling.
                </p>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="pt-4 border-t border-slate-200/70 flex flex-col sm:flex-row items-center justify-center gap-3">
              <a
                href={JUSTDIAL_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto bg-[#0076D7] hover:bg-[#0060b0] text-white py-3 px-6 rounded-xl font-bold text-xs sm:text-sm text-center shadow-xs flex items-center justify-center gap-2 transition-all cursor-pointer"
              >
                <span>Read Reviews on Justdial</span>
                <ExternalLink className="w-4 h-4" />
              </a>

              <a
                href={JUSTDIAL_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto bg-white hover:bg-slate-50 text-[#EA3323] border border-[#EA3323]/50 hover:border-[#EA3323] py-3 px-6 rounded-xl font-bold text-xs sm:text-sm text-center shadow-xs flex items-center justify-center gap-2 transition-all cursor-pointer"
              >
                <span>Write a Review on Justdial</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>

            <p className="text-[11px] text-slate-400">
              Official listing opens in a secure new tab:{' '}
              <a
                href={JUSTDIAL_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-slate-600 hover:underline break-all"
              >
                https://jsdl.in/DT-99E2MQIAIIU
              </a>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
