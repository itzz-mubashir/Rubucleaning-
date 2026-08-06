import React from 'react';
import { ShieldCheck, Award, ThumbsUp, Users, Sparkles, CheckCircle } from 'lucide-react';

export const TrustBar: React.FC = () => {
  return (
    <section className="bg-slate-900 border-y border-slate-800 py-12 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Metric Counters */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center divide-y md:divide-y-0 md:divide-x divide-slate-800">
          <div className="pt-4 md:pt-0">
            <div className="text-3xl sm:text-4xl font-black text-white font-serif tracking-tight">15,000+</div>
            <div className="text-xs sm:text-sm font-semibold text-amber-400 mt-1 uppercase tracking-wider">
              Luxury Homes Cleaned
            </div>
            <p className="text-xs text-slate-400 mt-0.5">Across Metro Region</p>
          </div>

          <div className="pt-4 md:pt-0">
            <div className="text-3xl sm:text-4xl font-black text-white font-serif tracking-tight">12+ Years</div>
            <div className="text-xs sm:text-sm font-semibold text-blue-400 mt-1 uppercase tracking-wider">
              Excellence & Trust
            </div>
            <p className="text-xs text-slate-400 mt-0.5">Established 2014</p>
          </div>

          <div className="pt-4 md:pt-0">
            <div className="text-3xl sm:text-4xl font-black text-white font-serif tracking-tight">99.8%</div>
            <div className="text-xs sm:text-sm font-semibold text-emerald-400 mt-1 uppercase tracking-wider">
              Satisfaction Rate
            </div>
            <p className="text-xs text-slate-400 mt-0.5">100% Money-Back Guarantee</p>
          </div>

          <div className="pt-4 md:pt-0">
            <div className="text-3xl sm:text-4xl font-black text-white font-serif tracking-tight">$5,000,000</div>
            <div className="text-xs sm:text-sm font-semibold text-indigo-400 mt-1 uppercase tracking-wider">
              Full Liability Protection
            </div>
            <p className="text-xs text-slate-400 mt-0.5">Insured & Fully Bonded</p>
          </div>
        </div>

        {/* Verification Badges Row */}
        <div className="mt-10 pt-8 border-t border-slate-800/80 flex flex-wrap items-center justify-center gap-6 text-slate-300 text-xs sm:text-sm font-medium">
          <div className="flex items-center space-x-2 bg-slate-950/60 px-4 py-2 rounded-xl border border-slate-800">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>7-Point Criminal Background Checked</span>
          </div>

          <div className="flex items-center space-x-2 bg-slate-950/60 px-4 py-2 rounded-xl border border-slate-800">
            <Award className="w-4 h-4 text-amber-400" />
            <span>Green Seal Certified Non-Toxic</span>
          </div>

          <div className="flex items-center space-x-2 bg-slate-950/60 px-4 py-2 rounded-xl border border-slate-800">
            <ThumbsUp className="w-4 h-4 text-blue-400" />
            <span>ISSA Worldwide Member</span>
          </div>

          <div className="flex items-center space-x-2 bg-slate-950/60 px-4 py-2 rounded-xl border border-slate-800">
            <Sparkles className="w-4 h-4 text-indigo-400" />
            <span>Live GPS Staff Tracking</span>
          </div>
        </div>
      </div>
    </section>
  );
};
