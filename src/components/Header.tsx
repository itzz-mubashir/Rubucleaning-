import React, { useState, useEffect } from 'react';
import { Sparkles, Phone, Calendar, Menu, X, ShieldCheck, Star, Clock, ChevronRight } from 'lucide-react';

interface HeaderProps {
  onOpenQuoteModal: () => void;
  onOpenBookingModal: () => void;
  onOpenAiAssistant: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  onOpenQuoteModal,
  onOpenBookingModal,
  onOpenAiAssistant
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-300">
      {/* Top Banner */}
      <div className="bg-slate-950 text-slate-300 text-xs py-2 px-4 border-b border-slate-800/60 hidden sm:block">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-6">
            <span className="flex items-center text-amber-400 font-medium">
              <Star className="w-3.5 h-3.5 fill-amber-400 mr-1.5" />
              5.0 Rated Luxury Cleaning Service (480+ Reviews)
            </span>
            <span className="flex items-center text-slate-400">
              <ShieldCheck className="w-3.5 h-3.5 text-blue-400 mr-1.5" />
              $5M Insured & Bonded | Background-Checked Staff
            </span>
          </div>

          <div className="flex items-center space-x-6">
            <span className="flex items-center text-emerald-400 font-medium">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping mr-2" />
              Live Status: Cleaners Available Today
            </span>
            <a
              href="tel:18007828253"
              className="flex items-center font-bold text-white hover:text-blue-400 transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-blue-400 mr-1.5" />
              (800) RUBU-CLEAN
            </a>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <nav
        className={`transition-all duration-300 ${
          isScrolled
            ? 'bg-slate-900/90 backdrop-blur-md shadow-2xl py-3 border-b border-slate-800'
            : 'bg-slate-900/70 backdrop-blur-sm py-4 border-b border-slate-800/40'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo */}
          <div
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="cursor-pointer flex items-center space-x-3 group"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 via-indigo-600 to-amber-400 p-0.5 shadow-lg shadow-blue-500/20 group-hover:scale-105 transition-transform duration-300">
              <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-amber-400" />
              </div>
            </div>
            <div>
              <div className="flex items-center">
                <span className="text-2xl font-black tracking-wider text-white font-serif">RUBU</span>
                <span className="ml-1 text-xs font-bold uppercase tracking-widest text-amber-400 bg-amber-400/10 px-1.5 py-0.5 rounded border border-amber-400/30">LUXE</span>
              </div>
              <p className="text-[10px] uppercase tracking-widest text-slate-400 font-semibold -mt-1">
                PREMIUM CLEANING
              </p>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <div className="hidden lg:flex items-center space-x-8 text-sm font-medium text-slate-200">
            <button
              onClick={() => scrollToSection('services')}
              className="hover:text-blue-400 transition-colors"
            >
              Services
            </button>
            <button
              onClick={() => scrollToSection('calculator')}
              className="hover:text-blue-400 transition-colors flex items-center text-amber-300 font-semibold"
            >
              <Sparkles className="w-3.5 h-3.5 mr-1" />
              Cost Calculator
            </button>
            <button
              onClick={() => scrollToSection('before-after')}
              className="hover:text-blue-400 transition-colors"
            >
              Before & After
            </button>
            <button
              onClick={() => scrollToSection('process')}
              className="hover:text-blue-400 transition-colors"
            >
              How It Works
            </button>
            <button
              onClick={() => scrollToSection('reviews')}
              className="hover:text-blue-400 transition-colors"
            >
              Reviews
            </button>
            <button
              onClick={() => scrollToSection('service-areas')}
              className="hover:text-blue-400 transition-colors"
            >
              Coverage
            </button>
            <button
              onClick={() => scrollToSection('faq')}
              className="hover:text-blue-400 transition-colors"
            >
              FAQ
            </button>
          </div>

          {/* Action CTAs */}
          <div className="hidden sm:flex items-center space-x-3">
            <button
              onClick={onOpenAiAssistant}
              className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium border border-slate-700 transition-all flex items-center space-x-1.5"
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
              <span>AI Assistant</span>
            </button>

            <button
              onClick={onOpenQuoteModal}
              className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white text-xs font-bold uppercase tracking-wider shadow-lg shadow-blue-600/30 hover:shadow-blue-600/50 transition-all duration-300 active:scale-95 flex items-center space-x-1.5"
            >
              <span>Instant Quote</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>

            <button
              onClick={onOpenBookingModal}
              className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 text-xs font-bold uppercase tracking-wider shadow-lg shadow-amber-500/20 hover:shadow-amber-500/40 transition-all duration-300 active:scale-95 flex items-center space-x-1.5"
            >
              <Calendar className="w-3.5 h-3.5" />
              <span>Book Online</span>
            </button>
          </div>

          {/* Mobile Hamburger Toggle */}
          <div className="lg:hidden flex items-center space-x-2">
            <button
              onClick={onOpenQuoteModal}
              className="px-3 py-1.5 rounded-lg bg-blue-600 text-white text-xs font-bold uppercase tracking-wider"
            >
              Quote
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl text-slate-300 hover:text-white bg-slate-800 border border-slate-700 focus:outline-none"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-slate-900 border-b border-slate-800 px-4 pt-4 pb-6 mt-3 space-y-4 animate-in slide-in-from-top duration-200">
            <div className="grid grid-cols-2 gap-2 text-sm font-medium">
              <button
                onClick={() => scrollToSection('services')}
                className="p-3 rounded-xl bg-slate-800/80 text-left text-slate-200 hover:bg-slate-800"
              >
                ✨ Services
              </button>
              <button
                onClick={() => scrollToSection('calculator')}
                className="p-3 rounded-xl bg-slate-800/80 text-left text-amber-300 hover:bg-slate-800 font-semibold"
              >
                🧮 Calculator
              </button>
              <button
                onClick={() => scrollToSection('before-after')}
                className="p-3 rounded-xl bg-slate-800/80 text-left text-slate-200 hover:bg-slate-800"
              >
                🖼️ Before & After
              </button>
              <button
                onClick={() => scrollToSection('process')}
                className="p-3 rounded-xl bg-slate-800/80 text-left text-slate-200 hover:bg-slate-800"
              >
                ⚡ How It Works
              </button>
              <button
                onClick={() => scrollToSection('reviews')}
                className="p-3 rounded-xl bg-slate-800/80 text-left text-slate-200 hover:bg-slate-800"
              >
                ⭐ 4.9★ Reviews
              </button>
              <button
                onClick={() => scrollToSection('service-areas')}
                className="p-3 rounded-xl bg-slate-800/80 text-left text-slate-200 hover:bg-slate-800"
              >
                📍 Service Areas
              </button>
            </div>

            <div className="pt-2 space-y-2">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenAiAssistant();
                }}
                className="w-full py-3 rounded-xl bg-indigo-900/60 border border-indigo-700/50 text-indigo-200 font-semibold text-sm flex items-center justify-center space-x-2"
              >
                <Sparkles className="w-4 h-4 text-amber-400" />
                <span>Ask AI Cleaning Concierge</span>
              </button>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenBookingModal();
                }}
                className="w-full py-3 rounded-xl bg-amber-500 text-slate-950 font-bold text-sm uppercase tracking-wider flex items-center justify-center space-x-2 shadow-lg shadow-amber-500/20"
              >
                <Calendar className="w-4 h-4" />
                <span>Book Service Online</span>
              </button>
              <a
                href="tel:18007828253"
                className="w-full py-3 rounded-xl bg-slate-800 text-slate-200 font-bold text-sm flex items-center justify-center space-x-2 border border-slate-700"
              >
                <Phone className="w-4 h-4 text-blue-400" />
                <span>Call (800) RUBU-CLEAN</span>
              </a>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};
