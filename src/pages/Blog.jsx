import React, { useEffect } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import SEO from '../components/SEO';

export default function Blog() {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  return (
    <div className="relative min-h-screen bg-warm-white text-charcoal flex flex-col selection:bg-terracotta selection:text-white">
      <SEO
        title="Blogs | Coming Soon | Confetti Planner Dubai"
        description="Coming Soon - Confetti Planner Dubai."
        canonicalUrl="https://confettiplanner.ae/blog"
        ogType="website"
      />

      {/* Global Navbar */}
      <Navbar />

      {/* Main Area: Just Coming Soon */}
      <main className="flex-grow flex items-center justify-center py-32 sm:py-48 px-4">
        <h1 className="text-4xl sm:text-6xl md:text-7xl font-serif font-light text-charcoal tracking-tight text-center">
          Coming Soon
        </h1>
      </main>

      {/* Global Footer */}
      <Footer />
    </div>
  );
}
