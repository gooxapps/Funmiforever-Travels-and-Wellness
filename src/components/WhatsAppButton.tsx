import React from 'react';
import { MessageCircle } from 'lucide-react';
import { Settings } from '../types';

interface WhatsAppButtonProps {
  settings: Settings | null;
}

export const WhatsAppButton: React.FC<WhatsAppButtonProps> = ({ settings }) => {
  const whatsappNumber = settings?.whatsappNumber || "+14035550199";
  const greeting = settings?.whatsappGreeting || "Hello Funmiforever Travels and Wellness! I would like to make an enquiry about your services.";

  const handleWhatsAppClick = () => {
    const url = `https://wa.me/${whatsappNumber.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(greeting)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="fixed bottom-20 right-4 sm:bottom-6 sm:right-6 z-50">
      <button
        onClick={handleWhatsAppClick}
        aria-label="Chat on WhatsApp"
        className="bg-[#25D366] hover:bg-[#20ba5a] text-white p-3.5 sm:p-4 rounded-full shadow-2xl flex items-center justify-center transition transform hover:scale-110 animate-bounce group"
      >
        <MessageCircle className="w-7 h-7 sm:w-8 sm:h-8 fill-white" />
        <span className="max-w-0 overflow-hidden whitespace-nowrap group-hover:max-w-xs transition-all duration-300 ease-in-out text-xs font-bold pl-0 group-hover:pl-2">
          Chat with Us
        </span>
      </button>
    </div>
  );
};
