import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, ShieldCheck, Award, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ConfettiFragments } from '../GeometricDecoration';

export default function AboutHero() {
  const jsonLdData = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    "name": "About Confetti Planner | Corporate Event Management & Experiential Production Dubai",
    "description": "Learn about Confetti Planner, the leading corporate event production and exhibition stand building company in Dubai, UAE. We deliver bespoke exhibition stands, luxury galas, summits, and brand activations.",
    "url": "https://confettiplanner.ae/about",
    "mainEntity": {
      "@type": "ProfessionalService",
      "name": "Confetti Planner",
      "legalName": "Confetti Planner Events & Exhibition LLC",
      "url": "https://confettiplanner.ae",
      "logo": "https://confettiplanner.ae/logo.png",
      "image": "https://confettiplanner.ae/images/hero_activation.jpg",
      "telephone": "+971-4-000-0000",
      "email": "hello@confettiplanner.ae",
      "priceRange": "$$$$",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "Dubai, United Arab Emirates",
        "addressLocality": "Dubai",
        "addressRegion": "Dubai",
        "addressCountry": "AE"
      },
      "areaServed": [
        "Dubai",
        "Abu Dhabi",
        "Sharjah",
        "United Arab Emirates",
        "GCC"
      ],
      "knowsAbout": [
        "Corporate Event Management Dubai",
        "Exhibition Stand Builders Dubai",
        "Corporate Gala Dinner Production",
        "Product Launch Event Organizers",
        "Experiential Brand Activations",
        "Conference Staging & Audio Visual UAE"
      ]
    }
  };

  return (
    <header 
      itemScope 
      itemType="https://schema.org/AboutPage"
      className="relative pt-28 sm:pt-32 lg:pt-36 pb-8 sm:pb-10 bg-warm-white text-charcoal overflow-hidden bg-grid-pattern flex flex-col justify-between"
    >
      {/* Inject Structured Data for Google Top Ranking & Rich Results */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdData) }}
      />

      {/* Restrained decorative confetti fragments */}
      <ConfettiFragments count={5} theme="terracotta" className="opacity-60" />

      {/* Subtle architectural vertical line guides */}
      <div className="absolute left-8 lg:left-16 top-0 bottom-0 w-[1px] bg-charcoal/5 pointer-events-none hidden md:block" />
      <div className="absolute right-8 lg:right-16 top-0 bottom-0 w-[1px] bg-charcoal/5 pointer-events-none hidden md:block" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10 flex-grow flex flex-col justify-between">
        
        {/* SEO Breadcrumb Navigation (Rich Google Search Result Snippet) */}
        <nav 
          aria-label="Breadcrumb"
          itemScope 
          itemType="https://schema.org/BreadcrumbList"
          className="mb-6 pt-2"
        >
          <ol className="flex items-center gap-2 text-xs font-mono tracking-wide uppercase text-charcoal/60">
            <li itemProp="itemListElement" itemScope itemType="https://schema.org/ListItem">
              <Link to="/" itemProp="item" className="hover:text-terracotta transition-colors">
                <span itemProp="name">Home</span>
              </Link>
              <meta itemProp="position" content="1" />
            </li>
            <ChevronRight className="w-3 h-3 text-terracotta/70 flex-shrink-0" />
            <li itemProp="itemListElement" itemScope itemType="https://schema.org/ListItem">
              <span itemProp="name" className="text-terracotta font-semibold">About Studio</span>
              <meta itemProp="item" content="https://confettiplanner.ae/about" />
              <meta itemProp="position" content="2" />
            </li>
          </ol>
        </nav>

        {/* Top Header Block: SEO Structured Title & Commercial Keyword Intent */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start mb-12 lg:mb-16">
          
          <div className="lg:col-span-8">
            {/* Top Small Label & Primary Niche Anchor */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="inline-flex items-center gap-2.5 mb-4"
            >
              <span className="w-2 h-2 bg-terracotta rotate-45 inline-block" />
              <span className="text-xs uppercase tracking-ultra-wide font-semibold text-terracotta">
                ABOUT CONFETTI PLANNER // DUBAI & UAE
              </span>
              <span className="w-8 h-[1px] bg-terracotta/40 hidden sm:inline-block" />
            </motion.div>

            {/* Keyword-Rich H1 Headline (Blends High Ranking Authority with Luxury Brand Story) */}
            <motion.h1
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-charcoal font-display leading-[1.08] sm:leading-[1.06]"
            >
              {/* Primary Search Anchor Tagline */}
              <span className="block text-xs sm:text-sm font-mono uppercase tracking-ultra-wide text-charcoal/60 font-medium mb-3">
                Corporate Event Management & Experiential Production Company Dubai
              </span>

              We don’t just organise events.{' '}
              <span className="block mt-1 sm:mt-2">
                We shape how they are{' '}
                <span className="text-terracotta relative inline-block font-editorial italic font-normal">
                  remembered.
                  {/* Subtle terracotta underline squiggle accent */}
                  <svg
                    className="absolute -bottom-2 left-0 w-full h-2 text-terracotta/40"
                    viewBox="0 0 100 10"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M0 6 C20 1, 40 9, 60 4 C80 0, 95 8, 100 5"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      fill="none"
                    />
                  </svg>
                </span>
              </span>
            </motion.h1>
          </div>

          {/* Right Column: SEO Optimized Paragraph, Regional Verification & Trust */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-4 lg:pt-10 space-y-4"
          >
            <p 
              itemProp="description"
              className="text-base sm:text-lg text-charcoal/80 leading-relaxed font-normal border-l-2 border-terracotta/40 pl-4"
            >
              Confetti Planner is Dubai’s premier creative event production company bringing together spatial architecture, custom exhibition stand fabrication, gala show direction, and experiential activations for world-leading brands and UAE enterprises.
            </p>

            <div className="space-y-2 pt-1 text-xs font-mono text-charcoal/70">
              <div className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-terracotta flex-shrink-0" />
                <span className="font-semibold text-charcoal">Dubai & Abu Dhabi, United Arab Emirates</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-3.5 h-3.5 text-terracotta flex-shrink-0" />
                <span>Civil Defense Certified • Full In-House Fabrication</span>
              </div>
              <div className="flex items-center gap-2">
                <Award className="w-3.5 h-3.5 text-terracotta flex-shrink-0" />
                <span>Operating Across Premier UAE Exhibition & Event Venues</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Crawlable High-Value Service Keyword Badges */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="mb-8 pt-2"
        >
          <div className="flex flex-wrap items-center gap-2 sm:gap-3 text-[11px] sm:text-xs font-mono uppercase tracking-wider">
            <span className="text-terracotta font-semibold pr-1">CORE SERVICES:</span>
            <a 
              href="/#services" 
              className="px-3 py-1.5 bg-soft-cream/60 hover:bg-terracotta hover:text-white border border-charcoal/10 transition-colors"
            >
              Exhibition Stands Dubai
            </a>
            <a 
              href="/#services" 
              className="px-3 py-1.5 bg-soft-cream/60 hover:bg-terracotta hover:text-white border border-charcoal/10 transition-colors"
            >
              Corporate Galas & Awards
            </a>
            <a 
              href="/#services" 
              className="px-3 py-1.5 bg-soft-cream/60 hover:bg-terracotta hover:text-white border border-charcoal/10 transition-colors"
            >
              Product Launches UAE
            </a>
            <a 
              href="/#services" 
              className="px-3 py-1.5 bg-soft-cream/60 hover:bg-terracotta hover:text-white border border-charcoal/10 transition-colors"
            >
              Corporate Conferences
            </a>
            <a 
              href="/#services" 
              className="px-3 py-1.5 bg-soft-cream/60 hover:bg-terracotta hover:text-white border border-charcoal/10 transition-colors"
            >
              Brand Activations
            </a>
          </div>
        </motion.div>

        {/* Cinematic Asymmetrical Photo Collage with Semantic HTML5 Figures & Keyword Alt Texts */}
        <div className="relative mt-2">
          <div className="grid grid-cols-12 gap-4 sm:gap-6 items-end">
            
            {/* Primary Tall Architectural Image (Optimized for Core Web Vitals LCP) */}
            <motion.figure
              initial={{ opacity: 0, scale: 0.95, y: 25 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="col-span-12 sm:col-span-7 lg:col-span-7 relative group m-0"
              itemScope
              itemType="https://schema.org/ImageObject"
            >
              <div className="relative aspect-[16/10] sm:aspect-[16/11] overflow-hidden bg-sand shadow-lg border border-charcoal/10">
                <img
                  src="/about/hero.png"
                  alt="Confetti Planner - Monolithic luxury exhibition stand build and corporate pavilion architecture in the UAE"
                  title="Bespoke Exhibition Architecture UAE - Confetti Planner"
                  className="w-full h-full object-cover object-center transform transition-transform duration-700 group-hover:scale-105"
                  loading="eager"
                  fetchPriority="high"
                  itemProp="contentUrl"
                />
                <meta itemProp="name" content="Exhibition Pavilion Architecture UAE" />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/50 via-transparent to-transparent pointer-events-none" />

                {/* Overlaid architectural tag */}
                <figcaption className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-warm-white text-[11px] tracking-wider uppercase font-mono">
                  <span className="bg-charcoal/80 backdrop-blur-xs px-2.5 py-1 border border-warm-white/20">
                    EXHIBITION PAVILION ARCHITECTURE
                  </span>
                  <span className="text-warm-white/80 hidden sm:inline">
                    EXHIBITION & EXPERIENTIAL • UAE
                  </span>
                </figcaption>
              </div>

              {/* Decorative angular corner */}
              <div className="absolute -top-2 -left-2 w-5 h-5 border-t-2 border-l-2 border-terracotta pointer-events-none" />
            </motion.figure>

            {/* Secondary Tall & Narrow Image - Structural Fabrication */}
            <motion.figure
              initial={{ opacity: 0, y: 35 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="col-span-7 sm:col-span-3 lg:col-span-3 relative m-0"
              itemScope
              itemType="https://schema.org/ImageObject"
            >
              <div className="relative aspect-[3/4] overflow-hidden bg-sand shadow-md border border-charcoal/10 transform sm:-translate-y-6">
                <img
                  src="/about/hero2.png"
                  alt="Confetti Planner - Bespoke double-deck corporate exhibition stand builder and joinery fabrication in Dubai UAE"
                  title="Custom Double-Deck Exhibition Stands UAE"
                  className="w-full h-full object-cover transform transition-transform duration-700 hover:scale-105"
                  loading="lazy"
                  itemProp="contentUrl"
                />
                <meta itemProp="name" content="Custom Exhibition Stand Fabrication Dubai" />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/60 via-transparent to-transparent pointer-events-none" />
                <figcaption className="absolute bottom-3 left-3 text-[10px] tracking-architectural uppercase text-warm-white font-medium bg-terracotta/90 px-2 py-0.5">
                  BESPOKE FABRICATION
                </figcaption>
              </div>

              {/* Terracotta Geometric Accent */}
              <div className="absolute -bottom-4 -left-3 w-6 h-6 bg-terracotta/20 rotate-12 -z-10 animate-float-slow" />
            </motion.figure>

            {/* Third Compact Atmospheric Moment - Gala Staging */}
            <motion.figure
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="col-span-5 sm:col-span-2 lg:col-span-2 relative hidden sm:block m-0"
              itemScope
              itemType="https://schema.org/ImageObject"
            >
              <div className="relative aspect-square overflow-hidden bg-sand shadow-md border border-charcoal/10 transform sm:-translate-y-12">
                <img
                  src="/about/hero3.png"
                  alt="Confetti Planner - High-end corporate gala stage lighting, audio visual and prestige awards ceremony in Abu Dhabi UAE"
                  title="Prestige Corporate Gala Production UAE"
                  className="w-full h-full object-cover transform transition-transform duration-700 hover:scale-105"
                  loading="lazy"
                  itemProp="contentUrl"
                />
                <meta itemProp="name" content="Corporate Gala Staging & Production" />
                <div className="absolute inset-0 bg-charcoal/20 hover:bg-transparent transition-colors" />
                <figcaption className="absolute bottom-2.5 left-2.5 text-[9px] tracking-ultra-wide uppercase text-warm-white font-semibold">
                  GALA STAGING
                </figcaption>
              </div>

              {/* Micro geographic authority tag */}
              <div className="mt-3 flex items-center gap-1.5 text-[10px] uppercase font-mono text-charcoal/50">
                <span className="w-1.5 h-1.5 bg-terracotta rotate-45 inline-block" />
                <span>UAE VERIFIED PRODUCTION</span>
              </div>
            </motion.figure>

          </div>
        </div>

      </div>

      {/* Bottom Architectural Divider with Micro-Metadata */}
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-8">
        <div className="w-full h-[1px] bg-charcoal/10 flex items-center justify-between">
          <div className="w-12 h-[2px] bg-terracotta" />
          <div className="flex items-center gap-2 sm:gap-4 text-[10px] tracking-ultra-wide uppercase font-mono text-charcoal/40">
            <span>STRATEGY</span>
            <span>•</span>
            <span>FABRICATION</span>
            <span>•</span>
            <span>PRODUCTION</span>
            <span className="hidden sm:inline">•</span>
            <span className="hidden sm:inline">DUBAI & ABU DHABI</span>
          </div>
          <div className="w-12 h-[2px] bg-terracotta" />
        </div>
      </div>
    </header>
  );
}
