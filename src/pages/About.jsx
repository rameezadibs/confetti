import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, ArrowRight, ShieldCheck, Building2, Compass, Cpu, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import EventModal from '../components/EventModal';
import SEO from '../components/SEO';
import Process from '../components/Process';

export default function About() {
  const [isPlanModalOpen, setIsPlanModalOpen] = useState(false);
  const [initialService, setInitialService] = useState('');

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  const handleOpenPlanModal = (serviceName = '') => {
    setInitialService(serviceName);
    setIsPlanModalOpen(true);
  };

  const pillars = [
    {
      num: '01',
      title: 'Bespoke Spatial Design',
      desc: 'Originating custom spatial concepts and 3D architectural renders tailored specifically to brand narrative, rejecting generic rental templates.',
      icon: Compass,
    },
    {
      num: '02',
      title: 'In-House UAE Fabrication',
      desc: 'Direct joinery, CNC cutting, acrylic molding, and metalwork produced inside our dedicated UAE workshop with zero third-party delays.',
      icon: Building2,
    },
    {
      num: '03',
      title: 'Permits & Civil Defense',
      desc: 'Complete in-house structural calculations, venue submissions, and guaranteed Dubai Civil Defense & municipality approvals.',
      icon: ShieldCheck,
    },
    {
      num: '04',
      title: 'Flawless Live Execution',
      desc: 'Bilingual show callers, broadcast-grade AV integration, and seasoned VIP protocol for summits and high-society galas.',
      icon: Cpu,
    },
  ];

  return (
    <div className="relative min-h-screen bg-warm-white text-charcoal flex flex-col selection:bg-terracotta selection:text-white">
      <SEO
        title="About Us | Luxury Event Management & Production Dubai | Confetti Planner"
        description="Discover Confetti Planner, the leading experiential event production and exhibition stand building company in Dubai & the UAE. We craft bespoke galas, summits, and brand activations."
        canonicalUrl="https://confettiplanner.ae/about"
        ogType="website"
      />

      {/* Global Navbar */}
      <Navbar onOpenPlanModal={handleOpenPlanModal} />

      <main className="flex-grow">

        {/* ============================================================== */}
        {/* 1. EDITORIAL HERO (Like Perfect Party Events)                  */}
        {/* ============================================================== */}
        <section className="relative pt-32 pb-16 sm:pt-40 sm:pb-20 bg-warm-white overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">

              <div className="lg:col-span-7 space-y-6">
                <div className="inline-flex items-center gap-2 text-terracotta text-xs font-bold uppercase tracking-ultra-wide">
                  <span className="w-1.5 h-1.5 bg-terracotta rotate-45 inline-block" />
                  <span>THE CURATORS OF BESPOKE MOMENTS</span>
                </div>

                <h1 className="text-4xl sm:text-6xl lg:text-7xl font-display font-extrabold text-charcoal leading-[1.08] tracking-tight">
                  Architects of <br />
                  <span className="text-terracotta italic font-normal">Living Brand Worlds.</span>
                </h1>

                <p className="text-base sm:text-lg text-charcoal-600 font-normal leading-relaxed max-w-2xl">
                  Confetti Planner is an elite experiential corporate event production studio in Dubai, UAE. We specialize in bespoke exhibition stands, luxury corporate galas, high-impact product launches, and brand activations across the UAE &amp; GCC.
                </p>

                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <button
                    onClick={() => handleOpenPlanModal('')}
                    className="inline-flex items-center gap-2.5 px-7 py-3.5 bg-terracotta hover:bg-terracotta-600 text-white font-semibold text-xs uppercase tracking-wider transition-all duration-300 shadow-md hover:shadow-lg"
                  >
                    <span>Start the Conversation</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <a
                    href="#story"
                    onClick={(e) => {
                      const target = document.getElementById('story');
                      if (target) {
                        e.preventDefault();
                        target.scrollIntoView({ behavior: 'smooth' });
                      }
                    }}
                    className="inline-flex items-center gap-2.5 px-7 py-3.5 bg-terracotta hover:bg-terracotta-600 text-white font-semibold text-xs uppercase tracking-wider transition-all duration-300 shadow-md hover:shadow-lg"
                  >
                    <span>Our Story</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </div>

              {/* Hero Image Mask */}
              <div className="lg:col-span-5">
                <div className="relative aspect-[4/5] overflow-hidden bg-charcoal shadow-2xl">
                  <img
                    src="https://res.cloudinary.com/cqqkyt5x/image/upload/Crafting_an_immersive_Dubai_experience"
                    alt="Confetti Planner - Bespoke Luxury Event Production in Dubai"
                    className="w-full h-full object-cover object-center filter brightness-[0.92]"
                    loading="eager"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950/70 via-transparent to-transparent pointer-events-none" />
                  <div className="absolute bottom-6 left-6 right-6 text-white text-xs font-mono">
                    <span className="text-terracotta uppercase tracking-wider block font-bold mb-0.5">
                      UAE Workshop &amp; Studio
                    </span>
                    <span>Dubai • Abu Dhabi • GCC</span>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* ============================================================== */}
        {/* 2. OUR STORY & THE EXPERIENCE (Bespoke Atelier Monograph)      */}
        {/* ============================================================== */}
        <section id="story" className="pt-16 sm:pt-24 pb-16 sm:pb-24 bg-warm-white border-t border-b border-charcoal/10 overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

            {/* Atelier Editorial Monograph Intro */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end border-b border-charcoal/10 pb-10 sm:pb-14 mb-16 sm:mb-20">
              <div className="lg:col-span-8 space-y-3">
                <div className="inline-flex items-center gap-2 text-terracotta text-xs font-bold uppercase tracking-ultra-wide">
                  <span className="w-1.5 h-1.5 bg-terracotta rotate-45 inline-block" />
                  <span>OUR STORY // UAE ROOTS & EXPERTISE</span>
                </div>
                <h2 className="text-3xl sm:text-5xl lg:text-6xl font-display font-extrabold text-charcoal tracking-tight leading-[1.08]">
                  Precision in Craft. <br />
                  <span className="text-terracotta italic font-normal">Command on the Live Stage.</span>
                </h2>
              </div>
              <div className="lg:col-span-4 text-xs font-mono uppercase tracking-widest text-charcoal/50 lg:text-right space-y-1">
                <div>Single-Source Accountability</div>
                <div>Carpentry • Engineering • Staging</div>
                <div className="text-terracotta font-semibold">Dubai, UAE</div>
              </div>
            </div>

            {/* ========================================================== */}
            {/* CHAPTER 01: OUR STORY — The Architecture of Craft          */}
            {/* ========================================================== */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">

              {/* Narrative Column (5 cols) */}
              <div className="lg:col-span-5 space-y-6">
                <div className="inline-flex items-center gap-2 text-xs font-mono font-bold text-terracotta uppercase tracking-widest">
                  <span>01</span>
                  <span className="h-[1px] w-6 bg-terracotta/40" />
                  <span>OUR STORY</span>
                </div>

                <h3 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-charcoal tracking-tight leading-[1.12]">
                  The pursuit of <br />
                  <span className="text-terracotta italic font-normal">absolute perfection.</span>
                </h3>

                <div className="space-y-4 text-charcoal-600 text-sm sm:text-base leading-relaxed font-normal">
                  <p>
                    At Confetti Planner, we believe every corporate gathering deserves to be unforgettable. Our mission is to craft moments that transcend traditional décor and staging — creating sensory experiences that command global attention and leave lasting impressions.
                  </p>
                  <p className="text-charcoal-500">
                    With a dedicated UAE fabrication facility, in-house master carpenters, licensed structural engineers, and visionary creative directors, we eliminate third-party delays to deliver millimetric precision under the tightest timelines.
                  </p>
                </div>

                {/* Workshop Spec Strip */}
                <div className="pt-6 border-t border-charcoal/10 grid grid-cols-2 gap-4 text-xs font-mono text-charcoal/70">
                  <div className="p-3 bg-soft-cream/60 border border-charcoal/5">
                    <span className="block text-[9px] uppercase tracking-widest text-charcoal/40 mb-1">FACILITY</span>
                    <span className="font-semibold text-charcoal">UAE In-House Workshop</span>
                  </div>
                  <div className="p-3 bg-soft-cream/60 border border-charcoal/5">
                    <span className="block text-[9px] uppercase tracking-widest text-charcoal/40 mb-1">CAPABILITY</span>
                    <span className="font-semibold text-charcoal">Structural &amp; Joinery</span>
                  </div>
                </div>
              </div>

              {/* Visual Showcase (7 cols) */}
              <div className="lg:col-span-7">
                <div className="relative aspect-[16/11] lg:aspect-[4/3] bg-charcoal overflow-hidden shadow-2xl border border-charcoal/10 group">
                  <img
                    src="https://res.cloudinary.com/cqqkyt5x/image/upload/Crafting_the_Stand_Behind_the_Scenes"
                    alt="The pursuit of perfection at Confetti Planner"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out filter brightness-[0.94]"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950/70 via-transparent to-transparent pointer-events-none" />
                  <div className="absolute top-4 left-4 font-mono text-[10px] uppercase tracking-wider bg-charcoal-900/90 text-white px-2.5 py-1">
                    WORKSHOP ARCHIVE // JOINERY BAYS
                  </div>
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-white text-xs font-mono">
                    <span className="bg-terracotta px-2.5 py-1 text-white font-semibold text-[10px] uppercase tracking-wider">
                      Direct Fabrication
                    </span>
                    <span className="text-warm-white/90 text-[11px]">
                      Dubai, United Arab Emirates
                    </span>
                  </div>
                </div>
              </div>

            </div>

            {/* Architectural Intermission Divider */}
            <div className="my-16 sm:my-24 border-t border-charcoal/10 relative">
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-warm-white px-4 text-[10px] font-mono tracking-ultra-wide uppercase text-terracotta font-bold">
                ◆ FROM CRAFT TO SPATIAL IMMERSION ◆
              </div>
            </div>

            {/* ========================================================== */}
            {/* CHAPTER 02: THE EXPERIENCE — Arena Scenography & Worlds    */}
            {/* ========================================================== */}
            <div>
              {/* Wide Panoramic Canvas */}
              <div className="relative aspect-[16/8] sm:aspect-[21/9] bg-charcoal overflow-hidden shadow-2xl border border-charcoal/10 group mb-10 sm:mb-12">
                <img
                  src="https://res.cloudinary.com/cqqkyt5x/image/upload/Show_control_amid_a_live_brand_world"
                  alt="A canvas of living brand worlds"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out filter brightness-[0.94]"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950/75 via-charcoal-950/15 to-transparent pointer-events-none" />
                <div className="absolute top-4 left-4 font-mono text-[10px] uppercase tracking-wider bg-charcoal-900/90 text-white px-2.5 py-1">
                  LIVE PRODUCTION // ARENA &amp; SUMMIT SCENOGRAPHY
                </div>
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-white text-xs font-mono">
                  <span className="bg-terracotta px-2.5 py-1 text-white font-semibold text-[10px] uppercase tracking-wider">
                    UAE Flagships
                  </span>
                  <span className="text-warm-white/90 text-[11px]">
                    Broadcast AV &amp; Show Calling
                  </span>
                </div>
              </div>

              {/* 3-Column Editorial Spec Ledger Underneath */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start pt-2">

                {/* Heading Block (4 cols) */}
                <div className="lg:col-span-4 space-y-3">
                  <div className="inline-flex items-center gap-2 text-xs font-mono font-bold text-terracotta uppercase tracking-widest">
                    <span>02</span>
                    <span className="h-[1px] w-6 bg-terracotta/40" />
                    <span>THE EXPERIENCE</span>
                  </div>
                  <h3 className="text-2xl sm:text-3xl lg:text-4xl font-display font-bold text-charcoal tracking-tight leading-[1.15]">
                    A canvas of <br />
                    <span className="text-terracotta italic font-normal">living brand worlds.</span>
                  </h3>
                </div>

                {/* Narrative Part 1 (4 cols) */}
                <div className="lg:col-span-4">
                  <p className="text-sm sm:text-base text-charcoal-600 leading-relaxed font-normal">
                    From double-deck exhibition stands across premier exhibition halls to prestigious corporate galas, high-stakes product unveils, and multi-track leadership summits, we engineer physical spaces that command industry authority.
                  </p>
                </div>

                {/* Narrative Part 2 & Specs (4 cols) */}
                <div className="lg:col-span-4 space-y-4">
                  <p className="text-sm sm:text-base text-charcoal-600 leading-relaxed font-normal">
                    Every cue — from the synchronized GrandMA3 lighting and spatial acoustics to VIP hospitality flow and dignitary protocol — is orchestrated to reflect our client’s highest caliber of excellence.
                  </p>
                  <div className="pt-2 flex flex-wrap gap-2 text-[10px] font-mono text-charcoal/70">
                    <span className="px-2.5 py-1 bg-soft-cream/70 border border-charcoal/10 font-medium">Double-Decks</span>
                    <span className="px-2.5 py-1 bg-soft-cream/70 border border-charcoal/10 font-medium">GrandMA3 Audio-Visual</span>
                    <span className="px-2.5 py-1 bg-soft-cream/70 border border-charcoal/10 font-medium">VIP Protocol</span>
                  </div>
                </div>

              </div>
            </div>

          </div>
        </section>

        {/* ============================================================== */}
        {/* 3. ATELIER VISION STATEMENT (Dark Theme Quotation Banner)      */}
        {/* ============================================================== */}
        <section className="pt-10 sm:pt-12 pb-7 sm:pb-8 bg-charcoal text-warm-white relative overflow-hidden">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 space-y-4 sm:space-y-5">
            <div className="inline-flex items-center gap-2 text-terracotta text-xs font-bold uppercase tracking-ultra-wide">
              <span className="w-1.5 h-1.5 bg-terracotta rotate-45 inline-block" />
              <span>THE STUDIO VISION</span>
              <span className="w-1.5 h-1.5 bg-terracotta rotate-45 inline-block" />
            </div>

            <h2 className="text-3xl sm:text-5xl font-display font-bold text-white tracking-tight leading-[1.2]">
              &ldquo;We don’t just build events; <br />
              <span className="text-terracotta italic font-normal">we engineer unforgettable emotions.&rdquo;</span>
            </h2>

            <div className="h-[1px] w-24 bg-terracotta/40 mx-auto my-3 sm:my-4" />

            <p className="text-base sm:text-lg text-charcoal-300 font-light leading-relaxed max-w-2xl mx-auto">
              Operating our own carpentry workshop, structural fabrication bays, and broadcast AV systems in the UAE, our focus remains absolute: single-source accountability, zero-compromise quality, and seamless on-time delivery.
            </p>

            <div className="pt-1 text-xs font-mono uppercase tracking-widest text-warm-white/70">
              CONFETTI PLANNER • DUBAI, UAE
            </div>
          </div>
        </section>

        {/* ============================================================== */}
        {/* 4. FOUR PILLARS OF EXCELLENCE (Clean Minimalist Grid)          */}
        {/* ============================================================== */}
        <section className="pt-6 sm:pt-8 pb-8 sm:pb-12 bg-warm-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20">
              <div className="inline-flex items-center gap-2 text-terracotta text-xs font-bold uppercase tracking-ultra-wide mb-3">
                <span className="w-1.5 h-1.5 bg-terracotta rotate-45 inline-block" />
                <span>THE CONFETTI DIFFERENCE</span>
              </div>
              <h2 className="text-3xl sm:text-5xl font-display font-extrabold text-charcoal tracking-tight">
                Four Pillars of <span className="text-terracotta italic font-normal">Excellence</span>
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
              {pillars.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div
                    key={pillar.num}
                    className="p-8 bg-soft-cream/30 border border-charcoal/10 flex flex-col justify-between hover:border-terracotta/40 transition-colors group"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-6">
                        <span className="text-xs font-mono font-bold text-terracotta">
                          {pillar.num}
                        </span>
                        <Icon className="w-5 h-5 text-charcoal-400 group-hover:text-terracotta transition-colors" />
                      </div>

                      <h3 className="text-xl font-display font-bold text-charcoal mb-2">
                        {pillar.title}
                      </h3>

                      <p className="text-xs sm:text-sm text-charcoal-600 leading-relaxed font-normal">
                        {pillar.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ============================================================== */}
        {/* 5. HOW WE OPERATE (Production Roadmap & Four-Phase Process)   */}
        {/* ============================================================== */}
        <Process />

        {/* ============================================================== */}
        {/* 6. CLOSING EDITORIAL CTA                                      */}
        {/* ============================================================== */}
        <section className="relative pt-12 sm:pt-16 pb-12 sm:pb-16 bg-terracotta text-white overflow-hidden">
          {/* Subtle oversized abstract geometric confetti composition in background (Same as Home CTA) */}
          <div className="absolute inset-0 pointer-events-none overflow-hidden select-none" aria-hidden="true">
            {/* Large architectural triangles and polyhedral facets */}
            <svg
              viewBox="0 0 1200 600"
              className="absolute -right-40 -top-20 w-[800px] h-[800px] opacity-15 fill-white"
            >
              <polygon points="400,0 800,200 600,600 200,400" />
            </svg>

            <svg
              viewBox="0 0 600 600"
              className="absolute -left-20 -bottom-20 w-[500px] h-[500px] opacity-10 fill-charcoal-900"
            >
              <polygon points="100,500 500,600 400,100" />
            </svg>

            {/* Scattered sophisticated geometric shards */}
            <div className="absolute top-1/4 left-1/4 w-8 h-8 border border-white/20 rotate-12" />
            <div className="absolute bottom-1/3 right-1/4 w-12 h-12 border border-white/15 rotate-45" />
          </div>

          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 space-y-6">
            <span className="text-xs font-mono uppercase tracking-widest text-white/80">
              BEGIN YOUR STORY
            </span>

            <h2 className="text-3xl sm:text-5xl lg:text-6xl font-display font-extrabold text-white tracking-tight leading-[1.1]">
              Let’s design your next <br />
              <span className="italic font-normal">masterpiece in the UAE.</span>
            </h2>

            <p className="text-base sm:text-lg text-white/90 max-w-2xl mx-auto font-normal leading-relaxed">
              Whether you are planning a high-profile corporate gala in Dubai, a bespoke double-deck trade exhibition stand, or an experiential brand activation, our team styles and produces every detail to perfection.
            </p>

            <div className="pt-2 flex flex-wrap items-center justify-center gap-4">
              <button
                onClick={() => handleOpenPlanModal('')}
                className="px-8 py-4 bg-charcoal hover:bg-charcoal-900 text-warm-white font-semibold text-xs uppercase tracking-wider transition-colors shadow-xl"
              >
                Schedule a Consultation
              </button>

              <Link
                to="/services"
                className="px-8 py-4 bg-white/10 hover:bg-white/20 border border-white/30 text-white font-semibold text-xs uppercase tracking-wider transition-colors"
              >
                Explore All Services
              </Link>
            </div>
          </div>
        </section>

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
