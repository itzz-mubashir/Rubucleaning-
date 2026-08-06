import React, { useState } from 'react';
import { TESTIMONIALS_DATA } from '../data/mockData';
import { Star, ShieldCheck, CheckCircle2, MessageSquare } from 'lucide-react';

export const TestimonialsSection: React.FC = () => {
  const [filterCategory, setFilterCategory] = useState<string>('All');

  const filterOptions = ['All', 'Residential Deep Clean', 'Commercial Office Clean', 'Airbnb Turnover', 'Eco-Green Gentle Clean'];

  const filteredReviews = TESTIMONIALS_DATA.filter((t) => {
    if (filterCategory === 'All') return true;
    return t.serviceUsed === filterCategory;
  });

  return (
    <section id="reviews" className="py-24 bg-slate-950 text-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header with Google Badge */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center space-x-2 bg-amber-500/10 border border-amber-500/30 px-4 py-1.5 rounded-full text-amber-400 text-xs font-semibold uppercase tracking-widest">
            <Star className="w-3.5 h-3.5 fill-amber-400" />
            <span>4.98 / 5.0 Star Rated (486 Reviews)</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black font-serif tracking-tight text-white">
            Unfiltered Client Experiences
          </h2>

          <p className="text-slate-400 text-base sm:text-lg font-light leading-relaxed">
            Read authentic reviews from luxury estate managers, corporate executives, and Superhost property directors.
          </p>
        </div>

        {/* Filter Pills */}
        <div className="mt-8 flex flex-wrap justify-center gap-2">
          {filterOptions.map((opt) => (
            <button
              key={opt}
              onClick={() => setFilterCategory(opt)}
              className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all ${
                filterCategory === opt
                  ? 'bg-amber-500 text-slate-950 shadow-lg shadow-amber-500/20'
                  : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
              }`}
            >
              {opt}
            </button>
          ))}
        </div>

        {/* Reviews Grid */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredReviews.map((review) => (
            <div
              key={review.id}
              className="rounded-3xl bg-slate-900 border border-slate-800 p-8 space-y-6 flex flex-col justify-between hover:border-slate-700 transition-colors shadow-xl"
            >
              <div className="space-y-4">
                {/* Rating & Highlight Badge */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-1 text-amber-400">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400" />
                    ))}
                  </div>

                  {review.highlightBadge && (
                    <span className="text-[10px] font-bold uppercase tracking-wider bg-blue-950/80 text-blue-300 border border-blue-800/60 px-3 py-1 rounded-full">
                      {review.highlightBadge}
                    </span>
                  )}
                </div>

                {/* Review Text */}
                <p className="text-slate-200 text-sm font-light leading-relaxed italic">&ldquo;{review.reviewText}&rdquo;</p>
              </div>

              {/* Author Footer */}
              <div className="pt-6 border-t border-slate-800/80 flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <img
                    src={review.avatar}
                    alt={review.author}
                    className="w-11 h-11 rounded-full object-cover border-2 border-amber-400/50"
                    referrerPolicy="no-referrer"
                  />
                  <div>
                    <h4 className="text-sm font-bold text-white flex items-center space-x-1">
                      <span>{review.author}</span>
                      {review.verified && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 ml-1" />}
                    </h4>
                    <p className="text-xs text-slate-400">
                      {review.role} • {review.location}
                    </p>
                  </div>
                </div>

                <span className="text-[10px] text-slate-500 font-mono">{review.date}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
