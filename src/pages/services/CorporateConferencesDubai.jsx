import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Monitor, Mic, Globe, Users, Check } from 'lucide-react';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import EventModal from '../../components/EventModal';
import SEO from '../../components/SEO';
import ServiceBreadcrumbs from '../../components/services/ServiceBreadcrumbs';
import ServiceFAQ from '../../components/services/ServiceFAQ';
import ServiceCTA from '../../components/services/ServiceCTA';

export default function CorporateConferencesDubai() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const breadcrumbs = [
    { label: 'Home', path: '/' },
    { label: 'Services', path: '/services' },
    { label: 'Corporate Conferences Dubai', path: '/services/corporate-conferences-dubai' },
  ];

  const highlights = [
    {
      title: 'Curved Ultra-Wide LED Stages',
      desc: 'Seamless panoramic backdrop stages, presenter confidence monitors, and high-resolution multi-window display servers.',
      icon: Monitor,
    },
    {
      title: 'Simultaneous Interpretation',
      desc: 'ISO-compliant interpreter booths, multi-channel digital infrared headsets, and real-time live captioning for global delegates.',
      icon: Globe,
    },
    {
      title: 'Speaker Concierge Suites',
      desc: 'Dedicated speaker ready rooms, VIP green room hospitality, rehearsal coordination, and live cue timer management.',
      icon: Mic,
    },
    {
      title: 'Executive Networking Lounges',
      desc: 'Bespoke break-out environments, sponsor exhibition zones, and premium seating layouts crafted for meaningful business discourse.',
      icon: Users,
    },
  ];

  const processSteps = [
    { num: '01', title: 'Summit Objectives', desc: 'Defining agenda tracks, delegate capacity, venue logistics, and technical scope.' },
    { num: '02', title: 'Plenary Stage Architecture', desc: 'Designing panoramic curved LED backdrops, acoustic plots, and podium joinery.' },
    { num: '03', title: 'AV & Hybrid Infrastructure', desc: 'Broadcast camera placement, simultaneous translation suites, and low-latency live streaming.' },
    { num: '04', title: 'Speaker Management', desc: 'Slide review stations, presenter teleprompter setups, and backstage concierge services.' },
    { num: '05', title: 'Live Show Direction', desc: 'Flawless minute-by-minute session calling and seamless track transitions.' },
  ];

  const faqs = [
    {
      question: 'What scale of conferences do you produce in Dubai?',
      answer: 'We produce conferences and summits ranging from executive roundtables of 100 delegates to multi-track international conventions of 4,000+ delegates across Dubai and Abu Dhabi.',
    },
    {
      question: 'Do you manage simultaneous translation and multi-language feeds?',
      answer: 'Yes. We supply soundproof ISO translation booths, multi-channel digital delegate headsets, and certified conference interpreters across Arabic, English, French, Mandarin, and other languages.',
    },
    {
      question: 'Can you handle live hybrid streaming and virtual attendees?',
      answer: 'Yes. We provide broadcast-grade live streaming with interactive Q&A integration, live polling, and multi-camera switched feeds for virtual participants worldwide.',
    },
    {
      question: 'Which conference venues do you operate across in the UAE?',
      answer: 'We operate across premier exhibition convention centers, Madinat Jumeirah, luxury hotel auditoriums, and bespoke meeting arenas across the UAE.',
    },
  ];

  return (
    <div className="relative min-h-screen bg-warm-white text-charcoal flex flex-col selection:bg-terracotta selection:text-white">
      <SEO
        title="Corporate Conference & Summit Organizers Dubai | Confetti Planner"
        description="End-to-end corporate conference management, curved LED stage production, simultaneous interpretation, and hybrid summits in Dubai, UAE."
        canonicalUrl="/services/corporate-conferences-dubai"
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
                  <span>THOUGHT LEADERSHIP • DUBAI &amp; UAE</span>
                </div>

                <h1 className="text-4xl sm:text-6xl font-display font-extrabold text-charcoal tracking-tight leading-[1.08]">
                  Precision Conferences &amp; <br />
                  <span className="text-terracotta italic font-normal">Summits in Dubai.</span>
                </h1>

                <p className="text-base sm:text-lg text-charcoal-600 font-normal leading-relaxed max-w-2xl">
                  Multi-track leadership forums and international conventions engineered with broadcast-grade stage architecture, seamless simultaneous translation, and flawless executive show direction.
                </p>

                <div className="pt-2 flex flex-wrap items-center gap-4">
                  <button
                    onClick={() => setIsModalOpen(true)}
                    className="inline-flex items-center gap-2.5 px-7 py-3.5 bg-terracotta hover:bg-terracotta-600 text-white font-semibold text-xs uppercase tracking-wider transition-colors shadow-md"
                  >
                    <span>Request Summit Brief</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <a
                    href="#process"
                    className="inline-flex items-center gap-2 text-xs uppercase tracking-wider font-bold text-charcoal hover:text-terracotta transition-colors py-3"
                  >
                    <span>Summit Workflow ↓</span>
                  </a>
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="relative aspect-[16/11] overflow-hidden bg-charcoal shadow-2xl">
                  <img
                    src="/home/service4.png"
                    alt="Corporate conference staging in Dubai"
                    className="w-full h-full object-cover"
                    loading="eager"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950/70 via-transparent to-transparent pointer-events-none" />
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-white text-xs font-mono">
                    <span className="text-terracotta font-bold uppercase tracking-wider">
                      Broadcast Staging
                    </span>
                    <span>4,000+ Delegates Hosted</span>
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
                CORE DISCIPLINES
              </div>
              <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-white tracking-tight">
                Designed for discourse. <span className="text-terracotta italic font-normal">Staged for impact.</span>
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
                    src="/home/5.png"
                    alt="Corporate conference staging and plenary sessions in Dubai"
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
              </div>

              <div className="lg:col-span-6 space-y-4">
                <div className="text-xs uppercase tracking-wider font-mono text-terracotta font-bold">
                  PLENARY STAGE ARCHITECTURE
                </div>
                <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-charcoal tracking-tight">
                  Seamless execution for <br />
                  <span className="text-terracotta italic font-normal">global enterprise summits.</span>
                </h2>
                <p className="text-base text-charcoal-600 leading-relaxed font-normal">
                  From crystal-clear presenter audio to multi-language interpretation and real-time hybrid broadcast, our technical directors ensure zero friction for keynote speakers and global delegates alike.
                </p>
                <div className="pt-2 flex flex-wrap gap-2 text-xs font-mono text-charcoal-600">
                  <span className="px-3 py-1 bg-soft-cream border border-charcoal/10">Curved LED Walls</span>
                  <span className="px-3 py-1 bg-soft-cream border border-charcoal/10">Simultaneous Interpretation</span>
                  <span className="px-3 py-1 bg-soft-cream border border-charcoal/10">Speaker Green Rooms</span>
                  <span className="px-3 py-1 bg-soft-cream border border-charcoal/10">Hybrid Streaming</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4. SUMMIT ROADMAP */}
        <section id="process" className="pt-10 sm:pt-12 pb-16 sm:pb-20 bg-charcoal text-warm-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mb-8 sm:mb-10">
              <div className="text-xs uppercase tracking-wider font-mono text-terracotta font-bold mb-2">
                SUMMIT WORKFLOW
              </div>
              <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-white tracking-tight">
                From Agenda to <span className="text-terracotta italic font-normal">Live Plenary</span>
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
          eyebrow="CONFERENCE PRODUCTION"
          description="Operational answers regarding our staging capabilities, translation infrastructure, and speaker management."
          faqs={faqs}
          className="pt-10 sm:pt-12"
        />

        {/* 6. CLOSING CTA */}
        <ServiceCTA
          eyebrow="ORGANIZING A SUMMIT IN DUBAI?"
          heading="Let's build a conference that shapes industry discourse."
          copy="Connect with our technical producers to explore stage design, venue logistics, and hybrid broadcast setups."
          buttonText="Start Your Conference Brief"
          serviceName="Corporate Conferences"
          onOpenPlanModal={() => setIsModalOpen(true)}
          className="pt-12 sm:pt-16"
        />
      </main>

      <Footer onOpenPlanModal={() => setIsModalOpen(true)} />

      <EventModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        initialService="Corporate Conferences"
      />
    </div>
  );
}
