import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, ArrowRight, Check, ShieldCheck, Ruler, Layers, Monitor, Building2 } from 'lucide-react';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import EventModal from '../../components/EventModal';
import SEO from '../../components/SEO';
import ServiceBreadcrumbs from '../../components/services/ServiceBreadcrumbs';
import ServiceFAQ from '../../components/services/ServiceFAQ';
import ServiceCTA from '../../components/services/ServiceCTA';

export default function ExhibitionStandsDubai() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const breadcrumbs = [
    { label: 'Home', path: '/' },
    { label: 'Services', path: '/services' },
    { label: 'Exhibition Stands Dubai', path: '/services/exhibition-stands-dubai' },
  ];

  const highlights = [
    {
      title: 'Bespoke Double-Deck Architecture',
      desc: 'Engineered multi-level pavilions with certified mezzanine structural calculations, private executive boardrooms, and VIP hospitality terraces.',
      icon: Building2,
    },
    {
      title: 'In-House UAE Workshop Fabrication',
      desc: 'Direct carpentry, joinery, and metalwork fabricated inside our UAE facility with zero third-party delays and millimetric assembly precision.',
      icon: Ruler,
    },
    {
      title: 'Civil Defense & Authority Approvals',
      desc: 'Turnkey submission and sign-off for Dubai Civil Defence (DCD), structural stability certificates, and venue contractor compliance.',
      icon: ShieldCheck,
    },
    {
      title: 'Integrated Digital & LED Displays',
      desc: 'Seamless ultra-fine pitch LED video walls, interactive touchscreen product showcases, and dynamic synchronized lighting.',
      icon: Monitor,
    },
  ];

  const processSteps = [
    { num: '01', title: 'Discover', desc: 'Brand objectives, floorplan sightlines & visitor flow targets.' },
    { num: '02', title: '3D Concept', desc: 'Photorealistic architectural renders, material boards & lighting plots.' },
    { num: '03', title: 'Engineering', desc: 'Structural calculations, load checks & civil defense submissions.' },
    { num: '04', title: 'Fabrication', desc: 'In-house UAE carpentry, joinery, CNC cutting & spray finishing.' },
    { num: '05', title: 'Installation', desc: 'On-site hall build, raised flooring, seamless graphics & AV hookup.' },
    { num: '06', title: 'Handover & Support', desc: 'Deep clean, live event support, safety sign-off & post-show dismantling.' },
  ];

  const faqs = [
    {
      question: 'Do you manage structural engineering and civil defence approvals in Dubai?',
      answer: 'Yes. All our bespoke stands and double-deck structures undergo certified structural calculations and are submitted for Dubai Civil Defence (DCD) and official venue contractor approvals, ensuring complete safety compliance.',
    },
    {
      question: 'Can you build double-deck (two-storey) exhibition stands in the UAE?',
      answer: 'Yes. Double-deck pavilions are our core specialty. We design and fabricate certified structural mezzanines featuring private executive lounges and viewing balconies.',
    },
    {
      question: 'Where is your fabrication facility located?',
      answer: 'Our production atelier and joinery facility are based directly in the UAE, allowing our master fabricators to handle custom carpentry, metalwork, and finishing locally with rapid turnaround times.',
    },
    {
      question: 'What is the recommended timeline to plan a custom exhibition stand?',
      answer: 'We recommend starting 8 to 12 weeks prior to exhibition move-in to allow adequate time for creative concepts, venue structural approvals, fabrication, and pre-assembly.',
    },
  ];

  return (
    <div className="relative min-h-screen bg-warm-white text-charcoal flex flex-col selection:bg-terracotta selection:text-white">
      <SEO
        title="Exhibition Stand Design & Build Dubai | Confetti Planner"
        description="Custom exhibition stand design, double-deck pavilions, in-house UAE fabrication, and installation for trade shows across Dubai and the UAE."
        canonicalUrl="/services/exhibition-stands-dubai"
      />

      <Navbar onOpenPlanModal={() => setIsModalOpen(true)} />

      <main className="flex-grow">
        <ServiceBreadcrumbs items={breadcrumbs} />

        {/* 1. EDITORIAL HERO */}
        <section className="relative pt-12 sm:pt-16 pb-14 sm:pb-20 bg-warm-white overflow-hidden border-b border-charcoal/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">

              <div className="lg:col-span-7 space-y-5">
                <div className="inline-flex items-center gap-2 text-terracotta text-xs font-bold uppercase tracking-ultra-wide">
                  <span className="w-1.5 h-1.5 bg-terracotta rotate-45 inline-block" />
                  <span>EXHIBITION ARCHITECTURE • DUBAI &amp; UAE</span>
                </div>

                <h1 className="text-4xl sm:text-6xl font-display font-extrabold text-charcoal tracking-tight leading-[1.08]">
                  Luxury Exhibition Stand <br />
                  <span className="text-terracotta italic font-normal">Design &amp; Build in Dubai.</span>
                </h1>

                <p className="text-base sm:text-lg text-charcoal-600 font-normal leading-relaxed max-w-2xl">
                  Bespoke double-deck pavilions and high-impact trade show booths engineered to command attention, channel visitor flow, and deliver verified commercial authority across leading exhibition halls and premier UAE venues.
                </p>

                <div className="pt-2 flex flex-wrap items-center gap-4">
                  <button
                    onClick={() => setIsModalOpen(true)}
                    className="inline-flex items-center gap-2.5 px-7 py-3.5 bg-terracotta hover:bg-terracotta-600 text-white font-semibold text-xs uppercase tracking-wider transition-colors shadow-md"
                  >
                    <span>Request Stand Consultation</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <a
                    href="#process"
                    className="inline-flex items-center gap-2 text-xs uppercase tracking-wider font-bold text-charcoal hover:text-terracotta transition-colors py-3"
                  >
                    <span>Build Process ↓</span>
                  </a>
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="relative aspect-[16/11] overflow-hidden bg-charcoal shadow-2xl">
                  <img
                    src="https://res.cloudinary.com/cqqkyt5x/image/upload/exhibition"
                    alt="Custom double deck exhibition stand in Dubai"
                    className="w-full h-full object-cover"
                    loading="eager"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950/70 via-transparent to-transparent pointer-events-none" />
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-white text-xs font-mono">
                    <span className="text-terracotta font-bold uppercase tracking-wider">
                      Turnkey Dubai Build
                    </span>
                    <span>DUBAI &bull; ABU DHABI &bull; UAE</span>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* 2. THE HIGHLIGHTS (Clean 4-Card Grid) */}
        <section className="pt-10 sm:pt-12 pb-16 sm:pb-20 bg-charcoal text-warm-white border-b border-charcoal-700">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mb-8 sm:mb-10">
              <div className="text-xs uppercase tracking-wider font-mono text-terracotta font-bold mb-2">
                CORE CAPABILITIES
              </div>
              <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-white tracking-tight">
                Built for attention. <span className="text-terracotta italic font-normal">Engineered for conversation.</span>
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

        {/* 3. CRAFT & ARCHITECTURE (Editorial 2-column) */}
        <section className="pt-10 sm:pt-14 pb-16 sm:pb-20 bg-warm-white border-b border-charcoal/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-6">
                <div className="relative aspect-[16/10] overflow-hidden bg-charcoal shadow-xl">
                  <img
                    src="https://res.cloudinary.com/cqqkyt5x/image/upload/exhibition2"
                    alt="Precision exhibition stand fabrication in Dubai"
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
              </div>

              <div className="lg:col-span-6 space-y-4">
                <div className="text-xs uppercase tracking-wider font-mono text-terracotta font-bold">
                  PRECISION FABRICATION
                </div>
                <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-charcoal tracking-tight">
                  Designed as brand architecture, <br />
                  <span className="text-terracotta italic font-normal">not temporary decor.</span>
                </h2>
                <p className="text-base text-charcoal-600 leading-relaxed font-normal">
                  We balance sculptural aesthetics with operational rigor: acoustic damping for executive negotiation, concealed utility chases, secure overnight storage bays, and compliant structural anchor points.
                </p>
                <div className="pt-2 flex flex-wrap gap-2 text-xs font-mono text-charcoal-600">
                  <span className="px-3 py-1 bg-soft-cream border border-charcoal/10">Custom Joinery</span>
                  <span className="px-3 py-1 bg-soft-cream border border-charcoal/10">Glass Balustrades</span>
                  <span className="px-3 py-1 bg-soft-cream border border-charcoal/10">LED Video Walls</span>
                  <span className="px-3 py-1 bg-soft-cream border border-charcoal/10">DCD Compliance</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4. TURNKEY BUILD PROCESS */}
        <section id="process" className="pt-10 sm:pt-12 pb-16 sm:pb-20 bg-charcoal text-warm-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mb-8 sm:mb-10">
              <div className="text-xs uppercase tracking-wider font-mono text-terracotta font-bold mb-2">
                THE ROADMAP
              </div>
              <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-white tracking-tight">
                A Blueprint-Led <span className="text-terracotta italic font-normal">Build Journey</span>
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
          title="Planning Clarity Before the Build Begins"
          eyebrow="FREQUENTLY ASKED QUESTIONS"
          description="Clear answers regarding our Dubai exhibition stand engineering, approvals, and on-site support."
          faqs={faqs}
          className="pt-10 sm:pt-12"
        />

        {/* 6. CLOSING CTA */}
        <ServiceCTA
          eyebrow="EXHIBITING IN DUBAI OR ABU DHABI?"
          heading="Let's build your next exhibition masterpiece."
          copy="Share your stand dimensions and show dates. Our Dubai atelier will prepare an architectural concept proposal."
          buttonText="Start Your Exhibition Brief"
          serviceName="Exhibition Stands"
          onOpenPlanModal={() => setIsModalOpen(true)}
          className="pt-12 sm:pt-16"
        />
      </main>

      <Footer onOpenPlanModal={() => setIsModalOpen(true)} />

      <EventModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        initialService="Exhibition Stands"
      />
    </div>
  );
}
