import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function OccasionsShowcase() {
  const occasions = [
    {
      title: 'Corporate Events & Galas',
      desc: 'Sophisticated hospitality stations, welcome drink displays, and branded evening snacks.',
      link: '/services/corporate-galas-dubai'
    },
    {
      title: 'Exhibitions & Trade Shows',
      desc: 'High-footfall booth hospitality, live espresso carts, and traffic-driving treat stations.',
      link: '/services/exhibition-stands-dubai'
    },
    {
      title: 'Brand Activations & Pop-Ups',
      desc: 'Photogenic customized carts, experiential giveaways, and interactive guest moments.',
      link: '/services/brand-activations-dubai'
    },
    {
      title: 'Product Launches & Unveils',
      desc: 'Curated culinary pairings, sleek monochromatic stations, and VIP cocktail hour grazing.',
      link: '/services/product-launches-dubai'
    },
    {
      title: 'Private Celebrations',
      desc: 'Garden parties, milestone birthdays, and bespoke family gatherings with playful food carts.',
      link: '/contact'
    },
    {
      title: 'Community Events & Summits',
      desc: 'Rapid-serve multi-station deployments engineered for seamless crowd management.',
      link: '/services/corporate-conferences-dubai'
    }
  ];

  return (
    <section className="py-16 sm:py-22 bg-warm-white border-b border-charcoal/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="max-w-3xl mb-12 sm:mb-16 space-y-3">
          <div className="text-xs uppercase tracking-wider font-mono text-terracotta font-bold">
            EXPERIENTIAL FIT
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-extrabold text-charcoal tracking-tight">
            A Little Something for Every Occasion.
          </h2>
          <p className="text-sm sm:text-base text-charcoal-600 font-normal leading-relaxed">
            Engineered to seamlessly complement diverse event scopes across Dubai, Abu Dhabi and the Northern Emirates.
          </p>
        </div>

        {/* Elegant 2-Column List with Thin Dividers */}
        <div className="border-t border-charcoal/10 divide-y divide-charcoal/10">
          {occasions.map((occ) => (
            <Link
              key={occ.title}
              to={occ.link}
              className="group py-6 sm:py-8 grid grid-cols-1 md:grid-cols-12 gap-4 items-center hover:bg-soft-cream/30 px-2 sm:px-4 transition-colors"
            >
              <div className="md:col-span-5 flex items-center justify-between">
                <h3 className="text-xl sm:text-2xl font-display font-bold text-charcoal group-hover:text-terracotta transition-colors">
                  {occ.title}
                </h3>
              </div>

              <div className="md:col-span-6">
                <p className="text-xs sm:text-sm text-charcoal-600 font-normal leading-relaxed">
                  {occ.desc}
                </p>
              </div>

              <div className="md:col-span-1 flex justify-end">
                <span className="w-8 h-8 rounded-none border border-charcoal/20 flex items-center justify-center text-charcoal group-hover:border-terracotta group-hover:bg-terracotta group-hover:text-white transition-all">
                  <ArrowUpRight className="w-4 h-4" />
                </span>
              </div>
            </Link>
          ))}
        </div>

      </div>
    </section>
  );
}

