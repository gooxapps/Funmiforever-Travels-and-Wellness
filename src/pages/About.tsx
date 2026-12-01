import React from 'react';
import { Sparkles, Calendar, CheckCircle2, Award, Users, Heart } from 'lucide-react';
import { Settings } from '../types';

interface AboutProps {
  settings: Settings | null;
  openConsultation: () => void;
}

export const About: React.FC<AboutProps> = ({ settings, openConsultation }) => {
  const currentSettings = settings || {
    location: "Calgary, Alberta, Canada",
    email: "info@funmiforevertravels.com"
  };

  const aboutTitle = settings?.aboutTitle || "About Funmiforever Travels and Wellness";
  const aboutSubtitle = settings?.aboutSubtitle || `Based in ${currentSettings.location}, we are dedicated to making travel comfortable, affordable, convenient, and truly memorable.`;
  const aboutPromise = settings?.aboutPromise || "We put our customers' interests first. Meeting their needs in a special way. Comfort travels and affordability is key.";
  const aboutMission = settings?.aboutMission || "Funmiforever Travels and Wellness was established with a clear mission: to remove the stress and complexity from travel planning, short-term accommodation hunting, and lifestyle transitions. Whether you are flying across the globe, booking a family vacation, settling into Calgary, or seeking meaningful social connections, we stand by your side.";
  const aboutPillarsText = settings?.aboutPillarsText || "Designed to support every facet of your journey and lifestyle.";

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 space-y-16">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <span className="bg-pink-50 text-[#EC087B] text-xs font-black px-4 py-1.5 rounded-full uppercase tracking-widest border border-pink-100">
          Explore • Experience • Create Memories
        </span>
        <h1 className="text-3xl sm:text-5xl font-black text-[#082D69] tracking-tight">
          {aboutTitle}
        </h1>
        <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
          {aboutSubtitle}
        </p>
      </div>

      {/* Main Story Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center bg-white rounded-3xl p-8 sm:p-12 shadow-xl border border-slate-100">
        <div className="lg:col-span-6 space-y-6">
          <h2 className="text-2xl sm:text-3xl font-black text-[#082D69]">
            Our Core Brand Promise
          </h2>
          <blockquote className="border-l-4 border-[#EC087B] pl-4 italic text-sm text-slate-700 font-medium">
            "{aboutPromise}"
          </blockquote>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed whitespace-pre-line">
            {aboutMission}
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <div className="flex items-center gap-2.5 text-xs font-bold text-[#082D69]">
              <CheckCircle2 className="w-4 h-4 text-[#EC087B]" /> Personalized Service
            </div>
            <div className="flex items-center gap-2.5 text-xs font-bold text-[#082D69]">
              <CheckCircle2 className="w-4 h-4 text-[#079C9C]" /> Affordable Solutions
            </div>
            <div className="flex items-center gap-2.5 text-xs font-bold text-[#082D69]">
              <CheckCircle2 className="w-4 h-4 text-[#19A9E8]" /> Calgary Stays & Concierge
            </div>
            <div className="flex items-center gap-2.5 text-xs font-bold text-[#082D69]">
              <CheckCircle2 className="w-4 h-4 text-[#F7C52B]" /> Social Support & Guidance
            </div>
          </div>
        </div>

        <div className="lg:col-span-6 relative">
          <div className="aspect-video rounded-3xl overflow-hidden shadow-2xl border-4 border-slate-100">
            <img 
              src="https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=1000&q=80" 
              alt="Travel adventure" 
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>

      {/* Three Pillar Areas */}
      <div className="space-y-8">
        <div className="text-center max-w-xl mx-auto space-y-2">
          <h3 className="text-2xl font-black text-[#082D69]">Our Three Connected Service Areas</h3>
          <p className="text-xs text-slate-600">{aboutPillarsText}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white p-8 rounded-2xl shadow-lg border border-slate-100 space-y-4">
            <div className="w-12 h-12 bg-[#082D69] text-white rounded-xl flex items-center justify-center font-bold">1</div>
            <h4 className="font-bold text-lg text-[#082D69]">Travel Services</h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              Visa processing guidance, flight bookings, cruises, group travel, hotel reservations, and custom-tailored itineraries designed around your preferences.
            </p>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-lg border border-slate-100 space-y-4">
            <div className="w-12 h-12 bg-[#EC087B] text-white rounded-xl flex items-center justify-center font-bold">2</div>
            <h4 className="font-bold text-lg text-[#082D69]">Accommodation & Concierge</h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              Short-term rental assistance, Airbnb stays in Calgary, visitor orientation, check-in planning, and local arrival concierge support.
            </p>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-lg border border-slate-100 space-y-4">
            <div className="w-12 h-12 bg-[#079C9C] text-white rounded-xl flex items-center justify-center font-bold">3</div>
            <h4 className="font-bold text-lg text-[#082D69]">Wellness & Social Support</h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              Lifestyle guidance, networking opportunities, social connections, and community support to help newcomers and travellers thrive.
            </p>
          </div>
        </div>
      </div>

      {/* Consultation Banner */}
      <div className="bg-gradient-to-r from-[#082D69] to-[#19A9E8] rounded-3xl p-10 text-white shadow-xl text-center max-w-3xl mx-auto space-y-4">
        <h3 className="text-2xl font-black">Let's Explore the World Together!</h3>
        <p className="text-xs text-slate-200">
          Book a 30-minute consultation with our friendly experts and start planning your next journey.
        </p>
        <button
          onClick={openConsultation}
          className="bg-[#EC087B] hover:bg-[#d0066c] text-white font-bold px-8 py-3.5 rounded-full shadow-lg transition text-xs inline-flex items-center gap-2"
        >
          <Calendar className="w-4 h-4" /> Book Consultation Now
        </button>
      </div>
    </div>
  );
};
