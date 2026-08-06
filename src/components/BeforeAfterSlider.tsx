import React, { useState } from 'react';
import { BEFORE_AFTER_ITEMS } from '../data/mockData';
import { Sparkles, SlidersHorizontal, CheckCircle2 } from 'lucide-react';

export const BeforeAfterSlider: React.FC = () => {
  const [activeItemIndex, setActiveItemIndex] = useState(0);
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);

  const currentItem = BEFORE_AFTER_ITEMS[activeItemIndex];

  const handleMove = (clientX: number, rect: DOMRect) => {
    const x = clientX - rect.left;
    let percentage = (x / rect.width) * 100;
    if (percentage < 0) percentage = 0;
    if (percentage > 100) percentage = 100;
    setSliderPosition(percentage);
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    handleMove(e.touches[0].clientX, rect);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isDragging && e.buttons !== 1) return;
    const rect = e.currentTarget.getBoundingClientRect();
    handleMove(e.clientX, rect);
  };

  return (
    <section id="before-after" className="py-24 bg-slate-900 text-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center space-x-2 bg-amber-500/10 border border-amber-500/30 px-4 py-1.5 rounded-full text-amber-400 text-xs font-semibold uppercase tracking-widest">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Witness The Transformation</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black font-serif tracking-tight text-white">
            Interactive Before & After
          </h2>

          <p className="text-slate-400 text-base sm:text-lg font-light leading-relaxed">
            Drag the visual slider below to see how Rubu Cleaning restores luxury kitchens, marble bathrooms, and corporate suites to sparkling perfection.
          </p>
        </div>

        {/* Transformation Room Tabs */}
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          {BEFORE_AFTER_ITEMS.map((item, idx) => (
            <button
              key={item.id}
              onClick={() => {
                setActiveItemIndex(idx);
                setSliderPosition(50);
              }}
              className={`px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all duration-200 ${
                activeItemIndex === idx
                  ? 'bg-amber-500 text-slate-950 shadow-lg shadow-amber-500/20 font-black scale-105'
                  : 'bg-slate-950 text-slate-400 hover:text-white border border-slate-800'
              }`}
            >
              {item.title.split(' ')[0]} {item.title.split(' ')[1]}
            </button>
          ))}
        </div>

        {/* Interactive Comparison Stage */}
        <div className="mt-10 max-w-4xl mx-auto bg-slate-950 rounded-3xl p-4 border border-slate-800 shadow-2xl space-y-4">
          <div className="flex items-center justify-between px-2">
            <div>
              <h3 className="text-xl font-bold text-white font-serif">{currentItem.title}</h3>
              <p className="text-xs text-slate-400 mt-0.5">{currentItem.description}</p>
            </div>
            <div className="hidden sm:flex items-center space-x-1.5 bg-emerald-500/10 border border-emerald-500/30 px-3 py-1 rounded-full text-emerald-400 text-xs font-bold">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>{currentItem.stats}</span>
            </div>
          </div>

          {/* Slider Container */}
          <div
            className="relative w-full h-[360px] sm:h-[480px] rounded-2xl overflow-hidden select-none cursor-ew-resize border border-slate-800"
            onMouseDown={() => setIsDragging(true)}
            onMouseUp={() => setIsDragging(false)}
            onMouseLeave={() => setIsDragging(false)}
            onMouseMove={handleMouseMove}
            onTouchMove={handleTouchMove}
          >
            {/* After Image (Full width background) */}
            <img
              src={currentItem.afterImg}
              alt="After Clean"
              className="absolute inset-0 w-full h-full object-cover pointer-events-none"
              referrerPolicy="no-referrer"
            />
            <div className="absolute top-4 right-4 z-10 bg-emerald-600/90 backdrop-blur-md text-white text-xs font-black uppercase tracking-widest px-3 py-1.5 rounded-xl border border-emerald-400/40 shadow-lg">
              ✨ AFTER RUBU CLEAN
            </div>

            {/* Before Image (Clipped overlay) */}
            <div
              className="absolute top-0 bottom-0 left-0 overflow-hidden pointer-events-none"
              style={{ width: `${sliderPosition}%` }}
            >
              <img
                src={currentItem.beforeImg}
                alt="Before Clean"
                className="absolute top-0 bottom-0 left-0 max-w-none h-full object-cover pointer-events-none"
                style={{ width: '100%', height: '100%' }}
                referrerPolicy="no-referrer"
              />
              <div className="absolute top-4 left-4 z-10 bg-slate-900/90 backdrop-blur-md text-slate-300 text-xs font-bold uppercase tracking-widest px-3 py-1.5 rounded-xl border border-slate-700 shadow-lg">
                BEFORE (GRIME & DUST)
              </div>
            </div>

            {/* Draggable Divider Line */}
            <div
              className="absolute top-0 bottom-0 z-20 w-1 bg-amber-400 shadow-[0_0_15px_rgba(245,158,11,0.8)] pointer-events-none"
              style={{ left: `${sliderPosition}%` }}
            >
              <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-amber-400 text-slate-950 flex items-center justify-center shadow-2xl border-2 border-slate-900">
                <SlidersHorizontal className="w-5 h-5 rotate-90" />
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between text-xs text-slate-400 px-2 pt-2">
            <span className="flex items-center space-x-1">
              <SlidersHorizontal className="w-3.5 h-3.5 text-amber-400" />
              <span>Drag slider left or right to compare transformation</span>
            </span>
            <span className="font-mono text-amber-400 font-bold">{Math.round(sliderPosition)}% Revealed</span>
          </div>
        </div>
      </div>
    </section>
  );
};
