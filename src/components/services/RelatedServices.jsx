import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

const allServices = {
  exhibitions: {
    title: 'Exhibition Stands & Custom Pavilions',
    slug: '/services/exhibition-stands-dubai',
    tagline: 'Custom double-deck pavilions & bespoke trade stands in Dubai',
    image: '/images/exhibition_stand.jpg',
    anchorText: 'Explore custom exhibition stand builders in Dubai',
  },
  galas: {
    title: 'Corporate Galas & Awards Evenings',
    slug: '/services/corporate-galas-dubai',
    tagline: 'Theatrical black-tie celebrations & VIP awards evenings across the UAE',
    image: '/images/corporate_gala.jpg',
    anchorText: 'Discover corporate gala event production in Dubai',
  },
  launches: {
    title: 'Product Launch Events',
    slug: '/services/product-launches-dubai',
    tagline: 'Cinematic unveilings, automotive reveals & keynote staging in Dubai',
    image: '/images/product_launch.jpg',
    anchorText: 'View product launch event management in Dubai',
  },
  conferences: {
    title: 'Corporate Conferences & Summits',
    slug: '/services/corporate-conferences-dubai',
    tagline: 'Broadcast-grade LED stages, simultaneous translation & multi-track forums',
    image: '/images/corporate_conference.jpg',
    anchorText: 'Learn about corporate conference production in Dubai',
  },
  activations: {
    title: 'Brand Activations & Pop-Ups',
    slug: '/services/brand-activations-dubai',
    tagline: 'Experiential marketing, interactive pop-ups & sensory pavilions in Dubai',
    image: '/images/brand_activation.jpg',
    anchorText: 'Explore experiential brand activation agency in Dubai',
  },
};

export default function RelatedServices({ currentService, serviceKeys, className = '' }) {
  const servicesToShow = serviceKeys.map((key) => allServices[key]).filter(Boolean);

  return (
    <section className={`pt-8 sm:pt-10 lg:pt-12 pb-8 sm:pb-10 lg:pb-12 bg-soft-cream/30 border-t border-charcoal/10 overflow-hidden ${className}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 sm:mb-14 pb-6 border-b border-charcoal/15 gap-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="w-2 h-2 bg-terracotta rotate-45 inline-block" />
              <span className="text-xs uppercase tracking-ultra-wide font-mono font-bold text-terracotta">
                COMPLEMENTARY EXPERTISE
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-display font-extrabold text-charcoal tracking-tight">
              Related Event Services in Dubai
            </h2>
          </div>
          <Link
            to="/services"
            className="text-xs uppercase font-mono font-bold text-terracotta hover:text-charcoal transition-colors inline-flex items-center gap-1.5"
          >
            <span>All Confetti Services</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className={`grid grid-cols-1 ${servicesToShow.length === 2 ? 'md:grid-cols-2' : 'md:grid-cols-3'} gap-6 sm:gap-8`}>
          {servicesToShow.map((service) => (
            <Link
              key={service.slug}
              to={service.slug}
              className="group block bg-white border border-charcoal/10 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 hover:border-terracotta"
            >
              <div className="relative h-48 sm:h-52 overflow-hidden bg-charcoal">
                <img
                  src={service.image}
                  alt={service.anchorText}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  loading="lazy"
                  width="400"
                  height="220"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/70 via-transparent to-transparent pointer-events-none" />
                <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-white text-xs font-mono">
                  <span>DUBAI EVENT PRODUCTION</span>
                  <div className="w-6 h-6 rounded-none bg-terracotta flex items-center justify-center text-white transition-transform group-hover:translate-x-1">
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </div>
                </div>
              </div>

              <div className="p-6">
                <h3 className="font-display text-lg sm:text-xl font-bold text-charcoal group-hover:text-terracotta transition-colors leading-snug">
                  {service.title}
                </h3>
                <p className="mt-2 text-xs sm:text-sm text-charcoal-500 font-normal leading-relaxed line-clamp-2">
                  {service.tagline}
                </p>
                <div className="mt-4 pt-3 border-t border-charcoal/5 text-xs font-mono font-semibold text-terracotta flex items-center gap-1">
                  <span>{service.anchorText}</span>
                  <span className="transition-transform group-hover:translate-x-1">→</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
