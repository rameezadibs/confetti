import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Flame, Layers, Monitor, Rocket, Video, Check } from 'lucide-react';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import EventModal from '../../components/EventModal';
import SEO from '../../components/SEO';
import ServiceBreadcrumbs from '../../components/services/ServiceBreadcrumbs';
import ServiceFAQ from '../../components/services/ServiceFAQ';
import ServiceCTA from '../../components/services/ServiceCTA';

export default function ProductLaunchesDubai() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const breadcrumbs = [
    { label: 'Home', path: '/' },
    { label: 'Services', path: '/services' },
    { label: 'Product Launches Dubai', path: '/services/product-launches-dubai' },
  ];

  const highlights = [
    {
      title: 'Kinetic Reveal Staging',
      desc: 'Synchronized drop curtains, motorized turntable stages, hydraulic lifts, and kabuki drops designed for high-drama unveilings.',
      icon: Rocket,
    },
    {
      title: '3D Projection & Laser Mapping',
      desc: 'Dynamic spatial projection mapping transforming vehicles, hardware, or luxury products into illuminated narrative canvases.',
      icon: Layers,
    },
    {
      title: 'Broadcast & Media Staging',
      desc: 'Multi-camera 4K live broadcast, dedicated press conference suites, and influencer content studios for viral launch traction.',
      icon: Video,
    },
    {
      title: 'Sensory Product Environments',
      desc: 'Interactive hands-on demo pods, spatial audio soundscapes, and VIP guest engagement zones built to maximize trial.',
      icon: Monitor,
    },
  ];

  const processSteps = [
    { num: '01', title: 'The Unveil Narrative', desc: 'Developing the product storyline, anticipation build-up, and moment of impact.' },
    { num: '02', title: 'Kinetic & Stage Design', desc: 'Engineering mechanical reveal devices, turntable stages, and LED backdrops.' },
    { num: '03', title: 'Media Choreography', desc: '3D laser mapping, synchronized soundtrack scoring, and high-impact countdown visuals.' },
    { num: '04', title: 'Press & VIP Experience', desc: 'Staging dedicated media risers, VIP product testing lounges, and press kits.' },
    { num: '05', title: 'Flawless Live Reveal', desc: 'Precision-timed show calling governing every second of the reveal moment.' },
  ];

  const faqs = [
    {
      question: 'What types of product launches do you produce in Dubai?',
      answer: 'We produce automotive unveils, consumer electronics keynotes, luxury fashion launches, beauty brand activations, real estate developments, and enterprise software releases across Dubai and the UAE.',
    },
    {
      question: 'Can you handle live global streaming and press broadcasting?',
      answer: 'Yes. We manage multi-camera live broadcast streaming to YouTube, LinkedIn, and private enterprise portals, complete with low-latency satellite links and dedicated media risers.',
    },
    {
      question: 'Do you design custom reveal mechanisms?',
      answer: 'Yes. Our in-house technical team builds custom kabuki drop systems, kinetic motorized turntables, atmospheric mist screens, and synchronized LED split walls.',
    },
    {
      question: 'Where can you host a product launch in Dubai?',
      answer: 'We stage launches across landmark UAE arenas, luxury hotel ballrooms, open desert landscapes, airport hangars, and private yachts depending on the product narrative.',
    },
  ];

  return (
    <div className="relative min-h-screen bg-warm-white text-charcoal flex flex-col selection:bg-terracotta selection:text-white">
      <SEO
        title="Product Launch Event Production Dubai | Confetti Planner"
        description="High-impact product launch event production, kinetic reveal staging, 3D projection mapping, and press coordination in Dubai, UAE."
        canonicalUrl="/services/product-launches-dubai"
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
                  <span>CINEMATIC UNVEILINGS • DUBAI &amp; UAE</span>
                </div>

                <h1 className="text-4xl sm:text-6xl font-display font-extrabold text-charcoal tracking-tight leading-[1.08]">
                  High-Impact Product <br />
                  <span className="text-terracotta italic font-normal">Launches in Dubai.</span>
                </h1>

                <p className="text-base sm:text-lg text-charcoal-600 font-normal leading-relaxed max-w-2xl">
                  Cinematic unveilings engineered to command UAE press headlines and global social media. We fuse theatrical reveal mechanics, synchronized 3D projection mapping, and broadcast-grade media staging.
                </p>

                <div className="pt-2 flex flex-wrap items-center gap-4">
                  <button
                    onClick={() => setIsModalOpen(true)}
                    className="inline-flex items-center gap-2.5 px-7 py-3.5 bg-terracotta hover:bg-terracotta-600 text-white font-semibold text-xs uppercase tracking-wider transition-colors shadow-md"
                  >
                    <span>Request Launch Brief</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <a
                    href="#process"
                    className="inline-flex items-center gap-2 text-xs uppercase tracking-wider font-bold text-charcoal hover:text-terracotta transition-colors py-3"
                  >
                    <span>Launch Roadmap ↓</span>
                  </a>
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="relative aspect-[16/11] overflow-hidden bg-charcoal shadow-2xl">
                  <img
                    src="/home/service3.png"
                    alt="Cinematic product launch staging in Dubai"
                    className="w-full h-full object-cover"
                    loading="eager"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950/70 via-transparent to-transparent pointer-events-none" />
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-white text-xs font-mono">
                    <span className="text-terracotta font-bold uppercase tracking-wider">
                      Kinetic Reveals
                    </span>
                    <span>Global PR &amp; UAE Media Reach</span>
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
                REVEAL ENGINEERING
              </div>
              <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-white tracking-tight">
                Moments that capture attention. <span className="text-terracotta italic font-normal">Stories that dominate headlines.</span>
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
                    src="/home/4.png"
                    alt="Product launch staging and reveal mechanics in Dubai"
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
              </div>

              <div className="lg:col-span-6 space-y-4">
                <div className="text-xs uppercase tracking-wider font-mono text-terracotta font-bold">
                  PRECISION REVEAL STAGING
                </div>
                <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-charcoal tracking-tight">
                  Where product vision meets <br />
                  <span className="text-terracotta italic font-normal">theatrical drama.</span>
                </h2>
                <p className="text-base text-charcoal-600 leading-relaxed font-normal">
                  The moment a product is unveiled defines its market perception. Our directors synchronize lighting, soundscapes, countdown sequences, and mechanical reveals down to the millisecond, creating unforgettable drama.
                </p>
                <div className="pt-2 flex flex-wrap gap-2 text-xs font-mono text-charcoal-600">
                  <span className="px-3 py-1 bg-soft-cream border border-charcoal/10">Kinetic Split LED</span>
                  <span className="px-3 py-1 bg-soft-cream border border-charcoal/10">Laser Mapping</span>
                  <span className="px-3 py-1 bg-soft-cream border border-charcoal/10">Media Lounges</span>
                  <span className="px-3 py-1 bg-soft-cream border border-charcoal/10">Live Broadcast</span>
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
                REVEAL METHODOLOGY
              </div>
              <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-white tracking-tight">
                From Teaser to <span className="text-terracotta italic font-normal">Global Unveil</span>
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
          eyebrow="PRODUCT LAUNCH PRODUCTION"
          description="Key operational information regarding our launch staging, kinetic reveal mechanics, and press broadcast integrations."
          faqs={faqs}
          className="pt-10 sm:pt-12"
        />

        {/* 6. CLOSING CTA */}
        <ServiceCTA
          eyebrow="LAUNCHING A PRODUCT IN THE UAE?"
          heading="Let’s create an unveil the market will remember."
          copy="Connect with our creative team to explore kinetic stage concepts, 3D laser mapping, and venue possibilities across Dubai."
          buttonText="Start Your Launch Brief"
          serviceName="Product Launches"
          onOpenPlanModal={() => setIsModalOpen(true)}
          className="pt-12 sm:pt-16"
        />
      </main>

      <Footer onOpenPlanModal={() => setIsModalOpen(true)} />

      <EventModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        initialService="Product Launches"
      />
    </div>
  );
}
