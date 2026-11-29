import React from 'react';
import { HeartHandshake, Users, Sparkles, Compass, Calendar, ArrowRight, ShieldCheck } from 'lucide-react';

interface WellnessSupportProps {
  openConsultation: () => void;
  openEnquiryModal: (serviceName?: string) => void;
}

export const WellnessSupport: React.FC<WellnessSupportProps> = ({ openConsultation, openEnquiryModal }) => {
  return (
    <div className="max-w-7xl mx-auto px-4 py-12 space-y-12">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <span className="bg-teal-50 text-[#079C9C] text-xs font-black px-4 py-1.5 rounded-full uppercase tracking-widest border border-teal-100">
          Lifestyle & Community
        </span>
        <h1 className="text-3xl sm:text-5xl font-black text-[#082D69] tracking-tight">
          Live Well. Connect Better. Experience More.
        </h1>
        <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
          Beyond travel, Funmiforever Travels and Wellness supports meaningful connections, lifestyle guidance, and opportunities to connect with like-minded people.
        </p>
      </div>

      {/* Hero Card */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-white rounded-3xl p-8 sm:p-12 shadow-xl border border-slate-100">
        <div className="lg:col-span-6 space-y-6">
          <div className="inline-flex items-center gap-2 text-xs font-bold text-[#19A9E8]">
            <Sparkles className="w-4 h-4" /> Meaningful Connections & Mentorship
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-[#082D69]">
            Social Support & Lifestyle Guidance
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            Transitioning to a new city, expanding your professional and social circles, or seeking lifestyle balance can be challenging. We provide supportive guidance, networking opportunities, and social connections to help you thrive in Calgary and beyond.
          </p>
          <div className="flex flex-wrap gap-4 pt-2">
            <button
              onClick={() => openEnquiryModal('Wellness & Social Support')}
              className="bg-[#079C9C] hover:bg-[#067c7c] text-white font-bold px-6 py-3 rounded-xl text-xs shadow transition flex items-center gap-2"
            >
              Enquire About Support <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={openConsultation}
              className="bg-[#EC087B] hover:bg-[#d0066c] text-white font-bold px-6 py-3 rounded-xl text-xs shadow transition flex items-center gap-2"
            >
              <Calendar className="w-4 h-4" /> Book Wellness Consultation
            </button>
          </div>
        </div>

        <div className="lg:col-span-6 aspect-video rounded-2xl overflow-hidden shadow-lg">
          <img 
            src="https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?auto=format&fit=crop&w=1000&q=80" 
            alt="Wellness and social support" 
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      {/* 4 Pillars of Support */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-2xl shadow-md border border-slate-100 space-y-3">
          <div className="w-10 h-10 bg-[#082D69]/10 text-[#082D69] rounded-xl flex items-center justify-center">
            <Compass className="w-5 h-5" />
          </div>
          <h3 className="font-bold text-base text-[#082D69]">Lifestyle Guidance</h3>
          <p className="text-xs text-slate-600 leading-relaxed">Personalized mentorship and guidance on exploring enjoyable experiences and maintaining balanced living.</p>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-md border border-slate-100 space-y-3">
          <div className="w-10 h-10 bg-[#EC087B]/10 text-[#EC087B] rounded-xl flex items-center justify-center">
            <Users className="w-5 h-5" />
          </div>
          <h3 className="font-bold text-base text-[#082D69]">Networking Support</h3>
          <p className="text-xs text-slate-600 leading-relaxed">Discover opportunities to connect with professionals, expand your network, and build career or business bridges.</p>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-md border border-slate-100 space-y-3">
          <div className="w-10 h-10 bg-[#19A9E8]/10 text-[#19A9E8] rounded-xl flex items-center justify-center">
            <HeartHandshake className="w-5 h-5" />
          </div>
          <h3 className="font-bold text-base text-[#082D69]">Social Connections</h3>
          <p className="text-xs text-slate-600 leading-relaxed">Support for newcomers and individuals wanting to meet like-minded people and build meaningful local friendships.</p>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-md border border-slate-100 space-y-3">
          <div className="w-10 h-10 bg-[#079C9C]/10 text-[#079C9C] rounded-xl flex items-center justify-center">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <h3 className="font-bold text-base text-[#082D69]">Travel & Lifestyle Advice</h3>
          <p className="text-xs text-slate-600 leading-relaxed">Professional advice on exploring destinations, enjoying leisure experiences, and making informed lifestyle choices.</p>
        </div>
      </div>

      {/* Note on Medical Disclaimer */}
      <div className="bg-[#F5F9FF] rounded-3xl p-8 border border-blue-100 text-center max-w-3xl mx-auto space-y-3">
        <h4 className="font-bold text-sm text-[#082D69]">Professional Scope Notice</h4>
        <p className="text-xs text-slate-600 leading-relaxed">
          Funmiforever Travels and Wellness provides lifestyle guidance, social support, networking, and travel-related advice. We do not provide clinical mental health treatment, psychological counselling, or medical healthcare services.
        </p>
      </div>
    </div>
  );
};
