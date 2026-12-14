import React from 'react';
import { Lock } from 'lucide-react';
import { CONTACT_INFO } from '../data/healthcareData';

export const PrivacyPolicy: React.FC = () => {
  return (
    <div className="flex flex-col min-h-screen bg-[#F1F5F9]">
      {/* Signature Cool Slate & Emerald Theme */}
      <section className="bg-gradient-to-br from-[#E2E8F0] via-[#F1F5F9] to-[#E7F6EF] py-14 md:py-20 border-b border-slate-300/70">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <div className="w-14 h-14 rounded-2xl bg-[#145C43] text-white flex items-center justify-center mx-auto shadow-sm">
            <Lock className="w-7 h-7" />
          </div>
          <span className="inline-block text-xs font-bold uppercase tracking-wider text-[#145C43] bg-white px-3.5 py-1 rounded-full border border-emerald-200">
            DATA PROTECTION &amp; PATIENT CONFIDENTIALITY
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#1E293B] tracking-tight">
            Privacy Policy
          </h1>
          <p className="text-sm text-slate-600 max-w-2xl mx-auto">
            How Rajmunni Healthcare collects, handles, and protects information submitted through www.rajmunnihealthcare.in.
          </p>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-xs space-y-6 text-xs sm:text-sm text-slate-700 leading-relaxed">
            <div className="space-y-2">
              <h2 className="text-base font-bold text-[#145C43]">1. Information We Collect</h2>
              <p>
                When you submit an appointment enquiry, equipment request, or contact message, we collect personal contact details including your name, telephone number, optional email address, requested healthcare service, and any symptom notes you voluntarily provide.
              </p>
            </div>

            <div className="space-y-2">
              <h2 className="text-base font-bold text-[#145C43]">2. How Your Information Is Used</h2>
              <p>
                Your information is used strictly to:
              </p>
              <ul className="list-disc list-inside space-y-1 pl-2 text-slate-600">
                <li>Coordinate, confirm, or reschedule appointments with our consultation physiotherapists.</li>
                <li>Answer inquiries regarding braces, orthotics, cupping, or Ayurvedic store availability.</li>
                <li>Maintain clinical records in compliance with applicable healthcare regulations in West Bengal, India.</li>
              </ul>
              <p className="mt-2">
                We never sell, rent, or trade patient personal data to third-party marketing companies or commercial lead brokers.
              </p>
            </div>

            <div className="space-y-2">
              <h2 className="text-base font-bold text-[#145C43]">3. WhatsApp Communications</h2>
              <p>
                When initiating WhatsApp chats via our website links, communication occurs via WhatsApp’s end-to-end encrypted protocol subject to Meta’s terms and privacy policies. Please avoid sending sensitive financial or banking details over public messaging channels.
              </p>
            </div>

            <div className="space-y-2">
              <h2 className="text-base font-bold text-[#145C43]">4. Patient Rights &amp; Data Inquiries</h2>
              <p>
                You may request access to, correction of, or deletion of your contact records at any time by contacting our administration desk at <a href={`mailto:${CONTACT_INFO.email}`} className="text-[#145C43] font-semibold underline">{CONTACT_INFO.email}</a> or calling <span className="font-mono">{CONTACT_INFO.primaryPhoneDisplay}</span>.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
