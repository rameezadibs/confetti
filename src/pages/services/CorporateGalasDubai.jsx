import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Crown, Lightbulb, Award, Music, Shield, Check } from 'lucide-react';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import EventModal from '../../components/EventModal';
import SEO from '../../components/SEO';
import ServiceBreadcrumbs from '../../components/services/ServiceBreadcrumbs';
import ServiceFAQ from '../../components/services/ServiceFAQ';
import ServiceCTA from '../../components/services/ServiceCTA';

export default function CorporateGalasDubai() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const breadcrumbs = [
    { label: 'Home', path: '/' },
    { label: 'Services', path: '/services' },
    { label: 'Corporate Galas Dubai', path: '/services/corporate-galas-dubai' },
  ];

  const highlights = [
    {
      title: 'Scenography & Set Architecture',
      desc: 'Bespoke stage architecture, dynamic LED backdrops, entrance portals, and immersive room scenography tailored to the evening narrative.',
      icon: Crown,
    },
    {
      title: 'Theatrical AV & Lighting',
      desc: 'Concert-grade acoustics, GrandMA3 synchronized lighting, and broadcast camera placement for high-profile awards ceremonies.',
      icon: Lightbulb,
    },
    {
      title: 'VIP & Dignitary Protocol',
      desc: 'Seasoned C-suite hospitality, red-carpet motorcades, secure executive green rooms, and coordinated stage presentation handoffs.',
      icon: Shield,
    },
    {
      title: 'Curated Live Entertainment',
      desc: 'Bespoke orchestral ensembles, international keynote hosts, and live performances curated specifically for prestigious UAE audiences.',
      icon: Music,
    },
  ];

  const processSteps = [
    { num: '01', title: 'Narrative & Theme', desc: 'Crafting the evening concept, guest emotional journey & scenographic vision.' },
    { num: '02', title: 'Set Architecture', desc: 'Custom stage fabrication, dynamic backdrops & grand entrance portals.' },
    { num: '03', title: 'Technical AV Plotting', desc: 'Theatrical profile lighting, spatial acoustics & broadcast camera choreography.' },
    { num: '04', title: 'Awards Programming', desc: 'Screen graphics, walk-up stingers, custom nominee animations & cue-to-cue scripting.' },
    { num: '05', title: 'Live Show Calling', desc: 'Master bilingual show caller governing minute-by-minute execution and live stage flow.' },
  ];

  const faqs = [
    {
      question: 'What types of corporate galas do you produce in Dubai?',
      answer: 'We produce annual corporate galas, milestone anniversary celebrations, international executive awards ceremonies, leadership banquets, and high-level diplomatic evenings across premier UAE destinations.',
    },
    {
      question: 'How do you handle C-suite and VIP protocol in Dubai?',
      answer: 'Our senior producers are deeply versed in UAE protocol and international dignitary management, coordinating VIP arrival lanes, motorcades, secure executive suites, and reserved banquet seating.',
    },
    {
      question: 'Do you manage live entertainment and show talent?',
      answer: 'Yes. We curate and coordinate bespoke international and regional entertainment—from full symphony orchestras and contemporary aerialists to world-class keynote hosts and live musical performers.',
    },
    {
      question: 'Can you handle technical show calling for complex awards shows?',
      answer: 'Yes. Show calling is one of our defining disciplines. A dedicated master show caller directs all lighting changes, audio stings, screen graphics, and live IMAG broadcast camera switches according to a synchronized run of show.',
    },
  ];

  return (
    <div className="relative min-h-screen bg-warm-white text-charcoal flex flex-col selection:bg-terracotta selection:text-white">
      <SEO
        title="Luxury Corporate Gala & Awards Production Dubai | Confetti Planner"
        description="Premier corporate gala event production, awards ceremony staging, and black-tie banquets across Dubai and the UAE."
        canonicalUrl="/services/corporate-galas-dubai"
      />

      <Navbar onOpenPlanModal={() => setIsModalOpen(true)} />

      <main className="flex-grow">
        <ServiceBreadcrumbs items={breadcrumbs} />

        {/* 1. HERO */}
        <section className="relative pt-12 sm:pt-16 pb-14 sm:pb-20 bg-warm-white overflow-hidden border-b border-charcoal/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
              
              <div className="lg:col-span-7 space-y-5">
                <div className="inline-flex items-center gap-2 text-terracotta text-xs font-bold uppercase tracking-ultra-wide">
                  <span className="w-1.5 h-1.5 bg-terracotta rotate-45 inline-block" />
                  <span>PRESTIGE EVENINGS • DUBAI &amp; UAE</span>
                </div>

                <h1 className="text-4xl sm:text-6xl font-display font-extrabold text-charcoal tracking-tight leading-[1.08]">
                  Luxury Corporate Galas &amp; <br />
                  <span className="text-terracotta italic font-normal">Awards Ceremonies in Dubai.</span>
                </h1>

                <p className="text-base sm:text-lg text-charcoal-600 font-normal leading-relaxed max-w-2xl">
                  Black-tie celebrations, executive banquets, and prestigious awards ceremonies staged with symphonic theatrical precision, bespoke culinary scenography, and seasoned dignitary protocol.
                </p>

                <div className="pt-2 flex flex-wrap items-center gap-4">
                  <button
                    onClick={() => setIsModalOpen(true)}
                    className="inline-flex items-center gap-2.5 px-7 py-3.5 bg-terracotta hover:bg-terracotta-600 text-white font-semibold text-xs uppercase tracking-wider transition-colors shadow-md"
                  >
                    <span>Request Gala Consultation</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <a
                    href="#process"
                    className="inline-flex items-center gap-2 text-xs uppercase tracking-wider font-bold text-charcoal hover:text-terracotta transition-colors py-3"
                  >
                    <span>Production Flow ↓</span>
                  </a>
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="relative aspect-[16/11] overflow-hidden bg-charcoal shadow-2xl">
                  <img
                    src="https://res.cloudinary.com/cqqkyt5x/image/upload/events"
                    alt="Luxury corporate gala dinner staging in Dubai"
                    className="w-full h-full object-cover"
                    loading="eager"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950/70 via-transparent to-transparent pointer-events-none" />
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-white text-xs font-mono">
                    <span className="text-terracotta font-bold uppercase tracking-wider">
                      Symphonic Theatrics
                    </span>
                    <span>Up to 1,500 VIP Guests</span>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* 2. HIGHLIGHTS */}
        <section className="pt-10 sm:pt-12 pb-16 sm:pb-20 bg-charcoal text-warm-white border-b border-charcoal-700">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mb-8 sm:mb-10">
              <div className="text-xs uppercase tracking-wider font-mono text-terracotta font-bold mb-2">
                HIGH-LEVEL PRODUCTION
              </div>
              <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-white tracking-tight">
                Designed for prestige. <span className="text-terracotta italic font-normal">Executed with elegance.</span>
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {highlights.map((h, i) => {
                const Icon = h.icon;
                return (
                  <div
                    key={i}
                    className="p-7 bg-charcoal-900 border border-warm-white/10 flex flex-col justify-between hover:border-terracotta/40 transition-colors shadow-sm"
                  >
                    <div>
                      <div className="w-10 h-10 bg-charcoal-800 border border-warm-white/10 flex items-center justify-center text-terracotta mb-5">
                        <Icon className="w-5 h-5" />
                      </div>
                      <h3 className="text-lg font-display font-bold text-white mb-2">
                        {h.title}
                      </h3>
                      <p className="text-xs text-charcoal-300 leading-relaxed font-normal">
                        {h.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 3. CRAFT & THEATRICS */}
        <section className="pt-10 sm:pt-14 pb-16 sm:pb-20 bg-warm-white border-b border-charcoal/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-6">
                <div className="relative aspect-[16/10] overflow-hidden bg-charcoal shadow-xl">
                  <img
                    src="https://res.cloudinary.com/cqqkyt5x/image/upload/events2"
                    alt="Corporate awards ceremony production in Dubai"
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
              </div>

              <div className="lg:col-span-6 space-y-4">
                <div className="text-xs uppercase tracking-wider font-mono text-terracotta font-bold">
                  STAGE DIRECTION &amp; PROTOCOL
                </div>
                <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-charcoal tracking-tight">
                  Unrivaled elegance for <br />
                  <span className="text-terracotta italic font-normal">milestone evenings.</span>
                </h2>
                <p className="text-base text-charcoal-600 leading-relaxed font-normal">
                  A high-end gala demands flawless synchronization across dining service, dignitary speeches, musical interludes, and live award presentations. Our seasoned directors ensure every second feels seamless, commanding, and memorable.
                </p>
                <div className="pt-2 flex flex-wrap gap-2 text-xs font-mono text-charcoal-600">
                  <span className="px-3 py-1 bg-soft-cream border border-charcoal/10">Theatrical Scenography</span>
                  <span className="px-3 py-1 bg-soft-cream border border-charcoal/10">Live Show Calling</span>
                  <span className="px-3 py-1 bg-soft-cream border border-charcoal/10">C-Suite Protocol</span>
                  <span className="px-3 py-1 bg-soft-cream border border-charcoal/10">Bespoke Entertainment</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4. PRODUCTION FLOW */}
        <section id="process" className="pt-10 sm:pt-12 pb-16 sm:pb-20 bg-charcoal text-warm-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mb-8 sm:mb-10">
              <div className="text-xs uppercase tracking-wider font-mono text-terracotta font-bold mb-2">
                SHOW DIRECTION
              </div>
              <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-white tracking-tight">
                From Script to <span className="text-terracotta italic font-normal">Standing Ovation</span>
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {processSteps.map((step) => (
                <div
                  key={step.num}
                  className="p-6 bg-charcoal-900 border border-warm-white/10 hover:border-terracotta/40 transition-colors"
                >
                  <div className="text-terracotta font-mono text-xs font-bold mb-3">
                    {step.num}
                  </div>
                  <h3 className="text-lg font-display font-bold text-white mb-1.5">
                    {step.title}
                  </h3>
                  <p className="text-xs text-charcoal-300 leading-relaxed font-normal">
                    {step.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 5. FAQs */}
        <ServiceFAQ
          title="Frequently Asked Questions"
          eyebrow="GALA PRODUCTION IN DUBAI"
          description="Key details regarding our luxury banquet design, entertainment curation, and live awards show direction."
          faqs={faqs}
          className="pt-10 sm:pt-12"
        />

        {/* 6. CLOSING CTA */}
        <ServiceCTA
          eyebrow="HOSTING A PRESTIGE GALA IN DUBAI?"
          heading="Let’s create an evening your guests will talk about for years."
          copy="Connect with our creative directors to discuss your gala narrative, venue options, and scenographic concepts."
          buttonText="Start Your Gala Brief"
          serviceName="Corporate Galas"
          onOpenPlanModal={() => setIsModalOpen(true)}
          className="pt-12 sm:pt-16"
        />
      </main>

      <Footer onOpenPlanModal={() => setIsModalOpen(true)} />

      <EventModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        initialService="Corporate Galas"
      />
    </div>
  );
}
