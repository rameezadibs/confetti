import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Intro from '../components/Intro';
import Services from '../components/Services';
import WhyConfetti from '../components/WhyConfetti';
import Process from '../components/Process';
import Stats from '../components/Stats';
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
        {/* 1. Hero Section */}
        <Hero onStartProject={(service) => handleOpenPlanModal(service || '')} />

        {/* 2. Intro / Who We Are */}
        <Intro onOpenPlanModal={() => handleOpenPlanModal('')} />

        {/* 3. Core Services */}
        <Services onSelectService={(service) => handleOpenPlanModal(service)} />

        {/* 4. Experience / Differentiators (Why Confetti) */}
        <div id="why-confetti">
          <WhyConfetti />
        </div>

        {/* 5. Process Section */}
        <Process />

        {/* 6. Numbers / Impact Statistics */}
        <Stats />

        {/* 7. Testimonial Section */}
        <Testimonials />

        {/* 8. Closing Bold CTA */}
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
