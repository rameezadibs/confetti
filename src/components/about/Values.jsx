import React, { useState } from 'react';

const BELIEFS = [
  {
    number: '01',
    title: 'Ideas With Purpose',
    discipline: 'STRATEGIC EVENT ARCHITECTURE',
    description: 'We believe corporate event creativity must deliver tangible business impact. Every concept, stage elevation, and attendee touchpoint is strategically engineered to support executive objectives, audience engagement, and brand authority across the UAE.',
    seoKeywords: 'Corporate Event Strategy Dubai • ROI-Driven Design • Stakeholder Alignment',
  },
  {
    number: '02',
    title: 'Details Matter',
    discipline: 'SPATIAL PRECISION & ERGONOMICS',
    description: 'From 3D CAD pavilion schematics to seamless VIP guest flow, lighting temperature, and acoustic calibration, the smallest architectural details create the most lasting corporate impression across prestigious UAE venues.',
    seoKeywords: 'Spatial Exhibition Design • Architectural Floor Flow • Acoustic Engineering',
  },
  {
    number: '03',
    title: 'Collaboration Creates Better Work',
    discipline: 'UNIFIED UAE STAKEHOLDER ALIGNMENT',
    description: 'The strongest experiences arise from close alignment between client leadership, spatial architects, master carpenters, AV engineers, and venue operations teams across the UAE.',
    seoKeywords: 'Turnkey Contractor Alignment • Certified Fabrication • Multi-Disciplinary Production',
  },
  {
    number: '04',
    title: 'Execution Defines The Experience',
    discipline: 'OPERATIONAL RIGOR & SAFETY EXCELLENCE',
    description: 'A great concept only succeeds when delivered with millimetric joinery precision, Dubai Civil Defense safety compliance, and live technical showcalling discipline with zero margin for error.',
    seoKeywords: 'Civil Defense Certified Handover • 24/7 Technical Rigging • Live Showcalling Mastery',
  },
];

export default function Values() {
  const [activeHoverIndex, setActiveHoverIndex] = useState(0);

  const valuesJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "name": "Confetti Planner Core Production Philosophies & Standards",
    "description": "Four foundational pillars guiding corporate event management, bespoke exhibition stand builds, and experiential brand production across Dubai, Abu Dhabi, and the UAE.",
    "numberOfItems": BELIEFS.length,
    "itemListElement": BELIEFS.map((belief, idx) => ({
      "@type": "ListItem",
      "position": idx + 1,
      "name": `${belief.title} - ${belief.discipline}`,
      "description": belief.description
    }))
  };

  return (
    <section 
      itemScope 
      itemType="https://schema.org/ItemList"
      className="relative pt-6 sm:pt-8 lg:pt-10 pb-6 sm:pb-8 lg:pb-10 bg-warm-white text-charcoal border-b border-charcoal/10 overflow-hidden"
    >
      {/* Inject Structured Data for Google Rich Snippets */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(valuesJsonLd) }}
      />
      <meta itemProp="name" content="Confetti Planner Core Production Philosophies & Standards" />
      <meta itemProp="description" content="Four foundational pillars guiding corporate event management, bespoke exhibition stand builds, and experiential brand production across Dubai, Abu Dhabi, and the UAE." />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* SEO-Structured Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-14">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 mb-3">
              <span className="w-1.5 h-1.5 bg-terracotta rotate-45" />
              <span className="text-xs uppercase tracking-ultra-wide font-semibold text-terracotta">
                WHAT WE BELIEVE // PRODUCTION PHILOSOPHIES
              </span>
            </div>
            
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-display tracking-tight text-charcoal">
              What guides everything we create.
            </h2>

            <p className="mt-3 text-sm sm:text-base text-charcoal/70 leading-relaxed font-normal">
              Four non-negotiable operational principles that ensure structural safety, artistic distinction, and measurable event ROI across Dubai and the UAE.
            </p>
          </div>

          <div className="text-xs uppercase font-mono tracking-ultra-wide text-charcoal/50 max-w-xs text-left md:text-right border-l-2 md:border-l-0 md:border-r-2 border-terracotta/40 pl-3 md:pl-0 md:pr-3">
            <span>CERTIFIED UAE EVENT ENGINEERING & SPATIAL INTEGRITY</span>
          </div>
        </div>

        {/* Large Editorial Rows (Not Cards!) with Microdata & Hover Previews */}
        <div className="border-t border-charcoal/15">
          {BELIEFS.map((belief, idx) => {
            const isHovered = activeHoverIndex === idx;

            return (
              <article
                key={belief.number}
                itemProp="itemListElement"
                itemScope
                itemType="https://schema.org/ListItem"
                onMouseEnter={() => setActiveHoverIndex(idx)}
                className="group relative border-b border-charcoal/15 transition-all duration-300 hover:bg-soft-cream/40"
              >
                <meta itemProp="position" content={String(idx + 1)} />

                {/* Extending Terracotta Line Accent */}
                <div
                  className={`absolute top-0 left-0 h-[2px] bg-terracotta transition-all duration-500 ease-out ${
                    isHovered ? 'w-full' : 'w-0'
                  }`}
                />

                <div className="py-8 sm:py-10 lg:py-12 grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-8 items-center">
                  
                  {/* Column 1: Oversized Numeral */}
                  <div className="md:col-span-2 flex items-baseline gap-3">
                    <span className="text-3xl sm:text-4xl lg:text-5xl font-display font-light text-charcoal/40 group-hover:text-terracotta transition-colors duration-300 font-mono">
                      {belief.number}
                    </span>
                    <span className="text-[10px] font-mono uppercase tracking-ultra-wide text-charcoal/40 hidden lg:inline">
                      / 04
                    </span>
                  </div>

                  {/* Column 2: Value Title & Discipline Tag */}
                  <div className="md:col-span-4">
                    <h3 
                      itemProp="name"
                      className="text-2xl sm:text-3xl lg:text-3xl font-bold font-display text-charcoal tracking-tight group-hover:translate-x-1.5 transition-transform duration-300"
                    >
                      {belief.title}
                    </h3>
                    <span className="text-[10px] uppercase font-mono tracking-ultra-wide text-terracotta font-medium mt-1 block">
                      {belief.discipline}
                    </span>
                  </div>

                  {/* Column 3: Keyword-Rich Explanation & Meta Subtext */}
                  <div className="md:col-span-6 space-y-2">
                    <p 
                      itemProp="description"
                      className="text-sm sm:text-base text-charcoal/80 leading-relaxed font-normal group-hover:text-charcoal transition-colors"
                    >
                      {belief.description}
                    </p>
                    <div className="text-[10px] font-mono uppercase tracking-wider text-charcoal/45 group-hover:text-charcoal/65 transition-colors">
                      {belief.seoKeywords}
                    </div>
                  </div>

                </div>
              </article>
            );
          })}
        </div>

      </div>
    </section>
  );
}
