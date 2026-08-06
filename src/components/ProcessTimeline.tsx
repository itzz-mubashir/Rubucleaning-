import React from 'react';
import { Calendar, Sparkles, Smile, ShieldCheck, ArrowRight } from 'lucide-react';

export const ProcessTimeline: React.FC = () => {
  const steps = [
    {
      number: '01',
      title: 'Customize & Book Online in 60s',
      desc: 'Select your home layout, preferred arrival window, and specific inclusions in our instant estimator.',
      icon: Calendar,
      color: 'from-blue-500 to-indigo-600'
    },
    {
      number: '02',
      title: 'Vetted Cleaning Pro Arrives',
      desc: 'Uniformed, background-checked specialists arrive with commercial HEPA vacuums, steam gear, and non-toxic organic formulas.',
      icon: Sparkles,
      color: 'from-amber-500 to-amber-600'
    },
    {
      number: '03',
      title: 'Step Into Perfection & Relax',
      desc: 'Inspect your sparkling home with total peace of mind backed by our ironclad 24-hour money-back satisfaction guarantee.',
      icon: Smile,
      color: 'from-emerald-500 to-teal-600'
    }
  ];

  return (
    <section id="process" className="py-24 bg-slate-950 text-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center space-x-2 bg-blue-950/80 border border-blue-800/60 px-4 py-1.5 rounded-full text-blue-300 text-xs font-semibold uppercase tracking-widest">
            <ShieldCheck className="w-3.5 h-3.5 text-amber-400" />
            <span>Effortless 3-Step Experience</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black font-serif tracking-tight text-white">
            How Rubu Cleaning Works
          </h2>

          <p className="text-slate-400 text-base sm:text-lg font-light leading-relaxed">
            From seamless online reservation to pristine white-glove execution, we make luxury cleaning effortless.
          </p>
        </div>

        {/* 3 Step Timeline Cards */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          {steps.map((step, idx) => {
            const Icon = step.icon;
            return (
              <div
                key={step.number}
                className="relative rounded-3xl bg-slate-900 border border-slate-800 p-8 space-y-6 flex flex-col justify-between hover:border-blue-500/50 transition-all duration-300 hover:-translate-y-1 shadow-xl"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className={`w-14 h-14 rounded-2xl bg-gradient-to-tr ${step.color} p-0.5 shadow-lg`}>
                      <div className="w-full h-full bg-slate-950 rounded-[14px] flex items-center justify-center text-white">
                        <Icon className="w-6 h-6" />
                      </div>
                    </div>

                    <span className="text-4xl font-black font-serif text-slate-700/60">{step.number}</span>
                  </div>

                  <h3 className="text-xl font-bold text-white font-serif">{step.title}</h3>

                  <p className="text-xs text-slate-400 leading-relaxed">{step.desc}</p>
                </div>

                {idx < steps.length - 1 && (
                  <div className="hidden md:block absolute -right-4 top-1/2 -translate-y-1/2 z-10 text-slate-700">
                    <ArrowRight className="w-8 h-8" />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
