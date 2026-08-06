import React, { useState, useId } from 'react';
import { SERVICES_DATA } from '../data/mockData';
import { CleaningFrequency } from '../types';
import { Calculator, Sparkles, CheckCircle2, ArrowRight, ShieldCheck, Tag } from 'lucide-react';

interface QuoteCalculatorProps {
  initialService?: string;
  onOpenBookingModalWithDetails?: (details: any) => void;
}

export const QuoteCalculator: React.FC<QuoteCalculatorProps> = ({
  initialService = 'Residential Deep Clean',
  onOpenBookingModalWithDetails
}) => {
  const sqftInputId = useId();
  const nameInputId = useId();
  const emailInputId = useId();
  const phoneInputId = useId();
  const zipInputId = useId();

  const [selectedServiceTitle, setSelectedServiceTitle] = useState<string>(initialService);
  const [squareFeet, setSquareFeet] = useState<number>(1200);
  const [bedrooms, setBedrooms] = useState<number>(2);
  const [bathrooms, setBathrooms] = useState<number>(2);
  const [frequency, setFrequency] = useState<CleaningFrequency>('Bi-weekly');
  const [selectedAddOns, setSelectedAddOns] = useState<string[]>(['Inside Oven Scrub']);

  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactPhone, setContactPhone] = useState('');
  const [zipCode, setZipCode] = useState('');
  const [quoteSubmitted, setQuoteSubmitted] = useState<any>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const availableAddOns = [
    { id: 'oven', label: 'Inside Oven Scrub', price: 35 },
    { id: 'fridge', label: 'Inside Fridge Sanitization', price: 30 },
    { id: 'windows', label: 'Interior Window Polish', price: 45 },
    { id: 'carpet', label: 'Carpet Steam Extraction', price: 60 },
    { id: 'disinfect', label: 'Electrostatic Disinfection Fog', price: 40 }
  ];

  // Price Calculation Logic
  const currentServiceObj = SERVICES_DATA.find((s) => s.title === selectedServiceTitle) || SERVICES_DATA[0];
  const basePrice = currentServiceObj.startingPrice;
  const roomPrice = bedrooms * 20 + bathrooms * 15;
  const sqftPrice = Math.floor(squareFeet / 250) * 12;
  const addOnsPrice = selectedAddOns.reduce((acc, addonLabel) => {
    const item = availableAddOns.find((a) => a.label === addonLabel);
    return acc + (item ? item.price : 0);
  }, 0);

  const rawSubtotal = basePrice + roomPrice + sqftPrice + addOnsPrice;

  let discountRate = 0;
  if (frequency === 'Weekly') discountRate = 0.20;
  else if (frequency === 'Bi-weekly') discountRate = 0.15;
  else if (frequency === 'Monthly') discountRate = 0.10;

  const discountAmount = Math.round(rawSubtotal * discountRate);
  const finalPrice = Math.round(rawSubtotal - discountAmount);

  const toggleAddOn = (label: string) => {
    if (selectedAddOns.includes(label)) {
      setSelectedAddOns(selectedAddOns.filter((item) => item !== label));
    } else {
      setSelectedAddOns([...selectedAddOns, label]);
    }
  };

  const handleCalculateAndSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const res = await fetch('/api/quote', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          service: selectedServiceTitle,
          squareFeet,
          bedrooms,
          bathrooms,
          frequency,
          addOns: selectedAddOns,
          contact: {
            name: contactName || 'Valued Client',
            email: contactEmail,
            phone: contactPhone,
            zipCode
          }
        })
      });

      const data = await res.json();
      setQuoteSubmitted(data);
    } catch (err) {
      console.error(err);
      // Fallback
      setQuoteSubmitted({
        quoteId: `RUBU-${Math.floor(100000 + Math.random() * 900000)}`,
        estimatedTotal: finalPrice,
        message: 'Your quote estimate has been calculated successfully!'
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="calculator" className="py-24 bg-slate-950 text-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center space-x-2 bg-blue-950/80 border border-blue-800/60 px-4 py-1.5 rounded-full text-blue-300 text-xs font-semibold uppercase tracking-widest">
            <Calculator className="w-3.5 h-3.5 text-amber-400" />
            <span>Transparent Pricing Engine</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black font-serif tracking-tight text-white">
            Instant Service Cost Estimator
          </h2>

          <p className="text-slate-400 text-base sm:text-lg font-light leading-relaxed">
            Customize your cleaning scope below. Zero hidden fees, zero surprise charges. See exact pricing updated live in real time.
          </p>
        </div>

        {/* Main Calculator Box */}
        <div className="mt-12 bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-10 shadow-2xl grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left Column: Configurator Controls */}
          <div className="lg:col-span-7 space-y-8">
            {/* Step 1: Select Service */}
            <div className="space-y-3">
              <label className="text-xs font-bold uppercase tracking-wider text-amber-400 flex items-center space-x-2">
                <span>1. Choose Cleaning Service</span>
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                {SERVICES_DATA.map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setSelectedServiceTitle(s.title)}
                    className={`p-3 rounded-2xl text-left border text-xs font-bold transition-all ${
                      selectedServiceTitle === s.title
                        ? 'bg-blue-600 text-white border-blue-400 shadow-lg shadow-blue-600/30'
                        : 'bg-slate-950 text-slate-300 border-slate-800 hover:border-slate-700'
                    }`}
                  >
                    <div>{s.title}</div>
                    <div className="text-[10px] font-normal text-slate-400 mt-1">From ${s.startingPrice}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Step 2: Property Dimensions */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <label htmlFor={sqftInputId} className="text-xs font-bold uppercase tracking-wider text-amber-400">
                  2. Home / Facility Size (Square Feet)
                </label>
                <span className="text-sm font-black text-white font-mono">{squareFeet.toLocaleString()} SQ FT</span>
              </div>
              <input
                id={sqftInputId}
                type="range"
                min={500}
                max={5000}
                step={100}
                value={squareFeet}
                onChange={(e) => setSquareFeet(Number(e.target.value))}
                className="w-full accent-blue-500 h-2 bg-slate-950 rounded-lg cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-slate-500 font-mono">
                <span>500 sq ft</span>
                <span>2,500 sq ft</span>
                <span>5,000+ sq ft</span>
              </div>
            </div>

            {/* Step 3: Bedrooms & Bathrooms */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider text-amber-400">Bedrooms</label>
                <div className="flex items-center space-x-2 bg-slate-950 p-1.5 rounded-2xl border border-slate-800">
                  {[1, 2, 3, 4, 5, 6].map((num) => (
                    <button
                      key={num}
                      type="button"
                      onClick={() => setBedrooms(num)}
                      className={`flex-1 py-2 rounded-xl text-xs font-bold transition-all ${
                        bedrooms === num ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      {num}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider text-amber-400">Bathrooms</label>
                <div className="flex items-center space-x-2 bg-slate-950 p-1.5 rounded-2xl border border-slate-800">
                  {[1, 2, 3, 4, 5].map((num) => (
                    <button
                      key={num}
                      type="button"
                      onClick={() => setBathrooms(num)}
                      className={`flex-1 py-2 rounded-xl text-xs font-bold transition-all ${
                        bathrooms === num ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      {num}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Step 4: Cleaning Frequency */}
            <div className="space-y-3">
              <label className="text-xs font-bold uppercase tracking-wider text-amber-400 flex items-center justify-between">
                <span>3. Cleaning Frequency</span>
                <span className="text-emerald-400 font-bold flex items-center">
                  <Tag className="w-3.5 h-3.5 mr-1" /> Save Up to 20% OFF
                </span>
              </label>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {(['Weekly', 'Bi-weekly', 'Monthly', 'One-time'] as CleaningFrequency[]).map((freq) => (
                  <button
                    key={freq}
                    type="button"
                    onClick={() => setFrequency(freq)}
                    className={`p-3 rounded-2xl text-center border text-xs font-bold transition-all ${
                      frequency === freq
                        ? 'bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 border-amber-400 shadow-lg'
                        : 'bg-slate-950 text-slate-300 border-slate-800 hover:border-slate-700'
                    }`}
                  >
                    <div>{freq}</div>
                    {freq === 'Weekly' && <div className="text-[10px] text-slate-950 font-black">20% OFF</div>}
                    {freq === 'Bi-weekly' && <div className="text-[10px] text-slate-950 font-black">15% OFF</div>}
                    {freq === 'Monthly' && <div className="text-[10px] text-slate-950 font-black">10% OFF</div>}
                    {freq === 'One-time' && <div className="text-[10px] text-slate-400">Standard</div>}
                  </button>
                ))}
              </div>
            </div>

            {/* Step 5: Optional Add-Ons */}
            <div className="space-y-3">
              <label className="text-xs font-bold uppercase tracking-wider text-amber-400">
                4. Select Optional Add-On Enhancements
              </label>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {availableAddOns.map((addon) => {
                  const isChecked = selectedAddOns.includes(addon.label);
                  return (
                    <button
                      key={addon.id}
                      type="button"
                      onClick={() => toggleAddOn(addon.label)}
                      className={`p-3 rounded-2xl text-left border text-xs flex items-center justify-between transition-all ${
                        isChecked
                          ? 'bg-blue-950/80 text-white border-blue-500'
                          : 'bg-slate-950 text-slate-400 border-slate-800 hover:border-slate-700'
                      }`}
                    >
                      <div className="flex items-center space-x-2">
                        <CheckCircle2 className={`w-4 h-4 ${isChecked ? 'text-emerald-400' : 'text-slate-600'}`} />
                        <span>{addon.label}</span>
                      </div>
                      <span className="font-mono font-bold text-amber-400">+${addon.price}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Column: Live Price Breakdown & Submission Form */}
          <div className="lg:col-span-5 bg-slate-950 rounded-3xl border border-slate-800 p-6 flex flex-col justify-between space-y-6 shadow-xl">
            <div className="space-y-6">
              <div className="flex items-center justify-between pb-4 border-b border-slate-800">
                <div className="flex items-center space-x-2 text-white font-bold text-lg font-serif">
                  <Sparkles className="w-5 h-5 text-amber-400" />
                  <span>Estimated Total</span>
                </div>
                <div className="text-right">
                  <span className="text-3xl font-black text-white font-serif">${finalPrice}</span>
                  <span className="text-[10px] text-slate-400 block">/ per clean</span>
                </div>
              </div>

              {/* Itemized Cost List */}
              <div className="space-y-2 text-xs text-slate-300">
                <div className="flex justify-between py-1 border-b border-slate-900">
                  <span>Base Rate ({selectedServiceTitle})</span>
                  <span className="font-mono text-white">${basePrice}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-slate-900">
                  <span>
                    Rooms ({bedrooms} Bed, {bathrooms} Bath)
                  </span>
                  <span className="font-mono text-white">${roomPrice}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-slate-900">
                  <span>Sq Ft Scale ({squareFeet} sq ft)</span>
                  <span className="font-mono text-white">${sqftPrice}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-slate-900">
                  <span>Add-Ons ({selectedAddOns.length} items)</span>
                  <span className="font-mono text-white">${addOnsPrice}</span>
                </div>

                {discountAmount > 0 && (
                  <div className="flex justify-between py-1 text-emerald-400 font-bold">
                    <span>{frequency} Recurring Discount</span>
                    <span className="font-mono">-${discountAmount}</span>
                  </div>
                )}
              </div>

              {/* Security & Guarantee Note */}
              <div className="p-3.5 rounded-2xl bg-blue-950/40 border border-blue-800/50 text-xs text-blue-200 flex items-center space-x-3">
                <ShieldCheck className="w-5 h-5 text-blue-400 shrink-0" />
                <span>Includes 100% Satisfaction Re-Clean Guarantee & $5M Insurance Coverage.</span>
              </div>
            </div>

            {/* Submission Form */}
            {!quoteSubmitted ? (
              <form onSubmit={handleCalculateAndSubmit} className="space-y-3 pt-4 border-t border-slate-800">
                <p className="text-xs font-bold text-slate-300 uppercase tracking-wider">
                  Save Quote & Receive Instant Confirmation
                </p>

                <div className="space-y-2">
                  <input
                    id={nameInputId}
                    type="text"
                    required
                    value={contactName}
                    onChange={(e) => setContactName(e.target.value)}
                    placeholder="Full Name *"
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
                  />
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      id={emailInputId}
                      type="email"
                      required
                      value={contactEmail}
                      onChange={(e) => setContactEmail(e.target.value)}
                      placeholder="Email Address *"
                      className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
                    />
                    <input
                      id={phoneInputId}
                      type="tel"
                      required
                      value={contactPhone}
                      onChange={(e) => setContactPhone(e.target.value)}
                      placeholder="Phone Number *"
                      className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
                    />
                  </div>
                  <input
                    id={zipInputId}
                    type="text"
                    required
                    maxLength={5}
                    value={zipCode}
                    onChange={(e) => setZipCode(e.target.value)}
                    placeholder="Property Zip Code (e.g. 90210) *"
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 rounded-2xl bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-700 hover:from-blue-500 hover:to-indigo-500 text-white font-bold text-xs uppercase tracking-wider shadow-2xl shadow-blue-600/40 transition-all duration-300 flex items-center justify-center space-x-2"
                >
                  {isSubmitting ? (
                    <span>Saving Estimate...</span>
                  ) : (
                    <>
                      <span>Lock In Estimate & Reserve</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </form>
            ) : (
              <div className="p-6 rounded-2xl bg-emerald-950/60 border border-emerald-500/40 text-center space-y-4 animate-in fade-in">
                <div className="w-12 h-12 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-[10px] uppercase font-bold text-emerald-400 tracking-widest font-mono">
                    REF ID: {quoteSubmitted.quoteId}
                  </span>
                  <h4 className="text-xl font-bold text-white font-serif mt-1">Estimate Saved!</h4>
                  <p className="text-xs text-slate-300 mt-2">
                    We have reserved your rate of <strong className="text-amber-300">${finalPrice}</strong>. A concierge member will reach out to confirm your schedule.
                  </p>
                </div>

                {onOpenBookingModalWithDetails && (
                  <button
                    onClick={() =>
                      onOpenBookingModalWithDetails({
                        service: selectedServiceTitle,
                        frequency,
                        price: finalPrice
                      })
                    }
                    className="w-full py-3 rounded-xl bg-amber-500 text-slate-950 font-bold text-xs uppercase tracking-wider shadow-lg shadow-amber-500/20"
                  >
                    Proceed To Calendar Booking
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
