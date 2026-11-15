import React from 'react';

export default function CollectionIntro() {
  return (
    <section className="pt-14 sm:pt-18 pb-10 sm:pb-14 bg-warm-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 text-terracotta text-xs font-bold uppercase tracking-ultra-wide">
            <span className="w-1.5 h-1.5 bg-terracotta rotate-45 inline-block" />
            <span>THE COLLECTION</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-display font-extrabold text-charcoal tracking-tight leading-[1.12]">
            Made to serve. <span className="text-terracotta italic font-normal">Designed to delight.</span>
          </h2>

          <p className="text-base sm:text-lg text-charcoal-600 font-normal leading-relaxed pt-1">
            Whether you&apos;re planning a corporate celebration, exhibition, product launch or private event, our rental and hospitality experiences bring together presentation, interaction and practical event-day service.
          </p>
        </div>

        {/* Subtle Horizontal Divider */}
        <div className="h-[1px] w-full bg-charcoal/10 mt-10 sm:mt-12" />
      </div>
    </section>
  );
}

