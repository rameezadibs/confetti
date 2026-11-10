import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Stats from '../components/Stats';
import Services from '../components/Services';
import WhyConfetti from '../components/WhyConfetti';
import Testimonials from '../components/Testimonials';
import CTA from '../components/CTA';
import Footer from '../components/Footer';
import EventModal from '../components/EventModal';

export default function Home() {
  const [isPlanModalOpen, setIsPlanModalOpen] = useState(false);
  const [initialService, setInitialService] = useState('');

  const handleOpenPlanModal = (serviceName = '') => {
    setInitialService(serviceName);
    setIsPlanModalOpen(true);
  };

  return (
    <div className="relative min-h-screen bg-warm-white text-charcoal flex flex-col">
      {/* Primary Navigation */}
      <Navbar onOpenPlanModal={handleOpenPlanModal} />

      {/* Main Content Sections */}
      <main className="flex-grow">
        {/* 1. Clean Editorial Hero */}
        <Hero onStartProject={(service) => handleOpenPlanModal(service || '')} />

        {/* 2. Sleek Ticker & Metric Strip */}
        <Stats />

        {/* 3. Core Services in Alternating Editorial Rows */}
        <Services onSelectService={(service) => handleOpenPlanModal(service)} />

        {/* 4. The Confetti Standard / Direct Workshop Capabilities */}
        <WhyConfetti />

        {/* 5. Client Perspectives */}
        <Testimonials />

        {/* 6. Closing Bold CTA */}
        <CTA onStartProject={() => handleOpenPlanModal('')} />
      </main>

      {/* Footer */}
      <Footer onOpenPlanModal={handleOpenPlanModal} />

      {/* Interactive Modal */}
      <EventModal
        isOpen={isPlanModalOpen}
        onClose={() => setIsPlanModalOpen(false)}
        initialService={initialService}
      />
    </div>
  );
}
