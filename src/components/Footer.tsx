import React from 'react';
import { Mail, Phone, MapPin, Facebook, Instagram, Youtube, Linkedin, Sparkles, Shield } from 'lucide-react';
import { Settings } from '../types';

interface FooterProps {
  settings: Settings | null;
  setActiveTab: (tab: string) => void;
  openConsultation: () => void;
}

export const Footer: React.FC<FooterProps> = ({ settings, setActiveTab, openConsultation }) => {
  const currentSettings = settings || {
    businessName: "Funmiforever Travels and Wellness",
    tagline: "Explore • Experience • Create Memories",
    location: "Calgary, Alberta, Canada",
    email: "info@funmiforevertravels.com",
    phone: "+1 (403) 555-0199",
    facebookUrl: "https://facebook.com",
    instagramUrl: "https://www.instagram.com/funmiforever?cnvx=MWhsaXNtMTIxYmY3ZQ%3D%3D&utm_source=qr",
    youtubeUrl: "https://youtube.com/@funmiforever?si=IzfLvVm8FIYaRONW",
    linkedinUrl: "https://linkedin.com",
  };

  return (
    <footer className="bg-[#082D69] text-white pt-16 pb-24 md:pb-16 border-t-4 border-[#EC087B]">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        {/* Brand Column */}
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <img 
              src="/assets/aistudio/image_c6052cda.png" 
              alt="Logo" 
              className="w-12 h-12 object-contain rounded-full bg-white p-1"
            />
            <div>
              <h3 className="font-black text-lg tracking-tight text-white">FUNMIFOREVER</h3>
              <p className="text-[10px] text-[#EC087B] font-bold tracking-widest uppercase">Travels and Wellness</p>
            </div>
          </div>
          <p className="text-xs text-slate-300 leading-relaxed">
            "We put our customers' interests first. Meeting their needs in a special way. Comfort travels and affordability is key."
          </p>
          <div className="flex items-center gap-3 pt-2">
            <a href={currentSettings.facebookUrl} target="_blank" rel="noopener noreferrer" className="w-8 h-8 rounded-full bg-white/10 hover:bg-[#EC087B] flex items-center justify-center transition">
              <Facebook className="w-4 h-4" />
            </a>
            <a href={currentSettings.instagramUrl} target="_blank" rel="noopener noreferrer" className="w-8 h-8 rounded-full bg-white/10 hover:bg-[#EC087B] flex items-center justify-center transition">
              <Instagram className="w-4 h-4" />
            </a>
            <a href={currentSettings.youtubeUrl} target="_blank" rel="noopener noreferrer" className="w-8 h-8 rounded-full bg-white/10 hover:bg-[#EC087B] flex items-center justify-center transition">
              <Youtube className="w-4 h-4" />
            </a>
            <a href={currentSettings.linkedinUrl} target="_blank" rel="noopener noreferrer" className="w-8 h-8 rounded-full bg-white/10 hover:bg-[#EC087B] flex items-center justify-center transition">
              <Linkedin className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div className="space-y-4">
          <h4 className="font-bold text-sm tracking-wider uppercase text-[#F7C52B] border-b border-white/10 pb-2">
            Quick Links
          </h4>
          <ul className="space-y-2 text-xs text-slate-300 font-medium">
            <li>
              <button onClick={() => setActiveTab('home')} className="hover:text-[#EC087B] transition">Home</button>
            </li>
            <li>
              <button onClick={() => setActiveTab('travel-services')} className="hover:text-[#EC087B] transition">Travel Services & Visa</button>
            </li>
            <li>
              <button onClick={() => setActiveTab('accommodation')} className="hover:text-[#EC087B] transition">Airbnb & Calgary Stays</button>
            </li>
            <li>
              <button onClick={() => setActiveTab('wellness-support')} className="hover:text-[#EC087B] transition">Wellness & Social Support</button>
            </li>
            <li>
              <button onClick={() => setActiveTab('about')} className="hover:text-[#EC087B] transition">About Us</button>
            </li>
            <li>
              <button onClick={() => setActiveTab('consultation')} className="hover:text-[#EC087B] transition">Book Consultation</button>
            </li>
          </ul>
        </div>

        {/* Services & Support & Admin */}
        <div className="space-y-4">
          <h4 className="font-bold text-sm tracking-wider uppercase text-[#F7C52B] border-b border-white/10 pb-2">
            Customer & Admin
          </h4>
          <ul className="space-y-2 text-xs text-slate-300 font-medium">
            <li>
              <button onClick={() => setActiveTab('faq')} className="hover:text-[#EC087B] transition">Frequently Asked Questions</button>
            </li>
            <li>
              <button onClick={() => setActiveTab('inspiration')} className="hover:text-[#EC087B] transition">Travel Inspiration & Guides</button>
            </li>
            <li>
              <button onClick={() => setActiveTab('policies')} className="hover:text-[#EC087B] transition">Privacy & Terms Policy</button>
            </li>
            <li>
              <button onClick={() => setActiveTab('contact')} className="hover:text-[#EC087B] transition">Contact Support</button>
            </li>
            <li>
              <button onClick={openConsultation} className="text-[#F7C52B] hover:underline font-semibold">Calendly 30-Min Booking →</button>
            </li>
            <li className="pt-2">
              <button 
                onClick={() => setActiveTab('admin-login')} 
                className="bg-[#EC087B]/20 hover:bg-[#EC087B] text-[#F7C52B] hover:text-white px-3 py-1.5 rounded-lg text-xs font-bold transition flex items-center gap-1.5 w-max border border-[#EC087B]/40"
              >
                <Shield className="w-3.5 h-3.5" /> Admin Portal Dashboard
              </button>
            </li>
          </ul>
        </div>

        {/* Contact Information */}
        <div className="space-y-4">
          <h4 className="font-bold text-sm tracking-wider uppercase text-[#F7C52B] border-b border-white/10 pb-2">
            Get in Touch
          </h4>
          <ul className="space-y-3 text-xs text-slate-300">
            <li className="flex items-start gap-2.5 min-w-0">
              <MapPin className="w-4 h-4 text-[#19A9E8] shrink-0 mt-0.5" />
              <span className="break-words">{currentSettings.location}</span>
            </li>
            <li className="flex items-center gap-2.5 min-w-0">
              <Mail className="w-4 h-4 text-[#19A9E8] shrink-0" />
              <a href={`mailto:${currentSettings.email}`} className="hover:underline break-all">{currentSettings.email}</a>
            </li>
            <li className="flex items-center gap-2.5 min-w-0">
              <Phone className="w-4 h-4 text-[#19A9E8] shrink-0" />
              <a href={`tel:${currentSettings.phone}`} className="hover:underline">{currentSettings.phone}</a>
            </li>
          </ul>
          <div className="pt-2">
            <button
              onClick={openConsultation}
              className="w-full bg-[#EC087B] hover:bg-[#d0066c] text-white font-bold py-2 px-4 rounded-xl text-xs transition shadow-md"
            >
              Book 30-Min Consultation
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center text-xs text-slate-400 gap-4">
        <p>© {new Date().getFullYear()} Funmiforever Travels and Wellness. All rights reserved.</p>
        <p className="flex items-center gap-1">
          Explore • Experience • Create Memories <Sparkles className="w-3.5 h-3.5 text-[#F7C52B]" />
        </p>
      </div>
    </footer>
  );
};
