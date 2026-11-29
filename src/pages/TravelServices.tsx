import React from 'react';
import { Plane, FileText, Ship, Users, Building, Compass, Calendar, ArrowRight, ExternalLink, CheckCircle } from 'lucide-react';
import { ServiceItem, Settings } from '../types';

interface TravelServicesProps {
  services: ServiceItem[];
  settings: Settings | null;
  openConsultation: () => void;
  openEnquiryModal: (serviceName?: string) => void;
}

export const TravelServices: React.FC<TravelServicesProps> = ({
  services,
  settings,
  openConsultation,
  openEnquiryModal
}) => {
  const travelServices = services.filter(s => s.category === 'travel');
  const flightUrl = settings?.flightBookingUrl;

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 space-y-12">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <span className="bg-blue-50 text-[#082D69] text-xs font-black px-4 py-1.5 rounded-full uppercase tracking-widest border border-blue-100">
          Primary Business Focus
        </span>
        <h1 className="text-3xl sm:text-5xl font-black text-[#082D69] tracking-tight">
          Professional Travel Services
        </h1>
        <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
          We customize travel bookings to suit your needs — with comfort, affordability, and care. From visa guidance to luxury cruises and flight reservations.
        </p>
      </div>

      {/* Flight Booking Banner if configured */}
      <div className="bg-gradient-to-r from-[#082D69] to-[#19A9E8] rounded-3xl p-8 text-white shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-2 text-center md:text-left">
          <h3 className="text-xl font-bold flex items-center justify-center md:justify-start gap-2">
            <Plane className="w-5 h-5 text-[#F7C52B]" /> Looking to Book Flights Online?
          </h3>
          <p className="text-xs text-slate-200">
            {flightUrl ? "Access our partner external flight booking platform directly." : "Book personalized flight consultations or access our external flight booking partner portal."}
          </p>
        </div>
        {flightUrl ? (
          <a
            href={flightUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#EC087B] hover:bg-[#d0066c] text-white font-bold px-6 py-3 rounded-xl text-xs shadow transition flex items-center gap-2 shrink-0"
          >
            Open Flight Portal <ExternalLink className="w-4 h-4" />
          </a>
        ) : (
          <button
            onClick={() => openEnquiryModal('Flight Bookings')}
            className="bg-[#EC087B] hover:bg-[#d0066c] text-white font-bold px-6 py-3 rounded-xl text-xs shadow transition flex items-center gap-2 shrink-0"
          >
            Request Flight Assistance <ArrowRight className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Services Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {travelServices.map((service) => (
          <div key={service.id} className="bg-white rounded-2xl overflow-hidden shadow-lg border border-slate-100 flex flex-col justify-between group hover:shadow-2xl transition">
            <div>
              <div className="relative aspect-video overflow-hidden">
                <img src={service.image} alt={service.title} className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
                <div className="absolute top-3 right-3 bg-[#082D69] text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider shadow">
                  Travel Service
                </div>
              </div>
              <div className="p-6 space-y-3">
                <h3 className="text-lg font-bold text-[#082D69]">{service.title}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{service.fullDescription || service.shortDescription}</p>
              </div>
            </div>

            <div className="p-6 pt-0 flex items-center gap-3">
              <button
                onClick={() => openEnquiryModal(service.title)}
                className="flex-1 bg-[#082D69] hover:bg-[#06214d] text-white font-bold py-2.5 px-4 rounded-xl text-xs transition flex items-center justify-center gap-1.5 shadow"
              >
                Enquire Now <ArrowRight className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={openConsultation}
                className="bg-pink-50 hover:bg-pink-100 text-[#EC087B] font-bold p-2.5 rounded-xl transition"
                title="Book Consultation"
              >
                <Calendar className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Visa Important Notice */}
      <div className="bg-[#F5F9FF] rounded-3xl p-8 border border-blue-100 space-y-4">
        <h4 className="font-bold text-base text-[#082D69] flex items-center gap-2">
          <CheckCircle className="w-5 h-5 text-[#079C9C]" /> Important Notice Regarding Visa Assistance
        </h4>
        <p className="text-xs text-slate-600 leading-relaxed">
          Funmiforever Travels and Wellness provides guidance, documentation checklists, and application support. Please note that final visa decisions, approval timelines, and visa fees are determined solely by the relevant government embassies and immigration authorities. We do not guarantee visa approvals or official immigration representation.
        </p>
      </div>

      {/* Consultation Banner */}
      <div className="text-center bg-white rounded-3xl p-10 shadow-xl border border-slate-100 max-w-2xl mx-auto space-y-4">
        <h3 className="text-2xl font-black text-[#082D69]">Ready to Start Your Travel Planning?</h3>
        <p className="text-xs text-slate-600">
          Schedule a 30-minute consultation with our expert team to discuss your destination, budget, and travel preferences.
        </p>
        <button
          onClick={openConsultation}
          className="bg-[#EC087B] hover:bg-[#d0066c] text-white font-bold px-8 py-3.5 rounded-full shadow-lg transition text-xs inline-flex items-center gap-2"
        >
          <Calendar className="w-4 h-4" /> Book 30-Min Consultation Now
        </button>
      </div>
    </div>
  );
};
