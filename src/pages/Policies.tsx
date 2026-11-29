import React from 'react';
import { Shield, FileText, CheckCircle2 } from 'lucide-react';

export const Policies: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12 space-y-12">
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto space-y-4">
        <span className="bg-blue-50 text-[#082D69] text-xs font-black px-4 py-1.5 rounded-full uppercase tracking-widest border border-blue-100">
          Transparency & Legal
        </span>
        <h1 className="text-3xl sm:text-4xl font-black text-[#082D69] tracking-tight">
          Policies & Terms
        </h1>
        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
          Review our privacy practices, terms of service, and booking guidelines.
        </p>
      </div>

      <div className="bg-white rounded-3xl p-8 sm:p-12 shadow-xl border border-slate-100 space-y-8">
        <section className="space-y-3">
          <h2 className="text-xl font-bold text-[#082D69] flex items-center gap-2 border-b border-slate-100 pb-2">
            <Shield className="w-5 h-5 text-[#EC087B]" /> 1. Privacy Policy
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            Funmiforever Travels and Wellness respects your privacy. Any personal information submitted through our enquiry forms, consultation requests, or contact channels is securely stored and used strictly for providing personalized travel planning, accommodation assistance, and wellness support. We never sell or share your data with unauthorized third parties.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-[#082D69] flex items-center gap-2 border-b border-slate-100 pb-2">
            <FileText className="w-5 h-5 text-[#19A9E8]" /> 2. Terms and Conditions
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            By booking consultations or submitting enquiries with Funmiforever Travels and Wellness, you agree to provide accurate information. Our core brand promise is to prioritize your interests with comfort and affordability. Service scopes, itineraries, and booking confirmations are finalized directly with our team during consultations.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-[#082D69] flex items-center gap-2 border-b border-slate-100 pb-2">
            <CheckCircle2 className="w-5 h-5 text-[#079C9C]" /> 3. Visa & Booking Disclaimer
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            Funmiforever provides expert guidance, documentation review, and application preparation assistance for visa applicants. Final visa approval decisions, fees, and processing times are determined solely by the respective government embassies and immigration authorities. External flight booking links direct customers to partner portals.
          </p>
        </section>
      </div>
    </div>
  );
};
