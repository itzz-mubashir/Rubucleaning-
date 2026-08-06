import React, { useState } from 'react';
import { SERVICES_DATA } from '../data/mockData';
import { CleaningService, ServiceCategory } from '../types';
import {
  Home,
  Building2,
  Sparkles,
  Key,
  HardHat,
  Leaf,
  CheckCircle2,
  Clock,
  ArrowRight,
  X,
  PlusCircle,
  ShieldCheck,
  ChevronRight
} from 'lucide-react';

interface ServicesSectionProps {
  onSelectServiceForCalculator: (serviceTitle: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onSelectServiceForCalculator }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeModalService, setActiveModalService] = useState<CleaningService | null>(null);

  const categories = ['All', 'Residential', 'Commercial', 'Move In/Out', 'Airbnb', 'Post-Construction', 'Eco-Green'];

  const filteredServices = SERVICES_DATA.filter((s) => {
    if (selectedCategory === 'All') return true;
    return s.category === selectedCategory;
  });

  const getServiceIcon = (iconName: string) => {
    switch (iconName) {
      case 'Home':
        return <Home className="w-6 h-6" />;
      case 'Building2':
        return <Building2 className="w-6 h-6" />;
      case 'Sparkles':
        return <Sparkles className="w-6 h-6" />;
      case 'Key':
        return <Key className="w-6 h-6" />;
      case 'HardHat':
        return <HardHat className="w-6 h-6" />;
      case 'Leaf':
        return <Leaf className="w-6 h-6" />;
      default:
        return <Sparkles className="w-6 h-6" />;
    }
  };

  return (
    <section id="services" className="py-24 bg-slate-950 text-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center space-x-2 bg-blue-950/80 border border-blue-800/60 px-4 py-1.5 rounded-full text-blue-300 text-xs font-semibold uppercase tracking-widest">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>Tailored Luxury Solutions</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black font-serif tracking-tight text-white">
            Bespeak Cleaning Services
          </h2>

          <p className="text-slate-400 text-base sm:text-lg font-light leading-relaxed">
            Every service is executed using our proprietary 50-point luxury checklist, medical-grade sanitization standards, and non-toxic formulations.
          </p>
        </div>

        {/* Category Filters */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all duration-200 ${
                selectedCategory === cat
                  ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/30 scale-105'
                  : 'bg-slate-900 text-slate-400 hover:text-white hover:bg-slate-800 border border-slate-800'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Services Grid */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredServices.map((service) => (
            <div
              key={service.id}
              className="group relative rounded-3xl bg-slate-900 border border-slate-800/80 hover:border-blue-500/50 p-6 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-blue-900/20"
            >
              <div className="space-y-5">
                {/* Header Icon & Starting Price */}
                <div className="flex items-center justify-between">
                  <div className={`w-14 h-14 rounded-2xl bg-gradient-to-tr ${service.bgGradient} p-0.5 shadow-lg`}>
                    <div className="w-full h-full bg-slate-950 rounded-[14px] flex items-center justify-center text-amber-400">
                      {getServiceIcon(service.iconName)}
                    </div>
                  </div>

                  <div className="text-right">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400 block">
                      Starting From
                    </span>
                    <span className="text-2xl font-black text-white font-serif">${service.startingPrice}</span>
                  </div>
                </div>

                {/* Service Title & Category */}
                <div>
                  <div className="text-xs font-bold uppercase tracking-widest text-blue-400 mb-1">
                    {service.category}
                  </div>
                  <h3 className="text-xl font-bold text-white group-hover:text-amber-300 transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-xs text-slate-400 mt-2 line-clamp-2">{service.shortDesc}</p>
                </div>

                {/* Key Highlights */}
                <ul className="space-y-2 pt-2 border-t border-slate-800/80">
                  {service.highlights.map((h, i) => (
                    <li key={i} className="flex items-center text-xs text-slate-300">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 mr-2 shrink-0" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Card Footer Actions */}
              <div className="pt-6 mt-6 border-t border-slate-800/80 flex items-center justify-between gap-3">
                <button
                  onClick={() => setActiveModalService(service)}
                  className="text-xs font-semibold text-slate-300 hover:text-white underline underline-offset-4 flex items-center"
                >
                  <span>View Full Checklist</span>
                  <ChevronRight className="w-3.5 h-3.5 ml-0.5" />
                </button>

                <button
                  onClick={() => onSelectServiceForCalculator(service.title)}
                  className="px-4 py-2.5 rounded-xl bg-blue-600/20 hover:bg-blue-600 text-blue-300 hover:text-white text-xs font-bold uppercase tracking-wider border border-blue-500/30 transition-all flex items-center space-x-1"
                >
                  <span>Select & Quote</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Detail Inclusions Modal */}
      {activeModalService && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-in fade-in duration-200">
          <div className="relative w-full max-w-2xl bg-slate-900 border border-slate-700 rounded-3xl p-6 sm:p-8 max-h-[90vh] overflow-y-auto space-y-6 text-slate-200 shadow-2xl">
            {/* Modal Header */}
            <div className="flex items-start justify-between pb-4 border-b border-slate-800">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 rounded-2xl bg-blue-600/20 border border-blue-500/40 flex items-center justify-center text-amber-400">
                  {getServiceIcon(activeModalService.iconName)}
                </div>
                <div>
                  <span className="text-xs font-bold uppercase tracking-widest text-blue-400">
                    {activeModalService.category} Service
                  </span>
                  <h3 className="text-2xl font-black text-white font-serif">{activeModalService.title}</h3>
                </div>
              </div>
              <button
                onClick={() => setActiveModalService(null)}
                className="p-2 rounded-xl bg-slate-800 text-slate-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Description & Duration */}
            <div className="space-y-3">
              <p className="text-sm text-slate-300 leading-relaxed">{activeModalService.fullDesc}</p>
              <div className="flex items-center space-x-6 text-xs text-slate-400">
                <span className="flex items-center">
                  <Clock className="w-4 h-4 text-amber-400 mr-1.5" />
                  Estimated Duration: <strong className="text-white ml-1">{activeModalService.duration}</strong>
                </span>
                <span className="flex items-center">
                  <ShieldCheck className="w-4 h-4 text-emerald-400 mr-1.5" />
                  Satisfaction Guarantee Included
                </span>
              </div>
            </div>

            {/* Included Tasks Checklist */}
            <div className="space-y-3">
              <h4 className="text-sm font-bold uppercase tracking-wider text-amber-400">
                Included Tasks & 50-Point Inspection Checklist
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {activeModalService.includedTasks.map((task, idx) => (
                  <div key={idx} className="p-2.5 rounded-xl bg-slate-950/60 border border-slate-800 text-xs flex items-start space-x-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span className="text-slate-200">{task}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Popular Add-Ons */}
            <div className="space-y-3">
              <h4 className="text-sm font-bold uppercase tracking-wider text-blue-400">Popular Optional Enhancements</h4>
              <div className="flex flex-wrap gap-2">
                {activeModalService.popularAddOns.map((addon, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1.5 rounded-lg bg-blue-950/60 border border-blue-800/60 text-xs text-blue-200 font-medium flex items-center space-x-1.5"
                  >
                    <PlusCircle className="w-3.5 h-3.5 text-blue-400" />
                    <span>{addon}</span>
                  </span>
                ))}
              </div>
            </div>

            {/* Modal Actions */}
            <div className="pt-4 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div>
                <span className="text-xs text-slate-400">Starting Price</span>
                <p className="text-2xl font-black text-white font-serif">${activeModalService.startingPrice}</p>
              </div>

              <div className="flex items-center space-x-3 w-full sm:w-auto">
                <button
                  onClick={() => setActiveModalService(null)}
                  className="w-1/2 sm:w-auto px-5 py-3 rounded-xl bg-slate-800 text-slate-300 font-semibold text-xs uppercase"
                >
                  Close
                </button>

                <button
                  onClick={() => {
                    const title = activeModalService.title;
                    setActiveModalService(null);
                    onSelectServiceForCalculator(title);
                  }}
                  className="w-1/2 sm:w-auto px-6 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold text-xs uppercase tracking-wider shadow-xl shadow-blue-600/30 flex items-center justify-center space-x-2"
                >
                  <span>Estimate In Calculator</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
