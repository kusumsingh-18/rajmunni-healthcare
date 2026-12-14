import React, { useState, useEffect } from 'react';
import {
  X,
  Calendar,
  User,
  Phone,
  Mail,
  CheckCircle2,
  AlertCircle,
  Loader2,
  MessageCircle
} from 'lucide-react';
import { CONTACT_INFO } from '../data/healthcareData';

interface AppointmentModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialService?: string;
}

interface SubmittedAppointment {
  referenceId: string;
  name: string;
  phone: string;
  email: string | null;
  service: string;
  date: string;
  time: string;
  location: string;
  notes: string;
}

export const AppointmentModal: React.FC<AppointmentModalProps> = ({
  isOpen,
  onClose,
  initialService = 'Physiotherapy & Rehabilitation'
}) => {
  const [fullName, setFullName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [patientEmail, setPatientEmail] = useState('');
  const [service, setService] = useState(initialService);
  const [preferredDate, setPreferredDate] = useState('');
  const [preferredTime, setPreferredTime] = useState('Morning (09:00 AM – 01:00 PM)');
  const [clinicLocation, setClinicLocation] = useState('Main Hospital – Shishu Dangi');
  const [message, setMessage] = useState('');
  const [honeypot, setHoneypot] = useState('');

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [apiError, setApiError] = useState<string | null>(null);
  const [submittedData, setSubmittedData] = useState<SubmittedAppointment | null>(null);
  const [whatsappSent, setWhatsappSent] = useState(false);
  const [mustSendWarning, setMustSendWarning] = useState(false);

  const serviceOptions = [
    'Physiotherapy & Rehabilitation',
    'Naturopathy & Yoga Consultation',
    'Chiropractic Services',
    'Cupping Therapy',
    'Psychological Counseling & Dietetics',
    'Blood Collection',
    'Ayurvedic Medicine Store',
    'Prosthetics & Orthotics',
    'Home Visit Physiotherapy'
  ];

  useEffect(() => {
    if (isOpen && initialService) {
      setService(initialService);
    }
  }, [initialService, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !isSubmitting) {
        if (submittedData && !whatsappSent) {
          setMustSendWarning(true);
        } else {
          onClose();
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, isSubmitting, submittedData, whatsappSent, onClose]);

  if (!isOpen) return null;

  const todayStr = new Date().toISOString().split('T')[0];

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!fullName.trim() || fullName.trim().length < 2) {
      errs.fullName = 'Please enter your full name (at least 2 characters).';
    }
    const cleanPhone = phoneNumber.replace(/\D/g, '');
    if (cleanPhone.length < 10) {
      errs.phoneNumber = 'Please enter a valid 10-digit mobile number.';
    }
    if (patientEmail.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(patientEmail.trim())) {
      errs.patientEmail = 'Please enter a valid email address or leave this field blank.';
    }
    if (!preferredDate) {
      errs.preferredDate = 'Please select a preferred date.';
    } else if (preferredDate < todayStr) {
      errs.preferredDate = 'Appointment date cannot be in the past.';
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setApiError(null);

    if (!validate()) return;

    setIsSubmitting(true);

    try {
      const response = await fetch('/api/appointments', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          patient_name: fullName.trim(),
          phone: phoneNumber.trim(),
          email: patientEmail.trim() || undefined,
          service,
          preferred_date: preferredDate,
          preferred_time: preferredTime,
          clinic_location: clinicLocation,
          message: message.trim(),
          source: 'appointment_modal',
          preferred_channel: 'whatsapp',
          hp_website: honeypot
        })
      });

      const result = await response.json().catch(() => ({}));

      if (!response.ok || !result.success) {
        throw new Error(result.error || `Failed to submit appointment (status ${response.status}).`);
      }

      setWhatsappSent(false);
      setMustSendWarning(false);
      setSubmittedData({
        referenceId: result.reference,
        name: result.appointment.patient_name,
        phone: result.appointment.phone,
        email: result.appointment.email || null,
        service: result.appointment.service,
        date: result.appointment.preferred_date,
        time: result.appointment.preferred_time || preferredTime,
        location: result.appointment.clinic_location,
        notes: message.trim()
      });
    } catch (err: any) {
      console.error('Appointment submission error:', err);
      setApiError(err.message || 'An unexpected error occurred. Please try again or call our clinic.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setSubmittedData(null);
    setWhatsappSent(false);
    setMustSendWarning(false);
    setFullName('');
    setPhoneNumber('');
    setPatientEmail('');
    setPreferredDate('');
    setPreferredTime('Morning (09:00 AM – 01:00 PM)');
    setClinicLocation('Main Hospital – Shishu Dangi');
    setMessage('');
    setHoneypot('');
    setErrors({});
    setApiError(null);
    onClose();
  };

  const handleAttemptClose = () => {
    if (isSubmitting) return;
    if (submittedData && !whatsappSent) {
      setMustSendWarning(true);
      return;
    }
    handleReset();
  };

  const getTargetPhone = (loc: string) =>
    loc.includes('Chamber III')
      ? { raw: CONTACT_INFO.chamber3Phone, display: CONTACT_INFO.chamber3PhoneDisplay }
      : { raw: CONTACT_INFO.primaryPhone, display: CONTACT_INFO.primaryPhoneDisplay };

  const formatWhatsAppMessage = (data: SubmittedAppointment) =>
    [
      'New Appointment Request — Rajmunni Healthcare',
      `• Ref ID: ${data.referenceId}`,
      `• Patient: ${data.name}`,
      `• Phone: ${data.phone}`,
      data.email ? `• Email: ${data.email}` : null,
      `• Service: ${data.service}`,
      `• Location: ${data.location}`,
      `• Date: ${data.date}`,
      `• Time Slot: ${data.time}`,
      data.notes ? `• Notes: ${data.notes}` : null
    ]
      .filter(Boolean)
      .join('\n');

  const hasCustomService = service && !serviceOptions.includes(service);
  const targetPhone = submittedData
    ? getTargetPhone(submittedData.location)
    : getTargetPhone(clinicLocation);
  const whatsAppUrl = submittedData
    ? `https://wa.me/91${targetPhone.raw}?text=${encodeURIComponent(formatWhatsAppMessage(submittedData))}`
    : '';

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-2 sm:p-4 bg-slate-900/60 backdrop-blur-xs overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      onClick={handleAttemptClose}
    >
      <div
        className="bg-white rounded-3xl shadow-2xl border border-slate-200 w-full max-w-md max-h-[92dvh] overflow-y-auto overscroll-contain my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-[#059669] via-[#10B981] to-[#0284C7] text-white p-4 sm:p-5 rounded-t-3xl flex items-center justify-between sticky top-0 z-10">
          <div className="min-w-0 pr-2">
            <h2 id="modal-title" className="text-lg sm:text-xl font-bold tracking-tight">
              Request an Appointment
            </h2>
            <p className="text-xs text-emerald-50 truncate">
              Rajmunni Healthcare – Matigara &amp; Gurgaon
            </p>
          </div>
          <button
            type="button"
            onClick={handleAttemptClose}
            className="w-10 h-10 flex items-center justify-center text-emerald-100 hover:text-white rounded-xl hover:bg-white/15 transition-colors cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-5 sm:p-6">
          {submittedData ? (
            <div className="text-center py-2 space-y-4 animate-in fade-in duration-200">
              {!whatsappSent ? (
                <>
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 text-amber-900 border border-amber-300 text-[11px] font-extrabold uppercase tracking-wider">
                    <AlertCircle className="w-3.5 h-3.5 text-amber-700" />
                    <span>Compulsory Final Step</span>
                  </div>

                  <div>
                    <h3 className="text-xl font-bold text-slate-900">
                      Send Details on WhatsApp to Confirm
                    </h3>
                    <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
                      Thank you, <strong>{submittedData.name}</strong>. Your booking is <strong>not finished yet</strong> — sending your selected details on WhatsApp is compulsory. Tap below and press <strong>Send</strong> in WhatsApp.
                    </p>
                  </div>

                  {mustSendWarning && (
                    <div className="p-3 bg-rose-50 border border-rose-300 rounded-2xl text-left text-xs text-rose-900 space-y-2 animate-in fade-in duration-150">
                      <div className="flex items-start gap-2">
                        <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                        <p className="font-semibold">
                          Mandatory step incomplete: You must tap &ldquo;Send Appointment on WhatsApp Now&rdquo; below to send your details to the clinic.
                        </p>
                      </div>
                      <div className="pl-6">
                        <button
                          type="button"
                          onClick={handleReset}
                          className="text-[11px] font-semibold text-rose-700 underline hover:text-rose-900 cursor-pointer"
                        >
                          Cancel &amp; discard this request
                        </button>
                      </div>
                    </div>
                  )}

                  {/* Reference & Selected Details Card */}
                  <div className="bg-slate-50 border border-slate-200 rounded-2xl p-3.5 text-left space-y-1.5 text-xs">
                    <div className="flex items-center justify-between gap-2 pb-1.5 border-b border-slate-200">
                      <span className="text-[11px] uppercase tracking-wider text-slate-500 font-semibold">
                        Reference No.
                      </span>
                      <span className="font-mono font-extrabold text-[#145C43]">
                        {submittedData.referenceId}
                      </span>
                    </div>
                    <div className="flex items-start justify-between gap-2">
                      <span className="text-slate-500 font-medium">Service:</span>
                      <span className="font-semibold text-slate-800 text-right">{submittedData.service}</span>
                    </div>
                    <div className="flex items-start justify-between gap-2">
                      <span className="text-slate-500 font-medium">Chamber:</span>
                      <span className="font-semibold text-slate-800 text-right">{submittedData.location}</span>
                    </div>
                    <div className="flex items-start justify-between gap-2">
                      <span className="text-slate-500 font-medium">Date &amp; Slot:</span>
                      <span className="font-semibold text-slate-800 text-right">
                        {submittedData.date} &bull; {submittedData.time}
                      </span>
                    </div>
                  </div>

                  <div className="space-y-2.5 pt-1">
                    <a
                      href={whatsAppUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => {
                        setWhatsappSent(true);
                        setMustSendWarning(false);
                      }}
                      className="w-full min-h-[50px] flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#20ba59] text-white font-bold py-3 px-4 rounded-xl text-sm text-center transition-colors shadow-lg ring-4 ring-[#25D366]/20"
                    >
                      <MessageCircle className="w-5 h-5 fill-current shrink-0" />
                      <span>Send Appointment on WhatsApp Now ({targetPhone.display})</span>
                    </a>

                    <button
                      type="button"
                      onClick={() => {
                        setSubmittedData(null);
                        setMustSendWarning(false);
                      }}
                      className="w-full min-h-[42px] py-2 border border-slate-300 hover:bg-slate-50 rounded-xl text-xs font-semibold text-slate-700 transition-colors cursor-pointer"
                    >
                      Edit Appointment Details
                    </button>
                  </div>
                </>
              ) : (
                <>
                  <div className="w-14 h-14 bg-[#E7F6EF] text-[#145C43] rounded-full flex items-center justify-center mx-auto border-2 border-[#21A179]">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>

                  <div>
                    <h3 className="text-xl font-bold text-slate-900">
                      WhatsApp Opened — Press Send to Finish
                    </h3>
                    <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
                      Thank you, <strong>{submittedData.name}</strong>. Please ensure you pressed the <strong>Send</strong> arrow inside WhatsApp to deliver your booking (<strong>{submittedData.referenceId}</strong>) to <strong>{targetPhone.display}</strong>.
                    </p>
                  </div>

                  <div className="space-y-2.5 pt-1">
                    <a
                      href={whatsAppUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full min-h-[46px] flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#20ba59] text-white font-bold py-2.5 px-4 rounded-xl text-xs sm:text-sm text-center transition-colors shadow-sm"
                    >
                      <MessageCircle className="w-4 h-4 fill-current shrink-0" />
                      <span>Send Again on WhatsApp</span>
                    </a>

                    <a
                      href={`tel:${targetPhone.raw}`}
                      className="w-full min-h-[44px] flex items-center justify-center gap-2 bg-[#E7F6EF] hover:bg-[#d5efe2] text-[#145C43] border border-[#145C43]/25 font-bold py-2.5 px-4 rounded-xl text-xs sm:text-sm text-center transition-colors"
                    >
                      <Phone className="w-4 h-4 shrink-0" />
                      <span>Call Clinic Desk ({targetPhone.display})</span>
                    </a>

                    <button
                      type="button"
                      onClick={handleReset}
                      className="w-full min-h-[44px] py-2.5 border border-slate-300 hover:bg-slate-50 rounded-xl text-xs font-semibold text-slate-700 transition-colors cursor-pointer"
                    >
                      Done &amp; Close Window
                    </button>
                  </div>
                </>
              )}
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-3.5 text-left">
              {apiError && (
                <div className="p-3.5 bg-red-50 border border-red-200 rounded-xl text-xs text-red-800 flex items-start gap-2.5 animate-in fade-in duration-150">
                  <AlertCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
                  <div className="flex-1">
                    <strong className="block font-semibold">Submission Notice</strong>
                    <span>{apiError}</span>
                  </div>
                </div>
              )}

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

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1" htmlFor="apt-name">
                  Full Name <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                  <input
                    id="apt-name"
                    type="text"
                    disabled={isSubmitting}
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Your name"
                    className={`w-full min-h-[44px] pl-9 pr-3 py-2 text-base sm:text-sm border rounded-xl focus:outline-none focus:ring-2 focus:ring-[#145C43] ${
                      errors.fullName ? 'border-red-400 bg-red-50/30' : 'border-slate-300'
                    }`}
                  />
                </div>
                {errors.fullName && <p className="text-[11px] text-red-600 mt-1">{errors.fullName}</p>}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="min-w-0">
                  <label className="block text-xs font-bold text-slate-700 mb-1" htmlFor="apt-phone">
                    Phone Number <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <Phone className="w-4 h-4 text-slate-400 absolute left-3 top-3.5" />
                    <input
                      id="apt-phone"
                      type="tel"
                      inputMode="tel"
                      disabled={isSubmitting}
                      value={phoneNumber}
                      onChange={(e) => setPhoneNumber(e.target.value)}
                      placeholder="10-digit mobile"
                      className={`w-full min-h-[44px] pl-9 pr-3 py-2 text-base sm:text-sm border rounded-xl focus:outline-none focus:ring-2 focus:ring-[#145C43] ${
                        errors.phoneNumber ? 'border-red-400 bg-red-50/30' : 'border-slate-300'
                      }`}
                    />
                  </div>
                  {errors.phoneNumber && <p className="text-[11px] text-red-600 mt-1">{errors.phoneNumber}</p>}
                </div>

                <div className="min-w-0">
                  <label className="block text-xs font-bold text-slate-700 mb-1" htmlFor="apt-email">
                    Email (Optional)
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-3.5" />
                    <input
                      id="apt-email"
                      type="email"
                      disabled={isSubmitting}
                      value={patientEmail}
                      onChange={(e) => setPatientEmail(e.target.value)}
                      placeholder="you@example.com"
                      className={`w-full min-h-[44px] pl-9 pr-3 py-2 text-base sm:text-sm border rounded-xl focus:outline-none focus:ring-2 focus:ring-[#145C43] ${
                        errors.patientEmail ? 'border-red-400 bg-red-50/30' : 'border-slate-300'
                      }`}
                    />
                  </div>
                  {errors.patientEmail && <p className="text-[11px] text-red-600 mt-1">{errors.patientEmail}</p>}
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1" htmlFor="apt-service">
                  Service Required <span className="text-red-500">*</span>
                </label>
                <select
                  id="apt-service"
                  disabled={isSubmitting}
                  value={service}
                  onChange={(e) => setService(e.target.value)}
                  className="w-full min-h-[44px] px-3 py-2 text-base sm:text-sm border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#145C43] bg-white text-slate-800"
                >
                  {hasCustomService && <option value={service}>{service}</option>}
                  <option value="Physiotherapy & Rehabilitation">Physiotherapy &amp; Rehabilitation</option>
                  <option value="Naturopathy & Yoga Consultation">Naturopathy &amp; Yoga Consultation</option>
                  <option value="Chiropractic Services">Chiropractic Services</option>
                  <option value="Cupping Therapy">Cupping Therapy</option>
                  <option value="Psychological Counseling & Dietetics">Psychological Counseling &amp; Dietetics</option>
                  <option value="Blood Collection">Blood Collection (Clinic / Home Sample)</option>
                  <option value="Ayurvedic Medicine Store">Ayurvedic Medicine Store</option>
                  <option value="Prosthetics & Orthotics">Prosthetics &amp; Orthotics (Braces &amp; Fitting)</option>
                  <option value="Home Visit Physiotherapy">Home Visit by Prior Appointment</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1" htmlFor="apt-location">
                  Preferred Location / Chamber
                </label>
                <select
                  id="apt-location"
                  disabled={isSubmitting}
                  value={clinicLocation}
                  onChange={(e) => setClinicLocation(e.target.value)}
                  className="w-full min-h-[44px] px-3 py-2 text-base sm:text-sm border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#145C43] bg-white text-slate-800"
                >
                  <option value="Main Hospital – Shishu Dangi">
                    Main Hospital: Shishu Dangi, Matigara (734010)
                  </option>
                  <option value="Chamber I – Munni Singh Sadan">
                    Chamber I: Munni Singh Sadan, Shishudangi
                  </option>
                  <option value="Chamber II – Chunabhati Khaprail">
                    Chamber II: Chunabhati, Khaprail, Matigara
                  </option>
                  <option value="Chamber III – Sector 37D, Gurgaon">
                    Chamber III: Sector 37D, Gurgaon (+91 94443 03332)
                  </option>
                  <option value="Home Visit Consultation">
                    Home Visit Consultation (Matigara / Siliguri)
                  </option>
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="min-w-0">
                  <label className="block text-xs font-bold text-slate-700 mb-1" htmlFor="apt-date">
                    Preferred Date <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <Calendar className="w-4 h-4 text-slate-400 absolute left-3 top-3.5 pointer-events-none" />
                    <input
                      id="apt-date"
                      type="date"
                      disabled={isSubmitting}
                      min={todayStr}
                      value={preferredDate}
                      onChange={(e) => setPreferredDate(e.target.value)}
                      className={`w-full min-w-0 appearance-none bg-white min-h-[44px] pl-9 pr-3 py-2 text-base sm:text-sm border rounded-xl focus:outline-none focus:ring-2 focus:ring-[#145C43] ${
                        errors.preferredDate ? 'border-red-400 bg-red-50/30' : 'border-slate-300'
                      }`}
                    />
                  </div>
                  {errors.preferredDate && <p className="text-[11px] text-red-600 mt-1">{errors.preferredDate}</p>}
                </div>

                <div className="min-w-0">
                  <label className="block text-xs font-bold text-slate-700 mb-1" htmlFor="apt-time">
                    Preferred Time Slot
                  </label>
                  <select
                    id="apt-time"
                    disabled={isSubmitting}
                    value={preferredTime}
                    onChange={(e) => setPreferredTime(e.target.value)}
                    className="w-full min-w-0 min-h-[44px] px-2.5 py-2 text-base sm:text-sm border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#145C43] bg-white text-slate-800"
                  >
                    <option value="Morning (09:00 AM – 01:00 PM)">Morning (09:00 AM – 01:00 PM)</option>
                    <option value="Afternoon (01:00 PM – 05:00 PM)">Afternoon (01:00 PM – 05:00 PM)</option>
                    <option value="Evening (05:00 PM – 08:00 PM)">Evening (05:00 PM – 08:00 PM)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1" htmlFor="apt-message">
                  Optional Symptoms or Note
                </label>
                <textarea
                  id="apt-message"
                  rows={2}
                  disabled={isSubmitting}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="e.g. Back pain for 2 weeks, prefer morning assessment..."
                  className="w-full px-3 py-2 text-base sm:text-sm border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#145C43]"
                />
              </div>

              <div className="bg-emerald-50/80 border border-emerald-200 rounded-xl p-2.5 text-[11px] text-emerald-900 flex items-start gap-2">
                <MessageCircle className="w-3.5 h-3.5 text-[#059669] shrink-0 mt-0.5 fill-current" />
                <span>
                  <strong>Mandatory Next Step:</strong> After selecting your details, sending the appointment message on WhatsApp is compulsory to confirm your slot.
                </span>
              </div>

              <div className="pt-2 flex items-center justify-end gap-3 border-t border-slate-100">
                <button
                  type="button"
                  disabled={isSubmitting}
                  onClick={onClose}
                  className="min-h-[44px] px-3.5 py-2 text-xs font-medium text-slate-600 hover:text-slate-900 transition-colors cursor-pointer disabled:opacity-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="min-h-[44px] bg-gradient-to-r from-[#059669] to-[#25D366] hover:from-[#047857] hover:to-[#20ba59] text-white px-5 py-2 rounded-xl text-xs sm:text-sm font-bold shadow transition-all cursor-pointer flex items-center gap-2 disabled:opacity-60"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Preparing WhatsApp...</span>
                    </>
                  ) : (
                    <>
                      <MessageCircle className="w-4 h-4 fill-current" />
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
  );
};
