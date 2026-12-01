import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle, Sparkles, Instagram, Youtube, Facebook, Linkedin } from 'lucide-react';
import { Settings } from '../types';

interface ContactProps {
  settings: Settings | null;
}

export const Contact: React.FC<ContactProps> = ({ settings }) => {
  const currentSettings = settings || {
    location: "Calgary, Alberta, Canada",
    email: "info@funmiforevertravels.com",
    phone: "+1 (403) 555-0199",
    facebookUrl: "https://facebook.com",
    instagramUrl: "https://www.instagram.com/funmiforever?cnvx=MWhsaXNtMTIxYmY3ZQ%3D%3D&utm_source=qr",
    youtubeUrl: "https://youtube.com/@funmiforever?si=IzfLvVm8FIYaRONW",
    linkedinUrl: "https://linkedin.com",
  };

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState('General Enquiry');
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
          service,
          category: 'general',
          message
        })
      });
      const data = await res.json();
      if (data.success) {
        setSuccess(true);
      } else {
        setError('Failed to send message. Please try again.');
      }
    } catch (err) {
      setError('Network error. Please check your connection.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 space-y-12">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <span className="bg-blue-50 text-[#082D69] text-xs font-black px-4 py-1.5 rounded-full uppercase tracking-widest border border-blue-100">
          Get in Touch
        </span>
        <h1 className="text-3xl sm:text-5xl font-black text-[#082D69] tracking-tight">
          Contact Funmiforever
        </h1>
        <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
          Have questions about our travel services, Calgary accommodations, or wellness support? We are here to help you every step of the way.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Contact Details */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-[#082D69] text-white rounded-3xl p-8 shadow-xl space-y-8">
            <div className="space-y-2">
              <span className="text-xs font-bold text-[#F7C52B] uppercase tracking-wider">Reach Out Directly</span>
              <h3 className="text-2xl font-bold">We'd Love to Hear From You</h3>
              <p className="text-xs text-slate-300">Our team puts your interests first with comfort and care.</p>
            </div>

            <ul className="space-y-6 text-xs">
              <li className="flex items-start gap-4">
                <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5 text-[#19A9E8]" />
                </div>
                <div>
                  <p className="font-bold text-slate-300 uppercase text-[10px]">Office Location</p>
                  <p className="text-sm font-semibold text-white mt-0.5">{currentSettings.location}</p>
                </div>
              </li>

              <li className="flex items-start gap-4">
                <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5 text-[#19A9E8]" />
                </div>
                <div>
                  <p className="font-bold text-slate-300 uppercase text-[10px]">Email Address</p>
                  <a href={`mailto:${currentSettings.email}`} className="text-sm font-semibold text-white hover:underline mt-0.5 block">
                    {currentSettings.email}
                  </a>
                </div>
              </li>

              <li className="flex items-start gap-4">
                <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5 text-[#19A9E8]" />
                </div>
                <div>
                  <p className="font-bold text-slate-300 uppercase text-[10px]">Phone Number</p>
                  <a href={`tel:${currentSettings.phone}`} className="text-sm font-semibold text-white hover:underline mt-0.5 block">
                    {currentSettings.phone}
                  </a>
                </div>
              </li>
            </ul>

            <div className="pt-4 border-t border-white/10 space-y-3">
              <p className="text-[10px] font-bold text-slate-300 uppercase tracking-wider">Follow Us Online</p>
              <div className="flex items-center gap-3">
                <a 
                  href={currentSettings.instagramUrl} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  aria-label="Instagram"
                  className="flex items-center gap-2 bg-gradient-to-r from-[#F58529] via-[#DD2A7B] to-[#8134AF] hover:opacity-90 text-white text-xs font-bold px-3.5 py-2 rounded-xl transition shadow-md"
                >
                  <Instagram className="w-4 h-4" /> Instagram
                </a>
                <a 
                  href={currentSettings.youtubeUrl} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  aria-label="YouTube"
                  className="flex items-center gap-2 bg-[#FF0000] hover:bg-[#cc0000] text-white text-xs font-bold px-3.5 py-2 rounded-xl transition shadow-md"
                >
                  <Youtube className="w-4 h-4" /> YouTube
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="lg:col-span-7 bg-white rounded-3xl p-8 sm:p-10 shadow-xl border border-slate-100">
          <div className="mb-6 space-y-1">
            <h3 className="text-xl font-bold text-[#082D69]">Send Us a Message</h3>
            <p className="text-xs text-slate-600">Fill out the form below and we will get back to you promptly.</p>
          </div>

          {success ? (
            <div className="text-center py-12 space-y-4">
              <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                <CheckCircle className="w-10 h-10" />
              </div>
              <h4 className="text-xl font-bold text-slate-800">Message Sent Successfully!</h4>
              <p className="text-xs text-slate-600 max-w-sm mx-auto">Thank you for contacting Funmiforever. We have received your message and will respond shortly.</p>
              <button
                onClick={() => setSuccess(false)}
                className="bg-[#082D69] text-white px-6 py-2.5 rounded-xl text-xs font-bold hover:bg-[#06214d] transition"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {error && (
                <div className="bg-rose-50 text-rose-700 p-3 rounded-xl text-xs font-medium border border-rose-200">
                  {error}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Full Name *</label>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Your full name"
                    className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#082D69]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Email Address *</label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#082D69]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Phone Number *</label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+1 (403) 000-0000"
                    className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#082D69]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Topic / Service</label>
                  <select
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                    className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#082D69] bg-white"
                  >
                    <option value="General Enquiry">General Enquiry</option>
                    <option value="Travel Services & Visa">Travel Services & Visa</option>
                    <option value="Airbnb & Calgary Stays">Airbnb & Calgary Stays</option>
                    <option value="Wellness & Social Support">Wellness & Social Support</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Your Message *</label>
                <textarea
                  required
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="How can we assist you today?"
                  className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#082D69]"
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full bg-[#EC087B] hover:bg-[#d0066c] text-white font-bold py-3.5 rounded-xl text-xs shadow-md transition flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  {submitting ? 'Sending Message...' : <>Send Message <Send className="w-4 h-4" /></>}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
