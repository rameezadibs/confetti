import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import EventModal from '../components/EventModal';

// About Specific Components
import AboutHero from '../components/about/AboutHero';
import Manifesto from '../components/about/Manifesto';
import Values from '../components/about/Values';
import RegionalExpertise from '../components/about/RegionalExpertise';
import AboutStats from '../components/about/AboutStats';
import OurPromise from '../components/about/OurPromise';
import AboutCTA from '../components/about/AboutCTA';

export default function About() {
  const [isPlanModalOpen, setIsPlanModalOpen] = useState(false);
  const [initialService, setInitialService] = useState('');

  // Set SEO title, meta description & scroll to top upon landing on the About page
  useEffect(() => {
    document.title = "About Confetti Planner | Corporate Event Management & Exhibition Stands Dubai, UAE";
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute(
        "content",
        "Learn about Confetti Planner, Dubai's premier corporate event management and event production company. We specialize in custom exhibition stands, corporate galas, product launches, and brand activations across the UAE."
      );
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  const handleOpenPlanModal = (serviceName = '') => {
    setInitialService(serviceName);
    setIsPlanModalOpen(true);
  };

  return (
    <div className="relative min-h-screen bg-warm-white text-charcoal flex flex-col selection:bg-terracotta selection:text-white">
      {/* Global Navbar */}
      <Navbar onOpenPlanModal={handleOpenPlanModal} />

      {/* Main Editorial Storytelling Content */}
      <main className="flex-grow">
        {/* 1. About Hero */}
        <AboutHero />

        {/* 2. Large Brand Statement (Manifesto) */}
        <Manifesto />

        {/* 3. What We Believe */}
        <Values />

        {/* 4. UAE / Local Expertise Section */}
        <RegionalExpertise />

        {/* 10. Experience Numbers */}
        <AboutStats />

        {/* 11. Our Promise */}
        <OurPromise />

        {/* 12. Final CTA */}
        <AboutCTA onStartProject={() => handleOpenPlanModal('')} />
      </main>

      {/* Footer */}
      <Footer onOpenPlanModal={handleOpenPlanModal} />

      {/* Interactive Project Inquiry Modal */}
      <EventModal
        isOpen={isPlanModalOpen}
        onClose={() => setIsPlanModalOpen(false)}
        initialService={initialService}
      />
    </div>
  );
}
