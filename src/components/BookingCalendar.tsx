import React, { useState, useId } from 'react';
import { Calendar as CalendarIcon, Clock, CheckCircle2, ShieldCheck, X, Sparkles, User, MapPin, Mail, Phone } from 'lucide-react';
import { SERVICES_DATA } from '../data/mockData';

interface BookingCalendarProps {
  isOpen?: boolean;
  onClose?: () => void;
  preselectedDetails?: {
    service?: string;
    frequency?: string;
    price?: number;
  };
}

export const BookingCalendar: React.FC<BookingCalendarProps> = ({
  isOpen = true,
  onClose,
  preselectedDetails
}) => {
  const addressInputId = useId();
  const nameInputId = useId();
  const emailInputId = useId();
  const phoneInputId = useId();
  const notesInputId = useId();

  const [selectedService, setSelectedService] = useState(preselectedDetails?.service || 'Residential Deep Clean');
  const [selectedDate, setSelectedDate] = useState<string>('Tomorrow, Aug 7');
  const [selectedTimeSlot, setSelectedTimeSlot] = useState<string>('Morning (8:00 AM - 11:00 AM)');
  const [streetAddress, setStreetAddress] = useState('');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [specialInstructions, setSpecialInstructions] = useState('');

  const [bookingConfirmed, setBookingConfirmed] = useState<any>(null);

  const datesList = [
    { label: 'Tomorrow, Aug 7', day: 'Thu', date: '07' },
    { label: 'Friday, Aug 8', day: 'Fri', date: '08' },
    { label: 'Saturday, Aug 9', day: 'Sat', date: '09' },
    { label: 'Monday, Aug 11', day: 'Mon', date: '11' },
    { label: 'Tuesday, Aug 12', day: 'Tue', date: '12' }
  ];

  const timeSlots = [
    'Morning (8:00 AM - 11:00 AM)',
    'Midday (11:30 AM - 2:30 PM)',
    'Afternoon (3:00 PM - 6:00 PM)'
  ];

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setBookingConfirmed({
      bookingId: `RUBU-BOOK-${Math.floor(100000 + Math.random() * 900000)}`,
      service: selectedService,
      date: selectedDate,
      timeSlot: selectedTimeSlot,
      address: streetAddress || '123 Luxury Ave, Suite 400',
      clientName: fullName || 'Valued Client'
    });
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-3xl bg-slate-900 border border-slate-700 rounded-3xl p-6 sm:p-8 max-h-[92vh] overflow-y-auto space-y-6 text-white shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-800">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400">
              <CalendarIcon className="w-5 h-5" />
            </div>
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-amber-400">Online Reservation</span>
              <h3 className="text-2xl font-black text-white font-serif">Schedule Your Cleaning</h3>
            </div>
          </div>
          {onClose && (
            <button onClick={onClose} className="p-2 rounded-xl bg-slate-800 text-slate-400 hover:text-white">
              <X className="w-5 h-5" />
            </button>
          )}
        </div>

        {!bookingConfirmed ? (
          <form onSubmit={handleBookingSubmit} className="space-y-6">
            {/* Service Dropdown */}
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-amber-400">1. Selected Service</label>
              <select
                value={selectedService}
                onChange={(e) => setSelectedService(e.target.value)}
                className="w-full px-4 py-3 rounded-2xl bg-slate-950 border border-slate-800 text-sm text-white focus:outline-none focus:border-blue-500"
              >
                {SERVICES_DATA.map((s) => (
                  <option key={s.id} value={s.title}>
                    {s.title} — Starting from ${s.startingPrice}
                  </option>
                ))}
              </select>
            </div>

            {/* Date Selection */}
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-amber-400">2. Select Preferred Date</label>
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                {datesList.map((item) => (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => setSelectedDate(item.label)}
                    className={`p-3 rounded-2xl text-center border text-xs font-bold transition-all ${
                      selectedDate === item.label
                        ? 'bg-blue-600 text-white border-blue-400 shadow-lg'
                        : 'bg-slate-950 text-slate-300 border-slate-800 hover:border-slate-700'
                    }`}
                  >
                    <div className="text-[10px] uppercase font-semibold text-slate-400">{item.day}</div>
                    <div className="text-lg font-black font-serif my-0.5">{item.date}</div>
                    <div className="text-[9px] text-amber-300">Available</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Time Slot Selection */}
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-amber-400">3. Arrival Window</label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                {timeSlots.map((slot) => (
                  <button
                    key={slot}
                    type="button"
                    onClick={() => setSelectedTimeSlot(slot)}
                    className={`p-3 rounded-2xl text-left border text-xs font-bold transition-all ${
                      selectedTimeSlot === slot
                        ? 'bg-amber-500 text-slate-950 border-amber-300 shadow-lg'
                        : 'bg-slate-950 text-slate-300 border-slate-800 hover:border-slate-700'
                    }`}
                  >
                    <div className="flex items-center space-x-1.5">
                      <Clock className="w-3.5 h-3.5" />
                      <span>{slot.split(' ')[0]}</span>
                    </div>
                    <div className="text-[10px] font-mono mt-1 opacity-80">{slot.split('(')[1]?.replace(')', '')}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Location & Contact */}
            <div className="space-y-3 pt-2">
              <label htmlFor={addressInputId} className="text-xs font-bold uppercase tracking-wider text-amber-400">
                4. Property Location & Contact Details
              </label>

              <div className="space-y-2">
                <div className="relative">
                  <MapPin className="w-4 h-4 text-slate-500 absolute left-3.5 top-3.5" />
                  <input
                    id={addressInputId}
                    type="text"
                    required
                    value={streetAddress}
                    onChange={(e) => setStreetAddress(e.target.value)}
                    placeholder="Street Address, Apt / Suite Number *"
                    className="w-full pl-10 pr-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  <div className="relative">
                    <User className="w-4 h-4 text-slate-500 absolute left-3.5 top-3.5" />
                    <input
                      id={nameInputId}
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Full Name *"
                      className="w-full pl-10 pr-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
                    />
                  </div>

                  <div className="relative">
                    <Mail className="w-4 h-4 text-slate-500 absolute left-3.5 top-3.5" />
                    <input
                      id={emailInputId}
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Email *"
                      className="w-full pl-10 pr-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
                    />
                  </div>

                  <div className="relative">
                    <Phone className="w-4 h-4 text-slate-500 absolute left-3.5 top-3.5" />
                    <input
                      id={phoneInputId}
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="Mobile Phone *"
                      className="w-full pl-10 pr-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
                    />
                  </div>
                </div>

                <textarea
                  id={notesInputId}
                  rows={2}
                  value={specialInstructions}
                  onChange={(e) => setSpecialInstructions(e.target.value)}
                  placeholder="Special instructions (e.g. key code, pet in house, park in driveway)..."
                  className="w-full p-3 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
                />
              </div>
            </div>

            {/* Submit Action */}
            <button
              type="submit"
              className="w-full py-4 rounded-2xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-black text-xs uppercase tracking-wider shadow-2xl shadow-amber-500/30 transition-all active:scale-95 flex items-center justify-center space-x-2"
            >
              <Sparkles className="w-4 h-4" />
              <span>Confirm & Reserve Appointment</span>
            </button>
          </form>
        ) : (
          /* Confirmation State */
          <div className="p-8 rounded-3xl bg-slate-950 border border-emerald-500/40 text-center space-y-6 animate-in zoom-in-95 duration-200">
            <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 flex items-center justify-center mx-auto shadow-2xl">
              <CheckCircle2 className="w-8 h-8" />
            </div>

            <div>
              <span className="text-xs font-mono text-emerald-400 uppercase tracking-widest font-bold">
                CONFIRMATION #{bookingConfirmed.bookingId}
              </span>
              <h3 className="text-3xl font-black text-white font-serif mt-1">Appointment Reserved!</h3>
              <p className="text-slate-300 text-xs max-w-md mx-auto mt-2">
                Thank you, <strong>{bookingConfirmed.clientName}</strong>. Your cleaning appointment has been secured for{' '}
                <strong className="text-amber-300">{bookingConfirmed.date}</strong> during{' '}
                <strong className="text-amber-300">{bookingConfirmed.timeSlot}</strong>.
              </p>
            </div>

            {/* Simulated SMS Alert Box */}
            <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 text-left text-xs space-y-2 max-w-md mx-auto">
              <div className="flex items-center space-x-2 text-blue-400 font-bold">
                <ShieldCheck className="w-4 h-4" />
                <span>Instant SMS & Email Dispatch</span>
              </div>
              <p className="text-slate-300">
                A reminder with your assigned cleaner&apos;s photo ID, background verification, and live ETA tracking link will be sent to your mobile phone 2 hours prior to arrival.
              </p>
            </div>

            <button
              onClick={() => {
                setBookingConfirmed(null);
                if (onClose) onClose();
              }}
              className="px-8 py-3 rounded-xl bg-slate-800 text-slate-200 font-bold text-xs uppercase tracking-wider hover:bg-slate-700"
            >
              Done & Close
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
