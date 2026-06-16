"use client";

import React from "react";

interface ActiveFiltersProps {
  activeCategory: string;
  priceRange: { min: number | null; max: number | null };
  onClearCategory: () => void;
  onClearPrice: () => void;
  onClearAll: () => void;
}

export default function ActiveFilters({
  activeCategory,
  priceRange,
  onClearCategory,
  onClearPrice,
  onClearAll,
}: ActiveFiltersProps): React.JSX.Element | null {
  const hasCategory = activeCategory !== "All";
  const hasPrice = priceRange.min !== null || priceRange.max !== null;

  if (!hasCategory && !hasPrice) return null;

  let priceLabel = "";
  if (hasPrice) {
    if (priceRange.min !== null && priceRange.max !== null) {
      priceLabel = `$${priceRange.min} – $${priceRange.max}`;
    } else if (priceRange.min !== null) {
      priceLabel = `Over $${priceRange.min}`;
    } else if (priceRange.max !== null) {
      priceLabel = `Under $${priceRange.max}`;
    }
  }

  return (
    <div className="w-full px-6 md:px-[60px] pb-[24px] flex items-center gap-2 flex-wrap animate-[fadeIn_0.3s_ease-out,translateY_0.3s_ease-out]">
      <style jsx>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes translateY {
          from { transform: translateY(-4px); }
          to { transform: translateY(0); }
        }
      `}</style>
      
      {hasCategory && (
        <button
          onClick={onClearCategory}
          className="group flex items-center gap-2 bg-[#F5F0E8] px-3 py-1.5 font-sans text-[12px] font-normal text-[#1A1A1A] transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-[#D4B896]"
        >
          {activeCategory}
          <span className="text-[#6B6B6B] group-hover:text-[#1A1A1A] transition-colors">×</span>
        </button>
      )}

      {hasPrice && (
        <button
          onClick={onClearPrice}
          className="group flex items-center gap-2 bg-[#F5F0E8] px-3 py-1.5 font-sans text-[12px] font-normal text-[#1A1A1A] transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-[#D4B896]"
        >
          {priceLabel}
          <span className="text-[#6B6B6B] group-hover:text-[#1A1A1A] transition-colors">×</span>
        </button>
      )}

      <button
        onClick={onClearAll}
        className="font-sans text-[12px] text-[#6B6B6B] hover:underline hover:text-[#1A1A1A] ml-2 focus:outline-none focus:ring-2 focus:ring-[#D4B896]"
      >
        Clear all
      </button>
    </div>
  );
}
