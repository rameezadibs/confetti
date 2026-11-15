import React from 'react';
import { Search, X, SlidersHorizontal } from 'lucide-react';
import { rentalCategories } from '../../data/rentalProducts';

export default function CategoryFilters({
  activeCategory,
  onSelectCategory,
  searchQuery,
  onSearchChange,
  sortBy,
  onSortChange,
  categoryCounts
}) {
  return (
    <div className="border-y border-charcoal/10 bg-warm-white sticky top-[60px] sm:top-[68px] z-30 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 py-3 sm:py-4">
          
          {/* ============================================================== */}
          {/* HORIZONTAL CATEGORY NAVIGATION                                 */}
          {/* ============================================================== */}
          <div className="flex items-center gap-1 sm:gap-2 overflow-x-auto no-scrollbar scroll-smooth py-1 -mx-4 px-4 sm:mx-0 sm:px-0">
            {rentalCategories.map((category) => {
              const isActive = activeCategory === category;
              const count = categoryCounts[category] || 0;

              return (
                <button
                  key={category}
                  onClick={() => onSelectCategory(category)}
                  className={`group relative whitespace-nowrap text-xs font-mono uppercase tracking-wider font-semibold px-3 py-2 transition-colors cursor-pointer shrink-0 ${
                    isActive
                      ? 'text-terracotta font-bold'
                      : 'text-charcoal-600 hover:text-charcoal'
                  }`}
                >
                  <span className="flex items-center gap-1.5">
                    <span>{category}</span>
                    {count > 0 && (
                      <span className={`text-[10px] px-1.5 py-0.2 rounded-none font-mono ${
                        isActive ? 'bg-terracotta/15 text-terracotta' : 'bg-charcoal/5 text-charcoal-400'
                      }`}>
                        {count}
                      </span>
                    )}
                  </span>

                  {/* Active Terracotta Underline */}
                  <span
                    className={`absolute bottom-0 left-2 right-2 h-[2px] bg-terracotta transition-all duration-300 ${
                      isActive ? 'opacity-100 scale-x-100' : 'opacity-0 scale-x-0 group-hover:opacity-40 group-hover:scale-x-75'
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* ============================================================== */}
          {/* CONTROLS: SEARCH & LIGHTWEIGHT SORT                           */}
          {/* ============================================================== */}
          <div className="flex items-center gap-3 shrink-0">
            {/* Search Input Box */}
            <div className="relative flex-grow sm:flex-grow-0 sm:w-64">
              <Search className="w-3.5 h-3.5 text-charcoal-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Search food stations, carts..."
                className="w-full pl-8 pr-8 py-2 text-xs font-mono bg-white border border-charcoal/15 focus:border-terracotta focus:outline-none transition-colors text-charcoal placeholder-charcoal-400"
              />
              {searchQuery && (
                <button
                  onClick={() => onSearchChange('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-charcoal-400 hover:text-charcoal"
                  aria-label="Clear search"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {/* Sort Dropdown */}
            <div className="relative shrink-0">
              <select
                value={sortBy}
                onChange={(e) => onSortChange(e.target.value)}
                className="px-3 py-2 text-xs font-mono bg-white border border-charcoal/15 text-charcoal focus:border-terracotta focus:outline-none transition-colors cursor-pointer uppercase tracking-wider"
              >
                <option value="featured">Sort: Featured</option>
                <option value="az">Sort: A – Z</option>
                <option value="za">Sort: Z – A</option>
              </select>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

