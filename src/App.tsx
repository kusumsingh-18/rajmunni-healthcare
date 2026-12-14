/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { TopBar } from './components/TopBar';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { AppointmentModal } from './components/AppointmentModal';
import { ScrollToTop } from './components/ScrollToTop';
import { BackToTop } from './components/BackToTop';

import { Home } from './pages/Home';
import { About } from './pages/About';
import { Physiotherapy } from './pages/Physiotherapy';
import { Chiropractic } from './pages/Chiropractic';
import { CuppingTherapy } from './pages/CuppingTherapy';
import { NaturopathyYoga } from './pages/NaturopathyYoga';
import { AyurvedicStore } from './pages/AyurvedicStore';
import { ProstheticsOrthotics } from './pages/ProstheticsOrthotics';
import { Doctors } from './pages/Doctors';
import { ServicesDirectory } from './pages/ServicesDirectory';
import { Contact } from './pages/Contact';
import { Gallery } from './pages/Gallery';
import { PrivacyPolicy } from './pages/PrivacyPolicy';

export default function App() {
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [prefilledService, setPrefilledService] = useState<string>('Physiotherapy & Rehabilitation');

  const handleOpenBooking = (serviceName?: string) => {
    if (serviceName) {
      setPrefilledService(serviceName);
    } else {
      setPrefilledService('Physiotherapy & Rehabilitation');
    }
    setBookingModalOpen(true);
  };

  const handleCloseBooking = () => {
    setBookingModalOpen(false);
  };

  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="flex flex-col min-h-screen overflow-x-clip bg-[#FBFDFB] text-slate-800 font-sans selection:bg-[#5EBC45]/20 selection:text-[#075B35]">
        {/* Top Information Bar */}
        <TopBar />

        {/* Sticky Main Navigation */}
        <Navbar onOpenBooking={handleOpenBooking} />

        {/* Main Content Area */}
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home onOpenBooking={handleOpenBooking} />} />
            <Route path="/about" element={<About onOpenBooking={handleOpenBooking} />} />
            <Route path="/physiotherapy" element={<Physiotherapy onOpenBooking={handleOpenBooking} />} />
            <Route path="/chiropractic" element={<Chiropractic onOpenBooking={handleOpenBooking} />} />
            <Route path="/cupping-therapy" element={<CuppingTherapy onOpenBooking={handleOpenBooking} />} />
            <Route path="/naturopathy-yoga" element={<NaturopathyYoga onOpenBooking={handleOpenBooking} />} />
            <Route path="/ayurvedic-store" element={<AyurvedicStore />} />
            <Route path="/prosthetics-orthotics" element={<ProstheticsOrthotics onOpenBooking={handleOpenBooking} />} />
            <Route path="/doctors" element={<Doctors onOpenBooking={handleOpenBooking} />} />
            <Route path="/services" element={<ServicesDirectory onOpenBooking={handleOpenBooking} />} />
            <Route path="/gallery" element={<Gallery onOpenBooking={handleOpenBooking} />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/privacy-policy" element={<PrivacyPolicy />} />
            <Route path="/medical-disclaimer" element={<Navigate to="/" replace />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>

        {/* Global Footer */}
        <Footer onOpenBooking={handleOpenBooking} />

        {/* Floating WhatsApp Action Menu */}
        <FloatingWhatsApp />

        {/* Back to top button */}
        <BackToTop />

        {/* Interactive Appointment Enquiry Modal */}
        <AppointmentModal
          isOpen={bookingModalOpen}
          onClose={handleCloseBooking}
          initialService={prefilledService}
        />
      </div>
    </BrowserRouter>
  );
}
