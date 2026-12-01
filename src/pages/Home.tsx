import React, { useState, useEffect } from 'react';
import { 
  Plane, 
  Building, 
  Users, 
  Calendar, 
  ArrowRight, 
  Heart, 
  ChevronLeft, 
  ChevronRight, 
  MessageCircle,
  Sparkles,
  MapPin,
  CheckCircle2
} from 'lucide-react';
import { Settings, ServiceItem, TestimonialItem, ArticleItem } from '../types';

interface HomeProps {
  settings: Settings | null;
  services: ServiceItem[];
  testimonials: TestimonialItem[];
  articles: ArticleItem[];
  setActiveTab: (tab: string) => void;
  openConsultation: () => void;
  openEnquiryModal: (serviceName?: string) => void;
}

export const Home: React.FC<HomeProps> = ({
  settings,
  services,
  testimonials,
  articles,
  setActiveTab,
  openConsultation,
  openEnquiryModal
}) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const currentSettings = settings || {
    heroTitle: "FUNMIFOREVER",
    heroSubtitle: "TRAVELS AND WELLNESS",
    heroDescription: "We customize travel bookings to suit your needs — with comfort, affordability and care.",
    phone: "+1 (587) 703-9189",
    whatsappNumber: "15877039189"
  };

  const totalSlides = 4;

  // Auto-advance hero slides every 7 seconds if not hovered
  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % totalSlides);
    }, 7000);
    return () => clearInterval(interval);
  }, [isPaused, totalSlides]);

  const handleNextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % totalSlides);
  };

  const handlePrevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + totalSlides) % totalSlides);
  };

  const openWhatsApp = () => {
    const rawNumber = currentSettings.whatsappNumber?.replace(/[^0-9]/g, '') || '15877039189';
    const text = encodeURIComponent("Hello Funmiforever, I would like to inquire about your travel, stays, and wellness services.");
    window.open(`https://wa.me/${rawNumber}?text=${text}`, '_blank');
  };

  return (
    <div className="space-y-12 pb-24 bg-[#F5F9FF]">
      {/* ========================================================================= */}
      {/* 1. HERO HEADER SLIDER (Exact reference UI on Slide 1 + Interactive Pillars) */}
      {/* ========================================================================= */}
      <section 
        className="relative overflow-hidden bg-gradient-to-b from-[#19A9E8]/20 via-[#F5F9FF] to-white pt-6 sm:pt-10 pb-24 sm:pb-32 px-4 transition-all duration-700"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        {/* Sunny tropical beach background with ocean view */}
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-30 pointer-events-none"
          style={{ backgroundImage: `url('https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=2000&q=80')` }}
        ></div>

        {/* Framing Tropical Palm Fronds (Top Left & Top Right matching reference) */}
        <div className="absolute -top-6 -left-6 w-36 sm:w-56 h-36 sm:h-56 pointer-events-none z-10 opacity-90">
          <svg viewBox="0 0 200 200" fill="none" className="w-full h-full text-emerald-600">
            <path d="M0,0 Q60,30 110,80 Q130,110 140,150 Q110,130 80,110 Q30,60 0,0 Z" fill="#2E7D32" opacity="0.85"/>
            <path d="M0,20 Q80,40 130,90 Q150,120 160,160 Q120,135 90,115 Q30,70 0,20 Z" fill="#388E3C" opacity="0.75"/>
            <path d="M20,0 Q90,30 140,70 Q170,100 180,140 Q135,115 105,95 Q40,50 20,0 Z" fill="#4CAF50" opacity="0.6"/>
          </svg>
        </div>

        <div className="absolute -top-6 -right-6 w-40 sm:w-64 h-40 sm:h-64 pointer-events-none z-10 opacity-90 transform scale-x-[-1]">
          <svg viewBox="0 0 200 200" fill="none" className="w-full h-full text-emerald-600">
            <path d="M0,0 Q60,30 110,80 Q130,110 140,150 Q110,130 80,110 Q30,60 0,0 Z" fill="#2E7D32" opacity="0.85"/>
            <path d="M0,20 Q80,40 130,90 Q150,120 160,160 Q120,135 90,115 Q30,70 0,20 Z" fill="#388E3C" opacity="0.75"/>
            <path d="M20,0 Q90,30 140,70 Q170,100 180,140 Q135,115 105,95 Q40,50 20,0 Z" fill="#4CAF50" opacity="0.6"/>
          </svg>
        </div>

        {/* Carousel Slide Container */}
        <div className="max-w-7xl mx-auto relative z-20">
          
          {/* SLIDE 0: Flagship Exact Reference Mockup Design */}
          {currentSlide === 0 && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center animate-fadeIn">
              {/* Left Text Column */}
              <div className="lg:col-span-6 space-y-4 text-center lg:text-left pt-2 sm:pt-4">
                <p className="font-script text-4xl sm:text-5xl lg:text-6xl text-[#082D69] font-bold -rotate-3 tracking-wide leading-none select-none">
                  Welcome to
                </p>

                <div className="space-y-1">
                  <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black text-[#082D69] tracking-tight leading-none">
                    {currentSettings.heroTitle || "FUNMIFOREVER"}
                  </h1>
                  <h2 className="text-3xl sm:text-5xl lg:text-6xl font-black text-[#EC087B] tracking-tight leading-none">
                    {currentSettings.heroSubtitle || "TRAVELS AND WELLNESS"}
                  </h2>
                </div>

                <p className="font-script text-3xl sm:text-4xl lg:text-5xl text-[#082D69] font-bold -rotate-1 tracking-wide pt-1">
                  Let's Explore the World Together!
                </p>

                <p className="text-xs sm:text-sm md:text-base text-slate-700 font-medium max-w-lg mx-auto lg:mx-0 leading-relaxed pt-1">
                  {currentSettings.heroDescription || "We customize travel bookings to suit your needs — with comfort, affordability and care."}
                </p>

                {/* Two Action Buttons Side by Side */}
                <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-4">
                  <button
                    onClick={() => setActiveTab('travel-services')}
                    className="w-full sm:w-auto bg-[#EC087B] hover:bg-[#d0066c] text-white font-extrabold px-8 py-3.5 rounded-full shadow-lg transition flex items-center justify-center gap-2.5 text-xs sm:text-sm tracking-wide transform hover:scale-105"
                  >
                    <span className="text-sm">✈</span> Plan Your Trip <ArrowRight className="w-4 h-4" />
                  </button>

                  <button
                    onClick={openConsultation}
                    className="w-full sm:w-auto bg-white hover:bg-slate-50 text-[#082D69] font-extrabold px-8 py-3 rounded-full shadow-md transition flex items-center justify-center gap-2 text-xs sm:text-sm tracking-wide border-2 border-[#082D69] transform hover:scale-105"
                  >
                    <Calendar className="w-4 h-4 text-[#082D69]" /> Book Consultation
                  </button>
                </div>
              </div>

              {/* Right Column: Exact Graphic Artwork Crop from Reference Mockup */}
              <div className="lg:col-span-6 relative flex justify-center items-center mt-4 lg:mt-0 select-none">
                <div className="relative w-full max-w-2xl transform hover:scale-[1.01] transition duration-500">
                  <img 
                    src="/public/assets/aistudio/hero_traveler_collage.png" 
                    alt="Funmiforever Adventure Collage with traveler, airliner, and destination polaroids" 
                    className="w-full h-auto object-contain filter drop-shadow-2xl"
                  />
                </div>
              </div>
            </div>
          )}

          {/* SLIDE 1: Global Travel, Visas, Cruises & Flights */}
          {currentSlide === 1 && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center animate-fadeIn">
              <div className="lg:col-span-6 space-y-4 text-center lg:text-left pt-2 sm:pt-4">
                <p className="font-script text-4xl sm:text-5xl text-[#082D69] font-bold -rotate-2 tracking-wide leading-none select-none">
                  Curated Journeys & Ease
                </p>

                <div className="space-y-1">
                  <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-[#082D69] tracking-tight leading-tight">
                    FLIGHTS, CRUISES &
                  </h1>
                  <h2 className="text-3xl sm:text-5xl lg:text-6xl font-black text-[#EC087B] tracking-tight leading-none">
                    VISA PACKAGES
                  </h2>
                </div>

                <p className="font-script text-2xl sm:text-3xl text-[#082D69] font-bold tracking-wide pt-1">
                  "Explore • Discover • Create Memories"
                </p>

                <p className="text-xs sm:text-sm md:text-base text-slate-700 font-medium max-w-lg mx-auto lg:mx-0 leading-relaxed pt-1">
                  Specialized visa guidance for Canada, US, UK, and Schengen. Personalized flight itineraries, luxury cruises, family vacations, and group expeditions.
                </p>

                <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-4">
                  <button
                    onClick={() => setActiveTab('travel-services')}
                    className="w-full sm:w-auto bg-[#EC087B] hover:bg-[#d0066c] text-white font-extrabold px-8 py-3.5 rounded-full shadow-lg transition flex items-center justify-center gap-2 text-xs sm:text-sm tracking-wide transform hover:scale-105"
                  >
                    <Plane className="w-4 h-4" /> View Travel Packages <ArrowRight className="w-4 h-4" />
                  </button>

                  <button
                    onClick={openWhatsApp}
                    className="w-full sm:w-auto bg-[#25D366] hover:bg-[#1ebe5b] text-white font-extrabold px-7 py-3 rounded-full shadow-md transition flex items-center justify-center gap-2 text-xs sm:text-sm tracking-wide transform hover:scale-105"
                  >
                    <MessageCircle className="w-4 h-4" /> Chat on WhatsApp
                  </button>
                </div>
              </div>

              {/* Right Column: Branded Poster Logo + Scenic Collage */}
              <div className="lg:col-span-6 relative flex justify-center items-center mt-4 lg:mt-0 select-none">
                <div className="relative w-full max-w-lg flex items-center justify-center">
                  <div className="w-80 sm:w-96 rounded-3xl overflow-hidden shadow-2xl border-4 border-white bg-white p-3">
                    <img 
                      src="/public/assets/aistudio/image_c6052cda.png" 
                      alt="Funmiforever Official Poster" 
                      className="w-full h-auto object-contain rounded-2xl"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* SLIDE 2: Calgary Airbnb & Short-Term Accommodation */}
          {currentSlide === 2 && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center animate-fadeIn">
              <div className="lg:col-span-6 space-y-4 text-center lg:text-left pt-2 sm:pt-4">
                <p className="font-script text-4xl sm:text-5xl text-[#082D69] font-bold -rotate-2 tracking-wide leading-none select-none">
                  Your Home Away From Home
                </p>

                <div className="space-y-1">
                  <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-[#082D69] tracking-tight leading-tight">
                    CALGARY STAYS &
                  </h1>
                  <h2 className="text-3xl sm:text-5xl lg:text-6xl font-black text-[#EC087B] tracking-tight leading-none">
                    AIRBNB BOOKING
                  </h2>
                </div>

                <p className="font-script text-2xl sm:text-3xl text-[#082D69] font-bold tracking-wide pt-1">
                  Comfortable, Spotless & Central Locations
                </p>

                <p className="text-xs sm:text-sm md:text-base text-slate-700 font-medium max-w-lg mx-auto lg:mx-0 leading-relaxed pt-1">
                  Executive short-term rentals and fully furnished Calgary apartments for new immigrants, business professionals, and visiting families.
                </p>

                <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-4">
                  <button
                    onClick={() => setActiveTab('accommodation')}
                    className="w-full sm:w-auto bg-[#EC087B] hover:bg-[#d0066c] text-white font-extrabold px-8 py-3.5 rounded-full shadow-lg transition flex items-center justify-center gap-2 text-xs sm:text-sm tracking-wide transform hover:scale-105"
                  >
                    <Building className="w-4 h-4" /> Find Accommodation <ArrowRight className="w-4 h-4" />
                  </button>

                  <button
                    onClick={openWhatsApp}
                    className="w-full sm:w-auto bg-white hover:bg-slate-50 text-[#082D69] font-extrabold px-7 py-3 rounded-full shadow-md transition flex items-center justify-center gap-2 text-xs sm:text-sm tracking-wide border-2 border-[#082D69] transform hover:scale-105"
                  >
                    <MessageCircle className="w-4 h-4 text-[#25D366]" /> Inquire Stays
                  </button>
                </div>
              </div>

              {/* Right Column: Calgary Stay Preview */}
              <div className="lg:col-span-6 relative flex justify-center items-center mt-4 lg:mt-0 select-none">
                <div className="relative w-full max-w-lg rounded-3xl overflow-hidden shadow-2xl border-4 border-white bg-white">
                  <img 
                    src="https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1000&q=80" 
                    alt="Luxury Calgary Apartment Suite" 
                    className="w-full h-80 object-cover"
                  />
                  <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-md p-4 rounded-2xl shadow-lg border border-slate-100 flex items-center justify-between">
                    <div>
                      <p className="text-xs font-bold text-[#082D69] flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-[#EC087B]" /> Calgary, Alberta, Canada
                      </p>
                      <p className="text-[11px] text-slate-500 font-medium">Keyless Check-In • Superhost Certified • High-Speed Wi-Fi</p>
                    </div>
                    <span className="text-xs font-black text-[#EC087B] bg-pink-50 px-3 py-1 rounded-full">
                      Available Now
                    </span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* SLIDE 3: Wellness & Lifestyle Social Concierge */}
          {currentSlide === 3 && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center animate-fadeIn">
              <div className="lg:col-span-6 space-y-4 text-center lg:text-left pt-2 sm:pt-4">
                <p className="font-script text-4xl sm:text-5xl text-[#082D69] font-bold -rotate-2 tracking-wide leading-none select-none">
                  Guidance For Life's Journeys
                </p>

                <div className="space-y-1">
                  <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-[#082D69] tracking-tight leading-tight">
                    WELLNESS & LIFESTYLE
                  </h1>
                  <h2 className="text-3xl sm:text-5xl lg:text-6xl font-black text-[#EC087B] tracking-tight leading-none">
                    SOCIAL SUPPORT
                  </h2>
                </div>

                <p className="font-script text-2xl sm:text-3xl text-[#082D69] font-bold tracking-wide pt-1">
                  Compassionate Mentorship & Settlement
                </p>

                <p className="text-xs sm:text-sm md:text-base text-slate-700 font-medium max-w-lg mx-auto lg:mx-0 leading-relaxed pt-1">
                  Settling into Canada or navigating major life transitions? We offer lifestyle mentorship, community networking, and personal well-being accompaniment.
                </p>

                <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-4">
                  <button
                    onClick={() => setActiveTab('wellness-support')}
                    className="w-full sm:w-auto bg-[#EC087B] hover:bg-[#d0066c] text-white font-extrabold px-8 py-3.5 rounded-full shadow-lg transition flex items-center justify-center gap-2 text-xs sm:text-sm tracking-wide transform hover:scale-105"
                  >
                    <Users className="w-4 h-4" /> Get Support <ArrowRight className="w-4 h-4" />
                  </button>

                  <button
                    onClick={openConsultation}
                    className="w-full sm:w-auto bg-white hover:bg-slate-50 text-[#082D69] font-extrabold px-7 py-3 rounded-full shadow-md transition flex items-center justify-center gap-2 text-xs sm:text-sm tracking-wide border-2 border-[#082D69] transform hover:scale-105"
                  >
                    <Calendar className="w-4 h-4 text-[#082D69]" /> Book Free Call
                  </button>
                </div>
              </div>

              {/* Right Column: Warm Heart & Community Support Visual */}
              <div className="lg:col-span-6 relative flex justify-center items-center mt-4 lg:mt-0 select-none">
                <div className="relative w-full max-w-md rounded-3xl overflow-hidden shadow-2xl border-4 border-white bg-white p-4">
                  <img 
                    src="/public/assets/aistudio/card_support_exact.png" 
                    alt="Hands holding red heart" 
                    className="w-full h-64 object-contain rounded-2xl bg-gradient-to-t from-pink-50 to-white"
                  />
                  <div className="mt-3 text-center">
                    <p className="font-bold text-sm text-[#082D69]">Holistic Well-being & Social Integration</p>
                    <p className="text-xs text-slate-500 mt-0.5">Empowering new beginnings with genuine warmth and care.</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Left & Right Slide Arrows */}
          <div className="absolute top-1/2 -left-2 sm:-left-6 -translate-y-1/2 z-30">
            <button
              onClick={handlePrevSlide}
              aria-label="Previous Slide"
              className="w-10 h-10 rounded-full bg-white/90 hover:bg-white text-[#082D69] shadow-lg flex items-center justify-center border border-slate-200 transition transform hover:scale-110"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
          </div>
          <div className="absolute top-1/2 -right-2 sm:-right-6 -translate-y-1/2 z-30">
            <button
              onClick={handleNextSlide}
              aria-label="Next Slide"
              className="w-10 h-10 rounded-full bg-white/90 hover:bg-white text-[#082D69] shadow-lg flex items-center justify-center border border-slate-200 transition transform hover:scale-110"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>

          {/* Slide Indicator Dots & Labels */}
          <div className="flex items-center justify-center gap-2 pt-6 sm:pt-10 z-30">
            {['Welcome', 'Travel Packages', 'Calgary Stays', 'Wellness & Support'].map((label, index) => (
              <button
                key={label}
                onClick={() => setCurrentSlide(index)}
                className={`transition-all duration-300 flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold ${
                  currentSlide === index 
                    ? 'bg-[#EC087B] text-white shadow-md w-auto' 
                    : 'bg-white/80 hover:bg-white text-[#082D69] border border-slate-200'
                }`}
              >
                <span className={`w-2 h-2 rounded-full ${currentSlide === index ? 'bg-white' : 'bg-[#082D69]'}`} />
                <span className="hidden sm:inline">{label}</span>
              </button>
            ))}
          </div>

        </div>
      </section>

      {/* ========================================================================= */}
      {/* 2. THE THREE SERVICE CARDS (Overlapping Hero with Exact Cropped Images) */}
      {/* ========================================================================= */}
      <section className="max-w-7xl mx-auto px-4 -mt-16 sm:-mt-24 relative z-30">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Service Card 1: Travel Services */}
          <div className="bg-white rounded-3xl p-6 shadow-xl border border-slate-100 hover:shadow-2xl transition duration-300 relative overflow-hidden flex flex-col justify-between h-56 sm:h-60 group">
            <div className="pr-32 sm:pr-36 space-y-2 z-10">
              <div className="w-12 h-12 rounded-full bg-[#082D69] text-white flex items-center justify-center shadow-md">
                <Plane className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-lg sm:text-xl font-black text-[#082D69] tracking-tight leading-snug">
                Travel Services
              </h3>
              <p className="text-[11px] sm:text-xs text-slate-500 font-medium leading-relaxed">
                Flights, Cruises, and Custom Travel Packages
              </p>
            </div>

            {/* Inset Photo on Right: Exact Airliner & Lagoon Picture */}
            <div className="absolute top-4 right-4 w-32 sm:w-36 h-28 sm:h-32 rounded-2xl overflow-hidden shadow-md border-2 border-white z-0 group-hover:scale-105 transition duration-300">
              <img 
                src="/public/assets/aistudio/card_travel_exact.png" 
                alt="Travel Services Plane" 
                className="w-full h-full object-cover"
              />
            </div>

            <div className="z-10 pt-2">
              <button
                onClick={() => setActiveTab('travel-services')}
                className="bg-[#EC087B] hover:bg-[#d0066c] text-white text-xs font-extrabold px-6 py-2.5 rounded-full shadow-md transition flex items-center gap-1.5 transform hover:scale-105"
              >
                Explore Travel <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Service Card 2: Airbnb & Rental Booking */}
          <div className="bg-white rounded-3xl p-6 shadow-xl border border-slate-100 hover:shadow-2xl transition duration-300 relative overflow-hidden flex flex-col justify-between h-56 sm:h-60 group">
            <div className="pr-32 sm:pr-36 space-y-2 z-10">
              <div className="w-12 h-12 rounded-full bg-[#EC087B] text-white flex items-center justify-center shadow-md">
                <Building className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-lg sm:text-xl font-black text-[#082D69] tracking-tight leading-snug">
                Airbnb & Rental Booking
              </h3>
              <p className="text-[11px] sm:text-xs text-slate-500 font-medium leading-relaxed">
                Comfortable Stays in Calgary and Beyond
              </p>
            </div>

            {/* Inset Photo on Right: Exact Calgary Bedroom Stay */}
            <div className="absolute top-4 right-4 w-32 sm:w-36 h-28 sm:h-32 rounded-2xl overflow-hidden shadow-md border-2 border-white z-0 group-hover:scale-105 transition duration-300">
              <img 
                src="/public/assets/aistudio/card_airbnb_exact.png" 
                alt="Comfortable Calgary Bedroom Stay" 
                className="w-full h-full object-cover"
              />
            </div>

            <div className="z-10 pt-2">
              <button
                onClick={() => setActiveTab('accommodation')}
                className="bg-[#EC087B] hover:bg-[#d0066c] text-white text-xs font-extrabold px-6 py-2.5 rounded-full shadow-md transition flex items-center gap-1.5 transform hover:scale-105"
              >
                Find Accommodation <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Service Card 3: Social Support & Concierge */}
          <div className="bg-white rounded-3xl p-6 shadow-xl border border-slate-100 hover:shadow-2xl transition duration-300 relative overflow-hidden flex flex-col justify-between h-56 sm:h-60 group">
            <div className="pr-32 sm:pr-36 space-y-2 z-10">
              <div className="w-12 h-12 rounded-full bg-[#19A9E8] text-white flex items-center justify-center shadow-md">
                <Users className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-lg sm:text-xl font-black text-[#082D69] tracking-tight leading-snug">
                Social Support & Concierge
              </h3>
              <p className="text-[11px] sm:text-xs text-slate-500 font-medium leading-relaxed">
                Guidance, Networking and Lifestyle Support
              </p>
            </div>

            {/* Inset Photo on Right: Exact Hands Holding Heart Picture */}
            <div className="absolute top-4 right-4 w-32 sm:w-36 h-28 sm:h-32 rounded-2xl overflow-hidden shadow-md border-2 border-white z-0 group-hover:scale-105 transition duration-300">
              <img 
                src="/public/assets/aistudio/card_support_exact.png" 
                alt="Hands holding red heart" 
                className="w-full h-full object-contain bg-pink-50"
              />
            </div>

            <div className="z-10 pt-2">
              <button
                onClick={() => setActiveTab('wellness-support')}
                className="bg-[#EC087B] hover:bg-[#d0066c] text-white text-xs font-extrabold px-6 py-2.5 rounded-full shadow-md transition flex items-center gap-1.5 transform hover:scale-105"
              >
                Get Support <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

        </div>
      </section>

      {/* ========================================================================= */}
      {/* 3. WHY CHOOSE FUNMIFOREVER? SECTION */}
      {/* ========================================================================= */}
      <section className="max-w-7xl mx-auto px-4 py-8">
        <div className="bg-white rounded-3xl p-8 sm:p-12 shadow-xl border border-slate-100 relative overflow-hidden">
          <div className="absolute inset-0 opacity-5 pointer-events-none bg-[radial-gradient(#082D69_1px,transparent_1px)] [background-size:16px_16px]"></div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
            
            {/* Left Column: Heading, description, and pink button */}
            <div className="lg:col-span-5 space-y-4">
              <h2 className="text-3xl sm:text-4xl font-black text-[#082D69] tracking-tight">
                Why Choose <span className="text-[#EC087B] font-serif italic font-extrabold">Funmiforever</span>?
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-medium max-w-md">
                We put our customers' interests first, meeting their needs in a special way. Comfort travels and affordability is key.
              </p>
              <div className="pt-2">
                <button
                  onClick={() => setActiveTab('about')}
                  className="bg-[#EC087B] hover:bg-[#d0066c] text-white text-xs font-extrabold px-7 py-3 rounded-full shadow-md transition flex items-center gap-2 transform hover:scale-105"
                >
                  Learn More About Us <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Right Column: 4 Minimal Trust Benefit Badges with vertical dividers */}
            <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-4 gap-4 text-center divide-y sm:divide-y-0 sm:divide-x divide-slate-100">
              
              {/* Badge 1: Diamond */}
              <div className="space-y-2 flex flex-col items-center pt-2 sm:pt-0 sm:px-2">
                <div className="w-12 h-12 text-[#EC087B] flex items-center justify-center">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-9 h-9">
                    <path d="M6 3h12l4 6-10 12L2 9z"/>
                    <path d="M11 3 L8 9 L12 21 L16 9 L13 3"/>
                  </svg>
                </div>
                <h4 className="font-extrabold text-xs sm:text-sm text-[#082D69] leading-tight">
                  Affordable <br /> Travel Solutions
                </h4>
              </div>

              {/* Badge 2: Handshake */}
              <div className="space-y-2 flex flex-col items-center pt-2 sm:pt-0 sm:px-2">
                <div className="w-12 h-12 text-[#EC087B] flex items-center justify-center">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-9 h-9">
                    <path d="M11 15h2"/>
                    <path d="M16 11l-3 3-2-2-4 4"/>
                    <path d="M19 8l-2 2-3-3-4 4"/>
                    <rect x="2" y="4" width="20" height="16" rx="4"/>
                  </svg>
                </div>
                <h4 className="font-extrabold text-xs sm:text-sm text-[#082D69] leading-tight">
                  Personalized <br /> Support
                </h4>
              </div>

              {/* Badge 3: Shield Checkmark */}
              <div className="space-y-2 flex flex-col items-center pt-2 sm:pt-0 sm:px-2">
                <div className="w-12 h-12 text-[#19A9E8] flex items-center justify-center">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-9 h-9">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                    <path d="m9 12 2 2 4-4"/>
                  </svg>
                </div>
                <h4 className="font-extrabold text-xs sm:text-sm text-[#082D69] leading-tight">
                  Trusted & Secure <br /> Bookings
                </h4>
              </div>

              {/* Badge 4: Smiley Face */}
              <div className="space-y-2 flex flex-col items-center pt-2 sm:pt-0 sm:px-2">
                <div className="w-12 h-12 text-[#EC087B] flex items-center justify-center">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-9 h-9">
                    <circle cx="12" cy="12" r="10"/>
                    <path d="M8 14s1.5 2 4 2 4-2 4-2"/>
                    <line x1="9" y1="9" x2="9.01" y2="9"/>
                    <line x1="15" y1="9" x2="15.01" y2="9"/>
                  </svg>
                </div>
                <h4 className="font-extrabold text-xs sm:text-sm text-[#082D69] leading-tight">
                  Expert Travel <br /> Advice
                </h4>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 4. BOTTOM NAVY CONSULTATION BANNER (With Exact Travel More Badge) */}
      {/* ========================================================================= */}
      <section className="max-w-7xl mx-auto px-4">
        <div className="bg-[#082D69] rounded-3xl p-6 sm:p-8 text-white shadow-2xl relative overflow-hidden flex flex-col lg:flex-row items-center justify-between gap-6 border-b-4 border-[#EC087B]">
          
          <div className="absolute inset-0 bg-gradient-to-r from-[#082D69] via-[#0d3b87] to-[#082D69] opacity-90"></div>
          
          {/* Left: Calendar Icon in Box + Headline & Subtitle */}
          <div className="flex items-center gap-4 text-center lg:text-left z-10">
            <div className="w-14 h-14 bg-white/10 rounded-2xl flex items-center justify-center shrink-0 border border-white/20">
              <Calendar className="w-8 h-8 text-white" />
            </div>
            <div>
              <h3 className="text-xl sm:text-2xl font-black text-white tracking-tight">
                Book a Consultation Today!
              </h3>
              <p className="text-xs sm:text-sm text-slate-200 mt-0.5">
                Let's plan your next journey or wellness experience.
              </p>
            </div>
          </div>

          {/* Center / Action: White pill Book Now button */}
          <div className="z-10 flex items-center gap-6">
            <button
              onClick={openConsultation}
              className="bg-white hover:bg-slate-100 text-[#082D69] font-black px-8 py-3.5 rounded-full shadow-2xl transition flex items-center gap-2 text-sm transform hover:scale-105"
            >
              <Calendar className="w-4 h-4 text-[#082D69]" /> Book Now <ArrowRight className="w-4 h-4 text-[#082D69]" />
            </button>
          </div>

          {/* Right: Exact "Travel More - Worry Less ♡" Graphic Badge Crop */}
          <div className="z-10 hidden xl:flex items-center">
            <img 
              src="/public/assets/aistudio/bottom_travel_more_badge.png" 
              alt="Travel More - Worry Less" 
              className="h-16 w-auto object-contain filter drop-shadow-md"
            />
          </div>

        </div>
      </section>

    </div>
  );
};
