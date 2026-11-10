import React from 'react';
import { ArrowUpRight, Mail, MessageSquare, MapPin } from 'lucide-react';

export default function ContactDetails() {
  return (
    <aside 
      className="bg-white border border-charcoal/10 p-8 sm:p-10 flex flex-col justify-between"
      aria-labelledby="contact-details-heading"
    >
      <div className="space-y-8">
        {/* Header */}
        <div>
          <span className="text-[10px] font-mono tracking-widest text-terracotta uppercase block mb-3">
            CONNECT WITH US
          </span>
          <h3 
            id="contact-details-heading"
            className="text-2xl sm:text-3xl font-serif font-light text-charcoal tracking-tight leading-snug"
          >
            Prefer to speak directly?
          </h3>
          <p className="mt-3 text-sm text-charcoal/70 leading-relaxed font-light">
            Our team is available to discuss event concepts, production requirements and new project enquiries.
          </p>
        </div>

        {/* Section 01: Location */}
        <div className="pt-6 border-t border-charcoal/10 space-y-2">
          <div className="flex items-baseline justify-between">
            <span className="text-[10px] font-mono uppercase tracking-widest text-charcoal/40">
              01 — Our Location
            </span>
            <MapPin className="w-3.5 h-3.5 text-terracotta" aria-hidden="true" />
          </div>
          <div className="text-base font-serif font-medium text-charcoal pt-1">
            Dubai, United Arab Emirates
          </div>
          <p className="text-xs text-charcoal/60 leading-relaxed font-light">
            Serving corporate clients across Dubai, Abu Dhabi and the wider UAE.
          </p>
        </div>

        {/* Section 02: Email */}
        <div className="pt-6 border-t border-charcoal/10 space-y-2">
          <div className="flex items-baseline justify-between">
            <span className="text-[10px] font-mono uppercase tracking-widest text-charcoal/40">
              02 — Email Us
            </span>
            <Mail className="w-3.5 h-3.5 text-terracotta" aria-hidden="true" />
          </div>
          <div className="pt-1">
            <a 
              href="mailto:hello@confettiplanner.ae"
              className="group inline-flex items-center gap-1.5 text-base font-serif font-medium text-charcoal hover:text-terracotta transition-colors focus:outline-none focus:ring-1 focus:ring-terracotta"
            >
              <span>hello@confettiplanner.ae</span>
              <ArrowUpRight className="w-4 h-4 text-charcoal/40 group-hover:text-terracotta group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" aria-hidden="true" />
            </a>
          </div>
          <p className="text-xs text-charcoal/60 font-light">
            Typical response within 24 business hours.
          </p>
        </div>

        {/* Section 03: Call or WhatsApp */}
        <div className="pt-6 border-t border-charcoal/10 space-y-2">
          <div className="flex items-baseline justify-between">
            <span className="text-[10px] font-mono uppercase tracking-widest text-charcoal/40">
              03 — Call or WhatsApp
            </span>
            <MessageSquare className="w-3.5 h-3.5 text-terracotta" aria-hidden="true" />
          </div>
          <div className="pt-1">
            <a 
              href="https://wa.me/971500000000"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 text-sm font-medium text-charcoal hover:text-terracotta transition-colors py-1"
            >
              <span>Chat on WhatsApp</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-charcoal/40 group-hover:text-terracotta group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" aria-hidden="true" />
            </a>
          </div>
          <p className="text-xs text-charcoal/60 font-light">
            Direct coordination for project timelines and site consultations.
          </p>
        </div>

        {/* Section 04: Social Channels */}
        <div className="pt-6 border-t border-charcoal/10 space-y-3">
          <span className="text-[10px] font-mono uppercase tracking-widest text-charcoal/40 block">
            04 — Social Channels
          </span>
          <div className="flex items-center gap-6 pt-1 text-xs">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1.5 font-medium text-charcoal hover:text-terracotta transition-colors"
            >
              <span>Instagram</span>
              <ArrowUpRight className="w-3 h-3 text-charcoal/30 group-hover:text-terracotta group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" aria-hidden="true" />
            </a>
            <span className="text-charcoal/20">•</span>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1.5 font-medium text-charcoal hover:text-terracotta transition-colors"
            >
              <span>LinkedIn</span>
              <ArrowUpRight className="w-3 h-3 text-charcoal/30 group-hover:text-terracotta group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>

      {/* Minimal Terracotta Geometric Motif inspired by Confetti brand */}
      <div className="pt-10 mt-8 border-t border-charcoal/5 flex items-center justify-between">
        <span className="text-[10px] font-mono uppercase tracking-widest text-charcoal/30">
          CONFETTI PLANNER • UAE
        </span>
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="w-1.5 h-1.5 rounded-full bg-terracotta/40"></span>
          <span className="w-3 h-1 bg-terracotta"></span>
          <span className="w-1.5 h-1.5 rotate-45 bg-charcoal/30"></span>
        </div>
      </div>
    </aside>
  );
}
