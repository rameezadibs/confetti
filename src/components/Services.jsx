import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Check, MapPin, Building2, ShieldCheck } from 'lucide-react';
import { servicesData } from '../data/services';
import { ConfettiFragments } from './GeometricDecoration';

export default function Services({ onSelectService }) {
  const [activeService, setActiveService] = useState(0);

  return (
    <section
      id="services"
      role="region"
      aria-label="Core Capabilities - Corporate Event Production Services in Dubai, UAE"
      itemScope
      itemType="https://schema.org/ItemList"
      className="relative pt-10 sm:pt-14 pb-10 sm:pb-14 bg-warm-white overflow-hidden"
    >
      {/* Hidden Structured Data for Dubai Services Indexing */}
      <meta itemProp="name" content="Confetti Planner Dubai Corporate Event Services" />
      <meta itemProp="description" content="Turnkey corporate event management in Dubai, including custom exhibition stands, corporate galas, product launches, conferences, and brand activations." />
      <meta itemProp="numberOfItems" content="5" />

      <ConfettiFragments count={5} theme="terracotta" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* ============================================================== */}
        {/* 1. SEO-OPTIMIZED SECTION HEADER (DUBAI FOCUSED)                */}
        {/* ============================================================== */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-14 sm:mb-18">
          <div className="lg:col-span-7">
            {/* Eyebrow */}
            <div className="flex items-center gap-3 text-terracotta text-xs font-bold uppercase tracking-ultra-wide mb-3">
              <span className="w-2 h-2 bg-terracotta rotate-45 inline-block" />
              <span>CORE CAPABILITIES // DUBAI PRODUCTION ATELIER</span>
            </div>

            {/* Semantic H2 with Dubai Keyword Signals */}
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-display font-extrabold text-charcoal tracking-tight">
              <span className="sr-only">
                Corporate Event Management & Production Services in Dubai, UAE — 
              </span>
              What We Create
            </h2>
          </div>

          <div className="lg:col-span-5">
            <p className="text-base sm:text-lg text-charcoal-500 font-normal leading-relaxed">
              From bespoke double-deck pavilions to luxury galas and immersive brand activations across Dubai and the UAE, we engineer physical spaces that command industry authority.
            </p>
          </div>
        </div>

        {/* ============================================================== */}
        {/* 2. INTERACTIVE EDITORIAL HORIZONTAL ROWS (SCHEMA INDEXED)      */}
        {/* ============================================================== */}
        <div className="border-t border-charcoal/15">
          {servicesData.map((service, index) => {
            const isActive = activeService === index;

            return (
              <motion.article
                key={service.id}
                role="article"
                aria-label={service.seoName}
                itemScope
                itemType="https://schema.org/Service"
                itemProp="itemListElement"
                onMouseEnter={() => setActiveService(index)}
                className={`group relative border-b border-charcoal/15 transition-colors duration-500 ${
                  isActive ? 'bg-soft-cream/40' : 'hover:bg-soft-cream/20'
                }`}
              >
                {/* Microdata Metadata */}
                <meta itemProp="name" content={service.seoName} />
                <meta itemProp="description" content={service.description} />
                <meta itemProp="provider" content="Confetti Planner" />
                <meta itemProp="areaServed" content="Dubai, Abu Dhabi, United Arab Emirates" />

                <div className="py-8 sm:py-10 px-2 sm:px-6 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                  
                  {/* Left: Oversized Number & Title */}
                  <div className="flex items-baseline gap-6 sm:gap-10 lg:w-5/12">
                    <span className={`font-display text-2xl sm:text-4xl font-light tracking-tighter transition-colors duration-300 ${
                      isActive ? 'text-terracotta font-semibold' : 'text-charcoal-300 group-hover:text-terracotta'
                    }`}>
                      {service.id}
                    </span>
                    <div>
                      <h3 className="text-2xl sm:text-3xl lg:text-4xl font-display font-bold text-charcoal group-hover:text-terracotta transition-colors duration-300">
                        {service.title}
                      </h3>
                      <p className="text-xs uppercase tracking-wider text-charcoal-400 mt-1 font-medium hidden sm:block">
                        {service.tagline}
                      </p>
                    </div>
                  </div>

                  {/* Middle: Description & Deliverables */}
                  <div className="lg:w-4/12 space-y-3">
                    <p className="text-sm text-charcoal-600 leading-relaxed font-normal">
                      {service.description}
                    </p>

                    {/* Deliverables tags */}
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {service.deliverables.map((item, dIdx) => (
                        <span
                          key={dIdx}
                          className="inline-flex items-center text-[10px] uppercase tracking-wider px-2 py-0.5 bg-warm-white border border-charcoal/10 text-charcoal-600 font-medium"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Right: CTA & Dubai Location Pill */}
                  <div className="lg:w-3/12 flex items-center justify-between lg:justify-end gap-6">
                    <div className="text-right hidden sm:block">
                      <span className="text-[10px] text-terracotta uppercase font-bold tracking-wider block">
                        {service.stats}
                      </span>
                      <span className="text-xs text-charcoal-500 font-medium flex items-center gap-1 justify-end mt-0.5">
                        <MapPin className="w-3.5 h-3.5 text-terracotta" />
                        {service.location}
                      </span>
                    </div>

                    <button
                      onClick={() => onSelectService(service.title)}
                      className={`w-11 h-11 flex items-center justify-center border transition-all duration-300 ${
                        isActive
                          ? 'bg-terracotta border-terracotta text-white shadow-md rotate-45'
                          : 'border-charcoal/20 text-charcoal hover:border-terracotta hover:text-terracotta'
                      }`}
                      aria-label={`Inquire about ${service.seoName}`}
                    >
                      <ArrowUpRight className="w-5 h-5 transition-transform duration-300" />
                    </button>
                  </div>

                </div>

                {/* Desktop Image Preview Card on Active Item with Core Web Vitals Optimization */}
                <AnimatePresence>
                  {isActive && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.4 }}
                      className="px-2 sm:px-6 pb-8 pt-2"
                    >
                      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center p-4 bg-white border border-charcoal/10 shadow-lg">
                        
                        {/* Image Preview with Explicit Dimensions & Dubai Alt Tag */}
                        <div className="lg:col-span-8 h-64 sm:h-80 overflow-hidden relative bg-charcoal">
                          <img
                            src={service.image}
                            alt={service.imageAlt}
                            width="1200"
                            height="675"
                            loading="lazy"
                            className="w-full h-full object-cover"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950/70 to-transparent pointer-events-none" />
                          <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-white">
                            <span className="text-xs font-bold uppercase tracking-widest bg-terracotta px-3 py-1 flex items-center gap-1.5">
                              <Building2 className="w-3.5 h-3.5 inline" />
                              Dubai Production Benchmark
                            </span>
                            <span className="text-xs font-medium tracking-wide">
                              Confetti Planner • Dubai, UAE
                            </span>
                          </div>
                        </div>

                        {/* Narrative & Turnkey Scope */}
                        <div className="lg:col-span-4 space-y-4 pr-2">
                          <div className="text-[11px] uppercase tracking-ultra-wide text-terracotta font-bold flex items-center gap-1.5">
                            <ShieldCheck className="w-3.5 h-3.5 text-terracotta" />
                            <span>DUBAI TURNKEY SCOPE</span>
                          </div>
                          
                          <h4 className="text-xl font-display font-bold text-charcoal">
                            Engineered for High-Stakes UAE Visibility
                          </h4>
                          
                          <p className="text-xs text-charcoal-500 leading-relaxed">
                            Confetti Planner handles end-to-end management including 3D spatial concepts, safety and structural permits, in-house fabrication, and live event show calling.
                          </p>

                          <button
                            onClick={() => onSelectService(service.title)}
                            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-terracotta hover:text-terracotta-700 transition-colors pt-1"
                            aria-label={`Request Brief for ${service.seoName}`}
                          >
                            <span>Request Dubai Service Brief</span>
                            <span>→</span>
                          </button>
                        </div>

                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

              </motion.article>
            );
          })}
        </div>

      </div>
    </section>
  );
}
