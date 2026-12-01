import React, { useState, useEffect } from 'react';
import { 
  LayoutDashboard, Settings as SettingsIcon, Image as ImageIcon, FileText, Plane, 
  Building, HeartHandshake, Calendar, Users, MessageSquare, HelpCircle, Star, 
  BookOpen, Shield, Lock, CheckCircle, Search, Trash2, Edit, Plus, X, LogOut, ExternalLink, RefreshCw,
  FileEdit, Eye, Save, Sparkles, Check
} from 'lucide-react';
import { ServiceItem, Enquiry, FaqItem, TestimonialItem, ArticleItem, Settings } from '../types';

interface AdminDashboardProps {
  setActiveTab: (tab: string) => void;
  settings?: Settings | null;
  onUpdateSettings?: (settings: Settings) => void;
  services?: ServiceItem[];
  onUpdateServices?: (services: ServiceItem[]) => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({ 
  setActiveTab,
  settings: propSettings,
  onUpdateSettings,
  services: propServices,
  onUpdateServices
}) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');

  const [activeAdminTab, setActiveAdminTab] = useState('dashboard');
  const [stats, setStats] = useState<any>(null);
  const [enquiries, setEnquiries] = useState<Enquiry[]>([]);
  const [services, setServices] = useState<ServiceItem[]>(propServices || []);
  const [faqs, setFaqs] = useState<FaqItem[]>([]);
  const [testimonials, setTestimonials] = useState<TestimonialItem[]>([]);
  const [articles, setArticles] = useState<ArticleItem[]>([]);
  const [settings, setSettings] = useState<Settings | null>(propSettings || null);

  const [loading, setLoading] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');

  // Editor Sub-tabs & Service Edit Form state
  const [editorSubTab, setEditorSubTab] = useState<'about' | 'services' | 'contact' | 'hero'>('about');
  const [editingServiceId, setEditingServiceId] = useState<string>('');
  const [isCreatingService, setIsCreatingService] = useState(false);
  const [serviceForm, setServiceForm] = useState<Partial<ServiceItem>>({
    title: '',
    category: 'travel',
    shortDescription: '',
    fullDescription: '',
    image: '',
    icon: 'Plane',
    featured: true,
    order: 1
  });

  // Fetch admin data
  const loadAdminData = async () => {
    try {
      setLoading(true);
      const [statsRes, enqRes, srvRes, faqRes, testRes, artRes, setRes] = await Promise.all([
        fetch('/api/stats').then(r => r.json()).catch(() => null),
        fetch('/api/enquiries').then(r => r.json()).catch(() => []),
        fetch('/api/services').then(r => r.json()).catch(() => []),
        fetch('/api/faqs').then(r => r.json()).catch(() => []),
        fetch('/api/testimonials').then(r => r.json()).catch(() => []),
        fetch('/api/articles').then(r => r.json()).catch(() => []),
        fetch('/api/settings').then(r => r.json()).catch(() => null),
      ]);

      if (statsRes) setStats(statsRes);
      if (enqRes) setEnquiries(enqRes);
      if (srvRes && srvRes.length) {
        setServices(srvRes);
        onUpdateServices?.(srvRes);
      }
      if (faqRes) setFaqs(faqRes);
      if (testRes) setTestimonials(testRes);
      if (artRes) setArticles(artRes);
      if (setRes) {
        setSettings(setRes);
        onUpdateSettings?.(setRes);
      }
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

  // Sync prop changes if available
  useEffect(() => {
    if (propSettings && !settings) {
      setSettings(propSettings);
    }
  }, [propSettings]);

  useEffect(() => {
    if (propServices && propServices.length && (!services || services.length === 0)) {
      setServices(propServices);
    }
  }, [propServices]);

  // Set default service for editing when services load
  useEffect(() => {
    if (services.length > 0 && !editingServiceId && !isCreatingService) {
      handleSelectServiceToEdit(services[0]);
    }
  }, [services]);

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

  // Update Settings in local state, global app state, and backend database
  const handleSaveSettings = async (customSettings?: Settings) => {
    const toSave = customSettings || settings;
    if (!toSave) return;
    try {
      const res = await fetch('/api/settings', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(toSave)
      });
      const data = await res.json();
      if (data.success) {
        setSettings(data.settings);
        onUpdateSettings?.(data.settings);
        setSuccessMsg('Content updated and saved directly in application state!');
        setTimeout(() => setSuccessMsg(''), 4000);
      }
    } catch (err) {
      alert('Failed to update settings');
    }
  };

  // Select service to edit
  const handleSelectServiceToEdit = (srv: ServiceItem) => {
    setEditingServiceId(srv.id);
    setIsCreatingService(false);
    setServiceForm({
      title: srv.title,
      category: srv.category,
      shortDescription: srv.shortDescription,
      fullDescription: srv.fullDescription,
      image: srv.image,
      icon: srv.icon,
      featured: srv.featured,
      order: srv.order
    });
  };

  const handleStartCreateService = () => {
    setIsCreatingService(true);
    setEditingServiceId('');
    setServiceForm({
      title: '',
      category: 'travel',
      shortDescription: '',
      fullDescription: '',
      image: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=800&q=80',
      icon: 'Plane',
      featured: true,
      order: services.length + 1
    });
  };

  // Save Service updates
  const handleSaveService = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!serviceForm.title || !serviceForm.shortDescription) {
      alert('Please provide at least a service title and short description.');
      return;
    }

    try {
      if (isCreatingService) {
        const res = await fetch('/api/services', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(serviceForm)
        });
        const newSrv = await res.json();
        const updated = [...services, newSrv];
        setServices(updated);
        onUpdateServices?.(updated);
        setEditingServiceId(newSrv.id);
        setIsCreatingService(false);
        setSuccessMsg(`Service "${newSrv.title}" created and saved in application state!`);
      } else if (editingServiceId) {
        const res = await fetch(`/api/services/${editingServiceId}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(serviceForm)
        });
        const updatedSrv = await res.json();
        const updated = services.map(s => s.id === editingServiceId ? updatedSrv : s);
        setServices(updated);
        onUpdateServices?.(updated);
        setSuccessMsg(`Service "${updatedSrv.title}" description updated in application state!`);
      }
      setTimeout(() => setSuccessMsg(''), 4000);
    } catch (err) {
      alert('Failed to save service description.');
    }
  };

  const handleDeleteService = async (id: string) => {
    if (!confirm('Are you sure you want to delete this service?')) return;
    try {
      await fetch(`/api/services/${id}`, { method: 'DELETE' });
      const updated = services.filter(s => s.id !== id);
      setServices(updated);
      onUpdateServices?.(updated);
      if (editingServiceId === id) {
        if (updated.length > 0) {
          handleSelectServiceToEdit(updated[0]);
        } else {
          setEditingServiceId('');
          setIsCreatingService(false);
        }
      }
      setSuccessMsg('Service deleted and application state updated.');
      setTimeout(() => setSuccessMsg(''), 4000);
    } catch (err) {
      alert('Failed to delete service.');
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
          </div>

          {loginError && (
            <div className="bg-rose-50 text-rose-700 p-3 rounded-xl text-xs font-medium border border-rose-200">
              {loginError}
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Admin email</label>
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
            <img src="/assets/aistudio/image_c6052cda.png" alt="Logo" className="w-10 h-10 object-contain rounded-full bg-white p-0.5" />
            <div>
              <h3 className="font-black text-sm tracking-tight">FUNMIFOREVER</h3>
              <p className="text-[9px] text-[#F7C52B] font-bold uppercase">Admin Master Dashboard</p>
            </div>
          </div>
          <button onClick={handleLogout} title="Logout" className="text-slate-300 hover:text-rose-400 p-1.5 rounded-lg hover:bg-white/10 transition">
            <LogOut className="w-4 h-4" />
          </button>
        </div>

        <nav className="space-y-1 text-xs font-medium">
          <p className="text-[10px] uppercase text-[#F7C52B] font-black px-3 py-1 tracking-wider">Main Management</p>
          
          {/* Editor Tab */}
          <button 
            onClick={() => setActiveAdminTab('editor')}
            className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl transition ${activeAdminTab === 'editor' ? 'bg-[#EC087B] text-white font-bold shadow-md' : 'text-slate-200 hover:bg-white/10'}`}
          >
            <span className="flex items-center gap-3">
              <FileEdit className="w-4 h-4 text-[#F7C52B]" /> Content & Service Editor
            </span>
            <span className="bg-[#F7C52B] text-[#082D69] text-[9px] font-black px-1.5 py-0.5 rounded">NEW</span>
          </button>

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
            <Plane className="w-4 h-4" /> Services Catalog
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

        <div className="pt-4 border-t border-white/10 space-y-2">
          <button onClick={() => setActiveTab('home')} className="w-full bg-white/10 hover:bg-white/20 text-white py-2.5 rounded-xl text-xs font-bold transition flex items-center justify-center gap-1.5">
            <Eye className="w-3.5 h-3.5 text-[#F7C52B]" /> View Public Website →
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 p-6 sm:p-10 overflow-y-auto space-y-8">
        {successMsg && (
          <div className="bg-emerald-50 text-emerald-800 p-4 rounded-2xl text-xs font-bold border border-emerald-200 shadow-sm flex items-center justify-between gap-2 animate-fadeIn">
            <div className="flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-emerald-600 shrink-0" />
              <span>{successMsg}</span>
            </div>
            <button onClick={() => setSuccessMsg('')} className="text-emerald-700 hover:text-emerald-900">
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* ========================================================================= */}
        {/* NEW DEDICATED CONTENT & SERVICES EDITOR SECTION */}
        {/* ========================================================================= */}
        {activeAdminTab === 'editor' && (
          <div className="space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-3xl shadow-md border border-slate-100">
              <div>
                <div className="flex items-center gap-2 text-xs font-black text-[#EC087B] uppercase tracking-wider mb-1">
                  <Sparkles className="w-4 h-4" /> Live Content Management
                </div>
                <h1 className="text-2xl sm:text-3xl font-black text-[#082D69]">Content & Service Editor</h1>
                <p className="text-xs text-slate-500 mt-1">
                  Dynamically update About page text, service descriptions, and contact info through form inputs. All updates are stored directly in application state and synced to the database.
                </p>
              </div>

              <div className="flex items-center gap-3">
                <button
                  onClick={() => handleSaveSettings()}
                  className="bg-[#EC087B] hover:bg-[#d0066c] text-white px-5 py-2.5 rounded-xl text-xs font-bold shadow-md transition flex items-center gap-2"
                >
                  <Save className="w-4 h-4" /> Save Content Changes
                </button>
                <button
                  onClick={() => setActiveTab('about')}
                  className="bg-[#082D69] hover:bg-[#06214d] text-white px-4 py-2.5 rounded-xl text-xs font-bold shadow-md transition flex items-center gap-1.5"
                >
                  <Eye className="w-4 h-4 text-[#F7C52B]" /> Preview Site
                </button>
              </div>
            </div>

            {/* Sub-tabs Navigation */}
            <div className="flex flex-wrap gap-2 border-b border-slate-200 pb-2">
              <button
                onClick={() => setEditorSubTab('about')}
                className={`px-5 py-2.5 rounded-xl text-xs font-bold transition flex items-center gap-2 ${editorSubTab === 'about' ? 'bg-[#082D69] text-white shadow' : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'}`}
              >
                <BookOpen className="w-4 h-4 text-[#F7C52B]" /> About Page Text
              </button>
              <button
                onClick={() => setEditorSubTab('services')}
                className={`px-5 py-2.5 rounded-xl text-xs font-bold transition flex items-center gap-2 ${editorSubTab === 'services' ? 'bg-[#082D69] text-white shadow' : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'}`}
              >
                <Plane className="w-4 h-4 text-[#19A9E8]" /> Service Descriptions & Details
              </button>
              <button
                onClick={() => setEditorSubTab('contact')}
                className={`px-5 py-2.5 rounded-xl text-xs font-bold transition flex items-center gap-2 ${editorSubTab === 'contact' ? 'bg-[#082D69] text-white shadow' : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'}`}
              >
                <Building className="w-4 h-4 text-[#079C9C]" /> Contact Info & Channels
              </button>
              <button
                onClick={() => setEditorSubTab('hero')}
                className={`px-5 py-2.5 rounded-xl text-xs font-bold transition flex items-center gap-2 ${editorSubTab === 'hero' ? 'bg-[#082D69] text-white shadow' : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'}`}
              >
                <Sparkles className="w-4 h-4 text-[#EC087B]" /> Hero & Taglines
              </button>
            </div>

            {/* 1. ABOUT PAGE TEXT EDITOR */}
            {editorSubTab === 'about' && settings && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                {/* Form Controls */}
                <div className="lg:col-span-7 bg-white p-6 sm:p-8 rounded-3xl shadow-md border border-slate-100 space-y-6">
                  <div className="border-b border-slate-100 pb-3">
                    <h3 className="text-lg font-bold text-[#082D69]">About Page Content Fields</h3>
                    <p className="text-xs text-slate-500">Edit the headlines, core promise quote, and company mission description.</p>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">About Section Main Heading</label>
                      <input
                        type="text"
                        value={settings.aboutTitle ?? "About Funmiforever Travels and Wellness"}
                        onChange={(e) => {
                          const updated = { ...settings, aboutTitle: e.target.value };
                          setSettings(updated);
                          onUpdateSettings?.(updated);
                        }}
                        placeholder="About Funmiforever Travels and Wellness"
                        className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#082D69]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">About Subhead / Location Lead</label>
                      <input
                        type="text"
                        value={settings.aboutSubtitle ?? `Based in ${settings.location || 'Calgary, Alberta, Canada'}, we are dedicated to making travel comfortable, affordable, convenient, and truly memorable.`}
                        onChange={(e) => {
                          const updated = { ...settings, aboutSubtitle: e.target.value };
                          setSettings(updated);
                          onUpdateSettings?.(updated);
                        }}
                        placeholder="Based in Calgary, Alberta, Canada..."
                        className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#082D69]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">Core Brand Promise (Callout Quote)</label>
                      <textarea
                        rows={2}
                        value={settings.aboutPromise ?? "We put our customers' interests first. Meeting their needs in a special way. Comfort travels and affordability is key."}
                        onChange={(e) => {
                          const updated = { ...settings, aboutPromise: e.target.value };
                          setSettings(updated);
                          onUpdateSettings?.(updated);
                        }}
                        placeholder="We put our customers' interests first..."
                        className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#082D69]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">Full Mission & Story Statement</label>
                      <textarea
                        rows={5}
                        value={settings.aboutMission ?? "Funmiforever Travels and Wellness was established with a clear mission: to remove the stress and complexity from travel planning, short-term accommodation hunting, and lifestyle transitions. Whether you are flying across the globe, booking a family vacation, settling into Calgary, or seeking meaningful social connections, we stand by your side."}
                        onChange={(e) => {
                          const updated = { ...settings, aboutMission: e.target.value };
                          setSettings(updated);
                          onUpdateSettings?.(updated);
                        }}
                        placeholder="Detailed story and company mission text..."
                        className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#082D69]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">Three Pillars Section Overview Note</label>
                      <input
                        type="text"
                        value={settings.aboutPillarsText ?? "Designed to support every facet of your journey and lifestyle."}
                        onChange={(e) => {
                          const updated = { ...settings, aboutPillarsText: e.target.value };
                          setSettings(updated);
                          onUpdateSettings?.(updated);
                        }}
                        placeholder="Designed to support every facet of your journey and lifestyle."
                        className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#082D69]"
                      />
                    </div>
                  </div>

                  <div className="pt-2 flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => handleSaveSettings()}
                      className="bg-[#EC087B] hover:bg-[#d0066c] text-white font-bold px-6 py-3 rounded-xl text-xs shadow-md transition flex items-center gap-2"
                    >
                      <Save className="w-4 h-4" /> Save About Page Changes
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveTab('about')}
                      className="bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold px-4 py-3 rounded-xl text-xs transition"
                    >
                      Preview About Page →
                    </button>
                  </div>
                </div>

                {/* Real-time Preview Panel */}
                <div className="lg:col-span-5 bg-white p-6 sm:p-8 rounded-3xl shadow-md border border-slate-100 space-y-4">
                  <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                    <h4 className="font-bold text-sm text-[#082D69] flex items-center gap-2">
                      <Eye className="w-4 h-4 text-[#19A9E8]" /> Live Preview
                    </h4>
                    <span className="text-[10px] bg-emerald-100 text-emerald-800 font-bold px-2 py-0.5 rounded-full">
                      Real-time Sync
                    </span>
                  </div>

                  <div className="bg-[#F5F9FF] p-6 rounded-2xl border border-blue-50 space-y-4 text-xs">
                    <div>
                      <span className="text-[9px] font-bold uppercase tracking-wider text-[#EC087B] bg-pink-50 px-2 py-0.5 rounded border border-pink-100">
                        Header Preview
                      </span>
                      <h3 className="text-base font-black text-[#082D69] mt-2">
                        {settings.aboutTitle || "About Funmiforever Travels and Wellness"}
                      </h3>
                      <p className="text-[11px] text-slate-600 mt-1">
                        {settings.aboutSubtitle || `Based in ${settings.location}, we are dedicated to making travel comfortable, affordable, convenient, and truly memorable.`}
                      </p>
                    </div>

                    <div className="border-l-4 border-[#EC087B] pl-3 italic text-slate-700 font-medium text-[11px] bg-white p-3 rounded-r-xl shadow-sm">
                      "{settings.aboutPromise || "We put our customers' interests first. Meeting their needs in a special way. Comfort travels and affordability is key."}"
                    </div>

                    <div className="text-[11px] text-slate-600 leading-relaxed bg-white p-3 rounded-xl shadow-sm">
                      <p className="font-bold text-[#082D69] mb-1">Mission Statement:</p>
                      {settings.aboutMission || "Funmiforever Travels and Wellness was established with a clear mission..."}
                    </div>

                    <div className="text-[10px] text-slate-500 italic">
                      Pillars Note: "{settings.aboutPillarsText || "Designed to support every facet of your journey and lifestyle."}"
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* 2. SERVICES & DESCRIPTIONS EDITOR */}
            {editorSubTab === 'services' && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                {/* Services List / Selector */}
                <div className="lg:col-span-5 bg-white p-6 rounded-3xl shadow-md border border-slate-100 space-y-4">
                  <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                    <div>
                      <h3 className="font-bold text-sm text-[#082D69]">Select Service to Edit</h3>
                      <p className="text-[11px] text-slate-500">{services.length} services configured</p>
                    </div>
                    <button
                      onClick={handleStartCreateService}
                      className="bg-[#082D69] hover:bg-[#06214d] text-white px-3 py-1.5 rounded-xl text-xs font-bold transition flex items-center gap-1 shadow-sm"
                    >
                      <Plus className="w-3.5 h-3.5 text-[#F7C52B]" /> Add New
                    </button>
                  </div>

                  <div className="space-y-2 max-h-[550px] overflow-y-auto pr-1">
                    {services.map((srv) => (
                      <div
                        key={srv.id}
                        onClick={() => handleSelectServiceToEdit(srv)}
                        className={`p-3.5 rounded-2xl border transition cursor-pointer flex items-center justify-between gap-3 ${editingServiceId === srv.id && !isCreatingService ? 'bg-pink-50 border-[#EC087B] shadow-sm' : 'bg-slate-50 hover:bg-slate-100 border-slate-200'}`}
                      >
                        <div className="flex items-center gap-3 overflow-hidden">
                          <img src={srv.image} alt="" className="w-10 h-10 rounded-xl object-cover shrink-0" />
                          <div className="truncate">
                            <span className="text-[9px] font-bold text-[#EC087B] uppercase">{srv.category}</span>
                            <h4 className="font-bold text-xs text-[#082D69] truncate">{srv.title}</h4>
                            <p className="text-[10px] text-slate-500 truncate">{srv.shortDescription}</p>
                          </div>
                        </div>
                        <div className="shrink-0 flex items-center gap-1">
                          <button
                            onClick={(e) => { e.stopPropagation(); handleDeleteService(srv.id); }}
                            className="p-1 text-slate-400 hover:text-rose-600 transition"
                            title="Delete Service"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Service Form */}
                <div className="lg:col-span-7 bg-white p-6 sm:p-8 rounded-3xl shadow-md border border-slate-100 space-y-6">
                  <div className="border-b border-slate-100 pb-3 flex items-center justify-between">
                    <div>
                      <h3 className="text-lg font-bold text-[#082D69]">
                        {isCreatingService ? 'Add New Service' : `Edit: ${serviceForm.title || 'Selected Service'}`}
                      </h3>
                      <p className="text-xs text-slate-500">
                        {isCreatingService ? 'Fill out the details below to add a new service.' : 'Update the title, category, and descriptive text for this service.'}
                      </p>
                    </div>
                    {editingServiceId && !isCreatingService && (
                      <button
                        type="button"
                        onClick={() => handleDeleteService(editingServiceId)}
                        className="text-rose-600 hover:text-rose-800 text-xs font-bold flex items-center gap-1 p-2 rounded-xl hover:bg-rose-50 transition"
                      >
                        <Trash2 className="w-3.5 h-3.5" /> Delete Service
                      </button>
                    )}
                  </div>

                  <form onSubmit={handleSaveService} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1">Service Title *</label>
                        <input
                          type="text"
                          required
                          value={serviceForm.title || ''}
                          onChange={(e) => setServiceForm({ ...serviceForm, title: e.target.value })}
                          placeholder="e.g. Visa Processing Assistance"
                          className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#082D69]"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1">Category *</label>
                        <select
                          value={serviceForm.category || 'travel'}
                          onChange={(e) => setServiceForm({ ...serviceForm, category: e.target.value as any })}
                          className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#082D69] bg-white font-medium"
                        >
                          <option value="travel">Travel Services</option>
                          <option value="accommodation">Accommodation & Stays</option>
                          <option value="wellness">Wellness & Social Support</option>
                          <option value="concierge">Concierge Services</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">Short Description (Cards & Previews) *</label>
                      <textarea
                        required
                        rows={2}
                        value={serviceForm.shortDescription || ''}
                        onChange={(e) => setServiceForm({ ...serviceForm, shortDescription: e.target.value })}
                        placeholder="Concise overview shown on cards and summaries..."
                        className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#082D69]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">Full Detailed Description</label>
                      <textarea
                        rows={4}
                        value={serviceForm.fullDescription || ''}
                        onChange={(e) => setServiceForm({ ...serviceForm, fullDescription: e.target.value })}
                        placeholder="In-depth explanation displayed on dedicated service pages and modal previews..."
                        className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#082D69]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">Service Image URL</label>
                      <div className="flex gap-3 items-center">
                        <input
                          type="url"
                          value={serviceForm.image || ''}
                          onChange={(e) => setServiceForm({ ...serviceForm, image: e.target.value })}
                          placeholder="https://images.unsplash.com/..."
                          className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#082D69]"
                        />
                        {serviceForm.image && (
                          <img src={serviceForm.image} alt="Preview" className="w-10 h-10 rounded-xl object-cover border border-slate-200 shrink-0" />
                        )}
                      </div>
                    </div>

                    <div className="pt-3 flex items-center justify-between">
                      <button
                        type="submit"
                        className="bg-[#EC087B] hover:bg-[#d0066c] text-white font-bold px-6 py-3 rounded-xl text-xs shadow-md transition flex items-center gap-2"
                      >
                        <Save className="w-4 h-4" /> {isCreatingService ? 'Create Service' : 'Save Service Changes'}
                      </button>
                      <button
                        type="button"
                        onClick={() => setActiveTab('travel-services')}
                        className="text-xs font-semibold text-[#082D69] hover:underline"
                      >
                        View Travel Services Page →
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            )}

            {/* 3. CONTACT INFO & CHANNELS EDITOR */}
            {editorSubTab === 'contact' && settings && (
              <div className="bg-white p-6 sm:p-10 rounded-3xl shadow-md border border-slate-100 space-y-6 max-w-4xl">
                <div className="border-b border-slate-100 pb-3 flex items-center justify-between">
                  <div>
                    <h3 className="text-lg font-bold text-[#082D69]">Contact Information & Booking Channels</h3>
                    <p className="text-xs text-slate-500">Manage official email, phone, location address, and external booking URLs.</p>
                  </div>
                  <button
                    onClick={() => setActiveTab('contact')}
                    className="text-xs font-bold text-[#082D69] hover:text-[#EC087B] flex items-center gap-1"
                  >
                    <Eye className="w-3.5 h-3.5" /> Preview Contact Page
                  </button>
                </div>

                <div className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">Business Name</label>
                      <input
                        type="text"
                        value={settings.businessName}
                        onChange={(e) => {
                          const updated = { ...settings, businessName: e.target.value };
                          setSettings(updated);
                          onUpdateSettings?.(updated);
                        }}
                        className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-slate-200"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">Office Location / Address</label>
                      <input
                        type="text"
                        value={settings.location}
                        onChange={(e) => {
                          const updated = { ...settings, location: e.target.value };
                          setSettings(updated);
                          onUpdateSettings?.(updated);
                        }}
                        className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-slate-200"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">Official Business Email</label>
                      <input
                        type="email"
                        value={settings.email}
                        onChange={(e) => {
                          const updated = { ...settings, email: e.target.value };
                          setSettings(updated);
                          onUpdateSettings?.(updated);
                        }}
                        className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-slate-200"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">Business Phone Number</label>
                      <input
                        type="text"
                        value={settings.phone}
                        onChange={(e) => {
                          const updated = { ...settings, phone: e.target.value };
                          setSettings(updated);
                          onUpdateSettings?.(updated);
                        }}
                        className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-slate-200"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">WhatsApp Phone Number</label>
                      <input
                        type="text"
                        value={settings.whatsappNumber}
                        onChange={(e) => {
                          const updated = { ...settings, whatsappNumber: e.target.value };
                          setSettings(updated);
                          onUpdateSettings?.(updated);
                        }}
                        className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-slate-200"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">WhatsApp Default Greeting</label>
                      <input
                        type="text"
                        value={settings.whatsappGreeting}
                        onChange={(e) => {
                          const updated = { ...settings, whatsappGreeting: e.target.value };
                          setSettings(updated);
                          onUpdateSettings?.(updated);
                        }}
                        className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-slate-200"
                      />
                    </div>
                  </div>

                  <div className="border-t border-slate-100 pt-4">
                    <h4 className="font-bold text-xs uppercase text-[#EC087B] tracking-wider mb-3">Booking Integrations</h4>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1">Calendly Booking Link</label>
                        <input
                          type="url"
                          value={settings.calendlyUrl}
                          onChange={(e) => {
                            const updated = { ...settings, calendlyUrl: e.target.value };
                            setSettings(updated);
                            onUpdateSettings?.(updated);
                          }}
                          className="w-full text-xs px-3 py-2 rounded-xl border border-slate-200"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1">Flight Partner Portal URL</label>
                        <input
                          type="url"
                          value={settings.flightBookingUrl}
                          onChange={(e) => {
                            const updated = { ...settings, flightBookingUrl: e.target.value };
                            setSettings(updated);
                            onUpdateSettings?.(updated);
                          }}
                          placeholder="https://..."
                          className="w-full text-xs px-3 py-2 rounded-xl border border-slate-200"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1">Airbnb Listing URL</label>
                        <input
                          type="url"
                          value={settings.airbnbBookingUrl}
                          onChange={(e) => {
                            const updated = { ...settings, airbnbBookingUrl: e.target.value };
                            setSettings(updated);
                            onUpdateSettings?.(updated);
                          }}
                          placeholder="https://airbnb.com/..."
                          className="w-full text-xs px-3 py-2 rounded-xl border border-slate-200"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={() => handleSaveSettings()}
                      className="bg-[#EC087B] hover:bg-[#d0066c] text-white font-bold px-8 py-3.5 rounded-xl text-xs shadow-md transition flex items-center gap-2"
                    >
                      <Save className="w-4 h-4" /> Save Contact Information
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* 4. HERO & TAGLINES EDITOR */}
            {editorSubTab === 'hero' && settings && (
              <div className="bg-white p-6 sm:p-10 rounded-3xl shadow-md border border-slate-100 space-y-6 max-w-4xl">
                <div className="border-b border-slate-100 pb-3 flex items-center justify-between">
                  <div>
                    <h3 className="text-lg font-bold text-[#082D69]">Hero Headlines & Brand Tagline</h3>
                    <p className="text-xs text-slate-500">Edit the prominent banner headlines, promotional subheads, and brand descriptions.</p>
                  </div>
                  <button
                    onClick={() => setActiveTab('home')}
                    className="text-xs font-bold text-[#082D69] hover:text-[#EC087B] flex items-center gap-1"
                  >
                    <Eye className="w-3.5 h-3.5" /> Preview Homepage
                  </button>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Brand Tagline</label>
                    <input
                      type="text"
                      value={settings.tagline}
                      onChange={(e) => {
                        const updated = { ...settings, tagline: e.target.value };
                        setSettings(updated);
                        onUpdateSettings?.(updated);
                      }}
                      className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-slate-200"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Hero Main Title</label>
                    <input
                      type="text"
                      value={settings.heroTitle}
                      onChange={(e) => {
                        const updated = { ...settings, heroTitle: e.target.value };
                        setSettings(updated);
                        onUpdateSettings?.(updated);
                      }}
                      className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-slate-200"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Hero Subtitle</label>
                    <input
                      type="text"
                      value={settings.heroSubtitle}
                      onChange={(e) => {
                        const updated = { ...settings, heroSubtitle: e.target.value };
                        setSettings(updated);
                        onUpdateSettings?.(updated);
                      }}
                      className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-slate-200"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Hero Description</label>
                    <textarea
                      rows={3}
                      value={settings.heroDescription}
                      onChange={(e) => {
                        const updated = { ...settings, heroDescription: e.target.value };
                        setSettings(updated);
                        onUpdateSettings?.(updated);
                      }}
                      className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-slate-200"
                    />
                  </div>

                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={() => handleSaveSettings()}
                      className="bg-[#EC087B] hover:bg-[#d0066c] text-white font-bold px-8 py-3.5 rounded-xl text-xs shadow-md transition flex items-center gap-2"
                    >
                      <Save className="w-4 h-4" /> Save Hero Content
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* 1. Dashboard Overview */}
        {activeAdminTab === 'dashboard' && stats && (
          <div className="space-y-8">
            <div className="flex justify-between items-center">
              <div>
                <h1 className="text-2xl font-black text-[#082D69]">Dashboard Overview</h1>
                <p className="text-xs text-slate-500">Welcome back, Super Admin. Manage all site details, emails, and bookings below.</p>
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

            {/* Quick action to Editor */}
            <div className="bg-gradient-to-r from-[#082D69] to-[#104396] p-6 rounded-3xl text-white shadow-xl flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="space-y-1 text-center sm:text-left">
                <span className="text-[10px] font-bold uppercase text-[#F7C52B] tracking-wider">CMS Management</span>
                <h3 className="text-lg font-bold">Need to edit website text, services, or contact details?</h3>
                <p className="text-xs text-slate-200">Use the dynamic Content & Service Editor to update About page copy, service catalog, and contact channels.</p>
              </div>
              <button
                onClick={() => setActiveAdminTab('editor')}
                className="bg-[#EC087B] hover:bg-[#d0066c] text-white px-6 py-3 rounded-xl text-xs font-bold shadow-lg transition shrink-0 flex items-center gap-2"
              >
                <FileEdit className="w-4 h-4" /> Open Content Editor
              </button>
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

        {/* 3. Services Management Catalog */}
        {activeAdminTab === 'services' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <div>
                <h1 className="text-2xl font-black text-[#082D69]">Services Catalog</h1>
                <p className="text-xs text-slate-500">Overview of all services. Use the Content & Service Editor to modify descriptions or add services.</p>
              </div>
              <button
                onClick={() => {
                  setActiveAdminTab('editor');
                  setEditorSubTab('services');
                }}
                className="bg-[#EC087B] hover:bg-[#d0066c] text-white px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-1.5 shadow"
              >
                <FileEdit className="w-4 h-4" /> Edit Service Descriptions
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {services.map((srv) => (
                <div key={srv.id} className="bg-white rounded-2xl p-6 shadow-md border border-slate-100 flex justify-between items-start gap-4">
                  <div className="space-y-2">
                    <span className="bg-blue-50 text-[#082D69] text-[9px] font-bold px-2.5 py-0.5 rounded uppercase">
                      {srv.category}
                    </span>
                    <h3 className="font-bold text-base text-[#082D69]">{srv.title}</h3>
                    <p className="text-xs text-slate-600 leading-relaxed">{srv.shortDescription}</p>
                    <p className="text-[11px] text-slate-400 line-clamp-2">{srv.fullDescription}</p>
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
            <p className="text-xs text-slate-600">Quick configuration for business contacts, booking URLs, and social links.</p>
            
            <form onSubmit={(e) => { e.preventDefault(); handleSaveSettings(); }} className="bg-white rounded-3xl p-8 shadow-xl border border-slate-100 space-y-6 max-w-4xl">
              
              <div className="border-b border-slate-100 pb-4">
                <h3 className="font-bold text-sm text-[#082D69] mb-4">Business & Contact Details</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Business Name</label>
                    <input
                      type="text"
                      value={settings.businessName}
                      onChange={(e) => {
                        const updated = { ...settings, businessName: e.target.value };
                        setSettings(updated);
                        onUpdateSettings?.(updated);
                      }}
                      className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-slate-200"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Business Location / Address</label>
                    <input
                      type="text"
                      value={settings.location}
                      onChange={(e) => {
                        const updated = { ...settings, location: e.target.value };
                        setSettings(updated);
                        onUpdateSettings?.(updated);
                      }}
                      className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-slate-200"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Official Business Email</label>
                    <input
                      type="email"
                      value={settings.email}
                      onChange={(e) => {
                        const updated = { ...settings, email: e.target.value };
                        setSettings(updated);
                        onUpdateSettings?.(updated);
                      }}
                      className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-slate-200"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Business Phone Number</label>
                    <input
                      type="text"
                      value={settings.phone}
                      onChange={(e) => {
                        const updated = { ...settings, phone: e.target.value };
                        setSettings(updated);
                        onUpdateSettings?.(updated);
                      }}
                      className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-slate-200"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">WhatsApp Phone Number</label>
                    <input
                      type="text"
                      value={settings.whatsappNumber}
                      onChange={(e) => {
                        const updated = { ...settings, whatsappNumber: e.target.value };
                        setSettings(updated);
                        onUpdateSettings?.(updated);
                      }}
                      className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-slate-200"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">WhatsApp Default Greeting</label>
                    <input
                      type="text"
                      value={settings.whatsappGreeting}
                      onChange={(e) => {
                        const updated = { ...settings, whatsappGreeting: e.target.value };
                        setSettings(updated);
                        onUpdateSettings?.(updated);
                      }}
                      className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-slate-200"
                    />
                  </div>
                </div>
              </div>

              <div className="border-b border-slate-100 pb-4">
                <h3 className="font-bold text-sm text-[#082D69] mb-4">Booking & External Links</h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Calendly Booking URL</label>
                    <input
                      type="url"
                      value={settings.calendlyUrl}
                      onChange={(e) => {
                        const updated = { ...settings, calendlyUrl: e.target.value };
                        setSettings(updated);
                        onUpdateSettings?.(updated);
                      }}
                      className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-slate-200"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">External Flight Booking URL</label>
                    <input
                      type="url"
                      value={settings.flightBookingUrl}
                      onChange={(e) => {
                        const updated = { ...settings, flightBookingUrl: e.target.value };
                        setSettings(updated);
                        onUpdateSettings?.(updated);
                      }}
                      placeholder="https://flight-portal.com"
                      className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-slate-200"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Airbnb Booking URL</label>
                    <input
                      type="url"
                      value={settings.airbnbBookingUrl}
                      onChange={(e) => {
                        const updated = { ...settings, airbnbBookingUrl: e.target.value };
                        setSettings(updated);
                        onUpdateSettings?.(updated);
                      }}
                      placeholder="https://airbnb.com/h/..."
                      className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-slate-200"
                    />
                  </div>
                </div>
              </div>

              <div className="border-b border-slate-100 pb-4">
                <h3 className="font-bold text-sm text-[#082D69] mb-4">Official Social Media Links</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Instagram Profile URL</label>
                    <input
                      type="url"
                      value={settings.instagramUrl || ''}
                      onChange={(e) => {
                        const updated = { ...settings, instagramUrl: e.target.value };
                        setSettings(updated);
                        onUpdateSettings?.(updated);
                      }}
                      placeholder="https://www.instagram.com/funmiforever..."
                      className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-slate-200"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">YouTube Channel URL</label>
                    <input
                      type="url"
                      value={settings.youtubeUrl || ''}
                      onChange={(e) => {
                        const updated = { ...settings, youtubeUrl: e.target.value };
                        setSettings(updated);
                        onUpdateSettings?.(updated);
                      }}
                      placeholder="https://youtube.com/@funmiforever..."
                      className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-slate-200"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Facebook Page URL</label>
                    <input
                      type="url"
                      value={settings.facebookUrl || ''}
                      onChange={(e) => {
                        const updated = { ...settings, facebookUrl: e.target.value };
                        setSettings(updated);
                        onUpdateSettings?.(updated);
                      }}
                      placeholder="https://facebook.com/..."
                      className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-slate-200"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">LinkedIn Profile URL</label>
                    <input
                      type="url"
                      value={settings.linkedinUrl || ''}
                      onChange={(e) => {
                        const updated = { ...settings, linkedinUrl: e.target.value };
                        setSettings(updated);
                        onUpdateSettings?.(updated);
                      }}
                      placeholder="https://linkedin.com/in/..."
                      className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-slate-200"
                    />
                  </div>
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="bg-[#EC087B] hover:bg-[#d0066c] text-white font-bold px-8 py-3.5 rounded-xl text-xs shadow-xl transition"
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
