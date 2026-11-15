import React from 'react';
import { ArrowUp, MapPin, Mail, Phone, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';
import Logo from './Logo';

export default function Footer({ onOpenPlanModal }) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-charcoal text-warm-white border-t border-charcoal-700 pt-12 sm:pt-16 pb-12 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8 pb-16 border-b border-warm-white/10">
          
          {/* Brand Info Column */}
          <div className="lg:col-span-5 space-y-6">
            <Link to="/" className="inline-block focus:outline-none" aria-label="Confetti Planner Home">
              <Logo variant="dark" />
            </Link>
            
            <p className="text-sm text-warm-white/70 font-normal leading-relaxed max-w-sm">
              Confetti Planner is a Dubai-based corporate event production and experiential company delivering exhibitions, galas, launches, conferences and brand activations across the UAE.
            </p>

            <div className="pt-2 space-y-2 text-xs text-warm-white/60">
              <div className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-terracotta" />
                <span>Dubai, United Arab Emirates</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-terracotta" />
                <span>hello@confettiplanner.ae</span>
              </div>
            </div>
          </div>

          {/* Company Column */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-xs uppercase tracking-ultra-wide font-bold text-terracotta">
              Company
            </h4>
            <ul className="space-y-2.5 text-xs text-warm-white/80">
              <li>
                <Link to="/" className="hover:text-terracotta transition-colors">Home</Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-terracotta transition-colors">About</Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-terracotta transition-colors">Services</Link>
              </li>
              <li>
                <Link to="/rentals" className="hover:text-terracotta transition-colors">Rentals &amp; Live Stations</Link>
              </li>
              <li>
                <Link to="/portfolio" className="hover:text-terracotta transition-colors">Portfolio</Link>
              </li>
              <li>
                <Link to="/blog" className="hover:text-terracotta transition-colors">Blogs</Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-terracotta transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Services Column */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-xs uppercase tracking-ultra-wide font-bold text-terracotta">
              Services
            </h4>
            <ul className="space-y-2.5 text-xs text-warm-white/80">
              <li>
                <Link to="/services/exhibition-stands-dubai" className="hover:text-terracotta transition-colors block">
                  Exhibition Stands
                </Link>
              </li>
              <li>
                <Link to="/services/corporate-galas-dubai" className="hover:text-terracotta transition-colors block">
                  Corporate Galas
                </Link>
              </li>
              <li>
                <Link to="/services/product-launches-dubai" className="hover:text-terracotta transition-colors block">
                  Product Launches
                </Link>
              </li>
              <li>
                <Link to="/services/corporate-conferences-dubai" className="hover:text-terracotta transition-colors block">
                  Corporate Conferences
                </Link>
              </li>
              <li>
                <Link to="/services/brand-activations-dubai" className="hover:text-terracotta transition-colors block">
                  Brand Activations
                </Link>
              </li>
            </ul>
          </div>

          {/* Connect Column */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-xs uppercase tracking-ultra-wide font-bold text-terracotta">
              Connect
            </h4>
            <ul className="space-y-2.5 text-xs text-warm-white/80">
              <li>
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 hover:text-terracotta transition-colors"
                >
                  <svg className="w-3.5 h-3.5 text-terracotta fill-current" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                  </svg>
                  <span>Instagram</span>
                </a>
              </li>
              <li>
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 hover:text-terracotta transition-colors"
                >
                  <svg className="w-3.5 h-3.5 text-terracotta fill-current" viewBox="0 0 24 24">
                    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                  </svg>
                  <span>LinkedIn</span>
                </a>
              </li>
              <li>
                <a
                  href="mailto:hello@confettiplanner.ae"
                  className="inline-flex items-center gap-2 hover:text-terracotta transition-colors"
                >
                  <Mail className="w-3.5 h-3.5 text-terracotta" />
                  <span>Email Inquiries</span>
                </a>
              </li>
              <li>
                <a
                  href="https://wa.me/971500000000"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 hover:text-terracotta transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-terracotta" />
                  <span>WhatsApp Business</span>
                </a>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-warm-white/50">
          <div>
            © Confetti Planner 2026. All rights reserved. Dubai, United Arab Emirates.
          </div>

          <div className="flex items-center gap-6">
            <a href="#privacy" className="hover:text-terracotta transition-colors">Privacy Policy</a>
            <span>•</span>
            <a href="#terms" className="hover:text-terracotta transition-colors">Terms of Service</a>
            <span>•</span>
            <button
              onClick={scrollToTop}
              className="inline-flex items-center gap-1.5 text-terracotta hover:text-white transition-colors"
              aria-label="Back to top"
            >
              <span>Back to Top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
}
