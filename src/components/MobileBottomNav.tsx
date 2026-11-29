import React from 'react';
import { Home, Plane, Building, HeartHandshake, Calendar, User } from 'lucide-react';

interface MobileBottomNavProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  openConsultation: () => void;
}

export const MobileBottomNav: React.FC<MobileBottomNavProps> = ({
  activeTab,
  setActiveTab,
  openConsultation
}) => {
  return (
    <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-slate-200 shadow-2xl py-2 px-1 flex justify-around items-center">
      <button
        onClick={() => setActiveTab('home')}
        className={`flex flex-col items-center py-1 px-2 rounded-lg transition ${activeTab === 'home' ? 'text-[#EC087B] font-bold' : 'text-slate-600 hover:text-[#082D69]'}`}
      >
        <Home className="w-5 h-5 mb-0.5" />
        <span className="text-[10px]">Home</span>
      </button>

      <button
        onClick={() => setActiveTab('travel-services')}
        className={`flex flex-col items-center py-1 px-2 rounded-lg transition ${activeTab === 'travel-services' ? 'text-[#EC087B] font-bold' : 'text-slate-600 hover:text-[#082D69]'}`}
      >
        <Plane className="w-5 h-5 mb-0.5" />
        <span className="text-[10px]">Travel</span>
      </button>

      <button
        onClick={() => setActiveTab('accommodation')}
        className={`flex flex-col items-center py-1 px-2 rounded-lg transition ${activeTab === 'accommodation' ? 'text-[#EC087B] font-bold' : 'text-slate-600 hover:text-[#082D69]'}`}
      >
        <Building className="w-5 h-5 mb-0.5" />
        <span className="text-[10px]">Stays</span>
      </button>

      <button
        onClick={() => setActiveTab('wellness-support')}
        className={`flex flex-col items-center py-1 px-2 rounded-lg transition ${activeTab === 'wellness-support' ? 'text-[#EC087B] font-bold' : 'text-slate-600 hover:text-[#082D69]'}`}
      >
        <HeartHandshake className="w-5 h-5 mb-0.5" />
        <span className="text-[10px]">Support</span>
      </button>

      <button
        onClick={openConsultation}
        className="flex flex-col items-center py-1 px-2 rounded-lg text-slate-600 hover:text-[#082D69]"
      >
        <Calendar className="w-5 h-5 mb-0.5" />
        <span className="text-[10px]">Book</span>
      </button>

      <button
        onClick={() => setActiveTab('contact')}
        className={`flex flex-col items-center py-1 px-2 rounded-lg transition ${activeTab === 'contact' ? 'text-[#EC087B] font-bold' : 'text-slate-600 hover:text-[#082D69]'}`}
      >
        <User className="w-5 h-5 mb-0.5" />
        <span className="text-[10px]">Account</span>
      </button>
    </div>
  );
};
