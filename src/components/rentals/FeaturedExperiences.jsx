import React from 'react';
import { MessageCircle } from 'lucide-react';

export default function FeaturedExperiences() {
  const images = [
    {
      id: 'img-1',
      src: 'https://res.cloudinary.com/cqqkyt5x/image/upload/11',
      alt: 'Event Furniture & Equipment Rental Dubai'
    },
    {
      id: 'img-2',
      src: 'https://res.cloudinary.com/cqqkyt5x/image/upload/13',
      alt: 'Event Furniture & Equipment Rental Dubai'
    },
    {
      id: 'img-3',
      src: 'https://res.cloudinary.com/cqqkyt5x/image/upload/14',
      alt: 'Event Furniture & Equipment Rental Dubai'
    },
    {
      id: 'img-4',
      src: 'https://res.cloudinary.com/cqqkyt5x/image/upload/15',
      alt: 'Event Furniture & Equipment Rental Dubai'
    }
  ];

  const whatsappUrl = `https://wa.me/971501738789?text=${encodeURIComponent(
    'Hello Confetti Planner, I am interested in inquiring about your Event Furniture & Equipment Rental collection in Dubai.'
  )}`;

  return (
    <section className="pt-8 pb-16 sm:pb-20 bg-warm-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-8 sm:mb-12">
          <div>
            <div className="text-xs uppercase tracking-wider font-mono text-terracotta font-bold mb-2">
              OUR COLLECTION
            </div>
            <h3 className="text-2xl sm:text-3xl lg:text-4xl font-display font-extrabold text-charcoal tracking-tight">
              Event Furniture &amp; Equipment Rental Dubai
            </h3>
          </div>

          <div className="flex-shrink-0">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 px-7 py-4 bg-terracotta hover:bg-terracotta-600 text-white font-mono text-xs uppercase tracking-wider font-bold transition-all duration-300 shadow-md hover:shadow-xl hover:-translate-y-0.5 cursor-pointer w-full sm:w-auto"
            >
              <MessageCircle className="w-4 h-4 fill-white/20" />
              <span>Enquire via WhatsApp</span>
            </a>
          </div>
        </div>

        {/* Pictures Grid with Enquire via WhatsApp below every picture */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 items-stretch">
          {images.map((item) => (
            <div
              key={item.id}
              className="group bg-white border border-charcoal/10 overflow-hidden shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
            >
              {/* Picture Frame (no text on the picture) */}
              <div className="relative aspect-[4/3] bg-soft-cream/30 overflow-hidden">
                <img
                  src={item.src}
                  alt={item.alt}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  loading="lazy"
                />
              </div>

              {/* Action Button directly below the picture */}
              <div className="p-4 bg-white border-t border-charcoal/10">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 bg-terracotta hover:bg-terracotta-600 text-white font-mono text-xs uppercase tracking-wider font-semibold transition-all duration-300 shadow-xs hover:shadow-md cursor-pointer"
                >
                  <MessageCircle className="w-3.5 h-3.5 fill-white/20" />
                  <span>Enquire via WhatsApp</span>
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Prominent WhatsApp CTA Bar */}
        <div className="mt-10 sm:mt-12 pt-8 border-t border-charcoal/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <p className="text-xs sm:text-sm text-charcoal-600 font-mono">
            Looking for tailored furniture curation, bespoke bars, or complete event packages?
          </p>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 px-6 py-3.5 bg-terracotta hover:bg-terracotta-600 text-white font-mono text-xs uppercase tracking-wider font-bold transition-all duration-300 shadow-sm hover:shadow-md cursor-pointer flex-shrink-0"
          >
            <MessageCircle className="w-4 h-4 fill-white/20" />
            <span>Enquire via WhatsApp</span>
          </a>
        </div>

      </div>
    </section>
  );
}


