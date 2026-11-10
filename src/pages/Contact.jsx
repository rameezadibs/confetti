import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import EventModal from '../components/EventModal';
import SEO from '../components/SEO';
import ContactHero from '../components/contact/ContactHero';
import ContactForm from '../components/contact/ContactForm';
import ContactDetails from '../components/contact/ContactDetails';
import ContactCoverage from '../components/contact/ContactCoverage';
import ContactFAQ from '../components/contact/ContactFAQ';
import ContactCTA from '../components/contact/ContactCTA';

export default function Contact() {
  const [isPlanModalOpen, setIsPlanModalOpen] = useState(false);
  const [initialService, setInitialService] = useState('');

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  const handleOpenPlanModal = (serviceName = '') => {
    setInitialService(serviceName);
    setIsPlanModalOpen(true);
  };

  const contactSchema = {
    '@context': 'https://schema.org',
    '@type': 'ContactPage',
    'name': 'Contact Confetti Planner',
    'description': 'Contact Confetti Planner in Dubai for exhibition stands, corporate galas, product launches, conferences and brand activations across the UAE.',
    'url': 'https://confettiplanner.ae/contact',
    'mainEntity': {
      '@type': 'Organization',
      'name': 'Confetti Planner',
      'url': 'https://confettiplanner.ae',
      'email': 'hello@confettiplanner.ae',
      'telephone': '+971-50-000-0000',
      'address': {
        '@type': 'PostalAddress',
        'addressLocality': 'Dubai',
        'addressCountry': 'AE'
      }
    }
  };

  return (
    <div className="relative min-h-screen bg-warm-white text-charcoal flex flex-col selection:bg-terracotta selection:text-white">
      <SEO
        title="Contact Confetti Planner | Event Company Dubai, UAE"
        description="Contact Confetti Planner in Dubai for exhibition stands, corporate galas, product launches, conferences and brand activations across the UAE."
        canonicalUrl="https://confettiplanner.ae/contact"
        ogType="website"
        schemaData={contactSchema}
      />

      {/* Global Navbar */}
      <Navbar onOpenPlanModal={handleOpenPlanModal} />

      {/* Main Content Area */}
      <main className="flex-grow pt-24 sm:pt-28">
        {/* Contact Hero */}
        <ContactHero />

        {/* Main 2-Column Section: 65% Enquiry Form | 35% Contact Details */}
        <section 
          id="enquiry-section" 
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16"
          aria-label="Event Enquiry Form and Direct Contact"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Left 65% - Enquiry Form */}
            <div className="lg:col-span-8">
              <ContactForm />
            </div>

            {/* Right 35% - Contact Information */}
            <div className="lg:col-span-4 lg:sticky lg:top-28">
              <ContactDetails />
            </div>
          </div>
        </section>

        {/* Regional Coverage Section */}
        <ContactCoverage />

        {/* Accessible FAQ Section */}
        <ContactFAQ />

        {/* Refined Final CTA */}
        <ContactCTA />
      </main>

      {/* Global Footer */}
      <Footer onOpenPlanModal={handleOpenPlanModal} />

      {/* Modal for Quick Consultation */}
      <EventModal
        isOpen={isPlanModalOpen}
        onClose={() => setIsPlanModalOpen(false)}
        initialService={initialService}
      />
    </div>
  );
}
