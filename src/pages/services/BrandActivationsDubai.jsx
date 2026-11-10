import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Touchpad, Compass, ShoppingBag, Waves, Eye, Share2, Check } from 'lucide-react';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import EventModal from '../../components/EventModal';
import SEO from '../../components/SEO';
import ServiceBreadcrumbs from '../../components/services/ServiceBreadcrumbs';
import ServiceFAQ from '../../components/services/ServiceFAQ';
import ServiceCTA from '../../components/services/ServiceCTA';

export default function BrandActivationsDubai() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const breadcrumbs = [
    { label: 'Home', path: '/' },
    { label: 'Services', path: '/services' },
    { label: 'Brand Activations Dubai', path: '/services/brand-activations-dubai' },
  ];

  const highlights = [
    {
      title: 'Bespoke Pop-Up Pavilions',
      desc: 'Architectural pop-ups and temporary brand structures engineered for flagship malls, beachfronts, and premier cultural districts.',
      icon: ShoppingBag,
    },
    {
      title: 'Sensory Spatial Architecture',
      desc: 'Kinetic art installations, interactive projection mapping, and spatial audio journeys designed to command organic social sharing.',
      icon: Eye,
    },
    {
      title: 'Mall & Venue Approvals',
      desc: 'Complete turnkey compliance: silent overnight installations, structural wind ratings for outdoor builds, and mall management permits.',
      icon: Compass,
    },
    {
      title: 'Interactive Guest Technology',
      desc: 'Touchless product discovery pedestals, RFID badge tracking, immersive photo installations, and real-time social sharing engines.',
      icon: Share2,
    },
  ];

  const processSteps = [
    { num: '01', title: 'Experiential Strategy', desc: 'Defining brand engagement goals, audience journey, and social sharing triggers.' },
    { num: '02', title: '3D Spatial Design', desc: 'Developing photorealistic renders, material boards, and flow modeling.' },
    { num: '03', title: 'Authority Permitting', desc: 'Securing mall engineering approvals, municipality permits, and civil defense compliance.' },
    { num: '04', title: 'Direct Fabrication', desc: 'Building modular pavilions and interactive tech in our dedicated UAE workshop.' },
    { num: '05', title: 'Overnight Build & Strike', desc: 'Rapid, silent overnight installation and complete turnkey campaign operations.' },
  ];

  const faqs = [
    {
      question: 'What types of brand activations do you design and build in Dubai?',
      answer: 'We create experiential brand activations, immersive pop-up stores, kinetic architectural installations, mall atrium takeovers, and multi-sensory brand pavilions across Dubai and the UAE.',
    },
    {
      question: 'How do you handle mall management approvals and overnight builds?',
      answer: 'We coordinate directly with major UAE retail and property management authorities, executing silent overnight installations to ensure 100% readiness when retail doors open.',
    },
    {
      question: 'What interactive technologies can be built into the experience?',
      answer: 'We incorporate motion-sensing interactive floors, gesture-controlled digital walls, touchless RFID product discovery pedestals, immersive 3D soundscapes, and real-time social sharing stations.',
    },
    {
      question: 'Do you manage outdoor brand activations subject to weather considerations?',
      answer: 'Yes. For beachfront, waterfront, and promenade installations, we engineer weather-resilient modular architecture with certified wind ratings, marine-grade electrical distributions, and climate control.',
    },
  ];

  return (
    <div className="relative min-h-screen bg-warm-white text-charcoal flex flex-col selection:bg-terracotta selection:text-white">
      <SEO
        title="Experiential Brand Activation Agency Dubai | Confetti Planner"
        description="Creative brand activations, luxury pop-up pavilions, mall takeovers, and interactive experiential marketing in Dubai, UAE."
        canonicalUrl="/services/brand-activations-dubai"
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
                  <span>SENSORY EXPERIENCES • DUBAI &amp; UAE</span>
                </div>

                <h1 className="text-4xl sm:text-6xl font-display font-extrabold text-charcoal tracking-tight leading-[1.08]">
                  Experiential Brand <br />
                  <span className="text-terracotta italic font-normal">Activations in Dubai.</span>
                </h1>

                <p className="text-base sm:text-lg text-charcoal-600 font-normal leading-relaxed max-w-2xl">
                  Multi-sensory brand pop-ups, kinetic experiential pavilions, and retail takeovers engineered to immerse high-footfall audiences into living, shareable brand worlds across Dubai and the UAE.
                </p>

                <div className="pt-2 flex flex-wrap items-center gap-4">
                  <button
                    onClick={() => setIsModalOpen(true)}
                    className="inline-flex items-center gap-2.5 px-7 py-3.5 bg-terracotta hover:bg-terracotta-600 text-white font-semibold text-xs uppercase tracking-wider transition-colors shadow-md"
                  >
                    <span>Request Activation Brief</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <a
                    href="#process"
                    className="inline-flex items-center gap-2 text-xs uppercase tracking-wider font-bold text-charcoal hover:text-terracotta transition-colors py-3"
                  >
                    <span>Activation Roadmap ↓</span>
                  </a>
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="relative aspect-[16/11] overflow-hidden bg-charcoal shadow-2xl">
                  <img
                    src="/home/service5.png"
                    alt="Experiential brand activation and pop-up pavilion in Dubai"
                    className="w-full h-full object-cover"
                    loading="eager"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950/70 via-transparent to-transparent pointer-events-none" />
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-white text-xs font-mono">
                    <span className="text-terracotta font-bold uppercase tracking-wider">
                      Turnkey Pop-Up
                    </span>
                    <span>100k+ Direct Engagements</span>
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
                IMMERSIVE FORMATS
              </div>
              <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-white tracking-tight">
                Designed to captivate. <span className="text-terracotta italic font-normal">Engineered to share.</span>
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

        {/* 3. CRAFT */}
        <section className="pt-10 sm:pt-14 pb-16 sm:pb-20 bg-warm-white border-b border-charcoal/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-6">
                <div className="relative aspect-[16/10] overflow-hidden bg-charcoal shadow-xl">
                  <img
                    src="/home/1.png"
                    alt="Brand activation experience and interactive architecture in Dubai"
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
              </div>

              <div className="lg:col-span-6 space-y-4">
                <div className="text-xs uppercase tracking-wider font-mono text-terracotta font-bold">
                  SENSORY ARCHITECTURE
                </div>
                <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-charcoal tracking-tight">
                  Transforming public spaces into <br />
                  <span className="text-terracotta italic font-normal">living brand worlds.</span>
                </h2>
                <p className="text-base text-charcoal-600 leading-relaxed font-normal">
                  In today's fast-moving market, consumers ignore traditional advertising. We engineer tactile, sensory environments that invite active participation, sparking authentic emotional connection and organic word-of-mouth.
                </p>
                <div className="pt-2 flex flex-wrap gap-2 text-xs font-mono text-charcoal-600">
                  <span className="px-3 py-1 bg-soft-cream border border-charcoal/10">Bespoke Pop-Ups</span>
                  <span className="px-3 py-1 bg-soft-cream border border-charcoal/10">Interactive Tech</span>
                  <span className="px-3 py-1 bg-soft-cream border border-charcoal/10">Mall Permits</span>
                  <span className="px-3 py-1 bg-soft-cream border border-charcoal/10">Turnkey Operation</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4. ROADMAP */}
        <section id="process" className="pt-10 sm:pt-12 pb-16 sm:pb-20 bg-charcoal text-warm-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mb-8 sm:mb-10">
              <div className="text-xs uppercase tracking-wider font-mono text-terracotta font-bold mb-2">
                ACTIVATION ROADMAP
              </div>
              <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-white tracking-tight">
                From Concept to <span className="text-terracotta italic font-normal">Live Engagement</span>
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
          eyebrow="BRAND ACTIVATION PLANNING"
          description="Key information regarding our pop-up builds, mall management permissions, and interactive installations."
          faqs={faqs}
          className="pt-10 sm:pt-12"
        />

        {/* 6. CLOSING CTA */}
        <ServiceCTA
          eyebrow="PLANNING A BRAND ACTIVATION IN DUBAI?"
          heading="Let’s create an experience that commands viral resonance."
          copy="Connect with our experiential producers to explore pop-up concepts, interactive sensor technology, and mall locations."
          buttonText="Start Your Activation Brief"
          serviceName="Brand Activations"
          onOpenPlanModal={() => setIsModalOpen(true)}
          className="pt-12 sm:pt-16"
        />
      </main>

      <Footer onOpenPlanModal={() => setIsModalOpen(true)} />

      <EventModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        initialService="Brand Activations"
      />
    </div>
  );
}
