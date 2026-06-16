"use client";

import React, { useState } from "react";

const CATEGORIES = ["All", "Face", "Body", "Hair", "Sets"];

export default function FilterBar(): React.JSX.Element {
  const [activeCategory, setActiveCategory] = useState("All");

  return (
    <div className="w-full px-6 md:px-[60px] pb-[40px] flex flex-col md:flex-row justify-between md:items-center gap-6 border-b border-transparent">
      {/* Categories */}
      <div className="flex flex-wrap items-center gap-3">
        {CATEGORIES.map((cat) => {
          const isActive = activeCategory === cat;
          return (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`font-sans text-[13px] font-normal px-[20px] py-[10px] border transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-[#1A1A1A] focus:ring-offset-2 ${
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

      {/* Sort Dropdown */}
      <div className="flex items-center">
        <label htmlFor="sort-select" className="sr-only">Sort by</label>
        <select
          id="sort-select"
          className="font-sans text-[#6B6B6B] text-[13px] font-normal bg-transparent border-none appearance-none cursor-pointer focus:outline-none focus:ring-1 focus:ring-[#1A1A1A] pr-4 relative"
          defaultValue="Featured"
        >
          <option value="Featured">Sort by: Featured</option>
          <option value="PriceLowHigh">Price: Low to High</option>
          <option value="PriceHighLow">Price: High to Low</option>
          <option value="Newest">Newest Arrivals</option>
        </select>
        {/* Custom Chevron since appearance is none */}
        <div className="pointer-events-none -ml-4 flex items-center text-[#6B6B6B]">
          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </div>
    </div>
  );
}
