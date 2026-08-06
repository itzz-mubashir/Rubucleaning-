export type CleaningFrequency = 'One-time' | 'Weekly' | 'Bi-weekly' | 'Monthly';

export type ServiceCategory = 'Residential' | 'Commercial' | 'Move In/Out' | 'Airbnb' | 'Post-Construction' | 'Eco-Green';

export interface CleaningService {
  id: string;
  title: string;
  category: ServiceCategory;
  shortDesc: string;
  fullDesc: string;
  startingPrice: number;
  duration: string;
  iconName: string;
  bgGradient: string;
  highlights: string[];
  includedTasks: string[];
  popularAddOns: string[];
}

export interface QuoteCalculationInput {
  serviceType: string;
  squareFeet: number;
  bedrooms: number;
  bathrooms: number;
  frequency: CleaningFrequency;
  addOns: string[];
  zipCode: string;
  preferredDate?: string;
  preferredTime?: string;
  specialInstructions?: string;
}

export interface Testimonial {
  id: string;
  author: string;
  role: string;
  location: string;
  avatar: string;
  rating: number;
  serviceUsed: string;
  date: string;
  reviewText: string;
  verified: boolean;
  highlightBadge?: string;
}

export interface BeforeAfterItem {
  id: string;
  title: string;
  description: string;
  beforeImg: string;
  afterImg: string;
  stats: string;
}

export interface FAQItem {
  id: string;
  category: 'Pricing & Billing' | 'Services & Quality' | 'Trust & Security' | 'Booking & Cancel';
  question: string;
  answer: string;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: string;
}

export interface ServiceArea {
  name: string;
  zipCodes: string[];
  status: 'Active Coverage' | 'Same-Day Available';
  averageRating: number;
  activeCleanersCount: number;
}
