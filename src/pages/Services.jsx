import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import EventModal from '../components/EventModal';
import SEO from '../components/SEO';

// Streamlined Services Components
import ServicesHero from '../components/services/ServicesHero';
import ServicesDirectory from '../components/services/ServicesDirectory';
import ProductionProcess from '../components/services/ProductionProcess';
import ServicesFAQ from '../components/services/ServicesFAQ';
import ServicesCTA from '../components/services/ServicesCTA';

export default function Services() {
  const [isPlanModalOpen, setIsPlanModalOpen] = useState(false);
  const [initialService, setInitialService] = useState('');

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  const handleOpenPlanModal = (serviceName = '') => {
    setInitialService(serviceName);
    setIsPlanModalOpen(true);
  };

  // Structured Data Schema JSON-LD
  const jsonLdSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfessionalService",
        "@id": "https://confettiplanner.ae/#organization",
        "name": "Confetti Planner",
        "url": "https://confettiplanner.ae",
        "logo": "https://confettiplanner.ae/logo.png",
        "image": "https://confettiplanner.ae/images/hero_activation.jpg",
        "telephone": "+971-4-000-0000",
        "email": "hello@confettiplanner.ae",
        "priceRange": "$$$$",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "Dubai, United Arab Emirates",
          "addressLocality": "Dubai",
          "addressRegion": "Dubai",
          "addressCountry": "AE"
        },
        "areaServed": [
          { "@type": "City", "name": "Dubai" },
          { "@type": "City", "name": "Abu Dhabi" },
          { "@type": "Country", "name": "United Arab Emirates" }
        ]
      },
      {
        "@type": "WebPage",
        "@id": "https://confettiplanner.ae/services#webpage",
        "url": "https://confettiplanner.ae/services",
        "name": "Corporate Event Management & Production Services Dubai | Confetti Planner",
        "description": "Explore Confetti Planner's bespoke exhibition stands, corporate galas, product launches, conferences, and brand activations in Dubai and the UAE."
      }
    ]
  };

  return (
    <div className="relative min-h-screen bg-warm-white text-charcoal flex flex-col selection:bg-terracotta selection:text-white">
      {/* High Authority SEO Metadata */}
      <SEO
        title="Event Management & Production Services Dubai | Confetti Planner"
        description="Confetti Planner provides turnkey corporate event management in Dubai & UAE. Specializing in bespoke exhibition stands, corporate galas, product launches, summits, and brand activations."
        canonicalUrl="https://confettiplanner.ae/services"
        ogType="website"
        schema={jsonLdSchema}
      />

      {/* Global Navbar */}
      <Navbar onOpenPlanModal={handleOpenPlanModal} />

      {/* Main Content Sections */}
      <main className="flex-grow">
        {/* 1. Services Hero */}
        <ServicesHero onOpenPlanModal={handleOpenPlanModal} />

        {/* 2. Core Disciplines Directory (5 pillars with direct links to deep-dive pages) */}
        <ServicesDirectory onOpenPlanModal={handleOpenPlanModal} />

        {/* 3. Turnkey Production Process */}
        <ProductionProcess />

        {/* 4. FAQs with Schema */}
        <ServicesFAQ />

        {/* 5. Final CTA */}
        <ServicesCTA onOpenPlanModal={handleOpenPlanModal} />
      </main>

      {/* Global Footer */}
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
