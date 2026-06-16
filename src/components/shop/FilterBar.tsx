"use client";

import React, { useState, useRef, useEffect } from "react";

const CATEGORIES = ["All", "Face", "Body", "Hair", "Sets"];

export interface PriceRange {
  min: number | null;
  max: number | null;
}

interface FilterBarProps {
  activeCategory: string;
  setActiveCategory: (category: string) => void;
  priceRange: PriceRange;
  setPriceRange: (range: PriceRange) => void;
  sortOption: string;
  setSortOption: (option: string) => void;
}

export default function FilterBar({
  activeCategory,
  setActiveCategory,
  priceRange,
  setPriceRange,
  sortOption,
  setSortOption,
}: FilterBarProps): React.JSX.Element {
  const [isPriceOpen, setIsPriceOpen] = useState(false);
  const [tempMin, setTempMin] = useState<string>("");
  const [tempMax, setTempMax] = useState<string>("");
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Sync temp inputs when priceRange prop changes (e.g. cleared from ActiveFilters)
  useEffect(() => {
    setTempMin(priceRange.min !== null ? priceRange.min.toString() : "");
    setTempMax(priceRange.max !== null ? priceRange.max.toString() : "");
  }, [priceRange]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsPriceOpen(false);
      }
    };
    
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsPriceOpen(false);
    };

    if (isPriceOpen) {
      document.addEventListener("mousedown", handleClickOutside);
      document.addEventListener("keydown", handleEscape);
    }
    
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [isPriceOpen]);

  const applyPrice = (min: number | null, max: number | null) => {
    setPriceRange({ min, max });
    setIsPriceOpen(false);
  };

  const handleApplyClick = () => {
    const minVal = tempMin ? parseFloat(tempMin) : null;
    const maxVal = tempMax ? parseFloat(tempMax) : null;
    applyPrice(minVal, maxVal);
  };

  const isPriceActive = priceRange.min !== null || priceRange.max !== null;

  return (
    <div className="w-full px-6 md:px-[60px] pb-[20px] flex flex-col md:flex-row justify-between md:items-center border-b border-transparent">
      
      {/* Scrollable Container for Mobile */}
      <div className="flex flex-row overflow-x-auto no-scrollbar items-center gap-4 w-full md:w-auto pb-4 md:pb-0">
        
        {/* Categories */}
        <div className="flex flex-row items-center gap-3">
          {CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`flex-shrink-0 font-sans text-[13px] font-normal px-[20px] py-[10px] border transition-colors duration-250 ease-out focus:outline-none focus:ring-2 focus:ring-[#D4B896] focus:border-transparent ${
                  isActive
                    ? "bg-[#1A1A1A] border-[#1A1A1A] text-white"
                    : "bg-transparent border-[#1A1A1A]/20 text-[#1A1A1A] hover:bg-[#1A1A1A] hover:border-[#1A1A1A] hover:text-white"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Price Range Toggle */}
        <div className="relative flex-shrink-0" ref={dropdownRef}>
          <button
            onClick={() => setIsPriceOpen(!isPriceOpen)}
            className="group flex items-center gap-1.5 font-sans text-[13px] font-normal text-[#1A1A1A] hover:text-[#D4B896] transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-[#D4B896] px-2 py-1 rounded-sm border md:border-none border-[#1A1A1A]/20 md:p-0 py-[9px] px-[16px] md:px-2 md:py-1"
          >
            <span className="relative">
              Price
              {isPriceActive && (
                <span className="absolute -top-1 -right-2 w-1.5 h-1.5 bg-[#D4B896] rounded-full"></span>
              )}
            </span>
            <svg 
              className={`w-2.5 h-2.5 text-[#6B6B6B] group-hover:text-[#D4B896] transition-transform duration-300 ease-out ${isPriceOpen ? 'rotate-180' : ''}`} 
              fill="none" 
              stroke="currentColor" 
              strokeWidth="1.5" 
              viewBox="0 0 24 24"
            >
              <polyline points="6 9 12 15 18 9"></polyline>
            </svg>
          </button>

          {/* Price Dropdown */}
          {isPriceOpen && (
            <div className="fixed md:absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 md:translate-x-0 md:translate-y-0 md:top-[calc(100%+16px)] md:left-0 w-[280px] bg-white border border-[#1A1A1A]/[0.08] shadow-[0_4px_24px_rgba(0,0,0,0.06)] p-6 z-50 animate-fade-in md:origin-top-left">
              {/* Close button for mobile */}
              <button 
                onClick={() => setIsPriceOpen(false)}
                className="md:hidden absolute top-4 right-4 text-[#6B6B6B]"
              >
                ×
              </button>
              <h4 className="font-sans text-[11px] font-medium tracking-[1.5px] uppercase text-[#6B6B6B] mb-4">
                Price range
              </h4>
              
              <div className="flex flex-col md:flex-row items-center gap-3">
                <input
                  type="number"
                  placeholder="$0"
                  value={tempMin}
                  onChange={(e) => setTempMin(e.target.value)}
                  className="w-full h-[40px] bg-transparent border-b border-[#1A1A1A]/15 font-sans text-[14px] text-[#1A1A1A] focus:outline-none focus:border-[#1A1A1A] transition-colors duration-300 placeholder:text-[#1A1A1A]/30"
                  aria-label="Minimum price"
                />
                <span className="hidden md:block text-[#6B6B6B] font-sans text-[14px]">—</span>
                <input
                  type="number"
                  placeholder="$2,000"
                  value={tempMax}
                  onChange={(e) => setTempMax(e.target.value)}
                  className="w-full h-[40px] bg-transparent border-b border-[#1A1A1A]/15 font-sans text-[14px] text-[#1A1A1A] focus:outline-none focus:border-[#1A1A1A] transition-colors duration-300 placeholder:text-[#1A1A1A]/30"
                  aria-label="Maximum price"
                />
              </div>

              <div className="flex flex-col md:flex-row flex-wrap gap-2 mt-5">
                <button
                  onClick={() => { setTempMin(""); setTempMax("500"); applyPrice(null, 500); }}
                  className="w-full md:w-auto text-left md:text-center font-sans text-[12px] font-normal px-4 py-2 border border-[#1A1A1A]/12 transition-colors duration-300 hover:border-[#1A1A1A] focus:outline-none focus:ring-2 focus:ring-[#D4B896]"
                >
                  Under $500
                </button>
                <button
                  onClick={() => { setTempMin("500"); setTempMax("1000"); applyPrice(500, 1000); }}
                  className="w-full md:w-auto text-left md:text-center font-sans text-[12px] font-normal px-4 py-2 border border-[#1A1A1A]/12 transition-colors duration-300 hover:border-[#1A1A1A] focus:outline-none focus:ring-2 focus:ring-[#D4B896]"
                >
                  $500 – $1,000
                </button>
                <button
                  onClick={() => { setTempMin("1000"); setTempMax(""); applyPrice(1000, null); }}
                  className="w-full md:w-auto text-left md:text-center font-sans text-[12px] font-normal px-4 py-2 border border-[#1A1A1A]/12 transition-colors duration-300 hover:border-[#1A1A1A] focus:outline-none focus:ring-2 focus:ring-[#D4B896]"
                >
                  Over $1,000
                </button>
              </div>

              <div className="flex justify-end mt-5">
                <button
                  onClick={handleApplyClick}
                  className="group flex items-center font-sans text-[13px] font-medium tracking-[0.5px] text-[#1A1A1A] hover:text-[#D4B896] transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-[#D4B896] rounded-sm px-1 w-full md:w-auto justify-end"
                >
                  Apply
                  <span className="ml-1 transition-transform duration-300 ease-out group-hover:translate-x-1">
                    →
                  </span>
                </button>
              </div>
            </div>
          )}
          
          {/* Mobile Overlay Backdrop */}
          {isPriceOpen && (
            <div className="md:hidden fixed inset-0 bg-[#1A1A1A]/30 z-40" onClick={() => setIsPriceOpen(false)}></div>
          )}
        </div>
      </div>

      {/* Sort Dropdown */}
      <div className="flex items-center flex-shrink-0 mt-4 md:mt-0">
        <label htmlFor="sort-select" className="sr-only">Sort by</label>
        <select
          id="sort-select"
          value={sortOption}
          onChange={(e) => setSortOption(e.target.value)}
          className="font-sans text-[#6B6B6B] text-[13px] font-normal bg-transparent border-none appearance-none cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#D4B896] rounded-sm px-2 py-1 pr-4 relative"
        >
          <option value="Featured">Sort by: Featured</option>
          <option value="PriceLowHigh">Price: Low to High</option>
          <option value="PriceHighLow">Price: High to Low</option>
          <option value="Newest">Newest Arrivals</option>
        </select>
        <div className="pointer-events-none -ml-4 flex items-center text-[#6B6B6B]">
          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </div>
    </div>
  );
}
