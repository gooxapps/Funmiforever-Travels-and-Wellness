export interface ServiceItem {
  id: string;
  title: string;
  category: 'travel' | 'accommodation' | 'wellness' | 'concierge';
  shortDescription: string;
  fullDescription: string;
  icon: string;
  image: string;
  featured: boolean;
  order: number;
}

export interface Enquiry {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  service: string;
  category: string;
  destination?: string;
  travelDate?: string;
  travellers?: number;
  budget?: string;
  message: string;
  status: 'New' | 'Contacted' | 'Consultation Scheduled' | 'In Progress' | 'Completed' | 'Closed';
  createdAt: string;
  internalNotes?: string;
}

export interface FaqItem {
  id: string;
  category: string;
  question: string;
  answer: string;
}

export interface TestimonialItem {
  id: string;
  clientName: string;
  location: string;
  quote: string;
  rating: number;
  service: string;
}

export interface ArticleItem {
  id: string;
  title: string;
  category: string;
  summary: string;
  date: string;
  readTime: string;
  image: string;
}

export interface Settings {
  businessName: string;
  tagline: string;
  location: string;
  email: string;
  phone: string;
  whatsappNumber: string;
  whatsappGreeting: string;
  calendlyUrl: string;
  flightBookingUrl: string;
  airbnbBookingUrl: string;
  facebookUrl: string;
  instagramUrl: string;
  youtubeUrl: string;
  linkedinUrl: string;
  heroTitle: string;
  heroSubtitle: string;
  heroDescription: string;
  aboutTitle?: string;
  aboutSubtitle?: string;
  aboutPromise?: string;
  aboutMission?: string;
  aboutPillarsText?: string;
}
