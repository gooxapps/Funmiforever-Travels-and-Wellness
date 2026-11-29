import React, { useState } from 'react';
import { Phone, Mail, MapPin, Facebook, Instagram, Youtube, Linkedin, Menu, X, Calendar, Sparkles } from 'lucide-react';
import { Settings } from '../types';

interface NavbarProps {
  settings: Settings | null;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  openConsultation: () => void;
  openEnquiryModal: (serviceName?: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  settings,
  activeTab,
  setActiveTab,
  openConsultation,
  openEnquiryModal
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesDropdownOpen, setServicesDropdownOpen] = useState(false);

  const currentSettings = settings || {
    location: "Calgary, Canada",
    email: "info@funmiforevertravels.com",
    facebookUrl: "https://facebook.com",
    instagramUrl: "https://instagram.com",
    youtubeUrl: "https://youtube.com",
    linkedinUrl: "https://linkedin.com",
  };

  return (
    <header className="sticky top-0 z-50 bg-white shadow-md">
      {/* Slim Navy Top Info Bar matching reference */}
      <div className="bg-[#082D69] text-white text-xs py-2 px-4">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-2">
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-1.5 font-medium text-white">
              ✈️ Explore • Experience • Create Memories
            </span>
          </div>
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-1 text-slate-200">
              📍 {currentSettings.location}
            </span>
            <span className="text-slate-400">|</span>
            <a href={`mailto:${currentSettings.email}`} className="flex items-center gap-1 text-slate-200 hover:text-white transition">
              ✉️ {currentSettings.email}
            </a>
            <div className="flex items-center gap-2.5 pl-4">
              <a href={currentSettings.facebookUrl} target="_blank" rel="noopener noreferrer" className="w-6 h-6 rounded-full bg-[#19A9E8] flex items-center justify-center text-white hover:opacity-90 transition shadow">
                <Facebook className="w-3.5 h-3.5 fill-white" />
              </a>
              <a href={currentSettings.instagramUrl} target="_blank" rel="noopener noreferrer" className="w-6 h-6 rounded-full bg-[#19A9E8] flex items-center justify-center text-white hover:opacity-90 transition shadow">
                <Instagram className="w-3.5 h-3.5" />
              </a>
              <a href={currentSettings.youtubeUrl} target="_blank" rel="noopener noreferrer" className="w-6 h-6 rounded-full bg-[#19A9E8] flex items-center justify-center text-white hover:opacity-90 transition shadow">
                <Youtube className="w-3.5 h-3.5 fill-white" />
              </a>
              <a href={currentSettings.linkedinUrl} target="_blank" rel="noopener noreferrer" className="w-6 h-6 rounded-full bg-[#19A9E8] flex items-center justify-center text-white hover:opacity-90 transition shadow">
                <Linkedin className="w-3.5 h-3.5 fill-white" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Main White Header matching reference */}
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        {/* Logo */}
        <div 
          onClick={() => setActiveTab('home')} 
          className="flex items-center gap-3 cursor-pointer group"
        >
          <img 
            src="/public/assets/aistudio/image_c6052cda.png" 
            alt="Funmiforever Travels and Wellness Logo" 
            className="w-16 h-16 sm:w-20 sm:h-20 object-contain rounded-full shadow-sm"
          />
        </div>

        {/* Desktop Navigation matching reference: Home button is pink pill */}
        <nav className="hidden lg:flex items-center gap-6 font-bold text-sm text-slate-800">
          <button 
            onClick={() => setActiveTab('home')}
            className={`px-5 py-2 rounded-full transition shadow-sm ${activeTab === 'home' ? 'bg-[#EC087B] text-white' : 'hover:text-[#EC087B]'}`}
          >
            Home
          </button>

          <div className="relative group" onMouseEnter={() => setServicesDropdownOpen(true)} onMouseLeave={() => setServicesDropdownOpen(false)}>
            <button 
              onClick={() => setActiveTab('travel-services')}
              className="flex items-center gap-1 hover:text-[#EC087B] transition py-1.5"
            >
              Our Services ▾
            </button>
            {servicesDropdownOpen && (
              <div className="absolute top-full left-0 w-64 bg-white shadow-xl rounded-xl p-2 border border-slate-100 py-2 z-50">
                <button 
                  onClick={() => { setActiveTab('travel-services'); setServicesDropdownOpen(false); }}
                  className="w-full text-left px-3 py-2 rounded-lg hover:bg-[#F5F9FF] text-slate-700 hover:text-[#082D69] text-xs font-semibold"
                >
                  Travel Services (Visa, Flights, Cruises)
                </button>
                <button 
                  onClick={() => { setActiveTab('accommodation'); setServicesDropdownOpen(false); }}
                  className="w-full text-left px-3 py-2 rounded-lg hover:bg-[#F5F9FF] text-slate-700 hover:text-[#082D69] text-xs font-semibold"
                >
                  Airbnb & Calgary Stays
                </button>
                <button 
                  onClick={() => { setActiveTab('wellness-support'); setServicesDropdownOpen(false); }}
                  className="w-full text-left px-3 py-2 rounded-lg hover:bg-[#F5F9FF] text-slate-700 hover:text-[#082D69] text-xs font-semibold"
                >
                  Wellness & Social Support
                </button>
              </div>
            )}
          </div>

          <button 
            onClick={() => setActiveTab('about')}
            className={`hover:text-[#EC087B] transition py-1.5 ${activeTab === 'about' ? 'text-[#EC087B]' : ''}`}
          >
            About Us
          </button>
          <button 
            onClick={() => setActiveTab('consultation')}
            className={`hover:text-[#EC087B] transition py-1.5 ${activeTab === 'consultation' ? 'text-[#EC087B]' : ''}`}
          >
            Consultation
          </button>
          <button 
            onClick={() => setActiveTab('accommodation')}
            className={`hover:text-[#EC087B] transition py-1.5 ${activeTab === 'accommodation' ? 'text-[#EC087B]' : ''}`}
          >
            Bookings
          </button>
          <button 
            onClick={() => setActiveTab('wellness-support')}
            className={`hover:text-[#EC087B] transition py-1.5 ${activeTab === 'wellness-support' ? 'text-[#EC087B]' : ''}`}
          >
            Wellness
          </button>
          <button 
            onClick={() => setActiveTab('contact')}
            className={`hover:text-[#EC087B] transition py-1.5 ${activeTab === 'contact' ? 'text-[#EC087B]' : ''}`}
          >
            Contact
          </button>
        </nav>

        {/* Right CTA Button matching reference */}
        <div className="flex items-center gap-3">
          <button
            onClick={openConsultation}
            className="bg-[#EC087B] hover:bg-[#d0066c] text-white font-bold px-5 py-2.5 rounded-full shadow-lg transition flex items-center gap-2 text-xs sm:text-sm"
          >
            <Calendar className="w-4 h-4" /> Book Consultation
          </button>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-[#082D69] hover:bg-slate-100 rounded-lg transition"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-t border-slate-100 px-6 py-6 space-y-4 shadow-2xl animate-fadeIn">
          <button onClick={() => { setActiveTab('home'); setMobileMenuOpen(false); }} className="block w-full text-left py-2 font-bold text-slate-800">Home</button>
          <button onClick={() => { setActiveTab('travel-services'); setMobileMenuOpen(false); }} className="block w-full text-left py-2 font-bold text-slate-800">Travel Services</button>
          <button onClick={() => { setActiveTab('accommodation'); setMobileMenuOpen(false); }} className="block w-full text-left py-2 font-bold text-slate-800">Bookings & Stays</button>
          <button onClick={() => { setActiveTab('wellness-support'); setMobileMenuOpen(false); }} className="block w-full text-left py-2 font-bold text-slate-800">Wellness & Social Support</button>
          <button onClick={() => { setActiveTab('about'); setMobileMenuOpen(false); }} className="block w-full text-left py-2 font-bold text-slate-800">About Us</button>
          <button onClick={() => { setActiveTab('consultation'); setMobileMenuOpen(false); }} className="block w-full text-left py-2 font-bold text-slate-800">Consultation</button>
          <button onClick={() => { setActiveTab('contact'); setMobileMenuOpen(false); }} className="block w-full text-left py-2 font-bold text-slate-800">Contact</button>
          <button onClick={() => { setActiveTab('admin-login'); setMobileMenuOpen(false); }} className="block w-full text-left py-2 text-xs text-slate-400">Admin Portal</button>
        </div>
      )}
    </header>
  );
};
