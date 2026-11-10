import React from 'react';

export default function ContactCoverage() {
  const locations = [
    { name: 'DUBAI', note: 'Primary Studio & Operations' },
    { name: 'ABU DHABI', note: 'Venues & Capital Activations' },
    { name: 'SHARJAH', note: 'Cultural & Exhibition Spaces' },
    { name: 'ACROSS THE UAE', note: 'Northern Emirates & GCC Reach' }
  ];

  return (
    <section 
      className="bg-charcoal text-warm-white py-16 sm:py-20 border-y border-charcoal-700" 
      aria-labelledby="coverage-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <span className="text-[10px] font-mono tracking-widest text-terracotta uppercase block mb-3">
            WHERE WE WORK
          </span>
          <h2 
            id="coverage-heading"
            className="text-2xl sm:text-3xl lg:text-4xl font-serif font-light text-white tracking-tight"
          >
            Based in Dubai. Working across the UAE.
          </h2>
          <p className="mt-4 text-sm sm:text-base text-charcoal-300 leading-relaxed font-light">
            From exhibition halls and conference venues to hotels, retail destinations and purpose-built event spaces, Confetti Planner supports event production across the Emirates.
          </p>
        </div>

        {/* Typographic Location Strip */}
        <div className="mt-12 pt-8 border-t border-warm-white/10 grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {locations.map((loc, idx) => (
            <div key={idx} className="relative group">
              <div className="flex items-center gap-2 mb-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-terracotta"></span>
                <span className="text-xs sm:text-sm font-mono font-bold tracking-widest text-white uppercase">
                  {loc.name}
                </span>
              </div>
              <p className="text-xs text-charcoal-300 font-light pl-3.5">
                {loc.note}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
