import React from 'react';
import { Home, Plane, Building, Users, Calendar, User } from 'lucide-react';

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
    <div className="fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-slate-200/80 shadow-[0_-4px_16px_rgba(0,0,0,0.06)] py-2.5 px-3 flex justify-around items-center">
      <button
        onClick={() => setActiveTab('home')}
        className={`flex flex-col items-center py-1 px-3 rounded-lg transition ${activeTab === 'home' ? 'text-[#EC087B] font-bold' : 'text-[#082D69] hover:text-[#EC087B]'}`}
      >
        <Home className={`w-5 h-5 mb-0.5 ${activeTab === 'home' ? 'stroke-[2.5]' : 'stroke-2'}`} />
        <span className="text-[11px] font-bold tracking-tight">Home</span>
      </button>

      <button
        onClick={() => setActiveTab('travel-services')}
        className={`flex flex-col items-center py-1 px-3 rounded-lg transition ${activeTab === 'travel-services' ? 'text-[#EC087B] font-bold' : 'text-[#082D69] hover:text-[#EC087B]'}`}
      >
        <Plane className={`w-5 h-5 mb-0.5 ${activeTab === 'travel-services' ? 'stroke-[2.5]' : 'stroke-2'}`} />
        <span className="text-[11px] font-bold tracking-tight">Travel</span>
      </button>

      <button
        onClick={() => setActiveTab('accommodation')}
        className={`flex flex-col items-center py-1 px-3 rounded-lg transition ${activeTab === 'accommodation' ? 'text-[#EC087B] font-bold' : 'text-[#082D69] hover:text-[#EC087B]'}`}
      >
        <Building className={`w-5 h-5 mb-0.5 ${activeTab === 'accommodation' ? 'stroke-[2.5]' : 'stroke-2'}`} />
        <span className="text-[11px] font-bold tracking-tight">Stays</span>
      </button>

      <button
        onClick={() => setActiveTab('wellness-support')}
        className={`flex flex-col items-center py-1 px-3 rounded-lg transition ${activeTab === 'wellness-support' ? 'text-[#EC087B] font-bold' : 'text-[#082D69] hover:text-[#EC087B]'}`}
      >
        <Users className={`w-5 h-5 mb-0.5 ${activeTab === 'wellness-support' ? 'stroke-[2.5]' : 'stroke-2'}`} />
        <span className="text-[11px] font-bold tracking-tight">Support</span>
      </button>

      <button
        onClick={openConsultation}
        className="flex flex-col items-center py-1 px-3 rounded-lg text-[#082D69] hover:text-[#EC087B] transition"
      >
        <Calendar className="w-5 h-5 mb-0.5 stroke-2" />
        <span className="text-[11px] font-bold tracking-tight">Book</span>
      </button>

      <button
        onClick={() => setActiveTab('admin')}
        className={`flex flex-col items-center py-1 px-3 rounded-lg transition ${activeTab === 'admin' ? 'text-[#EC087B] font-bold' : 'text-[#082D69] hover:text-[#EC087B]'}`}
      >
        <User className={`w-5 h-5 mb-0.5 ${activeTab === 'admin' ? 'stroke-[2.5]' : 'stroke-2'}`} />
        <span className="text-[11px] font-bold tracking-tight">Account</span>
      </button>
    </div>
  );
};
