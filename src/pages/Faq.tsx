import React, { useState } from 'react';
import { ChevronDown, ChevronUp, Sparkles, HelpCircle, Calendar } from 'lucide-react';
import { FaqItem } from '../types';

interface FaqProps {
  faqs: FaqItem[];
  openConsultation: () => void;
}

export const Faq: React.FC<FaqProps> = ({ faqs, openConsultation }) => {
  const [openId, setOpenId] = useState<string | null>(faqs[0]?.id || null);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = ['All', ...Array.from(new Set(faqs.map(f => f.category)))];
  const filteredFaqs = selectedCategory === 'All' ? faqs : faqs.filter(f => f.category === selectedCategory);

  return (
    <div className="max-w-5xl mx-auto px-4 py-12 space-y-12">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <span className="bg-blue-50 text-[#082D69] text-xs font-black px-4 py-1.5 rounded-full uppercase tracking-widest border border-blue-100">
          Got Questions?
        </span>
        <h1 className="text-3xl sm:text-5xl font-black text-[#082D69] tracking-tight">
          Frequently Asked Questions
        </h1>
        <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
          Find clear answers regarding our travel bookings, visa guidance, Calgary accommodation, consultations, and social support services.
        </p>
      </div>

      {/* Category Filter */}
      <div className="flex flex-wrap justify-center gap-2">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-4 py-2 rounded-full text-xs font-bold transition ${selectedCategory === cat ? 'bg-[#082D69] text-white shadow-md' : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'}`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* FAQ Accordion */}
      <div className="space-y-4">
        {filteredFaqs.map((faq) => {
          const isOpen = openId === faq.id;
          return (
            <div key={faq.id} className="bg-white rounded-2xl shadow-md border border-slate-100 overflow-hidden transition">
              <button
                onClick={() => setOpenId(isOpen ? null : faq.id)}
                className="w-full text-left p-6 flex justify-between items-center gap-4 hover:bg-slate-50 transition"
              >
                <span className="font-bold text-sm sm:text-base text-[#082D69] flex items-center gap-2">
                  <HelpCircle className="w-4 h-4 text-[#EC087B] shrink-0" /> {faq.question}
                </span>
                {isOpen ? <ChevronUp className="w-5 h-5 text-slate-400 shrink-0" /> : <ChevronDown className="w-5 h-5 text-slate-400 shrink-0" />}
              </button>
              {isOpen && (
                <div className="px-6 pb-6 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-50 pt-4 bg-[#F5F9FF]">
                  {faq.answer}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Consultation Banner */}
      <div className="text-center bg-gradient-to-r from-[#082D69] to-[#19A9E8] rounded-3xl p-10 text-white shadow-xl space-y-4">
        <h3 className="text-2xl font-black">Still Have Questions?</h3>
        <p className="text-xs text-slate-200">
          Book a 30-minute consultation with our expert team for personalized answers and support.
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
