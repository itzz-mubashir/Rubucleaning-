import React from 'react';
import { SCHEMA_LOCAL_SEO } from '../data/mockData';
import { Sparkles, Phone, MessageSquare, ShieldCheck, ArrowUp, Calculator, Calendar } from 'lucide-react';

interface FooterProps {
  onOpenQuoteModal: () => void;
  onOpenBookingModal: () => void;
  onOpenAiAssistant: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onOpenQuoteModal,
  onOpenBookingModal,
  onOpenAiAssistant
}) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-950 text-white border-t border-slate-800 relative pt-20 pb-28 md:pb-16">
      {/* Inject Local SEO Schema Markup */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(SCHEMA_LOCAL_SEO) }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* High-Converting Final Banner */}
        <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-blue-950 via-slate-900 to-indigo-950 border border-blue-800/60 p-8 sm:p-12 shadow-2xl flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="space-y-4 text-center lg:text-left max-w-2xl">
            <div className="inline-flex items-center space-x-2 bg-amber-500/10 border border-amber-500/30 px-3.5 py-1 rounded-full text-amber-400 text-xs font-bold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Ready for Immaculate Perfection?</span>
            </div>

            <h3 className="text-3xl sm:text-4xl font-black font-serif text-white tracking-tight">
              Transform Your Home or Office Today
            </h3>

            <p className="text-slate-300 text-sm sm:text-base font-light">
              Get an instant quote in 60 seconds or reserve your preferred date online. 100% money-back satisfaction guaranteed.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3 w-full lg:w-auto">
            <button
              onClick={onOpenQuoteModal}
              className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold text-xs uppercase tracking-wider shadow-2xl shadow-blue-600/40"
            >
              Get Free Instant Quote
            </button>

            <button
              onClick={onOpenBookingModal}
              className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-bold text-xs uppercase tracking-wider shadow-xl shadow-amber-500/20"
            >
              Book Online
            </button>
          </div>
        </div>

        {/* Footer Navigation Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pt-8 border-t border-slate-900 text-xs text-slate-400">
          {/* Col 1: Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 via-indigo-600 to-amber-400 p-0.5 shadow-lg">
                <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center">
                  <Sparkles className="w-5 h-5 text-amber-400" />
                </div>
              </div>
              <div>
                <span className="text-xl font-black tracking-wider text-white font-serif">RUBU CLEANING</span>
                <p className="text-[9px] uppercase tracking-widest text-amber-400 font-bold">LUXURY SERVICES</p>
              </div>
            </div>

            <p className="text-slate-400 leading-relaxed max-w-sm">
              The premier white-glove cleaning company serving luxury residential estates, corporate facilities, and high-end vacation properties with non-toxic eco standards.
            </p>

            <div className="flex items-center space-x-2 text-slate-300 font-medium">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>$5,000,000 Liability Insured & Bonded</span>
            </div>
          </div>

          {/* Col 2: Services */}
          <div className="space-y-3">
            <h4 className="font-bold uppercase tracking-wider text-white text-xs">Our Services</h4>
            <ul className="space-y-2">
              <li>
                <a href="#services" className="hover:text-white transition-colors">
                  Residential Deep Clean
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-white transition-colors">
                  Corporate Office Sanitization
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-white transition-colors">
                  Move-In / Move-Out Sparkle
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-white transition-colors">
                  Airbnb Turnover
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-white transition-colors">
                  Post-Construction Clean
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-white transition-colors">
                  100% Eco-Green Organic Clean
                </a>
              </li>
            </ul>
          </div>

          {/* Col 3: Company */}
          <div className="space-y-3">
            <h4 className="font-bold uppercase tracking-wider text-white text-xs">Company & Trust</h4>
            <ul className="space-y-2">
              <li>
                <a href="#before-after" className="hover:text-white transition-colors">
                  Before & After Transformations
                </a>
              </li>
              <li>
                <a href="#reviews" className="hover:text-white transition-colors">
                  Google Reviews (4.98 Stars)
                </a>
              </li>
              <li>
                <a href="#process" className="hover:text-white transition-colors">
                  How It Works
                </a>
              </li>
              <li>
                <a href="#service-areas" className="hover:text-white transition-colors">
                  Service Area Coverage
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-white transition-colors">
                  Frequently Asked Questions
                </a>
              </li>
            </ul>
          </div>

          {/* Col 4: Contact & Emergency */}
          <div className="space-y-3">
            <h4 className="font-bold uppercase tracking-wider text-amber-400 text-xs">Dispatch & Booking</h4>
            <p className="text-slate-300 font-bold text-sm">(800) RUBU-CLEAN</p>
            <p className="text-slate-400">(800) 782-8253</p>
            <p className="text-slate-400">concierge@rubucleaning.com</p>
            <p className="text-[11px] text-slate-500">100 Wilshire Blvd, Suite 1200, Metro Area, CA 90401</p>
            <p className="text-emerald-400 font-semibold pt-1">Mon - Sun: 7:00 AM - 8:00 PM</p>
          </div>
        </div>

        {/* Copyright & Scroll Top */}
        <div className="pt-8 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between text-[11px] text-slate-500 gap-4">
          <p>© {new Date().getFullYear()} Rubu Cleaning Services LLC. All rights reserved.</p>

          <div className="flex items-center space-x-4">
            <span className="hover:text-slate-400 cursor-pointer">Privacy Policy</span>
            <span>•</span>
            <span className="hover:text-slate-400 cursor-pointer">Terms of Service</span>
            <span>•</span>
            <button onClick={scrollToTop} className="flex items-center text-amber-400 font-bold hover:underline">
              <span>Back To Top</span>
              <ArrowUp className="w-3.5 h-3.5 ml-1" />
            </button>
          </div>
        </div>
      </div>

      {/* Sticky Bottom Floating Bar (High Converting CTAs) */}
      <div className="fixed bottom-0 left-0 right-0 z-40 bg-slate-950/95 backdrop-blur-md border-t border-slate-800 p-3 sm:px-6 shadow-2xl flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <a
            href="tel:18007828253"
            className="px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold flex items-center space-x-2 border border-slate-700"
          >
            <Phone className="w-4 h-4 text-blue-400" />
            <span className="hidden sm:inline">(800) RUBU-CLEAN</span>
            <span className="sm:hidden">Call Now</span>
          </a>

          <a
            href="https://wa.me/18007828253?text=Hi%20Rubu%20Cleaning,%20I%20would%20like%20to%20request%20a%20quote!"
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold flex items-center space-x-2 shadow-lg shadow-emerald-600/20"
          >
            <MessageSquare className="w-4 h-4" />
            <span className="hidden sm:inline">WhatsApp Concierge</span>
            <span className="sm:hidden">WhatsApp</span>
          </a>
        </div>

        <div className="flex items-center space-x-2">
          <button
            onClick={onOpenAiAssistant}
            className="px-3.5 py-2.5 rounded-xl bg-indigo-950/80 hover:bg-indigo-900 border border-indigo-700/50 text-amber-300 text-xs font-bold flex items-center space-x-1.5"
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
            <span className="hidden md:inline">AI Concierge</span>
          </button>

          <button
            onClick={onOpenQuoteModal}
            className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 text-white text-xs font-bold uppercase tracking-wider shadow-lg shadow-blue-600/30 flex items-center space-x-1.5"
          >
            <Calculator className="w-3.5 h-3.5" />
            <span>Instant Quote</span>
          </button>

          <button
            onClick={onOpenBookingModal}
            className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 text-xs font-black uppercase tracking-wider shadow-lg shadow-amber-500/20 hidden sm:flex items-center space-x-1.5"
          >
            <Calendar className="w-3.5 h-3.5" />
            <span>Book Online</span>
          </button>
        </div>
      </div>
    </footer>
  );
};
