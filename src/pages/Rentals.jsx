import React, { useState, useMemo, useEffect } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import SEO from '../components/SEO';
import EventModal from '../components/EventModal';

import RentalsHero from '../components/rentals/RentalsHero';
import CollectionIntro from '../components/rentals/CollectionIntro';
import FeaturedExperiences from '../components/rentals/FeaturedExperiences';
import CategoryFilters from '../components/rentals/CategoryFilters';
import RentalProductGrid from '../components/rentals/RentalProductGrid';
import ProductDetailDrawer from '../components/rentals/ProductDetailDrawer';
import EnquiryDrawer from '../components/rentals/EnquiryDrawer';
import OccasionsShowcase from '../components/rentals/OccasionsShowcase';
import RentalFAQ from '../components/rentals/RentalFAQ';

import { rentalProducts, rentalCategories } from '../data/rentalProducts';
import { useRentalEnquiry } from '../hooks/useRentalEnquiry';

export default function Rentals() {
  const [activeCategory, setActiveCategory] = useState('All Experiences');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('featured');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [isPlanModalOpen, setIsPlanModalOpen] = useState(false);
  const [initialService, setInitialService] = useState('');

  const {
    items: enquiryItems,
    totalItemCount,
    isDrawerOpen,
    openDrawer,
    closeDrawer,
    addItem,
    removeItem,
    updateQuantity,
    clearEnquiry
  } = useRentalEnquiry();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  const handleOpenPlanModal = (serviceName = '') => {
    setInitialService(serviceName);
    setIsPlanModalOpen(true);
  };

  // Calculate product counts per category
  const categoryCounts = useMemo(() => {
    const counts = { 'All Experiences': rentalProducts.length };
    rentalCategories.forEach((cat) => {
      if (cat !== 'All Experiences') {
        counts[cat] = rentalProducts.filter((p) => p.category === cat).length;
      }
    });
    return counts;
  }, []);

  // Filter & Search & Sort logic
  const filteredProducts = useMemo(() => {
    let list = rentalProducts;

    // Filter by Category
    if (activeCategory !== 'All Experiences') {
      list = list.filter((p) => p.category === activeCategory);
    }

    // Filter by Search Query
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.shortDescription.toLowerCase().includes(q) ||
          p.detailedDescription.toLowerCase().includes(q) ||
          (p.keywords && p.keywords.some((k) => k.toLowerCase().includes(q)))
      );
    }

    // Sort
    const sorted = [...list];
    if (sortBy === 'az') {
      sorted.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sortBy === 'za') {
      sorted.sort((a, b) => b.name.localeCompare(a.name));
    } else {
      // Featured
      sorted.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
    }

    return sorted;
  }, [activeCategory, searchQuery, sortBy]);

  const scrollToCollection = () => {
    const el = document.getElementById('rental-catalogue');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleBuildEnquiryCTA = () => {
    if (enquiryItems.length > 0) {
      openDrawer();
    } else {
      scrollToCollection();
    }
  };

  // Structured Data Schema for Dubai Rentals
  const rentalsSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Event Rentals & Live Food Stations Dubai',
    serviceType: 'Event Equipment Rental & Catering Hospitality',
    provider: {
      '@type': 'LocalBusiness',
      name: 'Confetti Planner',
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Dubai',
        addressCountry: 'AE'
      },
      telephone: '+971-50-173-8789',
      email: 'hello@confettiplanner.ae'
    },
    areaServed: [
      { '@type': 'City', name: 'Dubai' },
      { '@type': 'City', name: 'Abu Dhabi' },
      { '@type': 'Country', name: 'United Arab Emirates' }
    ],
    description:
      'Explore event rentals, food carts, live food stations, dessert bars and hospitality experiences in Dubai and across the UAE. Request a quote from Confetti Planner.'
  };

  const enquiryItemIds = enquiryItems.map((item) => item.id);

  return (
    <div className="relative min-h-screen bg-warm-white text-charcoal flex flex-col selection:bg-terracotta selection:text-white">
      <SEO
        title="Event Rentals & Live Food Stations Dubai | Confetti Planner"
        description="Explore event rentals, food carts, live food stations, dessert bars and hospitality experiences in Dubai and across the UAE. Request a quote from Confetti Planner."
        canonicalUrl="/rentals"
        schemaData={rentalsSchema}
      />

      <Navbar onOpenPlanModal={handleOpenPlanModal} />

      <main className="flex-grow pt-24 sm:pt-28">
        {/* ============================================================== */}
        {/* 1. HERO SECTION                                                */}
        {/* ============================================================== */}
        <RentalsHero
          onBuildEnquiry={handleBuildEnquiryCTA}
          onExploreCollection={scrollToCollection}
        />

        {/* ============================================================== */}
        {/* 2. COLLECTION INTRODUCTION                                     */}
        {/* ============================================================== */}
        <CollectionIntro />

        {/* ============================================================== */}
        {/* 3. FEATURED EXPERIENCES VISUAL SHOWCASE                        */}
        {/* ============================================================== */}
        <FeaturedExperiences />

        {/* ============================================================== */}
        {/* 4. PRODUCT CATALOGUE SECTION & FILTERS                         */}
        {/* ============================================================== */}
        <section id="rental-catalogue" className="scroll-mt-24 sm:scroll-mt-28">
          <CategoryFilters
            activeCategory={activeCategory}
            onSelectCategory={setActiveCategory}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            sortBy={sortBy}
            onSortChange={setSortBy}
            categoryCounts={categoryCounts}
          />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
            <RentalProductGrid
              products={filteredProducts}
              enquiryItemIds={enquiryItemIds}
              onOpenDetails={setSelectedProduct}
              onAddToEnquiry={(product, qty, config) => addItem(product, qty, config)}
            />
          </div>
        </section>

        {/* ============================================================== */}
        {/* 5. WHERE OUR COLLECTION FITS (Occasions)                       */}
        {/* ============================================================== */}
        <OccasionsShowcase />

        {/* ============================================================== */}
        {/* 7. RENTAL FAQ SECTION (Dubai SEO)                              */}
        {/* ============================================================== */}
        <RentalFAQ />
      </main>

      <Footer onOpenPlanModal={handleOpenPlanModal} />

      {/* Persistent Floating Rental Enquiry Tray Indicator */}
      {totalItemCount > 0 && (
        <aside
          aria-label="Rental enquiry tray"
          className="fixed bottom-24 right-6 z-40"
        >
          <button
            onClick={openDrawer}
            className="group flex items-center gap-3 px-5 py-3.5 bg-charcoal hover:bg-terracotta text-warm-white text-xs font-mono uppercase tracking-wider font-semibold shadow-2xl border border-warm-white/10 transition-all duration-300 transform hover:-translate-y-0.5 cursor-pointer"
          >
            <span className="w-2 h-2 rounded-full bg-terracotta group-hover:bg-white animate-pulse" />
            <span>My Enquiry ({totalItemCount})</span>
            <span className="text-terracotta group-hover:text-white transition-colors">→</span>
          </button>
        </aside>
      )}

      {/* Product Detail Drawer / Modal */}
      <ProductDetailDrawer
        product={selectedProduct}
        isOpen={Boolean(selectedProduct)}
        onClose={() => setSelectedProduct(null)}
        isAlreadyAdded={selectedProduct ? enquiryItemIds.includes(selectedProduct.id) : false}
        onAddToEnquiry={(product, qty, config) => addItem(product, qty, config)}
      />

      {/* Multi-Product Quotation Drawer */}
      <EnquiryDrawer
        isOpen={isDrawerOpen}
        onClose={closeDrawer}
        items={enquiryItems}
        onUpdateQuantity={updateQuantity}
        onRemoveItem={removeItem}
        onClearEnquiry={clearEnquiry}
      />

      {/* Global Event Modal */}
      <EventModal
        isOpen={isPlanModalOpen}
        onClose={() => setIsPlanModalOpen(false)}
        initialService={initialService}
      />
    </div>
  );
}

