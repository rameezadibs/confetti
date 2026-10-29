import React from 'react';
import { corporateClients } from '../data/clients';

export default function Clients() {
  return (
    <section className="py-20 sm:py-28 bg-warm-white border-b border-charcoal/10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 text-terracotta text-xs font-bold uppercase tracking-ultra-wide mb-2">
            <span className="w-1.5 h-1.5 bg-terracotta rotate-45 inline-block" />
            <span>COLLABORATIONS</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-charcoal tracking-tight">
            Trusted to Bring Brands to Life
          </h2>
          <p className="text-xs sm:text-sm text-charcoal-400 mt-2">
            Partnering with visionary enterprises, government entities, and global leaders across the UAE.
          </p>
        </div>

        {/* Clean Corporate Grid: Monochrome by default, subtle Terracotta on hover */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-6">
          {corporateClients.map((client) => (
            <div
              key={client.name}
              className="group p-6 bg-soft-cream/30 border border-charcoal/10 hover:border-terracotta/40 hover:bg-warm-white transition-all duration-300 flex flex-col items-center justify-center text-center h-28"
            >
              {/* Minimalist Corporate Monogram Emblem */}
              <div className="font-display font-black text-xl tracking-tighter text-charcoal-400 group-hover:text-terracotta transition-colors duration-300">
                {client.mark}
              </div>

              {/* Full Brand Name */}
              <div className="text-xs font-semibold text-charcoal-600 group-hover:text-charcoal transition-colors duration-300 mt-1">
                {client.name}
              </div>

              {/* Sector Tag */}
              <div className="text-[10px] text-charcoal-400 font-medium tracking-wide">
                {client.sector}
              </div>
            </div>
          ))}
        </div>

        {/* Discreet Notice */}
        <div className="mt-8 text-center text-[11px] text-charcoal-400">
          Client relationships include direct agency commissions and principal production contracts under mutual non-disclosure.
        </div>

      </div>
    </section>
  );
}
