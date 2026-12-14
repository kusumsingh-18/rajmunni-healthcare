import React, { useState } from 'react';
import {
  MapPin,
  Phone,
  Mail,
  MessageCircle,
  Send,
  CheckCircle2,
  AlertCircle,
  ExternalLink,
  Loader2
} from 'lucide-react';
import { CONTACT_INFO } from '../data/healthcareData';
import { JustdialLogo } from '../components/JustdialLogo';

export const Contact: React.FC = () => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('General Enquiry');
  const [clinicChoice, setClinicChoice] = useState('Main Clinic – Shishu Dangi');
  const [message, setMessage] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [whatsappSent, setWhatsappSent] = useState(false);
  const [referenceId, setReferenceId] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || phone.replace(/\D/g, '').length < 10) {
      setErrorMessage('Please provide your name and a valid 10-digit phone number.');
      return;
    }
    setErrorMessage('');
    setIsSubmitting(true);

    try {
      const response = await fetch('/api/appointments', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          patient_name: name.trim(),
          phone: phone.trim(),
          email: email.trim() || undefined,
          service: subject,
          clinic_location: clinicChoice,
          message: message.trim(),
          source: 'contact_form',
          hp_website: honeypot
        })
      });

      const result = await response.json().catch(() => ({}));

      if (!response.ok || !result.success) {
        throw new Error(result.error || `Enquiry could not be saved (Status: ${response.status}).`);
      }

      setReferenceId(result.reference || '');
      setWhatsappSent(false);
      setSubmitted(true);
    } catch (err: any) {
      console.error('Contact submission error:', err);
      setErrorMessage(err.message || 'Unable to register enquiry. Please call our clinic or try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const summaryText = [
    'New Appointment / Enquiry — Rajmunni Healthcare',
    referenceId ? `• Ref ID: ${referenceId}` : null,
    `• Name: ${name || 'Patient'}`,
    `• Phone: ${phone || 'Not provided'}`,
    email ? `• Email: ${email}` : null,
    `• Topic / Service: ${subject}`,
    `• Location: ${clinicChoice}`,
    message ? `• Message: ${message}` : null
  ]
    .filter(Boolean)
    .join('\n');

  const targetWhatsAppPhone = clinicChoice.includes('Chamber III')
    ? CONTACT_INFO.chamber3Phone
    : CONTACT_INFO.primaryPhone;

  const whatsAppDirectUrl = `https://wa.me/91${targetWhatsAppPhone}?text=${encodeURIComponent(
    summaryText
  )}`;

  return (
    <div className="flex flex-col min-h-screen bg-[#F0FDFA]/50">
      {/* Header — Signature Turquoise Teal & Warm Coral Theme */}
      <section className="bg-gradient-to-br from-[#CCFBF1] via-[#E0F2FE] to-[#FFE4E6]/60 py-16 md:py-24 border-b border-teal-200/80">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-white/95 border border-teal-300 text-[#0F766E] text-xs font-bold uppercase tracking-wider shadow-2xs">
            <span>GET IN TOUCH WITH OUR CLINICAL TEAM</span>
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#134E4A] tracking-tight">
            Contact &amp; Consultation Chambers
          </h1>
          <p className="text-base sm:text-lg text-slate-700 max-w-2xl mx-auto leading-relaxed">
            Reach out for appointments, rehabilitation queries, equipment fitting, or chamber locations in Matigara, Khaprail, Darjeeling, and Sector 37D, Gurgaon.
          </p>
        </div>
      </section>

      {/* Main Grid: Info Cards + Contact Form */}
      <section className="py-14 md:py-20 bg-[#F0FDFA]/60 border-b border-teal-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left 5 Cols: Clinic & Chamber Details */}
            <div className="lg:col-span-5 space-y-6">
              {/* Main Hospital Card */}
              <div className="bg-white rounded-3xl p-6 border-2 border-[#0F766E] shadow-sm space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#0F766E]">
                    Main Hospital &amp; Clinic
                  </span>
                  <span className="text-[11px] bg-teal-50 text-[#0F766E] font-semibold px-2.5 py-0.5 rounded-full">
                    Matigara
                  </span>
                </div>
                <h3 className="text-lg font-bold text-slate-900">Rajmunni Healthcare</h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {CONTACT_INFO.mainAddress.street}, {CONTACT_INFO.mainAddress.district} – {CONTACT_INFO.mainAddress.pincode}
                </p>

                <div className="pt-2 flex flex-col gap-1.5 text-xs text-slate-700">
                  <div className="flex flex-wrap items-center gap-2">
                    <Phone className="w-3.5 h-3.5 text-[#0F766E] shrink-0" />
                    <span>Appointment Line:</span>
                    <a href={`tel:${CONTACT_INFO.primaryPhone}`} className="font-mono font-bold text-slate-900 hover:text-[#0F766E]">
                      {CONTACT_INFO.primaryPhoneDisplay}
                    </a>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <Phone className="w-3.5 h-3.5 text-[#0F766E] shrink-0" />
                    <span>Additional Line:</span>
                    <a href={`tel:${CONTACT_INFO.secondaryPhone}`} className="font-mono font-bold text-slate-900 hover:text-[#0F766E]">
                      {CONTACT_INFO.secondaryPhoneDisplay}
                    </a>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <Mail className="w-3.5 h-3.5 text-[#0F766E] shrink-0" />
                    <span>Email:</span>
                    <a href={`mailto:${CONTACT_INFO.email}`} className="font-medium text-slate-900 hover:underline break-all">
                      {CONTACT_INFO.email}
                    </a>
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                  <a
                    href={CONTACT_INFO.mainAddress.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0F766E] hover:underline py-1"
                  >
                    <MapPin className="w-3.5 h-3.5" />
                    <span>Get Google Maps Directions</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>

                  <a
                    href={`https://wa.me/91${CONTACT_INFO.primaryPhone}?text=Hello%20Rajmunni%20Healthcare%2C%20I%20would%20like%20to%20enquire%20about%20visiting%20the%20main%20clinic.`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs bg-[#25D366] text-white px-3 py-1.5 rounded-lg font-semibold flex items-center gap-1"
                  >
                    <MessageCircle className="w-3 h-3 fill-current" />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </div>

              {/* Chambers List (Chamber I, Chamber II & Chamber III) */}
              <div className="space-y-4">
                <h4 className="text-sm font-bold text-[#134E4A] uppercase tracking-wide">
                  Additional Consultation Chambers
                </h4>

                {CONTACT_INFO.chambers.map((ch) => {
                  const formattedLocation =
                    [ch.address, ch.landmark, ch.district].filter(Boolean).join(', ') +
                    (ch.pincode ? ` – ${ch.pincode}` : '');
                  return (
                    <div key={ch.id} className="bg-white p-5 rounded-2xl border border-teal-100 shadow-xs space-y-2.5">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h5 className="text-sm font-bold text-slate-900">{ch.name}</h5>
                        <span className="text-[10px] text-teal-700 bg-teal-50 px-2 py-0.5 rounded font-mono">By Appointment</span>
                      </div>
                      <p className="text-xs text-slate-600">{formattedLocation}</p>
                      {ch.phone && ch.phoneDisplay && (
                        <div className="flex items-center gap-2 text-xs text-slate-700">
                          <Phone className="w-3.5 h-3.5 text-[#0F766E] shrink-0" />
                          <a href={`tel:${ch.phone}`} className="font-mono font-bold text-[#0F766E] hover:underline">
                            {ch.phoneDisplay}
                          </a>
                        </div>
                      )}
                      <div className="pt-1 flex flex-wrap items-center justify-between gap-2">
                        <a
                          href={ch.mapsUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-xs font-semibold text-[#0F766E] hover:underline flex items-center gap-1 py-1"
                        >
                          <MapPin className="w-3 h-3" />
                          <span>Directions on Maps</span>
                        </a>
                        {ch.phone && (
                          <a
                            href={`https://wa.me/91${ch.phone}?text=${encodeURIComponent(`Hello Rajmunni Healthcare, I would like to enquire about an appointment at ${ch.name}.`)}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-xs bg-[#25D366] text-white px-3 py-1.5 rounded-lg font-semibold flex items-center gap-1"
                          >
                            <MessageCircle className="w-3 h-3 fill-current" />
                            <span>WhatsApp Chamber</span>
                          </a>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Equipment Enquiries Helpline Box */}
              <div className="bg-[#FFF1F2] border border-rose-200 rounded-2xl p-4 text-xs text-rose-950 space-y-2">
                <span className="font-bold text-[#BE123C] block">
                  Prosthetics &amp; Orthotics Helpline:
                </span>
                <p className="text-rose-900">
                  For custom braces, calipers, spinal orthoses, and prosthetic fitment enquiries:
                </p>
                <div className="font-mono font-bold text-sm text-[#BE123C]">
                  <a href={`tel:${CONTACT_INFO.equipmentPhone1}`} className="hover:underline">{CONTACT_INFO.equipmentPhone1}</a>
                  {' / '}
                  <a href={`tel:${CONTACT_INFO.equipmentPhone2}`} className="hover:underline">{CONTACT_INFO.equipmentPhone2}</a>
                </div>
              </div>

              {/* Justdial Review & Rating Card */}
              <div className="bg-white border border-teal-100 rounded-2xl p-5 shadow-xs space-y-3">
                <div className="flex items-center justify-between">
                  <JustdialLogo size="sm" />
                  <span className="text-[11px] text-slate-500 font-medium bg-slate-100 px-2 py-0.5 rounded">
                    Verified Profile
                  </span>
                </div>
                <div>
                  <h5 className="text-sm font-bold text-slate-900">
                    Patient Reviews on Justdial
                  </h5>
                  <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                    Check genuine reviews and ratings from our patients, or write a review about your visit to Rajmunni Healthcare.
                  </p>
                </div>
                <div className="flex items-center gap-2 pt-1">
                  <a
                    href={CONTACT_INFO.justdialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 min-h-[44px] bg-[#0076D7] hover:bg-[#0060b0] text-white text-xs font-bold py-2.5 px-3 rounded-xl flex items-center justify-center gap-1.5 transition-colors shadow-2xs"
                  >
                    <span>Read Reviews</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                  <a
                    href={CONTACT_INFO.justdialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 min-h-[44px] bg-white hover:bg-slate-50 text-[#EA3323] border border-[#EA3323]/40 hover:border-[#EA3323] text-xs font-bold py-2.5 px-3 rounded-xl flex items-center justify-center gap-1.5 transition-colors shadow-2xs"
                  >
                    <span>Write Review</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>

            {/* Right 7 Cols: Interactive Contact & Enquiry Form */}
            <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-10 border border-teal-200 shadow-sm">
              <div className="mb-6 space-y-1">
                <span className="text-xs font-bold uppercase tracking-wider text-[#0F766E]">
                  SEND AN ONLINE MESSAGE
                </span>
                <h3 className="text-2xl font-bold text-[#134E4A]">
                  Enquire with Our Care Desk
                </h3>
                <p className="text-xs sm:text-sm text-slate-600">
                  Fill in your enquiry details below. We typically respond during consultation hours.
                </p>
              </div>

              {submitted ? (
                <div className="text-center py-8 sm:py-10 space-y-4 bg-teal-50/60 rounded-2xl border border-teal-200 p-5 sm:p-8">
                  {!whatsappSent ? (
                    <>
                      <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 text-amber-900 border border-amber-300 text-[11px] font-extrabold uppercase tracking-wider">
                        <AlertCircle className="w-3.5 h-3.5 text-amber-700" />
                        <span>Compulsory Final Step</span>
                      </div>
                      <h4 className="text-xl font-bold text-slate-900">
                        Send Enquiry on WhatsApp to Confirm
                      </h4>
                      <p className="text-xs sm:text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
                        Thank you, <strong>{name}</strong>. Your enquiry is <strong>not sent yet</strong> — sending your details for <strong>{subject}</strong> on WhatsApp is compulsory. Tap below and press <strong>Send</strong> in WhatsApp.
                      </p>
                      {referenceId && (
                        <div className="bg-white border border-slate-200 rounded-xl p-3 max-w-xs mx-auto text-center">
                          <span className="text-[11px] uppercase tracking-wider text-slate-500 block font-semibold">
                            Reference ID
                          </span>
                          <span className="text-base font-mono font-bold text-[#0F766E] block">
                            {referenceId}
                          </span>
                          <span className="text-[11px] text-slate-500 block mt-0.5">
                            {clinicChoice}
                          </span>
                        </div>
                      )}
                      <div className="pt-2 flex flex-col items-center gap-2.5 max-w-sm mx-auto">
                        <a
                          href={whatsAppDirectUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={() => setWhatsappSent(true)}
                          className="w-full min-h-[50px] bg-[#25D366] hover:bg-[#20ba59] text-white text-sm font-bold px-5 py-3 rounded-xl flex items-center justify-center gap-2 transition-colors shadow-lg ring-4 ring-[#25D366]/20"
                        >
                          <MessageCircle className="w-5 h-5 fill-current shrink-0" />
                          <span>Send Details on WhatsApp Now (Required)</span>
                        </a>
                        <button
                          type="button"
                          onClick={() => setSubmitted(false)}
                          className="w-full min-h-[42px] px-4 py-2 rounded-xl border border-slate-300 text-xs font-semibold text-slate-700 hover:bg-white cursor-pointer"
                        >
                          Edit Enquiry Details
                        </button>
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="w-14 h-14 rounded-full bg-[#25D366] text-white flex items-center justify-center mx-auto shadow-sm">
                        <CheckCircle2 className="w-8 h-8" />
                      </div>
                      <h4 className="text-xl font-bold text-slate-900">
                        WhatsApp Opened — Press Send to Finish
                      </h4>
                      <p className="text-xs sm:text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
                        Thank you, <strong>{name}</strong>. Please ensure you pressed the <strong>Send</strong> button inside WhatsApp so our clinic receives your enquiry{referenceId ? ` (${referenceId})` : ''}.
                      </p>
                      <div className="pt-2 flex flex-col items-center gap-2.5 max-w-sm mx-auto">
                        <a
                          href={whatsAppDirectUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-full min-h-[46px] bg-[#25D366] hover:bg-[#20ba59] text-white text-sm font-bold px-5 py-2.5 rounded-xl flex items-center justify-center gap-2 transition-colors shadow-sm"
                        >
                          <MessageCircle className="w-4 h-4 fill-current shrink-0" />
                          <span>Resend on WhatsApp</span>
                        </a>
                        <div className="w-full flex flex-col sm:flex-row gap-2.5">
                          <a
                            href={`tel:${targetWhatsAppPhone}`}
                            className="flex-1 min-h-[44px] bg-[#0F766E] hover:bg-[#115E59] text-white text-xs font-bold px-4 py-2.5 rounded-xl flex items-center justify-center gap-1.5 transition-colors"
                          >
                            <Phone className="w-4 h-4 shrink-0" />
                            <span>Call Clinic Desk</span>
                          </a>
                          <button
                            type="button"
                            onClick={() => {
                              setSubmitted(false);
                              setWhatsappSent(false);
                              setName('');
                              setPhone('');
                              setEmail('');
                              setMessage('');
                              setReferenceId('');
                            }}
                            className="flex-1 min-h-[44px] px-4 py-2.5 rounded-xl border border-slate-300 text-xs font-semibold text-slate-700 hover:bg-white cursor-pointer"
                          >
                            New Enquiry
                          </button>
                        </div>
                      </div>
                    </>
                  )}
                </div>
              ) : (
                <form onSubmit={handleContactSubmit} className="space-y-4">
                  <div className="hidden" aria-hidden="true">
                    <input
                      type="text"
                      name="hp_website"
                      tabIndex={-1}
                      autoComplete="off"
                      value={honeypot}
                      onChange={(e) => setHoneypot(e.target.value)}
                    />
                  </div>

                  {errorMessage && (
                    <div className="p-3 bg-red-50 border border-red-200 rounded-lg text-xs text-red-700 flex items-center gap-2">
                      <AlertCircle className="w-4 h-4 shrink-0" />
                      <span>{errorMessage}</span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1" htmlFor="c-name">
                        Your Full Name <span className="text-red-500">*</span>
                      </label>
                      <input
                        id="c-name"
                        type="text"
                        disabled={isSubmitting}
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="e.g. Anjali Sharma"
                        className="w-full min-h-[44px] px-3.5 py-2.5 text-base sm:text-sm border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0F766E]"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1" htmlFor="c-phone">
                        Phone Number <span className="text-red-500">*</span>
                      </label>
                      <input
                        id="c-phone"
                        type="tel"
                        inputMode="tel"
                        disabled={isSubmitting}
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="e.g. 8927015850"
                        className="w-full min-h-[44px] px-3.5 py-2.5 text-base sm:text-sm border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0F766E]"
                        required
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1" htmlFor="c-email">
                        Email Address (Optional)
                      </label>
                      <input
                        id="c-email"
                        type="email"
                        disabled={isSubmitting}
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="name@example.com"
                        className="w-full min-h-[44px] px-3.5 py-2.5 text-base sm:text-sm border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0F766E]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1" htmlFor="c-subject">
                        Subject / Clinical Topic
                      </label>
                      <select
                        id="c-subject"
                        disabled={isSubmitting}
                        value={subject}
                        onChange={(e) => setSubject(e.target.value)}
                        className="w-full min-h-[44px] px-3.5 py-2.5 text-base sm:text-sm border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0F766E] bg-white"
                      >
                        <option value="General Enquiry">General Enquiry</option>
                        <option value="Physiotherapy Appointment">Physiotherapy Appointment</option>
                        <option value="Naturopathy & Yoga Program">Naturopathy &amp; Yoga Program</option>
                        <option value="Chiropractic Care">Chiropractic Care</option>
                        <option value="Cupping Therapy">Cupping Therapy</option>
                        <option value="Blood Collection">Blood Collection (Clinic / Home Sample)</option>
                        <option value="Ayurvedic Medicine Enquiry">Ayurvedic Medicine Enquiry</option>
                        <option value="Prosthetics & Orthotics">Prosthetics &amp; Orthotics</option>
                        <option value="Home-Visit Physiotherapy">Home-Visit Physiotherapy</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1" htmlFor="c-chamber">
                      Preferred Clinic or Chamber Location
                    </label>
                    <select
                      id="c-chamber"
                      disabled={isSubmitting}
                      value={clinicChoice}
                      onChange={(e) => setClinicChoice(e.target.value)}
                      className="w-full min-h-[44px] px-3.5 py-2.5 text-base sm:text-sm border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0F766E] bg-white"
                    >
                      <option value="Main Clinic – Shishu Dangi">
                        Main Hospital: Shishu Dangi, Matigara (734010)
                      </option>
                      <option value="Chamber I – Munni Singh Sadan">
                        Chamber I: Munni Singh Sadan, near Primary School, Matigara
                      </option>
                      <option value="Chamber II – Chunabhati Khaprail">
                        Chamber II: Chunabhati, Khaprail, New Chumta, Matigara (734009)
                      </option>
                      <option value="Chamber III – Sector 37D, Gurgaon">
                        Chamber III: Sector 37D, Gurgaon (+91 94443 03332)
                      </option>
                      <option value="Home Visit Consultation">
                        Home Visit by Appointment
                      </option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1" htmlFor="c-msg">
                      Your Message or Symptoms Overview
                    </label>
                    <textarea
                      id="c-msg"
                      rows={4}
                      disabled={isSubmitting}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Please mention your primary concern, preferred day of week, or equipment required..."
                      className="w-full px-3.5 py-2.5 text-base sm:text-sm border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0F766E]"
                    />
                  </div>

                  <div className="bg-teal-50/80 border border-teal-200 rounded-xl p-3 text-xs text-teal-900 flex items-start gap-2">
                    <MessageCircle className="w-4 h-4 text-[#0F766E] shrink-0 mt-0.5 fill-current" />
                    <span>
                      <strong>Compulsory Final Step:</strong> After filling in your details above, sending the pre-filled message on WhatsApp is mandatory to complete your enquiry.
                    </span>
                  </div>

                  <div className="pt-2 flex items-center justify-end">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full sm:w-auto min-h-[48px] bg-gradient-to-r from-[#0F766E] to-[#25D366] hover:from-[#115E59] hover:to-[#20ba59] text-white px-8 py-3 rounded-xl font-bold text-sm shadow transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          <span>Preparing WhatsApp...</span>
                        </>
                      ) : (
                        <>
                          <Send className="w-4 h-4" />
                          <span>Proceed to WhatsApp (Required)</span>
                        </>
                      )}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
