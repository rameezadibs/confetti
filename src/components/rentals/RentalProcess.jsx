import React from 'react';

export default function RentalProcess() {
  const steps = [
    {
      num: '01',
      title: 'Explore',
      desc: 'Browse food stations, carts and hospitality experiences.'
    },
    {
      num: '02',
      title: 'Select',
      desc: 'Add the items that fit your event.'
    },
    {
      num: '03',
      title: 'Share',
      desc: 'Provide your event date, location and guest requirements.'
    },
    {
      num: '04',
      title: 'Confirm',
      desc: 'Our team can review your enquiry and discuss availability, setup and quotation details.'
    }
  ];

  return (
    <section className="py-16 sm:py-22 bg-soft-cream/40 border-b border-charcoal/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Eyebrow and Headline */}
        <div className="max-w-3xl mb-12 sm:mb-16">
          <div className="text-xs uppercase tracking-wider font-mono text-terracotta font-bold mb-2">
            THE WORKFLOW
          </div>
          <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-charcoal tracking-tight">
            How Rental Enquiries Work
          </h2>
          <p className="text-sm text-charcoal-600 font-normal mt-2">
            A straightforward, quotation-based process tailored to your event requirements.
          </p>
        </div>

        {/* Clean Horizontal Progression with Terracotta Numbers and Connecting Line */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 relative">
          {/* Subtle horizontal connecting line on desktop */}
          <div className="hidden lg:block absolute top-7 left-12 right-12 h-[1px] bg-charcoal/15 z-0" />

          {steps.map((step) => (
            <div key={step.num} className="relative z-10 space-y-3 bg-white/70 lg:bg-transparent p-5 lg:p-0 border border-charcoal/10 lg:border-none">
              <div className="w-14 h-14 bg-warm-white border border-charcoal/15 flex items-center justify-center font-mono font-bold text-terracotta text-base shadow-xs">
                {step.num}
              </div>

              <h3 className="text-lg font-display font-bold text-charcoal pt-2">
                {step.title}
              </h3>

              <p className="text-xs sm:text-sm text-charcoal-600 leading-relaxed font-normal">
                {step.desc}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

