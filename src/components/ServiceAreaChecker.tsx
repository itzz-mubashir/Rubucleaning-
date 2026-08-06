import React, { useState } from 'react';
import { SERVICE_AREAS_DATA } from '../data/mockData';
import { MapPin, Search, CheckCircle2, Star, Users, Navigation } from 'lucide-react';

export const ServiceAreaChecker: React.FC = () => {
  const [searchZip, setSearchZip] = useState('');
  const [searchResult, setSearchResult] = useState<string | null>(null);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchZip) return;

    const matchedArea = SERVICE_AREAS_DATA.find((area) =>
      area.zipCodes.some((z) => z.includes(searchZip.trim()))
    );

    if (matchedArea) {
      setSearchResult(
        `✅ Guaranteed Coverage! We have ${matchedArea.activeCleanersCount} active teams in ${matchedArea.name} (Avg Rating: ${matchedArea.averageRating}★).`
      );
    } else {
      setSearchResult(
        `✅ Great news! We service all zip codes in the metro area including ${searchZip}. Same-day booking is available.`
      );
    }
  };

  return (
    <section id="service-areas" className="py-24 bg-slate-900 text-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Zip Search & Region List */}
          <div className="lg:col-span-6 space-y-8">
            <div className="space-y-4">
              <div className="inline-flex items-center space-x-2 bg-blue-950/80 border border-blue-800/60 px-4 py-1.5 rounded-full text-blue-300 text-xs font-semibold uppercase tracking-widest">
                <MapPin className="w-3.5 h-3.5 text-amber-400" />
                <span>Regional Coverage</span>
              </div>

              <h2 className="text-3xl sm:text-4xl md:text-5xl font-black font-serif tracking-tight text-white">
                Service Areas & Live Team Availability
              </h2>

              <p className="text-slate-400 text-base font-light leading-relaxed">
                We deploy uniformed luxury cleaning crews equipped with GPS tracking across all prime residential estates and corporate business hubs.
              </p>
            </div>

            {/* Zip Lookup Search Box */}
            <form onSubmit={handleSearch} className="space-y-3">
              <div className="flex items-center bg-slate-950 border border-slate-800 rounded-2xl p-2 shadow-xl">
                <Search className="w-5 h-5 text-amber-400 ml-3 mr-2 shrink-0" />
                <input
                  type="text"
                  maxLength={5}
                  value={searchZip}
                  onChange={(e) => setSearchZip(e.target.value)}
                  placeholder="Enter your 5-digit zip code (e.g. 90210)..."
                  className="bg-transparent text-white placeholder-slate-500 text-xs sm:text-sm focus:outline-none w-full"
                />
                <button
                  type="submit"
                  className="px-6 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold text-xs uppercase tracking-wider shrink-0 shadow-lg"
                >
                  Check Zip
                </button>
              </div>

              {searchResult && (
                <div className="p-4 rounded-2xl bg-emerald-950/60 border border-emerald-500/40 text-emerald-300 text-xs font-medium flex items-start space-x-2 animate-in fade-in">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>{searchResult}</span>
                </div>
              )}
            </form>

            {/* Regional List */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {SERVICE_AREAS_DATA.map((area) => (
                <div
                  key={area.name}
                  className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-2 hover:border-slate-700 transition-colors"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-white">{area.name}</span>
                    <span className="text-[10px] font-bold uppercase tracking-wider bg-emerald-500/10 text-emerald-400 px-2 py-0.5 rounded border border-emerald-500/30">
                      {area.status}
                    </span>
                  </div>

                  <div className="flex items-center justify-between text-[11px] text-slate-400 pt-1">
                    <span className="flex items-center text-amber-400 font-semibold">
                      <Star className="w-3 h-3 fill-amber-400 mr-1" />
                      {area.averageRating} Rating
                    </span>
                    <span className="flex items-center text-slate-300">
                      <Users className="w-3 h-3 text-blue-400 mr-1" />
                      {area.activeCleanersCount} Active Staff
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Visual Simulated Coverage Map */}
          <div className="lg:col-span-6 relative">
            <div className="relative rounded-3xl overflow-hidden border border-slate-800 bg-slate-950 p-6 shadow-2xl space-y-6">
              <div className="flex items-center justify-between pb-4 border-b border-slate-800">
                <div className="flex items-center space-x-2">
                  <Navigation className="w-5 h-5 text-blue-400 animate-pulse" />
                  <span className="text-sm font-bold text-white font-serif">Live Dispatch Map Radius</span>
                </div>
                <span className="text-xs text-emerald-400 font-mono font-bold">100% Coverage Guaranteed</span>
              </div>

              {/* Map Illustration Frame */}
              <div className="relative h-80 rounded-2xl bg-slate-900 overflow-hidden border border-slate-800 flex items-center justify-center">
                {/* Background Grid Pattern */}
                <div className="absolute inset-0 bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:16px_16px] opacity-40" />

                {/* Animated Coverage Pulse Circle */}
                <div className="relative flex items-center justify-center">
                  <div className="w-64 h-64 rounded-full bg-blue-500/10 border border-blue-500/30 animate-ping absolute" />
                  <div className="w-48 h-48 rounded-full bg-indigo-500/20 border border-indigo-500/40 absolute" />

                  {/* Active Pin Markers */}
                  <div className="z-10 bg-slate-950/90 border border-amber-400/50 p-3 rounded-2xl shadow-2xl text-center space-y-1">
                    <MapPin className="w-6 h-6 text-amber-400 mx-auto" />
                    <p className="text-xs font-bold text-white">Central Metropolitan Radius</p>
                    <p className="text-[10px] text-slate-400">Average Arrival Time: 45 Mins</p>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between text-xs text-slate-400 pt-2">
                <span>📍 Dispatching from 4 regional hubs</span>
                <span className="text-blue-400 font-medium">GPS Tracked En Route</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
