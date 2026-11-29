import express from 'express';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(express.json());

const DATA_FILE = path.join(__dirname, 'data', 'db.json');

// Ensure data directory and default db.json exist
function ensureDatabase() {
  const dir = path.dirname(DATA_FILE);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  if (!fs.existsSync(DATA_FILE)) {
    const initialData = {
      settings: {
        businessName: "Funmiforever Travels and Wellness",
        tagline: "Explore • Experience • Create Memories",
        location: "Calgary, Alberta, Canada",
        email: "info@funmiforevertravels.com",
        phone: "+1 (403) 555-0199",
        whatsappNumber: "+14035550199",
        whatsappGreeting: "Hello Funmiforever! I would like to make an enquiry about your services.",
        calendlyUrl: "https://calendly.com/funmiforever2004/30min?back=1",
        flightBookingUrl: "",
        airbnbBookingUrl: "",
        facebookUrl: "https://facebook.com",
        instagramUrl: "https://instagram.com",
        youtubeUrl: "https://youtube.com",
        linkedinUrl: "https://linkedin.com",
        heroTitle: "Welcome to FUNMIFOREVER TRAVELS AND WELLNESS",
        heroSubtitle: "Let's Explore the World Together!",
        heroDescription: "We customize travel bookings to suit your needs — with comfort, affordability and care."
      },
      services: [
        {
          id: "visa-assistance",
          title: "Visa Processing Assistance",
          category: "travel",
          shortDescription: "Get guidance and assistance with your visa application journey and travel documentation requirements.",
          fullDescription: "Navigating visa applications can be complex and stressful. We provide expert guidance, documentation checklists, and application preparation assistance for your intended destination. Note: Final visa approvals are determined solely by relevant government embassies and immigration authorities.",
          icon: "FileText",
          image: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=800&q=80",
          featured: true,
          order: 1
        },
        {
          id: "flight-bookings",
          title: "Flight Bookings",
          category: "travel",
          shortDescription: "Find suitable flight options for your next journey with booking resources and personalized travel assistance.",
          fullDescription: "Whether flying for business, vacation, or family reunion, we help you find the best routes, airlines, and schedules suited to your budget and comfort preferences.",
          icon: "Plane",
          image: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=800&q=80",
          featured: true,
          order: 2
        },
        {
          id: "cruises",
          title: "Luxury & Scenic Cruises",
          category: "travel",
          shortDescription: "Explore cruise travel options and enjoy memorable experiences on the ocean.",
          fullDescription: "Sail across breathtaking seas and rivers. From Caribbean getaways to Mediterranean voyages, we coordinate exceptional cruise bookings tailored to your desires.",
          icon: "Ship",
          image: "https://images.unsplash.com/photo-1548574505-5e239809ee19?auto=format&fit=crop&w=800&q=80",
          featured: true,
          order: 3
        },
        {
          id: "group-travel",
          title: "Group Travel Bookings",
          category: "travel",
          shortDescription: "Travel together, create lasting memories. We help coordinate group travel arrangements.",
          fullDescription: "Family reunions, corporate retreats, or friends' getaways — we manage group bookings, accommodation blocks, and group excursion itineraries seamlessly.",
          icon: "Users",
          image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=800&q=80",
          featured: true,
          order: 4
        },
        {
          id: "hotel-reservations",
          title: "Hotel Reservations",
          category: "travel",
          shortDescription: "Find comfortable stays and accommodation options that suit your travel plans and budget.",
          fullDescription: "From luxury resorts to cozy boutique hotels worldwide, we secure comfortable accommodations that make you feel at home wherever you land.",
          icon: "Building",
          image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80",
          featured: true,
          order: 5
        },
        {
          id: "custom-packages",
          title: "Customized Travel Packages",
          category: "travel",
          shortDescription: "Tailored itineraries designed around your precise dreams, dates, and budget requirements.",
          fullDescription: "Tell us where you want to go and what you love. We craft bespoke multi-destination itineraries complete with transfers, tours, and experiences.",
          icon: "Compass",
          image: "https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=800&q=80",
          featured: true,
          order: 6
        },
        {
          id: "airbnb-calgary",
          title: "Airbnb & Calgary Short-Term Stays",
          category: "accommodation",
          shortDescription: "Comfortable stays in Calgary and beyond with personalized concierge support.",
          fullDescription: "Visiting Calgary for relocation, tourism, or business? Explore our vetted short-term accommodation options, home rentals, and local concierge assistance.",
          icon: "Home",
          image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=800&q=80",
          featured: true,
          order: 7
        },
        {
          id: "wellness-social",
          title: "Wellness, Networking & Social Support",
          category: "wellness",
          shortDescription: "Guidance, networking events, lifestyle support, and building meaningful connections.",
          fullDescription: "Beyond travel, we help newcomers and locals connect with like-minded individuals, access lifestyle mentorship, and enjoy enriching social opportunities in Calgary and online.",
          icon: "HeartHandshake",
          image: "https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?auto=format&fit=crop&w=800&q=80",
          featured: true,
          order: 8
        }
      ],
      enquiries: [
        {
          id: "enq-101",
          fullName: "Sarah Jenkins",
          email: "sarah.j@example.com",
          phone: "+1 (403) 555-0143",
          service: "Visa Processing Assistance",
          category: "travel",
          destination: "United Kingdom",
          travelDate: "2026-07-15",
          travellers: 2,
          budget: "$2,000 - $5,000",
          message: "Looking for guidance on visitor visa requirements for UK summer holiday.",
          status: "New",
          createdAt: new Date().toISOString(),
          internalNotes: "Interested in family visa package."
        },
        {
          id: "enq-102",
          fullName: "Michael Adebayo",
          email: "m.adebayo@example.com",
          phone: "+1 (403) 555-0188",
          service: "Airbnb & Calgary Short-Term Stays",
          category: "accommodation",
          destination: "Calgary, Alberta",
          travelDate: "2026-06-01",
          travellers: 1,
          budget: "$1,500/month",
          message: "Relocating to Calgary for work. Need a comfortable 1-bedroom furnished stay for 3 months.",
          status: "Contacted",
          createdAt: new Date(Date.now() - 86400000).toISOString(),
          internalNotes: "Sent available Calgary property options."
        }
      ],
      faqs: [
        {
          id: "faq-1",
          category: "General",
          question: "Where is Funmiforever Travels and Wellness located?",
          answer: "We are proudly based in Calgary, Alberta, Canada, providing personalized travel, accommodation, and lifestyle support to clients locally and globally."
        },
        {
          id: "faq-2",
          category: "Consultations",
          question: "How do I book a consultation with your team?",
          answer: "You can easily schedule a 30-minute consultation via our Calendly booking link available on every page of our website, or by clicking the 'Book Consultation' button."
        },
        {
          id: "faq-3",
          category: "Visa Assistance",
          question: "Do you guarantee visa approval?",
          answer: "No agency can guarantee visa approval, as final decisions rest entirely with government immigration authorities and embassies. We provide expert guidance, documentation review, and application assistance to ensure your application is thorough and accurate."
        },
        {
          id: "faq-4",
          category: "Accommodation",
          question: "Do you provide short-term stays in Calgary?",
          answer: "Yes! We specialize in helping visitors and newcomers find comfortable Airbnb listings and short-term accommodations in Calgary, complete with arrival concierge support."
        }
      ],
      testimonials: [
        {
          id: "test-1",
          clientName: "Grace O.",
          location: "Calgary, AB",
          quote: "Funmiforever made my relocation and travel planning completely stress-free. Their personalized care and attention to detail are unmatched!",
          rating: 5,
          service: "Accommodation & Travel"
        },
        {
          id: "test-2",
          clientName: "David M.",
          location: "Edmonton, AB",
          quote: "The consultation was extremely helpful and professional. Affordable travel solutions with genuine customer care!",
          rating: 5,
          service: "Flight & Tour Booking"
        }
      ],
      articles: [
        {
          id: "art-1",
          title: "Top 5 Tips for First-Time Visitors to Calgary",
          category: "Travel Guide",
          summary: "Planning a trip to Calgary? Discover essential packing tips, scenic spots, and local attractions.",
          date: "2026-05-10",
          readTime: "4 min read",
          image: "https://images.unsplash.com/photo-1508873696983-2df5c920ac1c?auto=format&fit=crop&w=800&q=80"
        },
        {
          id: "art-2",
          title: "How to Prepare Smoothly for International Travel",
          category: "Travel Planning",
          summary: "Essential checklist for passport validity, visa documents, travel insurance, and packing light.",
          date: "2026-05-02",
          readTime: "5 min read",
          image: "https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=800&q=80"
        }
      ]
    };
    fs.writeFileSync(DATA_FILE, JSON.stringify(initialData, null, 2));
  }
}

ensureDatabase();

function readDb() {
  try {
    const data = fs.readFileSync(DATA_FILE, 'utf-8');
    return JSON.parse(data);
  } catch (err) {
    ensureDatabase();
    return JSON.parse(fs.readFileSync(DATA_FILE, 'utf-8'));
  }
}

function writeDb(data: any) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
}

// API Routes
app.get('/api/settings', (req, res) => {
  const db = readDb();
  res.json(db.settings);
});

app.put('/api/settings', (req, res) => {
  const db = readDb();
  db.settings = { ...db.settings, ...req.body };
  writeDb(db);
  res.json({ success: true, settings: db.settings });
});

app.get('/api/services', (req, res) => {
  const db = readDb();
  res.json(db.services);
});

app.post('/api/services', (req, res) => {
  const db = readDb();
  const newService = { id: 'srv-' + Date.now(), ...req.body };
  db.services.push(newService);
  writeDb(db);
  res.json(newService);
});

app.put('/api/services/:id', (req, res) => {
  const db = readDb();
  const idx = db.services.findIndex((s: any) => s.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: 'Service not found' });
  db.services[idx] = { ...db.services[idx], ...req.body };
  writeDb(db);
  res.json(db.services[idx]);
});

app.delete('/api/services/:id', (req, res) => {
  const db = readDb();
  db.services = db.services.filter((s: any) => s.id !== req.params.id);
  writeDb(db);
  res.json({ success: true });
});

app.get('/api/enquiries', (req, res) => {
  const db = readDb();
  res.json(db.enquiries);
});

app.post('/api/enquiries', (req, res) => {
  const db = readDb();
  const newEnquiry = {
    id: 'enq-' + Date.now(),
    status: 'New',
    createdAt: new Date().toISOString(),
    internalNotes: '',
    ...req.body
  };
  db.enquiries.unshift(newEnquiry);
  writeDb(db);
  res.json({ success: true, enquiry: newEnquiry });
});

app.put('/api/enquiries/:id', (req, res) => {
  const db = readDb();
  const idx = db.enquiries.findIndex((e: any) => e.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: 'Enquiry not found' });
  db.enquiries[idx] = { ...db.enquiries[idx], ...req.body };
  writeDb(db);
  res.json(db.enquiries[idx]);
});

app.delete('/api/enquiries/:id', (req, res) => {
  const db = readDb();
  db.enquiries = db.enquiries.filter((e: any) => e.id !== req.params.id);
  writeDb(db);
  res.json({ success: true });
});

app.get('/api/faqs', (req, res) => {
  const db = readDb();
  res.json(db.faqs);
});

app.post('/api/faqs', (req, res) => {
  const db = readDb();
  const newFaq = { id: 'faq-' + Date.now(), ...req.body };
  db.faqs.push(newFaq);
  writeDb(db);
  res.json(newFaq);
});

app.put('/api/faqs/:id', (req, res) => {
  const db = readDb();
  const idx = db.faqs.findIndex((f: any) => f.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: 'FAQ not found' });
  db.faqs[idx] = { ...db.faqs[idx], ...req.body };
  writeDb(db);
  res.json(db.faqs[idx]);
});

app.delete('/api/faqs/:id', (req, res) => {
  const db = readDb();
  db.faqs = db.faqs.filter((f: any) => f.id !== req.params.id);
  writeDb(db);
  res.json({ success: true });
});

app.get('/api/testimonials', (req, res) => {
  const db = readDb();
  res.json(db.testimonials);
});

app.post('/api/testimonials', (req, res) => {
  const db = readDb();
  const item = { id: 'test-' + Date.now(), ...req.body };
  db.testimonials.push(item);
  writeDb(db);
  res.json(item);
});

app.delete('/api/testimonials/:id', (req, res) => {
  const db = readDb();
  db.testimonials = db.testimonials.filter((t: any) => t.id !== req.params.id);
  writeDb(db);
  res.json({ success: true });
});

app.get('/api/articles', (req, res) => {
  const db = readDb();
  res.json(db.articles);
});

app.post('/api/articles', (req, res) => {
  const db = readDb();
  const item = { id: 'art-' + Date.now(), date: new Date().toISOString().split('T')[0], ...req.body };
  db.articles.push(item);
  writeDb(db);
  res.json(item);
});

app.delete('/api/articles/:id', (req, res) => {
  const db = readDb();
  db.articles = db.articles.filter((a: any) => a.id !== req.params.id);
  writeDb(db);
  res.json({ success: true });
});

app.get('/api/stats', (req, res) => {
  const db = readDb();
  const enquiries = db.enquiries || [];
  res.json({
    totalEnquiries: enquiries.length,
    newEnquiries: enquiries.filter((e: any) => e.status === 'New').length,
    travelEnquiries: enquiries.filter((e: any) => e.category === 'travel' || e.service?.toLowerCase().includes('travel') || e.service?.toLowerCase().includes('visa') || e.service?.toLowerCase().includes('flight')).length,
    accommodationEnquiries: enquiries.filter((e: any) => e.category === 'accommodation' || e.service?.toLowerCase().includes('airbnb') || e.service?.toLowerCase().includes('stay')).length,
    wellnessEnquiries: enquiries.filter((e: any) => e.category === 'wellness' || e.service?.toLowerCase().includes('wellness')).length,
    totalServices: db.services.length,
    totalFaqs: db.faqs.length,
    totalTestimonials: db.testimonials.length
  });
});

app.post('/api/admin/login', (req, res) => {
  const { username, password } = req.body;
  // Secure default credentials for admin demo/production
  if (username === 'admin' && password === 'funmiforever2026') {
    res.json({ success: true, token: 'funmi-secure-token-9988', user: { name: 'Super Admin', role: 'Super Admin' } });
  } else {
    res.status(401).json({ success: false, error: 'Invalid admin credentials (default: admin / funmiforever2026)' });
  }
});

// Vite middleware for development or static serving for production
if (process.env.NODE_ENV !== 'production') {
  import('vite').then(async ({ createServer }) => {
    const viteServer = await createServer({
      server: { middlewareMode: true, hmr: false }
    });
    app.use(viteServer.middlewares);
    
    // Fallback index.html for SPA routing
    app.use('*', async (req, res, next) => {
      try {
        const url = req.originalUrl;
        let template = fs.readFileSync(path.resolve(__dirname, 'index.html'), 'utf-8');
        template = await viteServer.transformIndexHtml(url, template);
        res.status(200).set({ 'Content-Type': 'text/html' }).end(template);
      } catch (e: any) {
        viteServer.ssrFixStacktrace(e);
        next(e);
      }
    });

    const PORT = process.env.PORT || 3000;
    app.listen(Number(PORT), '0.0.0.0', () => {
      console.log(`Funmiforever dev server running on http://0.0.0.0:${PORT}`);
    });
  });
} else {
  app.use(express.static(path.join(__dirname, 'dist')));
  app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, 'dist', 'index.html'));
  });
  const PORT = process.env.PORT || 3000;
  app.listen(Number(PORT), '0.0.0.0', () => {
    console.log(`Funmiforever production server running on port ${PORT}`);
  });
}
