import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, ArrowRight, Compass, Eye, Layers, MapPin, Building2, ShieldCheck } from 'lucide-react';
import { ConfettiFragments } from './GeometricDecoration';

const CREATIVE_PILLARS = [
  {
    id: 'geometry',
    number: '01',
    category: 'DUBAI EXHIBITION STANDS & BUILDS',
    title: 'The Geometry (Expos & Pavilions)',
    tagline: 'Sculpting bespoke double-deck pavilions across premier UAE exhibition halls.',
    description: 'Engineered with full structural engineering and civil safety compliance. Our dedicated UAE carpentry and joinery facilities deliver millimetric architectural precision with zero third-party dependency.',
    image: '/home/philosophy1.png',
    imageAlt: 'Confetti Planner - Custom Double-Deck Exhibition Stand Builders in Dubai, UAE',
    accent: 'DUBAI • ABU DHABI • SAFETY CERTIFIED',
    serviceKey: 'Exhibition Stands',
  },
  {
    id: 'senses',
    number: '02',
    category: 'LUXURY DUBAI CORPORATE GALAS',
    title: 'The Atmosphere (Prestige Galas)',
    tagline: 'Black-tie celebrations staged across luxury UAE destinations.',
    description: 'Orchestrating high-profile corporate banquets with immersive spatial acoustics, synchronized laser mapping, and bilingual show direction tailored for royal dignitaries and Fortune 500 executive leadership.',
    image: '/home/philosophy2.png',
    imageAlt: 'Confetti Planner - High-End Corporate Gala and Black-Tie Awards Ceremony Production in Dubai, UAE',
    accent: 'DUBAI • ABU DHABI • VIP PROTOCOL',
    serviceKey: 'Corporate Galas',
  },
  {
    id: 'impact',
    number: '03',
    category: 'DUBAI BRAND ACTIVATIONS & LAUNCHES',
    title: 'The Revelation (Launches & Summits)',
    tagline: 'Viral moments engineered across premier arenas and flagship landmarks.',
    description: 'High-stakes experiential unveilings designed to capture UAE headlines and global social media — uniting kinetic reveal staging, multi-camera live broadcasting, and sensory pop-ups across Dubai and the UAE.',
    image: '/home/philosophy3.png',
    imageAlt: 'Confetti Planner - High-Impact Product Launch and Experiential Brand Activation Production in Dubai, UAE',
    accent: 'MEDIA REVEALS • IMMERSIVE STAGING',
    serviceKey: 'Product Launches',
  },
];

export default function Intro({ onOpenPlanModal }) {
  const [activePanel, setActivePanel] = useState(1); // Middle panel open by default

  return (
    <section
      id="about"
      role="region"
      aria-label="About Confetti Planner - Corporate Event Management & Experiential Production Studio Dubai"
      itemScope
      itemType="https://schema.org/AboutPage"
      className="relative pt-10 sm:pt-14 pb-10 sm:pb-14 bg-charcoal text-warm-white overflow-hidden bg-dark-grid-pattern"
    >
      {/* Hidden Structured Data for Dubai SEO Ranking */}
      <meta itemProp="name" content="Confetti Planner Dubai Event Philosophy" />
      <meta itemProp="description" content="Premier corporate event management and experiential event production company headquartered in Dubai, UAE. Delivering exhibition stands, corporate galas, and brand activations across the UAE." />
      <meta itemProp="locationCreated" content="Dubai, United Arab Emirates" />
      <meta itemProp="areaServed" content="Dubai, Abu Dhabi, UAE, GCC" />

      {/* Restrained light geometric confetti shards */}
      <ConfettiFragments count={5} theme="dark" />

      {/* Decorative large backdrop watermark */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 select-none pointer-events-none opacity-[0.025] text-[200px] lg:text-[280px] font-display font-black text-warm-white leading-none">
        DUBAI
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* ============================================================== */}
        {/* 1. CREATIVE EDITORIAL HEADER WITH ROTATING ATELIER STAMP       */}
        {/* ============================================================== */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-16 sm:mb-20">
          
          <div className="lg:col-span-8 space-y-4">
            {/* Minimal Dubai-Focused Eyebrow */}
            <div className="flex flex-wrap items-center gap-3">
              <span className="w-2 h-2 bg-terracotta rotate-45 inline-block" />
              <span className="text-[11px] font-mono tracking-ultra-wide uppercase text-warm-white/70">
                02 // THE DUBAI EVENT PHILOSOPHY
              </span>
              <div className="h-[1px] w-10 bg-warm-white/10 hidden sm:block" />
              <span className="text-[11px] font-mono text-terracotta font-semibold uppercase tracking-wider flex items-center gap-1.5">
                <MapPin className="w-3 h-3 text-terracotta inline" />
                DUBAI • ABU DHABI • UAE
              </span>
            </div>

            {/* Creative Typographic Headline with SEO Keyword Hierarchy */}
            <h2 className="text-3xl sm:text-5xl lg:text-6xl font-display font-extrabold text-white leading-[1.06] tracking-tight">
              <span className="sr-only">
                Corporate Event Management & Experiential Production Company in Dubai — 
              </span>
              Architecture in the dark.{' '}
              <br className="hidden sm:inline" />
              <span className="text-terracotta">
                Emotion in the light.
              </span>
            </h2>

            {/* Dubai-Centric Authoritative Copy */}
            <p className="text-base sm:text-lg text-charcoal-200 font-light leading-relaxed max-w-2xl pt-2">
              Born in Dubai and producing across the United Arab Emirates, Confetti Planner is an experiential corporate event production atelier. From premier exhibition halls to iconic venues across the country, we engineer bespoke scenography, broadcast AV, and turnkey environments that command lasting corporate authority.
            </p>
          </div>

          {/* Right Column: Rotating Atelier Seal & Dubai Production Credentials */}
          <div className="lg:col-span-4 flex items-center lg:justify-end gap-6">
            
            {/* Spinning Circular Dubai Atelier Seal */}
            <div className="relative w-28 h-28 flex-shrink-0 flex items-center justify-center select-none" aria-hidden="true">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
                className="absolute inset-0"
              >
                <svg viewBox="0 0 100 100" className="w-full h-full">
                  <path
                    id="circlePathDubai"
                    d="M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0"
                    fill="transparent"
                  />
                  <text className="text-[8.5px] font-mono uppercase tracking-[0.23em] fill-warm-white/60">
                    <textPath href="#circlePathDubai" startOffset="0%">
                      CONFETTI PLANNER • DUBAI ATELIER • UAE •
                    </textPath>
                  </text>
                </svg>
              </motion.div>

              {/* Center Confetti Shard Emblem */}
              <div className="w-8 h-8 rounded-full bg-terracotta/20 flex items-center justify-center text-terracotta">
                <span className="w-2.5 h-2.5 bg-terracotta rotate-45 inline-block" />
              </div>
            </div>

            {/* Dubai Operational Credentials */}
            <div className="text-xs text-charcoal-300 font-mono space-y-1">
              <div className="text-white font-bold flex items-center gap-1.5">
                <Building2 className="w-3.5 h-3.5 text-terracotta inline" />
                <span>DUBAI WORKSHOP</span>
              </div>
              <div className="text-warm-white/80">Safety & Structural Permits</div>
              <div className="text-[11px] text-terracotta">100% Turnkey In-House</div>
            </div>

          </div>

        </div>

        {/* ============================================================== */}
        {/* 2. CREATIVE EXPANDING LOUVERS (Dubai Service Pillars)          */}
        {/* ============================================================== */}
        <div className="mb-16">
          <div className="flex flex-col lg:flex-row gap-4 h-auto lg:h-[500px]">
            {CREATIVE_PILLARS.map((pillar, idx) => {
              const isOpen = activePanel === idx;
              return (
                <div
                  key={pillar.id}
                  onClick={() => setActivePanel(idx)}
                  onMouseEnter={() => setActivePanel(idx)}
                  className={`relative overflow-hidden cursor-pointer transition-all duration-700 ease-[0.16,1,0.3,1] ${
                    isOpen ? 'lg:flex-[2.5] min-h-[380px] lg:min-h-0' : 'lg:flex-1 min-h-[140px] lg:min-h-0'
                  } bg-charcoal-900 border border-charcoal-700 hover:border-terracotta/60 shadow-2xl group`}
                >
                  {/* Background Image with Dynamic Zoom & Dubai SEO Alt */}
                  <img
                    src={pillar.image}
                    alt={pillar.imageAlt}
                    width="1200"
                    height="800"
                    loading="lazy"
                    className={`absolute inset-0 w-full h-full object-cover transition-all duration-1000 ${
                      isOpen ? 'scale-105 filter brightness-[0.8] contrast-[1.1]' : 'scale-100 filter brightness-[0.35] grayscale-[50%]'
                    }`}
                  />

                  {/* Editorial Gradient Scrim */}
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950 via-charcoal-950/45 to-transparent pointer-events-none" />

                  {/* Corner Accent Line */}
                  <div className="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-terracotta to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

                  {/* Content Overlay */}
                  <div className="relative h-full p-6 sm:p-8 flex flex-col justify-between z-10 text-white">
                    
                    {/* Top Pill & Number */}
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-mono font-bold tracking-widest text-terracotta">
                        {pillar.number} // {pillar.category}
                      </span>
                      <span className="text-[10px] font-mono text-charcoal-300 px-2.5 py-0.5 bg-charcoal-950/80 backdrop-blur-xs border border-charcoal-700">
                        {pillar.accent}
                      </span>
                    </div>

                    {/* Bottom Narrative Block */}
                    <div className="space-y-3">
                      <h3 className="text-2xl sm:text-3xl lg:text-4xl font-display font-extrabold tracking-tight">
                        {pillar.title}
                      </h3>

                      <p className="text-xs sm:text-sm font-medium text-terracotta-200">
                        {pillar.tagline}
                      </p>

                      {/* Expanded Narrative (Appears when active) */}
                      <div
                        className={`transition-all duration-500 overflow-hidden ${
                          isOpen ? 'max-h-40 opacity-100 pt-2' : 'max-h-0 opacity-0'
                        }`}
                      >
                        <p className="text-xs sm:text-sm text-charcoal-200 font-light leading-relaxed max-w-lg">
                          {pillar.description}
                        </p>

                        <div className="pt-4">
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              onOpenPlanModal(pillar.serviceKey);
                            }}
                            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-white hover:text-terracotta transition-colors"
                            aria-label={`Plan ${pillar.serviceKey} in Dubai`}
                          >
                            <span>Commission in Dubai</span>
                            <ArrowUpRight className="w-3.5 h-3.5 text-terracotta" />
                          </button>
                        </div>
                      </div>
                    </div>

                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* ============================================================== */}
        {/* 3. DUBAI ASSURANCE RIBBON & DIRECTORS NOTE                     */}
        {/* ============================================================== */}
        <div className="pt-8 border-t border-warm-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-6 text-warm-white">
          
          <div className="space-y-1">
            <div className="text-xs uppercase tracking-architectural font-bold text-terracotta flex items-center gap-2">
              <ShieldCheck className="w-3.5 h-3.5 text-terracotta" />
              <span>THE DUBAI TURNKEY COMMITMENT</span>
            </div>
            <p className="text-sm sm:text-base font-display font-medium text-warm-white/90 italic max-w-xl">
              "Direct in-house fabrication, international show calling, and Dubai Civil Defense safety approvals on every production."
            </p>
          </div>

          <div>
            <button
              onClick={() => onOpenPlanModal('Corporate Events')}
              className="inline-flex items-center gap-3 px-6 py-3.5 bg-terracotta hover:bg-terracotta-600 text-white font-semibold text-xs uppercase tracking-architectural transition-all duration-300 shadow-xl hover:shadow-terracotta/30 transform hover:-translate-y-0.5 active:translate-y-0"
              aria-label="Inquire with Confetti Planner Dubai Creative Directors"
            >
              <span>Work With Our Dubai Directors</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

        </div>

      </div>
    </section>
  );
}
