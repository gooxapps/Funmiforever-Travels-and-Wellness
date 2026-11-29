import React, { useState } from 'react';
import { Plane, Building, HeartHandshake, Calendar, Sparkles, Shield, Award, Users, ArrowRight, Search, MapPin, Globe } from 'lucide-react';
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
  const [searchDestination, setSearchDestination] = useState('');
  const [searchCategory, setSearchCategory] = useState('all');

  const currentSettings = settings || {
    heroTitle: "Explore • Experience • Create Memories",
    heroSubtitle: "Your Next Adventure Awaits!",
    heroDescription: "We customize luxury travel bookings, Calgary short-term stays, and wellness guidance to suit your precise needs with comfort and care."
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    openEnquiryModal(`Custom Travel Search: ${searchDestination || 'Global'} (${searchCategory})`);
  };

  return (
    <div className="space-y-16 pb-24 bg-[#F5F9FF]">
      {/* Luxury Full-Width Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center text-white overflow-hidden">
        {/* Full-bleed high-impact luxury travel background image with refined navy/pink gradient overlay */}
        <div className="absolute inset-0 bg-cover bg-center transform scale-105 transition duration-1000" style={{ backgroundImage: `url('https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=2000&q=80')` }}>
          <div className="absolute inset-0 bg-gradient-to-b from-[#082D69]/85 via-[#082D69]/65 to-[#082D69]/90"></div>
        </div>

        {/* Centered Typography Grid & Quick Search */}
        <div className="max-w-5xl mx-auto px-4 py-24 relative z-10 w-full text-center space-y-10">
          
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md px-5 py-2 rounded-full text-xs font-bold text-[#F7C52B] border border-white/20 shadow-xl tracking-widest uppercase">
            <Sparkles className="w-4 h-4 text-[#F7C52B]" /> Funmiforever Travels and Wellness • Calgary, Canada
          </div>

          <div className="space-y-6">
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight leading-none text-white drop-shadow-lg">
              {currentSettings.heroTitle}
            </h1>
            
            <p className="text-2xl sm:text-4xl font-extrabold text-[#EC087B] tracking-wide font-serif italic drop-shadow">
              {currentSettings.heroSubtitle}
            </p>

            <p className="text-sm sm:text-base text-slate-200 max-w-2xl mx-auto leading-relaxed font-medium">
              {currentSettings.heroDescription}
            </p>
          </div>

          {/* Centered Quick Search Widget */}
          <div className="max-w-3xl mx-auto bg-white/95 backdrop-blur-xl p-4 sm:p-5 rounded-3xl shadow-2xl text-slate-800 border border-white/40">
            <form onSubmit={handleSearchSubmit} className="grid grid-cols-1 sm:grid-cols-3 gap-3 items-center">
              <div className="flex items-center gap-3 bg-[#F5F9FF] px-4 py-3.5 rounded-2xl border border-slate-200">
                <MapPin className="w-5 h-5 text-[#EC087B] shrink-0" />
                <input
                  type="text"
                  value={searchDestination}
                  onChange={(e) => setSearchDestination(e.target.value)}
                  placeholder="Where to? (e.g. Dubai, Calgary)"
                  className="w-full bg-transparent text-xs sm:text-sm focus:outline-none font-semibold text-slate-800 placeholder-slate-400"
                />
              </div>

              <div className="flex items-center gap-3 bg-[#F5F9FF] px-4 py-3.5 rounded-2xl border border-slate-200">
                <Globe className="w-5 h-5 text-[#19A9E8] shrink-0" />
                <select
                  value={searchCategory}
                  onChange={(e) => setSearchCategory(e.target.value)}
                  className="w-full bg-transparent text-xs sm:text-sm focus:outline-none font-semibold text-slate-800 bg-transparent"
                >
                  <option value="all">All Services & Stays</option>
                  <option value="travel">Travel & Visa Services</option>
                  <option value="accommodation">Airbnb & Calgary Stays</option>
                  <option value="wellness">Wellness & Social Support</option>
                </select>
              </div>

              <button
                type="submit"
                className="bg-[#EC087B] hover:bg-[#d0066c] text-white font-bold py-4 px-6 rounded-2xl shadow-xl transition flex items-center justify-center gap-2 text-sm tracking-wide"
              >
                <Search className="w-4 h-4" /> Explore Trip
              </button>
            </form>
          </div>

          {/* Refined Secondary CTAs */}
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <button
              onClick={openConsultation}
              className="bg-[#EC087B] hover:bg-[#d0066c] text-white font-bold px-8 py-4 rounded-full shadow-2xl transition flex items-center gap-2 text-sm tracking-wide"
            >
              <Calendar className="w-4 h-4" /> Book 30-Min Consultation
            </button>
            <button
              onClick={() => setActiveTab('travel-services')}
              className="bg-white/10 hover:bg-white/20 text-white font-bold px-8 py-4 rounded-full transition flex items-center gap-2 text-sm border border-white/30 backdrop-blur-md tracking-wide"
            >
              View All Services <ArrowRight className="w-4 h-4 text-[#F7C52B]" />
            </button>
          </div>

        </div>
      </section>

      {/* Three Core Pillars - Modern Elevated Cards */}
      <section className="max-w-7xl mx-auto px-4 -mt-12 relative z-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Pillar 1: Travel Services */}
          <div className="bg-white rounded-3xl overflow-hidden shadow-xl border border-slate-100 flex flex-col justify-between group hover:shadow-2xl transition duration-300">
            <div>
              <div className="relative aspect-[16/10] overflow-hidden">
                <img src="https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=800&q=80" alt="Travel" className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
                <div className="absolute top-4 left-4 bg-[#082D69] text-white text-[10px] font-black px-3.5 py-1.5 rounded-full uppercase tracking-wider shadow">
                  Primary Focus
                </div>
              </div>
              <div className="p-8 space-y-3">
                <div className="w-12 h-12 bg-blue-50 text-[#082D69] rounded-2xl flex items-center justify-center shadow-sm">
                  <Plane className="w-6 h-6 text-[#19A9E8]" />
                </div>
                <h3 className="text-2xl font-black text-[#082D69]">Travel Services</h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Expert visa assistance, flight bookings, luxury cruises, group travel, hotel reservations, and custom-tailored itineraries.
                </p>
              </div>
            </div>

            <div className="p-8 pt-0">
              <button
                onClick={() => setActiveTab('travel-services')}
                className="w-full bg-[#082D69] hover:bg-[#06214d] text-white font-bold py-3.5 px-6 rounded-2xl text-xs sm:text-sm transition flex items-center justify-center gap-2 shadow-md"
              >
                Explore Travel Services <ArrowRight className="w-4 h-4 text-[#F7C52B]" />
              </button>
            </div>
          </div>

          {/* Pillar 2: Accommodation */}
          <div className="bg-white rounded-3xl overflow-hidden shadow-xl border border-slate-100 flex flex-col justify-between group hover:shadow-2xl transition duration-300">
            <div>
              <div className="relative aspect-[16/10] overflow-hidden">
                <img src="https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=800&q=80" alt="Accommodation" className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
                <div className="absolute top-4 left-4 bg-[#EC087B] text-white text-[10px] font-black px-3.5 py-1.5 rounded-full uppercase tracking-wider shadow">
                  Calgary Stays
                </div>
              </div>
              <div className="p-8 space-y-3">
                <div className="w-12 h-12 bg-pink-50 text-[#EC087B] rounded-2xl flex items-center justify-center shadow-sm">
                  <Building className="w-6 h-6 text-[#EC087B]" />
                </div>
                <h3 className="text-2xl font-black text-[#082D69]">Airbnb & Rentals</h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Comfortable short-term accommodation, Airbnb listings in Calgary, and visitor concierge support for a seamless stay.
                </p>
              </div>
            </div>

            <div className="p-8 pt-0">
              <button
                onClick={() => setActiveTab('accommodation')}
                className="w-full bg-[#EC087B] hover:bg-[#d0066c] text-white font-bold py-3.5 px-6 rounded-2xl text-xs sm:text-sm transition flex items-center justify-center gap-2 shadow-md"
              >
                Find Calgary Stays <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Pillar 3: Wellness & Support */}
          <div className="bg-white rounded-3xl overflow-hidden shadow-xl border border-slate-100 flex flex-col justify-between group hover:shadow-2xl transition duration-300">
            <div>
              <div className="relative aspect-[16/10] overflow-hidden">
                <img src="https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?auto=format&fit=crop&w=800&q=80" alt="Wellness" className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
                <div className="absolute top-4 left-4 bg-[#079C9C] text-white text-[10px] font-black px-3.5 py-1.5 rounded-full uppercase tracking-wider shadow">
                  Community
                </div>
              </div>
              <div className="p-8 space-y-3">
                <div className="w-12 h-12 bg-teal-50 text-[#079C9C] rounded-2xl flex items-center justify-center shadow-sm">
                  <HeartHandshake className="w-6 h-6 text-[#079C9C]" />
                </div>
                <h3 className="text-2xl font-black text-[#082D69]">Wellness & Support</h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Lifestyle guidance, professional networking support, social connection opportunities, and community mentorship.
                </p>
              </div>
            </div>

            <div className="p-8 pt-0">
              <button
                onClick={() => setActiveTab('wellness-support')}
                className="w-full bg-[#079C9C] hover:bg-[#067c7c] text-white font-bold py-3.5 px-6 rounded-2xl text-xs sm:text-sm transition flex items-center justify-center gap-2 shadow-md"
              >
                Explore Support <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

        </div>
      </section>

      {/* Why Choose Funmiforever Section */}
      <section className="max-w-7xl mx-auto px-4 py-12">
        <div className="bg-gradient-to-br from-white to-[#F5F9FF] rounded-3xl p-8 sm:p-14 shadow-xl border border-blue-100">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-5 space-y-6">
              <span className="text-xs font-black text-[#EC087B] uppercase tracking-widest bg-pink-50 px-3.5 py-1.5 rounded-full border border-pink-100">
                Our Core Promise
              </span>
              <h2 className="text-3xl sm:text-4xl font-black text-[#082D69] tracking-tight">
                Why Choose Funmiforever?
              </h2>
              <blockquote className="border-l-4 border-[#EC087B] pl-4 italic text-sm text-slate-700 font-medium">
                "We put our customers' interests first, meeting their needs in a special way. Comfort travels and affordability is key."
              </blockquote>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                We take the stress out of travel planning and relocation. Every itinerary is crafted around your unique goals, dates, and budget.
              </p>
              <div>
                <button
                  onClick={() => setActiveTab('about')}
                  className="bg-[#082D69] hover:bg-[#06214d] text-white font-bold px-8 py-3.5 rounded-full text-xs shadow-lg transition"
                >
                  Learn More About Our Mission →
                </button>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="bg-white p-6 rounded-3xl shadow-md border border-slate-100 space-y-3">
                <div className="w-12 h-12 bg-pink-50 text-[#EC087B] rounded-2xl flex items-center justify-center font-bold text-xl">💎</div>
                <h4 className="font-bold text-base text-[#082D69]">Affordable Travel Solutions</h4>
                <p className="text-xs text-slate-600 leading-relaxed">Cost-effective options tailored to deliver maximum value without compromising on comfort.</p>
              </div>

              <div className="bg-white p-6 rounded-3xl shadow-md border border-slate-100 space-y-3">
                <div className="w-12 h-12 bg-blue-50 text-[#082D69] rounded-2xl flex items-center justify-center font-bold text-xl">🤝</div>
                <h4 className="font-bold text-base text-[#082D69]">Personalized Support</h4>
                <p className="text-xs text-slate-600 leading-relaxed">Dedicated one-on-one attention from initial enquiry to your safe return home.</p>
              </div>

              <div className="bg-white p-6 rounded-3xl shadow-md border border-slate-100 space-y-3">
                <div className="w-12 h-12 bg-teal-50 text-[#079C9C] rounded-2xl flex items-center justify-center font-bold text-xl">🛡️</div>
                <h4 className="font-bold text-base text-[#082D69]">Trusted & Secure Bookings</h4>
                <p className="text-xs text-slate-600 leading-relaxed">Reliable guidance and verified partner connections for total peace of mind.</p>
              </div>

              <div className="bg-white p-6 rounded-3xl shadow-md border border-slate-100 space-y-3">
                <div className="w-12 h-12 bg-sky-50 text-[#19A9E8] rounded-2xl flex items-center justify-center font-bold text-xl">⭐</div>
                <h4 className="font-bold text-base text-[#082D69]">Expert Travel Advice</h4>
                <p className="text-xs text-slate-600 leading-relaxed">In-depth destination insights and professional tips for memorable adventures.</p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Featured Travel Inspiration Preview */}
      {articles.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 py-8">
          <div className="flex justify-between items-end mb-8">
            <div>
              <span className="text-xs font-black text-[#EC087B] uppercase tracking-widest">Travel Guides & Tips</span>
              <h2 className="text-3xl font-black text-[#082D69]">Travel Inspiration</h2>
            </div>
            <button
              onClick={() => setActiveTab('inspiration')}
              className="text-xs font-bold text-[#082D69] hover:text-[#EC087B] flex items-center gap-1 transition"
            >
              View All Guides →
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {articles.slice(0, 2).map((article) => (
              <div key={article.id} className="bg-white rounded-3xl overflow-hidden shadow-xl border border-slate-100 flex flex-col sm:flex-row group">
                <div className="sm:w-1/2 aspect-video sm:aspect-auto overflow-hidden">
                  <img src={article.image} alt={article.title} className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
                </div>
                <div className="sm:w-1/2 p-8 flex flex-col justify-between">
                  <div>
                    <span className="text-[10px] font-black text-[#19A9E8] uppercase tracking-wider">{article.category}</span>
                    <h3 className="font-bold text-lg text-[#082D69] mt-2 mb-3 group-hover:text-[#EC087B] transition">{article.title}</h3>
                    <p className="text-xs text-slate-600 leading-relaxed line-clamp-3">{article.summary}</p>
                  </div>
                  <div className="pt-6 flex justify-between items-center text-xs text-slate-400 font-semibold border-t border-slate-100">
                    <span>{article.date}</span>
                    <span>{article.readTime}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Large Consultation Call-to-Action Banner */}
      <section className="max-w-7xl mx-auto px-4">
        <div className="bg-gradient-to-r from-[#082D69] via-[#104396] to-[#079C9C] rounded-3xl p-10 sm:p-14 text-white shadow-2xl flex flex-col lg:flex-row items-center justify-between gap-8 relative overflow-hidden">
          <div className="space-y-3 text-center lg:text-left z-10">
            <div className="inline-flex items-center gap-2 bg-white/10 px-4 py-1.5 rounded-full text-xs font-semibold text-[#F7C52B]">
              <Calendar className="w-4 h-4" /> 30-Minute Expert Consultation
            </div>
            <h2 className="text-2xl sm:text-4xl font-black tracking-tight">
              Ready to Start Your Journey?
            </h2>
            <p className="text-xs sm:text-sm text-slate-200 max-w-xl leading-relaxed">
              Book a consultation session with our experts today. Let's plan your travel, Calgary stay, or wellness journey together.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 z-10">
            <button
              onClick={openConsultation}
              className="bg-white hover:bg-slate-100 text-[#082D69] font-black px-8 py-4 rounded-full shadow-2xl transition flex items-center justify-center gap-2 text-sm transform hover:scale-105"
            >
              <Calendar className="w-4 h-4 text-[#EC087B]" /> Book Consultation Now →
            </button>
            <button
              onClick={() => openEnquiryModal('General Travel Enquiry')}
              className="bg-[#EC087B] hover:bg-[#d0066c] text-white font-bold px-8 py-4 rounded-full shadow-2xl transition flex items-center justify-center gap-2 text-sm transform hover:scale-105"
            >
              Send Enquiry
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
