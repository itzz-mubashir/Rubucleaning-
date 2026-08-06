import React, { useState } from 'react';
import { Sparkles, ShieldCheck, Star, Phone, ArrowRight, CheckCircle2, MapPin, Calculator, Calendar } from 'lucide-react';

interface HeroProps {
  onOpenQuoteModal: () => void;
  onOpenBookingModal: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenQuoteModal, onOpenBookingModal }) => {
  const [zipCode, setZipCode] = useState('');
  const [zipMessage, setZipMessage] = useState<string | null>(null);

  const handleZipCheck = (e: React.FormEvent) => {
    e.preventDefault();
    if (!zipCode || zipCode.trim().length < 5) {
      setZipMessage('Please enter a valid 5-digit zip code');
      return;
    }
    setZipMessage(`Great news! Premium teams are available in ${zipCode} with same-day scheduling.`);
  };

  return (
    <section className="relative min-h-screen pt-28 pb-20 md:pt-36 md:pb-32 bg-slate-950 text-white overflow-hidden flex items-center">
      {/* Background Hero Image with Dark Gradient Layering */}
      <div className="absolute inset-0 z-0">
        <img
          src="/src/assets/images/rubu_hero_clean_1785994477876.jpg"
          alt="Luxury Clean Living Space"
          className="w-full h-full object-cover object-center opacity-30 scale-105 transition-transform duration-1000"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/80 to-slate-900/60" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-900/30 via-transparent to-transparent" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Copy & Conversions */}
          <div className="lg:col-span-7 space-y-8 text-center lg:text-left">
            {/* Top Eyebrow Tag */}
            <div className="inline-flex items-center space-x-2 bg-blue-950/80 border border-blue-700/50 px-4 py-2 rounded-full backdrop-blur-md shadow-lg">
              <span className="flex h-2 w-2 rounded-full bg-amber-400 animate-ping" />
              <Sparkles className="w-4 h-4 text-amber-400" />
              <span className="text-xs font-semibold text-blue-200 tracking-wide uppercase">
                Voted #1 Luxury Cleaning Service 2026
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight leading-[1.1] text-white font-serif">
              The Gold Standard in <br className="hidden sm:inline" />
              <span className="bg-gradient-to-r from-blue-400 via-indigo-300 to-amber-300 bg-clip-text text-transparent">
                Luxury Home & Office
              </span>{' '}
              Cleaning
            </h1>

            {/* Subheadline */}
            <p className="text-lg sm:text-xl text-slate-300 max-w-2xl font-light leading-relaxed mx-auto lg:mx-0">
              Experience immaculate perfection with background-checked specialists, 100% organic non-toxic products, and our ironclad 24-hour money-back satisfaction guarantee.
            </p>

            {/* Key Bullet Highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-sm text-slate-200 pt-2">
              <div className="flex items-center justify-center lg:justify-start space-x-2 bg-slate-900/60 border border-slate-800 p-2.5 rounded-xl backdrop-blur-sm">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>$5M Insured & Bonded</span>
              </div>
              <div className="flex items-center justify-center lg:justify-start space-x-2 bg-slate-900/60 border border-slate-800 p-2.5 rounded-xl backdrop-blur-sm">
                <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
                <span>100% Non-Toxic Green</span>
              </div>
              <div className="flex items-center justify-center lg:justify-start space-x-2 bg-slate-900/60 border border-slate-800 p-2.5 rounded-xl backdrop-blur-sm">
                <CheckCircle2 className="w-4 h-4 text-blue-400 shrink-0" />
                <span>20% OFF Recurring</span>
              </div>
            </div>

            {/* CTA Action Buttons */}
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <button
                onClick={onOpenQuoteModal}
                className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-700 hover:from-blue-500 hover:to-indigo-500 text-white font-bold text-sm uppercase tracking-wider shadow-2xl shadow-blue-600/40 hover:shadow-blue-500/60 transition-all duration-300 active:scale-95 flex items-center justify-center space-x-3 group"
              >
                <Calculator className="w-5 h-5" />
                <span>Calculate Free Quote</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={onOpenBookingModal}
                className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-bold text-sm uppercase tracking-wider shadow-xl shadow-amber-500/20 hover:shadow-amber-500/40 transition-all duration-300 active:scale-95 flex items-center justify-center space-x-2"
              >
                <Calendar className="w-5 h-5" />
                <span>Book Online in 60s</span>
              </button>
            </div>

            {/* Quick Zip Availability Checker Form */}
            <div className="pt-4 max-w-lg mx-auto lg:mx-0">
              <form onSubmit={handleZipCheck} className="flex items-center bg-slate-900/90 border border-slate-700/80 rounded-2xl p-2 shadow-xl backdrop-blur-md">
                <MapPin className="w-5 h-5 text-amber-400 ml-3 mr-2 shrink-0" />
                <input
                  type="text"
                  maxLength={5}
                  value={zipCode}
                  onChange={(e) => setZipCode(e.target.value)}
                  placeholder="Enter your Zip Code (e.g. 90210)"
                  className="bg-transparent text-white placeholder-slate-400 text-sm focus:outline-none w-full"
                />
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-amber-300 font-bold text-xs uppercase tracking-wider shrink-0 transition-colors border border-slate-600"
                >
                  Check Service
                </button>
              </form>
              {zipMessage && (
                <p className="mt-2 text-xs text-emerald-400 font-medium flex items-center space-x-1.5 pl-2 animate-in fade-in">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>{zipMessage}</span>
                </p>
              )}
            </div>
          </div>

          {/* Right Column: Visual Luxury Card Feature Overlay */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-3xl overflow-hidden border border-slate-700/60 bg-gradient-to-b from-slate-900/80 to-slate-950/90 p-6 backdrop-blur-xl shadow-2xl space-y-6">
              <div className="flex items-center justify-between pb-4 border-b border-slate-800">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 rounded-2xl bg-blue-600/20 border border-blue-500/40 flex items-center justify-center text-amber-400">
                    <Sparkles className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-bold text-white text-base">Rubu Pure Guarantee</h3>
                    <p className="text-xs text-slate-400">White-glove quality control</p>
                  </div>
                </div>
                <div className="bg-emerald-500/10 border border-emerald-500/30 px-3 py-1 rounded-full text-emerald-400 text-xs font-bold">
                  Verified
                </div>
              </div>

              {/* Stat Highlights Grid */}
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 rounded-2xl bg-slate-800/60 border border-slate-700/50 space-y-1">
                  <div className="flex items-center text-amber-400 space-x-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />
                    ))}
                  </div>
                  <p className="text-2xl font-black text-white">4.98 / 5.0</p>
                  <p className="text-xs text-slate-400">486 Google Reviews</p>
                </div>

                <div className="p-4 rounded-2xl bg-slate-800/60 border border-slate-700/50 space-y-1">
                  <div className="text-blue-400 font-bold text-xs uppercase tracking-wider">Completed</div>
                  <p className="text-2xl font-black text-white">15,000+</p>
                  <p className="text-xs text-slate-400">Homes & Offices</p>
                </div>
              </div>

              {/* Sample Inspection Badge */}
              <div className="p-4 rounded-2xl bg-gradient-to-r from-blue-950/60 to-indigo-950/60 border border-blue-800/50 flex items-center space-x-4">
                <div className="w-10 h-10 rounded-xl bg-blue-600/30 flex items-center justify-center text-blue-300 shrink-0">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white">Triple-Sanitized Standard</h4>
                  <p className="text-xs text-slate-300">
                    HEPA Air Filtration • Microfiber Steam • Organic Plant Formula
                  </p>
                </div>
              </div>

              {/* Direct Call Quick Bar */}
              <a
                href="tel:18007828253"
                className="w-full py-3.5 rounded-2xl bg-slate-800 hover:bg-slate-700 text-slate-100 font-bold text-xs uppercase tracking-wider flex items-center justify-center space-x-2 border border-slate-700 transition-colors"
              >
                <Phone className="w-4 h-4 text-blue-400" />
                <span>Prefer to talk? Call (800) RUBU-CLEAN</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
