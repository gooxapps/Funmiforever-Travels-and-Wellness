import React from 'react';
import { Calendar, Sparkles, ExternalLink, Phone, Mail } from 'lucide-react';
import { Settings } from '../types';

interface ConsultationProps {
  settings: Settings | null;
}

export const Consultation: React.FC<ConsultationProps> = ({ settings }) => {
  const calendlyUrl = settings?.calendlyUrl || "https://calendly.com/funmiforever2004/30min?back=1";

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 space-y-12">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <span className="bg-pink-50 text-[#EC087B] text-xs font-black px-4 py-1.5 rounded-full uppercase tracking-widest border border-pink-100">
          30-Minute Expert Session
        </span>
        <h1 className="text-3xl sm:text-5xl font-black text-[#082D69] tracking-tight">
          Book Your Consultation
        </h1>
        <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
          Schedule a dedicated 30-minute consultation with Funmiforever Travels and Wellness to discuss your travel plans, visa guidance, Calgary accommodation, or wellness support.
        </p>
      </div>

      {/* Booking Card & Embed */}
      <div className="bg-white rounded-3xl p-8 sm:p-12 shadow-xl border border-slate-100 max-w-4xl mx-auto space-y-8 text-center">
        <div className="space-y-3">
          <div className="w-16 h-16 bg-[#082D69] text-white rounded-2xl flex items-center justify-center mx-auto shadow-lg">
            <Calendar className="w-8 h-8 text-[#F7C52B]" />
          </div>
          <h2 className="text-2xl font-black text-[#082D69]">Select Your Preferred Time</h2>
          <p className="text-xs text-slate-600 max-w-md mx-auto">
            Choose an available date and time using our official Calendly scheduling system below.
          </p>
        </div>

        <div className="pt-2">
          <a
            href={calendlyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#EC087B] hover:bg-[#d0066c] text-white font-bold px-8 py-4 rounded-full shadow-xl transition inline-flex items-center gap-2 text-sm"
          >
            Open Calendly Booking Calendar <ExternalLink className="w-4 h-4" />
          </a>
        </div>

        <div className="pt-6 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-2 gap-4 text-left">
          <div className="bg-[#F5F9FF] p-4 rounded-2xl flex items-center gap-3 min-w-0">
            <Mail className="w-5 h-5 text-[#19A9E8] shrink-0" />
            <div className="min-w-0">
              <p className="text-[10px] text-slate-500 font-bold uppercase">Email Enquiries</p>
              <p className="text-xs font-bold text-[#082D69] break-all">{settings?.email || "info@funmiforevertravels.com"}</p>
            </div>
          </div>
          <div className="bg-[#F5F9FF] p-4 rounded-2xl flex items-center gap-3">
            <Phone className="w-5 h-5 text-[#079C9C] shrink-0" />
            <div>
              <p className="text-[10px] text-slate-500 font-bold uppercase">Direct Phone Support</p>
              <p className="text-xs font-bold text-[#082D69]">{settings?.phone || "+1 (403) 555-0199"}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
