import React, { useState, useEffect } from 'react';
import { 
  LayoutDashboard, Settings as SettingsIcon, Image as ImageIcon, FileText, Plane, 
  Building, HeartHandshake, Calendar, Users, MessageSquare, HelpCircle, Star, 
  BookOpen, Shield, Lock, CheckCircle, Search, Trash2, Edit, Plus, X, LogOut, ExternalLink, RefreshCw 
} from 'lucide-react';
import { ServiceItem, Enquiry, FaqItem, TestimonialItem, ArticleItem, Settings } from '../types';

interface AdminDashboardProps {
  setActiveTab: (tab: string) => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({ setActiveTab }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [username, setUsername] = useState('admin');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');

  const [activeAdminTab, setActiveAdminTab] = useState('dashboard');
  const [stats, setStats] = useState<any>(null);
  const [enquiries, setEnquiries] = useState<Enquiry[]>([]);
  const [services, setServices] = useState<ServiceItem[]>([]);
  const [faqs, setFaqs] = useState<FaqItem[]>([]);
  const [testimonials, setTestimonials] = useState<TestimonialItem[]>([]);
  const [articles, setArticles] = useState<ArticleItem[]>([]);
  const [settings, setSettings] = useState<Settings | null>(null);

  const [loading, setLoading] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');

  // Fetch admin data
  const loadAdminData = async () => {
    try {
      setLoading(true);
      const [statsRes, enqRes, srvRes, faqRes, testRes, artRes, setRes] = await Promise.all([
        fetch('/api/stats').then(r => r.json()),
        fetch('/api/enquiries').then(r => r.json()),
        fetch('/api/services').then(r => r.json()),
        fetch('/api/faqs').then(r => r.json()),
        fetch('/api/testimonials').then(r => r.json()),
        fetch('/api/articles').then(r => r.json()),
        fetch('/api/settings').then(r => r.json()),
      ]);

      setStats(statsRes);
      setEnquiries(enqRes);
      setServices(srvRes);
      setFaqs(faqRes);
      setTestimonials(testRes);
      setArticles(artRes);
      setSettings(setRes);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const token = localStorage.getItem('funmi_admin_token');
    if (token) {
      setIsAuthenticated(true);
      loadAdminData();
    }
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');
    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password })
      });
      const data = await res.json();
      if (data.success) {
        localStorage.setItem('funmi_admin_token', data.token);
        setIsAuthenticated(true);
        loadAdminData();
      } else {
        setLoginError(data.error || 'Invalid credentials');
      }
    } catch (err) {
      setLoginError('Login error. Check connection.');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('funmi_admin_token');
    setIsAuthenticated(false);
    setActiveTab('home');
  };

  const handleUpdateSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!settings) return;
    try {
      const res = await fetch('/api/settings', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(settings)
      });
      const data = await res.json();
      if (data.success) {
        setSuccessMsg('Settings updated successfully!');
        setTimeout(() => setSuccessMsg(''), 3000);
      }
    } catch (err) {
      alert('Failed to update settings');
    }
  };

  const updateEnquiryStatus = async (id: string, status: string) => {
    try {
      await fetch(`/api/enquiries/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status })
      });
      loadAdminData();
    } catch (err) {
      alert('Failed to update enquiry status');
    }
  };

  const deleteEnquiry = async (id: string) => {
    if (!confirm('Are you sure you want to delete this enquiry?')) return;
    try {
      await fetch(`/api/enquiries/${id}`, { method: 'DELETE' });
      loadAdminData();
    } catch (err) {
      alert('Failed to delete enquiry');
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center px-4 py-12">
        <div className="bg-white rounded-3xl p-8 sm:p-10 shadow-2xl border border-slate-100 max-w-md w-full space-y-6">
          <div className="text-center space-y-2">
            <div className="w-16 h-16 bg-[#082D69] text-white rounded-2xl flex items-center justify-center mx-auto shadow-lg">
              <Shield className="w-8 h-8 text-[#F7C52B]" />
            </div>
            <h2 className="text-2xl font-black text-[#082D69]">Admin Portal Login</h2>
            <p className="text-xs text-slate-500">Secure access for Funmiforever administrators</p>
            <p className="text-[11px] bg-amber-50 text-amber-800 p-2 rounded-xl font-medium border border-amber-200">
              Demo Credentials: <span className="font-bold">admin</span> / <span className="font-bold">funmiforever2026</span>
            </p>
          </div>

          {loginError && (
            <div className="bg-rose-50 text-rose-700 p-3 rounded-xl text-xs font-medium border border-rose-200">
              {loginError}
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Username</label>
              <input
                type="text"
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full text-xs px-3.5 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#082D69]"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Password</label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••••"
                className="w-full text-xs px-3.5 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#082D69]"
              />
            </div>
            <button
              type="submit"
              className="w-full bg-[#EC087B] hover:bg-[#d0066c] text-white font-bold py-3.5 rounded-xl text-xs shadow-md transition"
            >
              Secure Login
            </button>
          </form>

          <div className="text-center pt-2">
            <button onClick={() => setActiveTab('home')} className="text-xs text-slate-500 hover:text-[#082D69] font-medium">
              ← Return to Public Website
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F5F9FF] flex flex-col lg:flex-row">
      {/* Admin Sidebar */}
      <aside className="w-full lg:w-72 bg-[#082D69] text-white p-6 space-y-6 shrink-0 shadow-2xl">
        <div className="flex items-center justify-between border-b border-white/10 pb-4">
          <div className="flex items-center gap-3">
            <img src="/public/assets/aistudio/image_c6052cda.png" alt="Logo" className="w-10 h-10 object-contain rounded-full bg-white p-0.5" />
            <div>
              <h3 className="font-black text-sm tracking-tight">FUNMIFOREVER</h3>
              <p className="text-[9px] text-[#F7C52B] font-bold uppercase">Admin Dashboard</p>
            </div>
          </div>
          <button onClick={handleLogout} title="Logout" className="text-slate-300 hover:text-rose-400 p-1.5 rounded-lg hover:bg-white/10 transition">
            <LogOut className="w-4 h-4" />
          </button>
        </div>

        <nav className="space-y-1 text-xs font-medium">
          <p className="text-[10px] uppercase text-[#F7C52B] font-black px-3 py-1 tracking-wider">Main Management</p>
          <button 
            onClick={() => setActiveAdminTab('dashboard')}
            className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl transition ${activeAdminTab === 'dashboard' ? 'bg-[#EC087B] text-white font-bold shadow' : 'text-slate-300 hover:bg-white/10'}`}
          >
            <LayoutDashboard className="w-4 h-4" /> Dashboard Overview
          </button>
          <button 
            onClick={() => setActiveAdminTab('enquiries')}
            className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl transition ${activeAdminTab === 'enquiries' ? 'bg-[#EC087B] text-white font-bold shadow' : 'text-slate-300 hover:bg-white/10'}`}
          >
            <FileText className="w-4 h-4" /> Enquiries & Leads ({enquiries.length})
          </button>
          <button 
            onClick={() => setActiveAdminTab('services')}
            className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl transition ${activeAdminTab === 'services' ? 'bg-[#EC087B] text-white font-bold shadow' : 'text-slate-300 hover:bg-white/10'}`}
          >
            <Plane className="w-4 h-4" /> Services Management
          </button>
          <button 
            onClick={() => setActiveAdminTab('settings')}
            className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl transition ${activeAdminTab === 'settings' ? 'bg-[#EC087B] text-white font-bold shadow' : 'text-slate-300 hover:bg-white/10'}`}
          >
            <SettingsIcon className="w-4 h-4" /> Website Settings & Links
          </button>
          <button 
            onClick={() => setActiveAdminTab('faqs')}
            className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl transition ${activeAdminTab === 'faqs' ? 'bg-[#EC087B] text-white font-bold shadow' : 'text-slate-300 hover:bg-white/10'}`}
          >
            <HelpCircle className="w-4 h-4" /> FAQ Management
          </button>
          <button 
            onClick={() => setActiveAdminTab('testimonials')}
            className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl transition ${activeAdminTab === 'testimonials' ? 'bg-[#EC087B] text-white font-bold shadow' : 'text-slate-300 hover:bg-white/10'}`}
          >
            <Star className="w-4 h-4" /> Testimonials
          </button>
          <button 
            onClick={() => setActiveAdminTab('articles')}
            className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl transition ${activeAdminTab === 'articles' ? 'bg-[#EC087B] text-white font-bold shadow' : 'text-slate-300 hover:bg-white/10'}`}
          >
            <BookOpen className="w-4 h-4" /> Travel Inspiration
          </button>

          <p className="text-[10px] uppercase text-[#F7C52B] font-black px-3 pt-4 pb-1 tracking-wider">Locked Premium Modules</p>
          {[
            "Advanced CRM & Leads", "Automated Email Sequences", "Consultation Reminders", 
            "Advanced Analytics", "Newsletter Automation", "WhatsApp Business Bot", 
            "Customer Loyalty Club", "Advanced Calendar Sync"
          ].map((mod, idx) => (
            <button 
              key={idx}
              onClick={() => setActiveAdminTab(`premium-${idx}`)}
              className={`w-full flex items-center justify-between px-3.5 py-2 rounded-xl text-slate-400 hover:bg-white/5 transition ${activeAdminTab === `premium-${idx}` ? 'bg-white/10 text-white font-bold' : ''}`}
            >
              <span className="flex items-center gap-2 truncate"><Lock className="w-3.5 h-3.5 text-amber-400 shrink-0" /> {mod}</span>
              <span className="bg-amber-400/20 text-amber-300 text-[9px] font-bold px-1.5 py-0.5 rounded">PRO</span>
            </button>
          ))}
        </nav>

        <div className="pt-4 border-t border-white/10">
          <button onClick={() => setActiveTab('home')} className="w-full bg-white/10 hover:bg-white/20 text-white py-2.5 rounded-xl text-xs font-bold transition">
            View Public Website →
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 p-6 sm:p-10 overflow-y-auto space-y-8">
        {successMsg && (
          <div className="bg-emerald-50 text-emerald-800 p-4 rounded-2xl text-xs font-bold border border-emerald-200 shadow-sm flex items-center gap-2">
            <CheckCircle className="w-5 h-5 text-emerald-600" /> {successMsg}
          </div>
        )}

        {/* 1. Dashboard Overview */}
        {activeAdminTab === 'dashboard' && stats && (
          <div className="space-y-8">
            <div className="flex justify-between items-center">
              <div>
                <h1 className="text-2xl font-black text-[#082D69]">Dashboard Overview</h1>
                <p className="text-xs text-slate-500">Welcome back, Super Admin. Here is your business activity summary.</p>
              </div>
              <button onClick={loadAdminData} className="bg-white hover:bg-slate-50 text-[#082D69] px-4 py-2 rounded-xl text-xs font-bold shadow-sm border border-slate-200 flex items-center gap-1.5">
                <RefreshCw className="w-3.5 h-3.5" /> Refresh Data
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-white p-6 rounded-2xl shadow-md border border-slate-100 space-y-2">
                <p className="text-xs font-bold text-slate-400 uppercase">Total Enquiries</p>
                <p className="text-3xl font-black text-[#082D69]">{stats.totalEnquiries}</p>
                <p className="text-[11px] text-emerald-600 font-semibold">{stats.newEnquiries} new enquiries pending</p>
              </div>

              <div className="bg-white p-6 rounded-2xl shadow-md border border-slate-100 space-y-2">
                <p className="text-xs font-bold text-slate-400 uppercase">Travel & Visa Enquiries</p>
                <p className="text-3xl font-black text-[#EC087B]">{stats.travelEnquiries}</p>
                <p className="text-[11px] text-slate-500">Flights, visas, cruises & tours</p>
              </div>

              <div className="bg-white p-6 rounded-2xl shadow-md border border-slate-100 space-y-2">
                <p className="text-xs font-bold text-slate-400 uppercase">Accommodation Stays</p>
                <p className="text-3xl font-black text-[#079C9C]">{stats.accommodationEnquiries}</p>
                <p className="text-[11px] text-slate-500">Calgary Airbnb & short stays</p>
              </div>

              <div className="bg-white p-6 rounded-2xl shadow-md border border-slate-100 space-y-2">
                <p className="text-xs font-bold text-slate-400 uppercase">Wellness & Support</p>
                <p className="text-3xl font-black text-[#19A9E8]">{stats.wellnessEnquiries}</p>
                <p className="text-[11px] text-slate-500">Lifestyle guidance & connections</p>
              </div>
            </div>

            {/* Recent Enquiries Table */}
            <div className="bg-white rounded-2xl shadow-md border border-slate-100 p-6 space-y-4">
              <h3 className="font-bold text-lg text-[#082D69]">Recent Enquiries & Booking Leads</h3>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="bg-[#F5F9FF] text-slate-700 uppercase text-[10px] font-bold">
                      <th className="p-3 rounded-l-xl">Client</th>
                      <th className="p-3">Service</th>
                      <th className="p-3">Contact</th>
                      <th className="p-3">Status</th>
                      <th className="p-3 rounded-r-xl">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {enquiries.slice(0, 5).map((enq) => (
                      <tr key={enq.id} className="hover:bg-slate-50">
                        <td className="p-3 font-semibold text-slate-800">{enq.fullName}</td>
                        <td className="p-3 text-slate-600">{enq.service}</td>
                        <td className="p-3 text-slate-500">{enq.email} <br /> {enq.phone}</td>
                        <td className="p-3">
                          <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${enq.status === 'New' ? 'bg-amber-100 text-amber-800' : 'bg-emerald-100 text-emerald-800'}`}>
                            {enq.status}
                          </span>
                        </td>
                        <td className="p-3">
                          <button onClick={() => setActiveAdminTab('enquiries')} className="text-[#19A9E8] font-bold hover:underline">
                            View Details →
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* 2. Enquiries Management */}
        {activeAdminTab === 'enquiries' && (
          <div className="space-y-6">
            <h1 className="text-2xl font-black text-[#082D69]">Enquiries & Customer Leads</h1>
            <div className="bg-white rounded-2xl shadow-md border border-slate-100 p-6 space-y-4">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="bg-[#F5F9FF] text-slate-700 uppercase text-[10px] font-bold">
                      <th className="p-3">Date</th>
                      <th className="p-3">Client Name</th>
                      <th className="p-3">Service</th>
                      <th className="p-3">Destination / Details</th>
                      <th className="p-3">Status</th>
                      <th className="p-3">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {enquiries.map((enq) => (
                      <tr key={enq.id} className="hover:bg-slate-50">
                        <td className="p-3 text-slate-500">{new Date(enq.createdAt).toLocaleDateString()}</td>
                        <td className="p-3 font-semibold text-slate-800">
                          {enq.fullName} <br />
                          <span className="text-[10px] font-normal text-slate-400">{enq.email} • {enq.phone}</span>
                        </td>
                        <td className="p-3 font-medium text-[#082D69]">{enq.service}</td>
                        <td className="p-3 text-slate-600">
                          {enq.destination ? `Dest: ${enq.destination}` : ''} <br />
                          <span className="italic text-[11px] text-slate-500">"{enq.message}"</span>
                        </td>
                        <td className="p-3">
                          <select
                            value={enq.status}
                            onChange={(e) => updateEnquiryStatus(enq.id, e.target.value)}
                            className="bg-slate-100 text-xs p-1 rounded font-bold"
                          >
                            <option value="New">New</option>
                            <option value="Contacted">Contacted</option>
                            <option value="Consultation Scheduled">Consultation Scheduled</option>
                            <option value="In Progress">In Progress</option>
                            <option value="Completed">Completed</option>
                            <option value="Closed">Closed</option>
                          </select>
                        </td>
                        <td className="p-3">
                          <button onClick={() => deleteEnquiry(enq.id)} className="text-rose-600 hover:text-rose-800 p-1" title="Delete">
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* 3. Services Management */}
        {activeAdminTab === 'services' && (
          <div className="space-y-6">
            <h1 className="text-2xl font-black text-[#082D69]">Services Management</h1>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {services.map((srv) => (
                <div key={srv.id} className="bg-white rounded-2xl p-6 shadow-md border border-slate-100 flex justify-between items-start gap-4">
                  <div className="space-y-2">
                    <span className="bg-blue-50 text-[#082D69] text-[9px] font-bold px-2.5 py-0.5 rounded uppercase">
                      {srv.category}
                    </span>
                    <h3 className="font-bold text-base text-[#082D69]">{srv.title}</h3>
                    <p className="text-xs text-slate-600 leading-relaxed">{srv.shortDescription}</p>
                  </div>
                  <img src={srv.image} alt="" className="w-20 h-20 object-cover rounded-xl shrink-0" />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 4. Settings & Booking URLs */}
        {activeAdminTab === 'settings' && settings && (
          <div className="space-y-6">
            <h1 className="text-2xl font-black text-[#082D69]">Website Settings & Booking Links</h1>
            <form onSubmit={handleUpdateSettings} className="bg-white rounded-3xl p-8 shadow-xl border border-slate-100 space-y-6 max-w-3xl">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Calendly Booking URL</label>
                  <input
                    type="url"
                    value={settings.calendlyUrl}
                    onChange={(e) => setSettings({ ...settings, calendlyUrl: e.target.value })}
                    className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-slate-200"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">External Flight Booking URL</label>
                  <input
                    type="url"
                    value={settings.flightBookingUrl}
                    onChange={(e) => setSettings({ ...settings, flightBookingUrl: e.target.value })}
                    placeholder="https://partner-flight-portal.com"
                    className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-slate-200"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Airbnb Public Booking URL</label>
                  <input
                    type="url"
                    value={settings.airbnbBookingUrl}
                    onChange={(e) => setSettings({ ...settings, airbnbBookingUrl: e.target.value })}
                    placeholder="https://airbnb.com/h/your-property"
                    className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-slate-200"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">WhatsApp Phone Number</label>
                  <input
                    type="text"
                    value={settings.whatsappNumber}
                    onChange={(e) => setSettings({ ...settings, whatsappNumber: e.target.value })}
                    className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-slate-200"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Business Email</label>
                  <input
                    type="email"
                    value={settings.email}
                    onChange={(e) => setSettings({ ...settings, email: e.target.value })}
                    className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-slate-200"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Business Phone</label>
                  <input
                    type="text"
                    value={settings.phone}
                    onChange={(e) => setSettings({ ...settings, phone: e.target.value })}
                    className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-slate-200"
                  />
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="bg-[#EC087B] hover:bg-[#d0066c] text-white font-bold px-8 py-3 rounded-xl text-xs shadow-md transition"
                >
                  Save Settings
                </button>
              </div>
            </form>
          </div>
        )}

        {/* 5. FAQs */}
        {activeAdminTab === 'faqs' && (
          <div className="space-y-6">
            <h1 className="text-2xl font-black text-[#082D69]">FAQ Management</h1>
            <div className="bg-white rounded-2xl shadow-md border border-slate-100 p-6 space-y-4">
              {faqs.map((faq) => (
                <div key={faq.id} className="border-b border-slate-100 pb-4 space-y-1">
                  <span className="text-[10px] font-bold text-[#EC087B] uppercase">{faq.category}</span>
                  <h4 className="font-bold text-sm text-[#082D69]">{faq.question}</h4>
                  <p className="text-xs text-slate-600">{faq.answer}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 6. Testimonials */}
        {activeAdminTab === 'testimonials' && (
          <div className="space-y-6">
            <h1 className="text-2xl font-black text-[#082D69]">Customer Testimonials</h1>
            <div className="bg-white rounded-2xl shadow-md border border-slate-100 p-6 space-y-4">
              {testimonials.map((t) => (
                <div key={t.id} className="border-b border-slate-100 pb-4 space-y-1">
                  <div className="flex justify-between items-center">
                    <h4 className="font-bold text-sm text-[#082D69]">{t.clientName} ({t.location})</h4>
                    <span className="text-xs text-amber-500">{'★'.repeat(t.rating)}</span>
                  </div>
                  <p className="text-xs text-slate-600 italic">"{t.quote}"</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 7. Travel Inspiration Articles */}
        {activeAdminTab === 'articles' && (
          <div className="space-y-6">
            <h1 className="text-2xl font-black text-[#082D69]">Travel Inspiration Articles</h1>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {articles.map((art) => (
                <div key={art.id} className="bg-white rounded-2xl p-6 shadow-md border border-slate-100 space-y-3">
                  <img src={art.image} alt="" className="w-full aspect-video object-cover rounded-xl" />
                  <span className="text-[10px] font-bold text-[#19A9E8] uppercase">{art.category}</span>
                  <h3 className="font-bold text-base text-[#082D69]">{art.title}</h3>
                  <p className="text-xs text-slate-600">{art.summary}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Locked Premium Modules View */}
        {activeAdminTab.startsWith('premium-') && (
          <div className="bg-white rounded-3xl p-10 shadow-xl border border-slate-100 text-center max-w-2xl mx-auto space-y-6">
            <div className="w-16 h-16 bg-amber-100 text-amber-600 rounded-2xl flex items-center justify-center mx-auto shadow-inner">
              <Lock className="w-8 h-8" />
            </div>
            <span className="bg-amber-100 text-amber-800 text-xs font-bold px-3 py-1 rounded-full uppercase">
              Locked Premium Feature
            </span>
            <h2 className="text-2xl font-black text-[#082D69]">Unlock Advanced Business Automation</h2>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              This advanced module is part of the Funmiforever Enterprise & Automation package. Contact your system developer or administrator to activate this feature for your live business account.
            </p>
            <button
              onClick={() => setActiveAdminTab('dashboard')}
              className="bg-[#082D69] text-white font-bold px-6 py-3 rounded-xl text-xs hover:bg-[#06214d] transition"
            >
              Return to Dashboard Overview
            </button>
          </div>
        )}
      </main>
    </div>
  );
};
