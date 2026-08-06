import { CleaningService, BeforeAfterItem, Testimonial, FAQItem, ServiceArea } from '../types';

export const SERVICES_DATA: CleaningService[] = [
  {
    id: 'res-deep',
    title: 'Residential Deep Clean',
    category: 'Residential',
    shortDesc: 'Comprehensive top-to-bottom sanitization for luxury homes, apartments, and estates.',
    fullDesc: 'Our flagship signature deep clean rejuvenates your home. Every surface is meticulously scrubbed, sanitized, and polished using premium eco-friendly formulations.',
    startingPrice: 160,
    duration: '3.5 - 5 Hours',
    iconName: 'Home',
    bgGradient: 'from-blue-600 to-indigo-800',
    highlights: ['Includes Baseboards & Light Fixtures', 'HEPA Vacuuming', 'Hand-Scrubbed Kitchen & Baths', '100% Non-Toxic Organic Cleaners'],
    includedTasks: [
      'Hand-washing baseboards, door frames, & light switches',
      'Deep scrub & lime-scale removal in showers & bathtubs',
      'Degreasing stove top, range hood, & backsplash',
      'Vacuuming with HEPA allergen filter on carpet & upholstery',
      'Dusting ceiling fans, window sills, & blinds',
      'Disinfecting all high-touch surfaces & door handles',
      'Polishing marble, quartz, stainless steel, & brass',
      'Emptying trash bins & replacing fresh liners'
    ],
    popularAddOns: ['Inside Oven Deep Scrub', 'Inside Refrigerator Sanitization', 'Interior Window Polish', 'Carpet Steam Extraction']
  },
  {
    id: 'comm-office',
    title: 'Commercial & Corporate Office',
    category: 'Commercial',
    shortDesc: 'Precision medical-grade cleaning tailored for corporate suites, tech hubs, & showrooms.',
    fullDesc: 'Ensure a immaculate, healthy, and high-productivity environment for your team and high-profile clients with scheduled after-hours office sanitization.',
    startingPrice: 250,
    duration: 'Tailored Schedule',
    iconName: 'Building2',
    bgGradient: 'from-slate-800 to-blue-950',
    highlights: ['After-Hours / Weekend Staffing', 'Medical-Grade Disinfection', 'OSHA & EPA Compliant', 'Dedicated Account Director'],
    includedTasks: [
      'Sanitizing desk workstations, keyboards, & conference tables',
      'Deep cleaning & restocking restrooms with luxury supplies',
      'Kitchenette / breakroom appliance sanitization',
      'Hard surface floor buffing & mop sanitization',
      'Glass entryway & internal partition squeegee cleaning',
      'High-capacity waste removal & recycling separation',
      'HVAC vent dust extraction & air quality check',
      'Touchless hand sanitizer station maintenance'
    ],
    popularAddOns: ['Floor Stripping & Waxing', 'High Window Exterior Clean', 'Electrostatic Fogging Sanitization', 'Daily Porter Service']
  },
  {
    id: 'move-sparkle',
    title: 'Move-In / Move-Out Sparkle',
    category: 'Move In/Out',
    shortDesc: 'Guaranteed 100% security deposit return cleaning for landlords & homeowners.',
    fullDesc: 'Whether selling your luxury home or moving into a new residence, our move sparkle team removes all traces of previous occupants, dust, and grime.',
    startingPrice: 200,
    duration: '4 - 6 Hours',
    iconName: 'Sparkles',
    bgGradient: 'from-sky-500 to-blue-700',
    highlights: ['100% Security Deposit Guarantee', 'Inside Cabinets & Drawers', 'Full Appliance Interior Clean', 'Detailed Wall Spot Scrubbing'],
    includedTasks: [
      'Deep cleaning inside all kitchen cabinets, drawers, & pantry shelves',
      'Full interior/exterior cleaning of oven, fridge, dishwasher, & microwave',
      'Scrubbing grout, tiles, sinks, & fixtures until spotlessly clear',
      'Wiping down all doors, frames, baseboards, & light switch plates',
      'HEPA vacuuming interior closets & window tracks',
      'Mopping hard floors with streak-free neutral cleaner',
      'Cobweb removal from high vaulted ceilings',
      'Garbage & packing debris haul-away'
    ],
    popularAddOns: ['Garage Sweeping & Pressure Wash', 'Balcony / Patio Scrub', 'Wall Marks Paint Touchup Prep']
  },
  {
    id: 'airbnb-turnover',
    title: 'Luxury Airbnb & Vacation Turnover',
    category: 'Airbnb',
    shortDesc: '5-star host turnover with rapid laundry turnaround, restocking, & photo report.',
    fullDesc: 'Maintain flawless Superhost ratings with precision turnover cleanings between guests. Includes hotel-style bed making and amenity replenishment.',
    startingPrice: 130,
    duration: '2 - 3 Hours',
    iconName: 'Key',
    bgGradient: 'from-amber-600 to-amber-800',
    highlights: ['2-Hour Rapid Laundry Return', 'Hotel Linen Styling', 'Guest Restocking Checklist', 'Time-Stamped Inspection Photos'],
    includedTasks: [
      'Stripping bed linens & washing/drying offsite or onsite',
      'Styling beds with crisp 5-star hotel precision',
      'Sanitizing bathroom amenities, replacing towels & soaps',
      'Cleaning kitchen, washing dishes, & resetting appliances',
      'Checking drawers & closets for left-behind guest items',
      'Restocking toilet paper, coffee pods, trash bags, & toiletries',
      'Inspecting property for damages & uploading instant report',
      'Lockbox / smart lock verification & climate adjustment'
    ],
    popularAddOns: ['Welcome Wine & Basket Setup', 'Hot Tub Disinfection', 'Mid-Stay Maid Refresh']
  },
  {
    id: 'post-construction',
    title: 'Post-Construction Dust Clean',
    category: 'Post-Construction',
    shortDesc: 'Heavy-duty fine dust removal, drywall residue scrubbing, & glass polishing.',
    fullDesc: 'Renovations leave fine plaster dust everywhere. Our specialized team uses industrial HEPA filtration to purify air and uncover the radiant beauty of your new build.',
    startingPrice: 280,
    duration: '5 - 8 Hours',
    iconName: 'HardHat',
    bgGradient: 'from-amber-700 to-slate-900',
    highlights: ['Industrial HEPA Air Scrubbing', 'Paint & Grout Haze Removal', 'Drywall Fine Dust Wipe-down', 'Safety Equipment Certified'],
    includedTasks: [
      'Multi-stage HEPA air filtration to capture floating airborne dust',
      'Scrubbing drywall dust from ceilings, trim, walls, & baseboards',
      'Removing paint splatters, grout haze, & adhesive residue',
      'Vacuuming inside duct openings, vents, & recessed lights',
      'Washing interior windows, frames, tracks, & glass panels',
      'Deep scrubbing hardwood, tile, or marble floor sealant prep',
      'Detailed sanitization of all brand-new fixtures & hardware',
      'Final walkthrough inspection checklist'
    ],
    popularAddOns: ['Exterior Pressure Washing', 'HVAC Duct Deep Clean', 'Floor Polishing & Sealing']
  },
  {
    id: 'eco-green',
    title: '100% Eco-Green Organic Clean',
    category: 'Eco-Green',
    shortDesc: 'Pure plant-based, allergy-safe cleaning designed for children, pets, & wellness homes.',
    fullDesc: 'Zero toxic fumes, zero harsh chemicals. We use Green Seal certified organic essentials, essential oil aromas, and microfiber steam technology.',
    startingPrice: 150,
    duration: '3 - 4 Hours',
    iconName: 'Leaf',
    bgGradient: 'from-emerald-600 to-teal-800',
    highlights: ['100% Biodegradable Organic Formulas', 'Pet-Safe & Hypoallergenic', 'Aromatherapy Essential Oils', 'Zero Harsh Volatile Organic Compounds'],
    includedTasks: [
      'Cleaning with plant-derived non-toxic cleaners (Green Seal Certified)',
      'Steam sanitization for floors & counters without chemical disinfectants',
      'Hypoallergenic HEPA dust mite vacuuming on mattresses & sofas',
      'Organic essential oil subtle scenting (Lavender, Eucalyptus, or Citrus)',
      'Natural vinegar & lemon glass & mirror polishing',
      'Safe sanitization of nursery rooms, pet beds, & high-play zones',
      'Microfiber dust containment traps 99.9% of allergens',
      'Eco-friendly microfiber washing & zero single-use plastic waste'
    ],
    popularAddOns: ['Organic Mattress Steam Sanitization', 'Air Purifier Filter Replacement']
  }
];

export const BEFORE_AFTER_ITEMS: BeforeAfterItem[] = [
  {
    id: 'kitchen-lux',
    title: 'Luxury Kitchen Quartz & Brass Restoration',
    description: 'Removed grease build-up, polished quartz island, restored brass fixtures to radiant mirror shine.',
    beforeImg: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=800&q=80',
    afterImg: '/src/assets/images/clean_kitchen_after_1785994491653.jpg',
    stats: '100% Grease & Stain Removal'
  },
  {
    id: 'bath-marble',
    title: 'Marble Spa Bathroom Grout & Glass Refresh',
    description: 'Eliminated hard water mineral deposits, restored crystal shower glass clarity, and buffed marble tiles.',
    beforeImg: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=800&q=80',
    afterImg: '/src/assets/images/clean_bathroom_after_1785994503096.jpg',
    stats: 'Zero Water Spots Remaining'
  },
  {
    id: 'commercial-tech',
    title: 'High-Tech Corporate Office Suite Overhaul',
    description: 'Deep sanitized 120 workstations, polished glass partitions, and revitalized hardwood floor shine.',
    beforeImg: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80',
    afterImg: '/src/assets/images/commercial_office_clean_1785994513031.jpg',
    stats: 'Hospital-Grade Disinfected'
  }
];

export const TESTIMONIALS_DATA: Testimonial[] = [
  {
    id: 'test-1',
    author: 'Victoria Sterling',
    role: 'Homeowner & Estate Manager',
    location: 'Beverly Hills, CA',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
    rating: 5,
    serviceUsed: 'Residential Deep Clean',
    date: '2 days ago',
    reviewText: 'Rubu Cleaning has completely elevated the standard of home cleaning. Their attention to detail on our marble countertops and floor-to-ceiling windows is unmatched. The team arrives in uniform with top-tier equipment and leaves our home smelling fresh and immaculate.',
    verified: true,
    highlightBadge: 'Verified Estate Owner'
  },
  {
    id: 'test-2',
    author: 'Marcus Vance',
    role: 'Managing Director, Horizon Tech',
    location: 'Downtown Financial District',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80',
    rating: 5,
    serviceUsed: 'Commercial Office Clean',
    date: '1 week ago',
    reviewText: 'We contracted Rubu for our 15,000 sq ft tech office space. The consistency is flawless. Our executive board members and visiting investors constantly comment on how pristine our office looks. Worth every single penny!',
    verified: true,
    highlightBadge: 'Corporate Client'
  },
  {
    id: 'test-3',
    author: 'Elena Rostova',
    role: 'Superhost & Property Portfolio Manager',
    location: 'Coastal Luxury Villas',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=150&q=80',
    rating: 5,
    serviceUsed: 'Airbnb Turnover',
    date: '3 days ago',
    reviewText: 'Managing 8 luxury Airbnb villas was stressful until we partnered with Rubu Cleaning. Their turnover team works with Swiss watch precision! The hotel bed styling and photo inspection reports give me total peace of mind.',
    verified: true,
    highlightBadge: 'Superhost Certified'
  },
  {
    id: 'test-4',
    author: 'Dr. Arthur Pendelton',
    role: 'Medical Director',
    location: 'Metropolitan Wellness Center',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80',
    rating: 5,
    serviceUsed: 'Eco-Green Gentle Clean',
    date: '2 weeks ago',
    reviewText: 'As a physician with severe respiratory allergies in our family, finding 100% non-toxic organic cleaning was paramount. Rubu Eco-Green leaves zero harsh fumes while achieving a hospital-grade clean. Highly recommended!',
    verified: true,
    highlightBadge: 'Medical Professional'
  }
];

export const SERVICE_AREAS_DATA: ServiceArea[] = [
  { name: 'Downtown & Central Metro', zipCodes: ['90012', '90013', '90014', '90015', '90017'], status: 'Same-Day Available', averageRating: 5.0, activeCleanersCount: 14 },
  { name: 'Westside & Coastal Estates', zipCodes: ['90210', '90211', '90212', '90401', '90402'], status: 'Same-Day Available', averageRating: 4.98, activeCleanersCount: 18 },
  { name: 'North Suburbs & Foothills', zipCodes: ['91101', '91103', '91105', '91201', '91202'], status: 'Active Coverage', averageRating: 4.95, activeCleanersCount: 12 },
  { name: 'South Bay & Harbor Region', zipCodes: ['90266', '90274', '90275', '90277', '90278'], status: 'Active Coverage', averageRating: 4.97, activeCleanersCount: 10 }
];

export const FAQ_DATA: FAQItem[] = [
  {
    id: 'faq-1',
    category: 'Pricing & Billing',
    question: 'How do you determine the cost of my cleaning service?',
    answer: 'Pricing is based transparently on your home or facility square footage, number of bedrooms/bathrooms, service type (Standard vs. Deep Clean), and selected add-ons. Use our live Instant Cost Estimator on this website to calculate a precise quote in under 60 seconds.'
  },
  {
    id: 'faq-2',
    category: 'Trust & Security',
    question: 'Are Rubu cleaners background-checked, insured, and bonded?',
    answer: 'Yes, 100%! Every member of the Rubu Cleaning team undergoes rigorous 7-point nationwide criminal background checks, drug screenings, and 80+ hours of hands-on luxury cleaning training. We carry a $5,000,000 comprehensive liability insurance policy and full bonding.'
  },
  {
    id: 'faq-3',
    category: 'Services & Quality',
    question: 'What is your 100% Satisfaction Guarantee policy?',
    answer: 'If you are ever less than 100% thrilled with any aspect of our clean, simply notify us within 24 hours. A supervisor team will return to re-clean the area free of charge until it exceeds your expectations. If you are still unsatisfied, we issue a 100% full refund.'
  },
  {
    id: 'faq-4',
    category: 'Services & Quality',
    question: 'Do I need to supply my own cleaning products or equipment?',
    answer: 'Not at all! Our professional teams arrive fully equipped with commercial-grade HEPA vacuum systems, steam polishers, microfiber tools, and premium eco-friendly, non-toxic organic cleaning solutions. If you prefer us to use specific specialty products you own, we are happy to accommodate.'
  },
  {
    id: 'faq-5',
    category: 'Booking & Cancel',
    question: 'Do I need to be home during the cleaning service?',
    answer: 'No, it is entirely up to your preference! Over 70% of our clients provide keyless door codes, lockbox access, or key deposit instructions. Our cleaners follow strict security protocol and lock up securely upon departure.'
  },
  {
    id: 'faq-6',
    category: 'Pricing & Billing',
    question: 'Are there discounts for recurring cleaning schedules?',
    answer: 'Yes! We reward loyal clients with recurring service savings: 20% OFF for Weekly cleans, 15% OFF for Bi-weekly cleans, and 10% OFF for Monthly service plans.'
  }
];

export const SCHEMA_LOCAL_SEO = {
  "@context": "https://schema.org",
  "@type": "CleaningService",
  "name": "Rubu Cleaning",
  "image": "https://rubucleaning.com/assets/logo.png",
  "@id": "https://rubucleaning.com",
  "url": "https://rubucleaning.com",
  "telephone": "+1-800-782-8253",
  "priceRange": "$$$",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "100 Wilshire Blvd, Suite 1200",
    "addressLocality": "Los Angeles",
    "addressRegion": "CA",
    "postalCode": "90401",
    "addressCountry": "US"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": 34.0195,
    "longitude": -118.4912
  },
  "openingHoursSpecification": {
    "@type": "OpeningHoursSpecification",
    "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
    "opens": "07:00",
    "closes": "20:00"
  },
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "4.98",
    "reviewCount": "486"
  }
};
