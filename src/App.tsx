/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { MobileBottomNav } from './components/MobileBottomNav';
import { WhatsAppButton } from './components/WhatsAppButton';
import { EnquiryModal } from './components/EnquiryModal';

import { Home } from './pages/Home';
import { TravelServices } from './pages/TravelServices';
import { Accommodation } from './pages/Accommodation';
import { WellnessSupport } from './pages/WellnessSupport';
import { About } from './pages/About';
import { Consultation } from './pages/Consultation';
import { Contact } from './pages/Contact';
import { Faq } from './pages/Faq';
import { Inspiration } from './pages/Inspiration';
import { Policies } from './pages/Policies';
import { AdminDashboard } from './pages/AdminDashboard';

import { Settings, ServiceItem, FaqItem, TestimonialItem, ArticleItem } from './types';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('home');
  const [settings, setSettings] = useState<Settings | null>(null);
  const [services, setServices] = useState<ServiceItem[]>([]);
  const [faqs, setFaqs] = useState<FaqItem[]>([]);
  const [testimonials, setTestimonials] = useState<TestimonialItem[]>([]);
  const [articles, setArticles] = useState<ArticleItem[]>([]);

  const [enquiryModalOpen, setEnquiryModalOpen] = useState(false);
  const [defaultService, setDefaultService] = useState('General Travel Enquiry');

  useEffect(() => {
    // Fetch initial data from backend API
    Promise.all([
      fetch('/api/settings').then(r => r.json()).catch(() => null),
      fetch('/api/services').then(r => r.json()).catch(() => []),
      fetch('/api/faqs').then(r => r.json()).catch(() => []),
      fetch('/api/testimonials').then(r => r.json()).catch(() => []),
      fetch('/api/articles').then(r => r.json()).catch(() => []),
    ]).then(([setRes, srvRes, faqRes, testRes, artRes]) => {
      if (setRes) setSettings(setRes);
      if (srvRes.length) setServices(srvRes);
      if (faqRes.length) setFaqs(faqRes);
      if (testRes.length) setTestimonials(testRes);
      if (artRes.length) setArticles(artRes);
    });
  }, []);

  const openConsultation = () => {
    const url = settings?.calendlyUrl || "https://calendly.com/funmiforever2004/30min?back=1";
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const openEnquiryModal = (serviceName?: string) => {
    if (serviceName) setDefaultService(serviceName);
    setEnquiryModalOpen(true);
  };

  // Scroll to top on tab change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [activeTab]);

  return (
    <div className="min-h-screen w-full overflow-x-clip bg-[#F5F9FF] flex flex-col font-sans text-slate-800 selection:bg-[#EC087B] selection:text-white">
      {/* Navbar (hidden in admin login / dashboard if desired, or kept) */}
      {activeTab !== 'admin-login' && (
        <Navbar
          settings={settings}
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          openConsultation={openConsultation}
          openEnquiryModal={openEnquiryModal}
        />
      )}

      {/* Main Page Content */}
      <main className="flex-1 w-full min-w-0">
        {activeTab === 'home' && (
          <Home
            settings={settings}
            services={services}
            testimonials={testimonials}
            articles={articles}
            setActiveTab={setActiveTab}
            openConsultation={openConsultation}
            openEnquiryModal={openEnquiryModal}
          />
        )}
        {activeTab === 'travel-services' && (
          <TravelServices
            services={services}
            settings={settings}
            openConsultation={openConsultation}
            openEnquiryModal={openEnquiryModal}
          />
        )}
        {activeTab === 'accommodation' && (
          <Accommodation
            settings={settings}
            openConsultation={openConsultation}
          />
        )}
        {activeTab === 'wellness-support' && (
          <WellnessSupport
            openConsultation={openConsultation}
            openEnquiryModal={openEnquiryModal}
          />
        )}
        {activeTab === 'about' && (
          <About
            settings={settings}
            openConsultation={openConsultation}
          />
        )}
        {activeTab === 'consultation' && (
          <Consultation
            settings={settings}
          />
        )}
        {activeTab === 'contact' && (
          <Contact
            settings={settings}
          />
        )}
        {activeTab === 'faq' && (
          <Faq
            faqs={faqs}
            openConsultation={openConsultation}
          />
        )}
        {activeTab === 'inspiration' && (
          <Inspiration
            articles={articles}
            openConsultation={openConsultation}
          />
        )}
        {activeTab === 'policies' && (
          <Policies />
        )}
        {activeTab === 'admin-login' && (
          <AdminDashboard
            setActiveTab={setActiveTab}
            settings={settings}
            onUpdateSettings={setSettings}
            services={services}
            onUpdateServices={setServices}
          />
        )}
      </main>

      {/* Footer */}
      {activeTab !== 'admin-login' && (
        <Footer
          settings={settings}
          setActiveTab={setActiveTab}
          openConsultation={openConsultation}
        />
      )}

      {/* Mobile Bottom Navigation */}
      {activeTab !== 'admin-login' && (
        <MobileBottomNav
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          openConsultation={openConsultation}
        />
      )}

      {/* Floating WhatsApp Button */}
      {activeTab !== 'admin-login' && (
        <WhatsAppButton settings={settings} />
      )}

      {/* Enquiry Modal */}
      <EnquiryModal
        isOpen={enquiryModalOpen}
        onClose={() => setEnquiryModalOpen(false)}
        defaultService={defaultService}
      />
    </div>
  );
}
