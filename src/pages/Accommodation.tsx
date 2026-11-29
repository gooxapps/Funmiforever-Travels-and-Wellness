import React, { useState } from 'react';
import { Building, Home, Calendar, MapPin, CheckCircle, ExternalLink, Send, Sparkles } from 'lucide-react';
import { Settings } from '../types';

interface AccommodationProps {
  settings: Settings | null;
  openConsultation: () => void;
}

export const Accommodation: React.FC<AccommodationProps> = ({ settings, openConsultation }) => {
  const airbnbUrl = settings?.airbnbBookingUrl;

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [arrivalDate, setArrivalDate] = useState('');
  const [departureDate, setDepartureDate] = useState('');
  const [guests, setGuests] = useState(1);
  const [area, setArea] = useState('Calgary NW');
  const [budget, setBudget] = useState('$1,500 - $3,000');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError('');

    try {
      const res = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName,
          email,
          phone,
          service: 'Airbnb & Calgary Short-Term Stay',
          category: 'accommodation',
          destination: area,
          travelDate: arrivalDate,
          travellers: guests,
          budget,
          message: `Arrival: ${arrivalDate} | Departure: ${departureDate} | Area: ${area} | ${message}`
        })
      });
      const data = await res.json();
      if (data.success) {
        setSuccess(true);
      } else {
        setError('Failed to submit accommodation enquiry.');
      }
    } catch (err) {
      setError('Network error. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 space-y-12">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <span className="bg-pink-50 text-[#EC087B] text-xs font-black px-4 py-1.5 rounded-full uppercase tracking-widest border border-pink-100">
          Stays & Concierge Support
        </span>
        <h1 className="text-3xl sm:text-5xl font-black text-[#082D69] tracking-tight">
          Comfortable Stays in Calgary & Beyond
        </h1>
        <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
          Coming to Calgary? Let us help you explore accommodation options, Airbnb rentals, and concierge support to make your stay feel like home.
        </p>
      </div>

      {/* Hero Card */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-white rounded-3xl p-8 sm:p-12 shadow-xl border border-slate-100">
        <div className="lg:col-span-6 space-y-6">
          <div className="inline-flex items-center gap-2 text-xs font-bold text-[#079C9C]">
            <Sparkles className="w-4 h-4" /> Vetted Stays & Local Concierge
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-[#082D69]">
            Your Home Away From Home in Calgary
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            Whether visiting for tourism, relocation, or business, finding the right place to stay is crucial. We coordinate comfortable short-term rentals, Airbnb accommodations, check-in planning, and local arrival assistance.
          </p>
          <div className="flex flex-wrap gap-4 pt-2">
            {airbnbUrl && (
              <a
                href={airbnbUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#EC087B] hover:bg-[#d0066c] text-white font-bold px-6 py-3 rounded-xl text-xs shadow transition flex items-center gap-2"
              >
                View Airbnb Listings <ExternalLink className="w-4 h-4" />
              </a>
            )}
            <button
              onClick={openConsultation}
              className="bg-[#082D69] hover:bg-[#06214d] text-white font-bold px-6 py-3 rounded-xl text-xs shadow transition flex items-center gap-2"
            >
              <Calendar className="w-4 h-4 text-[#F7C52B]" /> Book Stay Consultation
            </button>
          </div>
        </div>

        <div className="lg:col-span-6 aspect-video rounded-2xl overflow-hidden shadow-lg">
          <img 
            src="https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1000&q=80" 
            alt="Calgary accommodation stay" 
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      {/* Accommodation Enquiry Form */}
      <div className="bg-gradient-to-br from-[#082D69] to-[#104396] rounded-3xl p-8 sm:p-12 text-white shadow-2xl max-w-4xl mx-auto">
        <div className="text-center max-w-xl mx-auto mb-8 space-y-2">
          <h3 className="text-2xl font-black">Request Accommodation Assistance</h3>
          <p className="text-xs text-slate-200">Fill out your stay details below and our team will match you with suitable options in Calgary.</p>
        </div>

        {success ? (
          <div className="bg-white text-slate-800 rounded-2xl p-8 text-center space-y-4">
            <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
              <CheckCircle className="w-10 h-10" />
            </div>
            <h4 className="text-xl font-bold">Accommodation Enquiry Received!</h4>
            <p className="text-xs text-slate-600">Thank you, {fullName}. Our Calgary accommodation specialist will contact you shortly.</p>
            <button
              onClick={() => setSuccess(false)}
              className="bg-[#082D69] text-white px-6 py-2.5 rounded-xl text-xs font-bold hover:bg-[#06214d] transition"
            >
              Submit Another Enquiry
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            {error && (
              <div className="bg-rose-500/20 text-white p-3 rounded-xl text-xs border border-rose-300">
                {error}
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-200 mb-1">Full Name *</label>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Your full name"
                  className="w-full text-xs px-3.5 py-2.5 rounded-xl bg-white/15 text-white placeholder-slate-300 border border-white/20 focus:outline-none focus:ring-2 focus:ring-[#F7C52B]"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-200 mb-1">Email Address *</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full text-xs px-3.5 py-2.5 rounded-xl bg-white/15 text-white placeholder-slate-300 border border-white/20 focus:outline-none focus:ring-2 focus:ring-[#F7C52B]"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-200 mb-1">Phone Number *</label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+1 (403) 000-0000"
                  className="w-full text-xs px-3.5 py-2.5 rounded-xl bg-white/15 text-white placeholder-slate-300 border border-white/20 focus:outline-none focus:ring-2 focus:ring-[#F7C52B]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-200 mb-1">Arrival Date *</label>
                <input
                  type="date"
                  required
                  value={arrivalDate}
                  onChange={(e) => setArrivalDate(e.target.value)}
                  className="w-full text-xs px-3 py-2.5 rounded-xl bg-white/15 text-white border border-white/20 focus:outline-none focus:ring-2 focus:ring-[#F7C52B]"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-200 mb-1">Departure Date *</label>
                <input
                  type="date"
                  required
                  value={departureDate}
                  onChange={(e) => setDepartureDate(e.target.value)}
                  className="w-full text-xs px-3 py-2.5 rounded-xl bg-white/15 text-white border border-white/20 focus:outline-none focus:ring-2 focus:ring-[#F7C52B]"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-200 mb-1">Preferred Area in Calgary</label>
                <input
                  type="text"
                  value={area}
                  onChange={(e) => setArea(e.target.value)}
                  placeholder="e.g. NW Calgary, Downtown"
                  className="w-full text-xs px-3.5 py-2.5 rounded-xl bg-white/15 text-white placeholder-slate-300 border border-white/20 focus:outline-none focus:ring-2 focus:ring-[#F7C52B]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-200 mb-1">Number of Guests</label>
                <input
                  type="number"
                  min="1"
                  value={guests}
                  onChange={(e) => setGuests(Number(e.target.value))}
                  className="w-full text-xs px-3.5 py-2.5 rounded-xl bg-white/15 text-white border border-white/20 focus:outline-none focus:ring-2 focus:ring-[#F7C52B]"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-200 mb-1">Budget Range</label>
                <select
                  value={budget}
                  onChange={(e) => setBudget(e.target.value)}
                  className="w-full text-xs px-3.5 py-2.5 rounded-xl bg-[#082D69] text-white border border-white/20 focus:outline-none focus:ring-2 focus:ring-[#F7C52B]"
                >
                  <option value="$1,000 - $1,500/mo">$1,000 - $1,500 / month</option>
                  <option value="$1,500 - $3,000/mo">$1,500 - $3,000 / month</option>
                  <option value="$3,000+/mo">$3,000+ / month</option>
                  <option value="Short-term nightly rates">Short-term nightly rates</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-200 mb-1">Special Requirements / Concierge Notes</label>
              <textarea
                rows={3}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Let us know about pet policies, parking needs, or airport pickup assistance..."
                className="w-full text-xs px-3.5 py-2.5 rounded-xl bg-white/15 text-white placeholder-slate-300 border border-white/20 focus:outline-none focus:ring-2 focus:ring-[#F7C52B]"
              />
            </div>

            <div className="pt-2 text-center">
              <button
                type="submit"
                disabled={submitting}
                className="bg-[#EC087B] hover:bg-[#d0066c] text-white font-bold px-8 py-3.5 rounded-xl text-xs shadow-xl transition inline-flex items-center gap-2 disabled:opacity-50"
              >
                {submitting ? 'Submitting Enquiry...' : <>Submit Stay Enquiry <Send className="w-4 h-4" /></>}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
