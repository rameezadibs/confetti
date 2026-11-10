import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

export default function ServicesNav() {
  const serviceLinks = [
    { num: '01', title: 'Exhibition Stands', slug: '/services/exhibition-stands-dubai' },
    { num: '02', title: 'Corporate Galas', slug: '/services/corporate-galas-dubai' },
    { num: '03', title: 'Product Launches', slug: '/services/product-launches-dubai' },
    { num: '04', title: 'Corporate Conferences', slug: '/services/corporate-conferences-dubai' },
    { num: '05', title: 'Brand Activations', slug: '/services/brand-activations-dubai' },
  ];

  return (
    <nav
      id="services-index"
      aria-label="Services Index Navigation"
      className="sticky top-[60px] sm:top-[68px] z-30 bg-warm-white/95 backdrop-blur-md border-y border-charcoal/15 shadow-xs"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Desktop Horizontally Scrollable & Sticky Index */}
        <div className="flex items-center justify-between overflow-x-auto no-scrollbar py-3.5 gap-6 sm:gap-8">
          <div className="flex-shrink-0 text-[10px] font-mono uppercase tracking-ultra-wide text-charcoal-400 font-bold hidden lg:flex items-center gap-2">
            <span className="w-1.5 h-1.5 bg-terracotta rotate-45" />
            <span>DISCIPLINE INDEX:</span>
          </div>

          <div className="flex items-center gap-6 sm:gap-8 flex-nowrap min-w-max">
            {serviceLinks.map((service) => (
              <Link
                key={service.slug}
                to={service.slug}
                className="group flex items-baseline gap-2 text-xs font-mono font-medium text-charcoal-700 hover:text-terracotta transition-colors py-1"
              >
                <span className="text-[11px] text-terracotta font-semibold">
                  {service.num}
                </span>
                <span className="font-display font-semibold tracking-tight group-hover:underline decoration-terracotta underline-offset-4">
                  {service.title}
                </span>
                <ArrowUpRight className="w-3 h-3 text-charcoal-300 group-hover:text-terracotta transition-transform group-hover:translate-x-0.5" />
              </Link>
            ))}
          </div>

          <div className="flex-shrink-0 text-right hidden xl:block">
            <span className="text-[10px] font-mono uppercase text-terracotta font-semibold">
              DUBAI • UAE
            </span>
          </div>
        </div>
      </div>
    </nav>
  );
}
