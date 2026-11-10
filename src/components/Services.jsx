import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, ArrowRight, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import { servicesData } from '../data/services';

const SERVICE_ROUTES = {
  '01': '/services/exhibition-stands-dubai',
  '02': '/services/corporate-galas-dubai',
  '03': '/services/product-launches-dubai',
  '04': '/services/corporate-conferences-dubai',
  '05': '/services/brand-activations-dubai',
};

export default function Services({ onSelectService }) {
  const flagshipService = servicesData[0];
  const gridServices = servicesData.slice(1);

  return (
    <section
      id="services"
      role="region"
      aria-label="Core Capabilities - Corporate Event Production Services in Dubai, UAE"
      className="relative pt-10 sm:pt-16 pb-16 sm:pb-24 bg-warm-white overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-14 sm:mb-20">
          <div className="lg:col-span-7 space-y-3">
            <div className="inline-flex items-center gap-2 text-terracotta text-xs font-bold uppercase tracking-ultra-wide">
              <span className="w-1.5 h-1.5 bg-terracotta rotate-45 inline-block" />
              <span>OUR EXPERTISE // UAE PRODUCTION ATELIER</span>
            </div>

            <h2 className="text-3xl sm:text-5xl lg:text-6xl font-display font-extrabold text-charcoal tracking-tight leading-[1.08]">
              Bespoke Event Styling &amp; <br />
              <span className="text-terracotta">Production Services</span>
            </h2>
          </div>

          <div className="lg:col-span-5 space-y-4">
            <p className="text-base sm:text-lg text-charcoal-500 font-normal leading-relaxed">
              We engineer physical spaces that command industry authority. Full turnkey production — from concept design to in-house joinery, structural permits, and flawless live show calling.
            </p>
            <div className="flex items-center gap-4 text-[11px] font-mono uppercase tracking-widest text-charcoal/40 pt-1 border-t border-charcoal/10">
              <span>05 Production Disciplines</span>
              <span>•</span>
              <span>UAE In-House Atelier</span>
            </div>
          </div>
        </div>

        {/* ========================================================================= */}
        {/* 1. FLAGSHIP FEATURE CARD — DISCIPLINE 01 (Exhibition Stands)              */}
        {/* ========================================================================= */}
        {flagshipService && (
          <motion.article
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6 }}
            className="mb-10 sm:mb-14 bg-white border border-charcoal/15 shadow-xl hover:border-terracotta/40 transition-all duration-500 overflow-hidden group"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
              
              {/* Image Column (7 cols) */}
              <div className="lg:col-span-7 relative bg-charcoal min-h-[340px] sm:min-h-[440px] lg:min-h-[500px] overflow-hidden">
                <img
                  src={flagshipService.image}
                  alt={flagshipService.imageAlt}
                  width="1200"
                  height="750"
                  loading="lazy"
                  className="w-full h-full object-cover object-center filter brightness-[0.94] group-hover:scale-105 transition-transform duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950/75 via-charcoal-950/20 to-transparent pointer-events-none" />

                {/* Floating Badges */}
                <div className="absolute top-4 left-4">
                  <span className="font-mono text-[11px] uppercase tracking-wider bg-charcoal-900/90 backdrop-blur-sm text-warm-white px-3 py-1 border border-warm-white/10 font-medium">
                    FLAGSHIP DISCIPLINE // {flagshipService.id}
                  </span>
                </div>

                <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center justify-between gap-3 text-white text-xs">
                  <span className="font-mono text-[11px] uppercase tracking-wider bg-terracotta text-white px-3 py-1 font-semibold shadow-sm">
                    {flagshipService.stats}
                  </span>
                  <span className="text-[11px] text-warm-white/90 flex items-center gap-1.5 bg-charcoal-900/80 backdrop-blur-sm px-3 py-1">
                    <MapPin className="w-3.5 h-3.5 text-terracotta" />
                    {flagshipService.location}
                  </span>
                </div>
              </div>

              {/* Content Column (5 cols) */}
              <div className="lg:col-span-5 p-7 sm:p-10 lg:p-12 flex flex-col justify-between bg-white border-t lg:border-t-0 lg:border-l border-charcoal/10">
                <div className="space-y-5">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className="text-sm font-mono font-bold text-terracotta tracking-widest">
                        {flagshipService.id}
                      </span>
                      <span className="h-[1px] w-8 bg-terracotta/40" />
                      <span className="text-xs uppercase tracking-wider text-charcoal-400 font-medium">
                        Atelier Focus
                      </span>
                    </div>
                    <span className="text-xs font-mono text-charcoal/30">
                      01 / 05
                    </span>
                  </div>

                  <div>
                    <h3 className="text-2xl sm:text-4xl font-display font-bold text-charcoal tracking-tight group-hover:text-terracotta transition-colors">
                      {flagshipService.title}
                    </h3>
                    <p className="mt-1.5 text-xs sm:text-sm font-medium text-terracotta italic">
                      {flagshipService.tagline}
                    </p>
                  </div>

                  <p className="text-sm sm:text-base text-charcoal-600 leading-relaxed font-normal">
                    {flagshipService.description}
                  </p>

                  {/* Deliverables Spec Grid */}
                  <div className="pt-2">
                    <span className="text-[10px] font-mono uppercase tracking-widest text-charcoal/50 block mb-2.5">
                      Key In-House Deliverables
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {flagshipService.deliverables.map((item, idx) => (
                        <div
                          key={idx}
                          className="flex items-center gap-2 text-xs font-mono text-charcoal/80 bg-soft-cream/60 px-2.5 py-1.5 border border-charcoal/5"
                        >
                          <span className="w-1.5 h-1.5 bg-terracotta rotate-45 shrink-0" />
                          <span className="truncate">{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="pt-8 mt-6 border-t border-charcoal/10 flex flex-wrap items-center gap-4">
                  <Link
                    to={SERVICE_ROUTES[flagshipService.id] || '/services'}
                    className="inline-flex items-center gap-2.5 px-6 py-3.5 bg-terracotta hover:bg-terracotta-dark text-white text-xs font-mono uppercase tracking-wider transition-all duration-200 shadow-sm"
                  >
                    <span>Explore {flagshipService.title}</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </Link>

                  <button
                    onClick={() => onSelectService(flagshipService.title)}
                    className="inline-flex items-center gap-2 px-5 py-3.5 border border-charcoal/20 hover:border-charcoal hover:bg-charcoal hover:text-white text-charcoal text-xs font-mono uppercase tracking-wider transition-all duration-200 cursor-pointer"
                    aria-label={`Inquire about ${flagshipService.title}`}
                  >
                    <span>Inquire</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

            </div>
          </motion.article>
        )}

        {/* ========================================================================= */}
        {/* 2. DUAL ARCHITECTURAL GRID — DISCIPLINES 02, 03, 04, 05                   */}
        {/* ========================================================================= */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-10">
          {gridServices.map((service, index) => {
            const route = SERVICE_ROUTES[service.id] || '/services';

            return (
              <motion.article
                key={service.id}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white border border-charcoal/15 shadow-md hover:border-terracotta/40 hover:shadow-xl transition-all duration-500 flex flex-col justify-between overflow-hidden group"
              >
                <div>
                  {/* Visual Header */}
                  <div className="relative aspect-[16/10] bg-charcoal overflow-hidden">
                    <img
                      src={service.image}
                      alt={service.imageAlt}
                      width="800"
                      height="500"
                      loading="lazy"
                      className="w-full h-full object-cover object-center filter brightness-[0.93] group-hover:scale-105 transition-transform duration-700 ease-out"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950/75 via-transparent to-transparent pointer-events-none" />

                    {/* Top Badge */}
                    <div className="absolute top-4 left-4">
                      <span className="font-mono text-[10px] uppercase tracking-wider bg-charcoal-900/90 text-white px-2.5 py-1 border border-white/10 font-medium">
                        DISCIPLINE // {service.id}
                      </span>
                    </div>

                    {/* Bottom Info Bar on Image */}
                    <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-white text-xs">
                      <span className="font-mono text-[10px] uppercase tracking-wider bg-terracotta text-white px-2.5 py-0.5 font-semibold">
                        {service.stats}
                      </span>
                      <span className="text-[10px] text-warm-white/90 flex items-center gap-1 bg-charcoal-900/70 backdrop-blur-sm px-2.5 py-0.5">
                        <MapPin className="w-3 h-3 text-terracotta" />
                        {service.location}
                      </span>
                    </div>
                  </div>

                  {/* Body Content */}
                  <div className="p-6 sm:p-8 space-y-4">
                    <div className="flex items-center gap-3">
                      <span className="text-xs font-mono font-bold text-terracotta tracking-widest">
                        {service.id}
                      </span>
                      <span className="h-[1px] w-6 bg-terracotta/40" />
                      <span className="text-[11px] uppercase tracking-wider text-charcoal-400 font-medium truncate">
                        Turnkey Atelier
                      </span>
                    </div>

                    <div>
                      <h3 className="text-xl sm:text-2xl font-display font-bold text-charcoal tracking-tight group-hover:text-terracotta transition-colors">
                        {service.title}
                      </h3>
                      <p className="mt-1 text-xs font-medium text-terracotta italic">
                        {service.tagline}
                      </p>
                    </div>

                    <p className="text-xs sm:text-sm text-charcoal-600 leading-relaxed font-normal">
                      {service.description}
                    </p>

                    {/* Deliverables Tags */}
                    <div className="pt-2">
                      <div className="flex flex-wrap gap-1.5">
                        {service.deliverables.map((item, idx) => (
                          <span
                            key={idx}
                            className="text-[10px] font-mono px-2.5 py-1 bg-soft-cream/70 border border-charcoal/10 text-charcoal-700"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Card Action Footer */}
                <div className="p-6 sm:p-8 pt-0 mt-4 border-t border-charcoal/5 flex items-center justify-between gap-3">
                  <Link
                    to={route}
                    className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-charcoal group-hover:text-terracotta font-bold transition-colors py-2"
                  >
                    <span>Explore {service.title}</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </Link>

                  <button
                    onClick={() => onSelectService(service.title)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-charcoal hover:bg-terracotta text-white text-[10px] font-mono uppercase tracking-wider transition-colors cursor-pointer"
                    aria-label={`Inquire about ${service.title}`}
                  >
                    <span>Inquire</span>
                    <ArrowUpRight className="w-3 h-3" />
                  </button>
                </div>
              </motion.article>
            );
          })}
        </div>

      </div>
    </section>
  );
}
