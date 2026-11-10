import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Check, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import { servicesData } from '../../data/services';

const SERVICE_LINKS = {
  '01': { path: '/services/exhibition-stands-dubai', label: 'Explore Exhibition Stands' },
  '02': { path: '/services/corporate-galas-dubai', label: 'Explore Corporate Galas' },
  '03': { path: '/services/product-launches-dubai', label: 'Explore Product Launches' },
  '04': { path: '/services/corporate-conferences-dubai', label: 'Explore Conferences' },
  '05': { path: '/services/brand-activations-dubai', label: 'Explore Brand Activations' },
};

export default function ServicesDirectory({ onOpenPlanModal }) {
  return (
    <section id="services-index" className="py-20 sm:py-28 bg-warm-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-16 sm:mb-20">
          <div className="inline-flex items-center gap-2 text-terracotta text-xs font-bold uppercase tracking-ultra-wide mb-3">
            <span className="w-1.5 h-1.5 bg-terracotta rotate-45 inline-block" />
            <span>DISCIPLINES &amp; SPECIALIZATIONS</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-display font-extrabold text-charcoal tracking-tight">
            Our Five Core <br />
            <span className="text-terracotta">Production Pillars</span>
          </h2>
          <p className="text-base sm:text-lg text-charcoal-500 font-normal mt-4 leading-relaxed">
            Every service is backed by our direct UAE workshop, certified structural engineers, and dedicated show directors. Select a discipline below to explore our detailed capabilities.
          </p>
        </div>

        {/* 5 Clean Service Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {servicesData.map((service, index) => {
            const linkData = SERVICE_LINKS[service.id] || { path: '/services', label: 'Explore Service' };
            const isFeatured = index === 0;

            return (
              <motion.article
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`bg-white border border-charcoal/10 flex flex-col justify-between overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 group ${
                  isFeatured ? 'md:col-span-2 lg:col-span-1' : ''
                }`}
              >
                <div>
                  {/* Image Banner */}
                  <div className="relative aspect-[16/10] overflow-hidden bg-charcoal">
                    <img
                      src={service.image}
                      alt={service.imageAlt}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950/70 via-transparent to-transparent" />
                    
                    <div className="absolute top-3 left-3 bg-charcoal-900/90 text-white font-mono text-xs px-2.5 py-1">
                      {service.id}
                    </div>

                    <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-white text-[11px]">
                      <span className="font-mono text-warm-white/90">
                        {service.stats}
                      </span>
                      <span className="flex items-center gap-1 text-terracotta font-medium">
                        <MapPin className="w-3 h-3" />
                        {service.location}
                      </span>
                    </div>
                  </div>

                  {/* Body Content */}
                  <div className="p-6 sm:p-7 space-y-4">
                    <h3 className="text-xl sm:text-2xl font-display font-bold text-charcoal group-hover:text-terracotta transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-charcoal-600 font-normal leading-relaxed">
                      {service.description}
                    </p>

                    {/* Key Deliverables */}
                    <div className="space-y-1.5 pt-2 border-t border-charcoal/10">
                      {service.deliverables.slice(0, 3).map((item, dIdx) => (
                        <div key={dIdx} className="flex items-center gap-2 text-xs text-charcoal-500">
                          <Check className="w-3.5 h-3.5 text-terracotta shrink-0" />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Card Footer Actions */}
                <div className="p-6 pt-0 sm:p-7 sm:pt-0 flex items-center justify-between gap-3 border-t border-charcoal/5 mt-4">
                  <Link
                    to={linkData.path}
                    className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-charcoal hover:text-terracotta transition-colors py-2"
                  >
                    <span>Details</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>

                  <button
                    onClick={() => onOpenPlanModal(service.title)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-soft-cream hover:bg-terracotta hover:text-white border border-charcoal/10 text-[11px] font-semibold uppercase tracking-wider text-charcoal transition-colors"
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
