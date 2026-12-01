import React, { useState } from 'react';
import { Mail, MapPin, Facebook, Instagram, Youtube, Linkedin, Menu, X, Calendar } from 'lucide-react';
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
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesDropdownOpen, setServicesDropdownOpen] = useState(false);

  const currentSettings = settings || {
    location: "Calgary, Canada",
    email: "info@funmiforevertravels.com",
    facebookUrl: "https://facebook.com",
    instagramUrl: "https://www.instagram.com/funmiforever?cnvx=MWhsaXNtMTIxYmY3ZQ%3D%3D&utm_source=qr",
    youtubeUrl: "https://youtube.com/@funmiforever?si=IzfLvVm8FIYaRONW",
    linkedinUrl: "https://linkedin.com",
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-white shadow-sm">
      {/* 1. Slim Navy Top Info Bar (Responsive for Mobile + Desktop) */}
      <div className="bg-[#082D69] text-white text-[11px] py-2 px-3 sm:px-4 font-medium tracking-wide">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-2">
          {/* Top Mobile Row / Desktop Left Tagline */}
          <div className="w-full md:w-auto flex items-center justify-between md:justify-start gap-2">
            <div className="flex items-center gap-1.5 min-w-0">
              <span className="text-white text-xs shrink-0">✈</span>
              <span className="font-semibold text-slate-100 truncate">Explore • Experience • Create Memories</span>
            </div>

            {/* Mobile-only cleanly aligned Social Icons on top-right */}
            <div className="flex md:hidden items-center gap-1.5 shrink-0">
              <a href={currentSettings.facebookUrl} target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="w-6 h-6 rounded-full bg-[#1877F2] flex items-center justify-center text-white hover:opacity-90 transition shadow-sm">
                <Facebook className="w-3 h-3 fill-white" />
              </a>
              <a href={currentSettings.instagramUrl} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="w-6 h-6 rounded-full bg-[#19A9E8] flex items-center justify-center text-white hover:opacity-90 transition shadow-sm">
                <Instagram className="w-3 h-3" />
              </a>
              <a href={currentSettings.youtubeUrl} target="_blank" rel="noopener noreferrer" aria-label="YouTube" className="w-6 h-6 rounded-full bg-[#FF0000] flex items-center justify-center text-white hover:opacity-90 transition shadow-sm">
                <Youtube className="w-3 h-3 fill-white" />
              </a>
              <a href={currentSettings.linkedinUrl} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="w-6 h-6 rounded-full bg-[#0A66C2] flex items-center justify-center text-white hover:opacity-90 transition shadow-sm">
                <Linkedin className="w-3 h-3 fill-white" />
              </a>
            </div>
          </div>

          {/* Contact Info + Desktop Social Icons */}
          <div className="w-full md:w-auto flex flex-wrap items-center justify-center md:justify-end gap-x-3 gap-y-1 text-slate-200">
            <span className="flex items-center gap-1 min-w-0">
              <MapPin className="w-3.5 h-3.5 text-[#19A9E8] shrink-0" />
              <span className="truncate">{currentSettings.location}</span>
            </span>
            <span className="text-slate-400 hidden sm:inline">|</span>
            <a href={`mailto:${currentSettings.email}`} className="flex items-center gap-1 hover:text-white transition min-w-0">
              <Mail className="w-3.5 h-3.5 text-[#19A9E8] shrink-0" />
              <span className="truncate">{currentSettings.email}</span>
            </a>
            
            {/* Desktop Social Icons */}
            <div className="hidden md:flex items-center gap-2 pl-2 shrink-0">
              <a href={currentSettings.facebookUrl} target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="w-6 h-6 rounded-full bg-[#1877F2] flex items-center justify-center text-white hover:opacity-90 transition shadow-sm">
                <Facebook className="w-3.5 h-3.5 fill-white" />
              </a>
              <a href={currentSettings.instagramUrl} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="w-6 h-6 rounded-full bg-[#19A9E8] flex items-center justify-center text-white hover:opacity-90 transition shadow-sm">
                <Instagram className="w-3.5 h-3.5" />
              </a>
              <a href={currentSettings.youtubeUrl} target="_blank" rel="noopener noreferrer" aria-label="YouTube" className="w-6 h-6 rounded-full bg-[#FF0000] flex items-center justify-center text-white hover:opacity-90 transition shadow-sm">
                <Youtube className="w-3.5 h-3.5 fill-white" />
              </a>
              <a href={currentSettings.linkedinUrl} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="w-6 h-6 rounded-full bg-[#0A66C2] flex items-center justify-center text-white hover:opacity-90 transition shadow-sm">
                <Linkedin className="w-3.5 h-3.5 fill-white" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* 2. Main White Navigation Header */}
      <div className="max-w-7xl mx-auto px-3 sm:px-4 py-2.5 flex items-center justify-between gap-2">
        {/* Full Brand Logo Lockup */}
        <div 
          onClick={() => setActiveTab('home')} 
          className="flex items-center gap-2.5 sm:gap-3 cursor-pointer group min-w-0 flex-1 lg:flex-initial"
        >
          <img 
            src="/assets/aistudio/image_c6052cda.png" 
            alt="Funmiforever Logo" 
            className="w-10 h-10 sm:w-14 sm:h-14 object-contain rounded-full shadow-sm shrink-0"
          />
          <div className="min-w-0">
            <h1 className="text-base sm:text-2xl font-black text-[#082D69] tracking-tight leading-none truncate">
              FUNMIFOREVER
            </h1>
            <p className="text-[10px] sm:text-sm font-black text-[#EC087B] tracking-wider uppercase leading-tight mt-0.5 truncate">
              TRAVELS AND WELLNESS
            </p>
            <p className="hidden sm:block font-script text-xs sm:text-sm text-[#082D69] font-bold italic tracking-wide leading-none mt-0.5 truncate">
              Explore • Experience • Create Memories
            </p>
          </div>
        </div>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-5 xl:gap-6 font-bold text-sm text-slate-800">
          {/* Home Active Pill Button with black underline indicator */}
          <div className="relative flex flex-col items-center">
            <button 
              onClick={() => setActiveTab('home')}
              className={`px-5 py-1.5 rounded-full text-xs font-extrabold transition shadow-sm ${activeTab === 'home' ? 'bg-[#EC087B] text-white' : 'hover:text-[#EC087B]'}`}
            >
              Home
            </button>
            {activeTab === 'home' && (
              <div className="w-10 h-0.5 bg-slate-900 mt-1 rounded-full"></div>
            )}
          </div>

          {/* Our Services Dropdown */}
          <div className="relative group" onMouseEnter={() => setServicesDropdownOpen(true)} onMouseLeave={() => setServicesDropdownOpen(false)}>
            <button 
              onClick={() => setActiveTab('travel-services')}
              className={`flex items-center gap-1 hover:text-[#EC087B] transition text-xs font-extrabold whitespace-nowrap ${activeTab === 'travel-services' ? 'text-[#EC087B]' : 'text-slate-800'}`}
            >
              Our Services ▾
            </button>
            {servicesDropdownOpen && (
              <div className="absolute top-full left-0 w-64 bg-white shadow-2xl rounded-2xl p-2 border border-slate-100 py-2 z-50">
                <button 
                  onClick={() => { setActiveTab('travel-services'); setServicesDropdownOpen(false); }}
                  className="w-full text-left px-3.5 py-2.5 rounded-xl hover:bg-[#F5F9FF] text-slate-800 hover:text-[#082D69] text-xs font-bold"
                >
                  ✈ Travel Services (Visa, Flights, Cruises)
                </button>
                <button 
                  onClick={() => { setActiveTab('accommodation'); setServicesDropdownOpen(false); }}
                  className="w-full text-left px-3.5 py-2.5 rounded-xl hover:bg-[#F5F9FF] text-slate-800 hover:text-[#082D69] text-xs font-bold"
                >
                  🏠 Airbnb & Calgary Stays
                </button>
                <button 
                  onClick={() => { setActiveTab('wellness-support'); setServicesDropdownOpen(false); }}
                  className="w-full text-left px-3.5 py-2.5 rounded-xl hover:bg-[#F5F9FF] text-slate-800 hover:text-[#082D69] text-xs font-bold"
                >
                  👥 Social Support & Concierge
                </button>
              </div>
            )}
          </div>

          <button 
            onClick={() => setActiveTab('about')}
            className={`hover:text-[#EC087B] transition text-xs font-extrabold whitespace-nowrap ${activeTab === 'about' ? 'text-[#EC087B]' : 'text-slate-800'}`}
          >
            About Us
          </button>

          <button 
            onClick={() => setActiveTab('consultation')}
            className={`hover:text-[#EC087B] transition text-xs font-extrabold whitespace-nowrap ${activeTab === 'consultation' ? 'text-[#EC087B]' : 'text-slate-800'}`}
          >
            Consultation
          </button>

          <button 
            onClick={() => setActiveTab('accommodation')}
            className={`hover:text-[#EC087B] transition text-xs font-extrabold whitespace-nowrap ${activeTab === 'accommodation' ? 'text-[#EC087B]' : 'text-slate-800'}`}
          >
            Bookings
          </button>

          <button 
            onClick={() => setActiveTab('wellness-support')}
            className={`hover:text-[#EC087B] transition text-xs font-extrabold whitespace-nowrap ${activeTab === 'wellness-support' ? 'text-[#EC087B]' : 'text-slate-800'}`}
          >
            Wellness
          </button>

          <button 
            onClick={() => setActiveTab('contact')}
            className={`hover:text-[#EC087B] transition text-xs font-extrabold whitespace-nowrap ${activeTab === 'contact' ? 'text-[#EC087B]' : 'text-slate-800'}`}
          >
            Contact
          </button>
        </nav>

        {/* Right CTA Button (Desktop & Tablet only so it never crowds mobile header) */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={openConsultation}
            className="hidden md:flex bg-[#EC087B] hover:bg-[#d0066c] text-white font-extrabold px-5 py-2.5 rounded-full shadow-md transition items-center gap-2 text-xs tracking-wide transform hover:scale-105 whitespace-nowrap"
          >
            <Calendar className="w-4 h-4 shrink-0" /> Book Consultation
          </button>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-[#082D69] bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-xl transition shrink-0"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-t border-slate-100 px-5 py-5 space-y-2 shadow-2xl max-h-[80vh] overflow-y-auto">
          <button onClick={() => { setActiveTab('home'); setMobileMenuOpen(false); }} className={`block w-full text-left py-2.5 px-3 rounded-xl font-bold text-sm ${activeTab === 'home' ? 'bg-pink-50 text-[#EC087B]' : 'text-slate-800 hover:bg-slate-50'}`}>Home</button>
          <button onClick={() => { setActiveTab('travel-services'); setMobileMenuOpen(false); }} className={`block w-full text-left py-2.5 px-3 rounded-xl font-bold text-sm ${activeTab === 'travel-services' ? 'bg-pink-50 text-[#EC087B]' : 'text-slate-800 hover:bg-slate-50'}`}>Travel Services</button>
          <button onClick={() => { setActiveTab('accommodation'); setMobileMenuOpen(false); }} className={`block w-full text-left py-2.5 px-3 rounded-xl font-bold text-sm ${activeTab === 'accommodation' ? 'bg-pink-50 text-[#EC087B]' : 'text-slate-800 hover:bg-slate-50'}`}>Bookings & Stays</button>
          <button onClick={() => { setActiveTab('wellness-support'); setMobileMenuOpen(false); }} className={`block w-full text-left py-2.5 px-3 rounded-xl font-bold text-sm ${activeTab === 'wellness-support' ? 'bg-pink-50 text-[#EC087B]' : 'text-slate-800 hover:bg-slate-50'}`}>Wellness & Social Support</button>
          <button onClick={() => { setActiveTab('about'); setMobileMenuOpen(false); }} className={`block w-full text-left py-2.5 px-3 rounded-xl font-bold text-sm ${activeTab === 'about' ? 'bg-pink-50 text-[#EC087B]' : 'text-slate-800 hover:bg-slate-50'}`}>About Us</button>
          <button onClick={() => { setActiveTab('consultation'); setMobileMenuOpen(false); }} className={`block w-full text-left py-2.5 px-3 rounded-xl font-bold text-sm ${activeTab === 'consultation' ? 'bg-pink-50 text-[#EC087B]' : 'text-slate-800 hover:bg-slate-50'}`}>Consultation</button>
          <button onClick={() => { setActiveTab('contact'); setMobileMenuOpen(false); }} className={`block w-full text-left py-2.5 px-3 rounded-xl font-bold text-sm ${activeTab === 'contact' ? 'bg-pink-50 text-[#EC087B]' : 'text-slate-800 hover:bg-slate-50'}`}>Contact</button>
          <div className="pt-2 border-t border-slate-100">
            <button
              onClick={() => { openConsultation(); setMobileMenuOpen(false); }}
              className="w-full bg-[#EC087B] hover:bg-[#d0066c] text-white font-extrabold py-3 px-4 rounded-xl shadow-md flex items-center justify-center gap-2 text-xs"
            >
              <Calendar className="w-4 h-4" /> Book Consultation
            </button>
          </div>
          <button onClick={() => { setActiveTab('admin-login'); setMobileMenuOpen(false); }} className="block w-full text-left py-2 px-3 text-xs text-slate-400 font-semibold">Admin Portal</button>
        </div>
      )}
    </header>
  );
};
