import React, { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { TrustBar } from './components/TrustBar';
import { ServicesSection } from './components/ServicesSection';
import { BeforeAfterSlider } from './components/BeforeAfterSlider';
import { QuoteCalculator } from './components/QuoteCalculator';
import { ProcessTimeline } from './components/ProcessTimeline';
import { ServiceAreaChecker } from './components/ServiceAreaChecker';
import { TestimonialsSection } from './components/TestimonialsSection';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { BookingCalendar } from './components/BookingCalendar';
import { AiChatAssistant } from './components/AiChatAssistant';

export default function App() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [isAiAssistantOpen, setIsAiAssistantOpen] = useState(false);
  const [calculatorService, setCalculatorService] = useState('Residential Deep Clean');
  const [preselectedBooking, setPreselectedBooking] = useState<any>(null);

  const handleOpenQuoteCalculatorForService = (serviceTitle: string) => {
    setCalculatorService(serviceTitle);
    const element = document.getElementById('calculator');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleOpenBookingWithDetails = (details: any) => {
    setPreselectedBooking(details);
    setIsBookingOpen(true);
  };

  const scrollToCalculator = () => {
    const element = document.getElementById('calculator');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 font-sans text-slate-100 selection:bg-amber-400 selection:text-slate-950">
      {/* Header */}
      <Header
        onOpenQuoteModal={scrollToCalculator}
        onOpenBookingModal={() => setIsBookingOpen(true)}
        onOpenAiAssistant={() => setIsAiAssistantOpen(true)}
      />

      {/* Main Sections */}
      <main>
        {/* Hero */}
        <Hero
          onOpenQuoteModal={scrollToCalculator}
          onOpenBookingModal={() => setIsBookingOpen(true)}
        />

        {/* Trust Metrics & Credentials Bar */}
        <TrustBar />

        {/* Bespoke Services */}
        <ServicesSection onSelectServiceForCalculator={handleOpenQuoteCalculatorForService} />

        {/* Interactive Before & After Visual Slider */}
        <BeforeAfterSlider />

        {/* Instant Quote & Cost Estimator */}
        <QuoteCalculator
          initialService={calculatorService}
          onOpenBookingModalWithDetails={handleOpenBookingWithDetails}
        />

        {/* 3-Step Process Timeline */}
        <ProcessTimeline />

        {/* Coverage Areas & Zip Code Checker */}
        <ServiceAreaChecker />

        {/* Customer Testimonials & Reviews */}
        <TestimonialsSection />

        {/* FAQ Accordion */}
        <FaqSection />
      </main>

      {/* Footer */}
      <Footer
        onOpenQuoteModal={scrollToCalculator}
        onOpenBookingModal={() => setIsBookingOpen(true)}
        onOpenAiAssistant={() => setIsAiAssistantOpen(true)}
      />

      {/* Online Booking Calendar Modal */}
      <BookingCalendar
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
        preselectedDetails={preselectedBooking}
      />

      {/* Gemini AI Assistant Concierge Drawer */}
      <AiChatAssistant
        isOpen={isAiAssistantOpen}
        onClose={() => setIsAiAssistantOpen(false)}
        onOpenQuoteModal={scrollToCalculator}
      />
    </div>
  );
}
