"use client";

import React, { useState, useMemo, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import ShopNavbar from "@/components/shop/ShopNavbar";
import ShopHeader from "@/components/shop/ShopHeader";
import FilterBar, { PriceRange } from "@/components/shop/FilterBar";
import ActiveFilters from "@/components/shop/ActiveFilters";
import ProductCard from "@/components/shop/ProductCard";
import FeaturedBanner from "@/components/shop/FeaturedBanner";
import Link from "next/link";
import { ALL_PRODUCTS, Product } from "@/lib/products";

function ShopPageContent(): React.JSX.Element {
  const searchParams = useSearchParams();
  const urlCategory = searchParams.get("category");

  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [priceRange, setPriceRange] = useState<PriceRange>({ min: null, max: null });
  const [sortOption, setSortOption] = useState<string>("Featured");

  // Sync category state when URL changes
  useEffect(() => {
    if (urlCategory && ["Face", "Body", "Hair", "Sets", "All"].includes(urlCategory)) {
      setActiveCategory(urlCategory);
    }
  }, [urlCategory]);

  const isFiltering = activeCategory !== "All" || priceRange.min !== null || priceRange.max !== null;

  const filteredProducts = useMemo(() => {
    let result = [...ALL_PRODUCTS];

    if (activeCategory !== "All") {
      result = result.filter(p => p.category === activeCategory);
    }

    if (priceRange.min !== null) {
      result = result.filter(p => p.numericPrice >= priceRange.min!);
    }
    
    if (priceRange.max !== null) {
      result = result.filter(p => p.numericPrice <= priceRange.max!);
    }

    if (sortOption === "PriceLowHigh") {
      result.sort((a, b) => a.numericPrice - b.numericPrice);
    } else if (sortOption === "PriceHighLow") {
      result.sort((a, b) => b.numericPrice - a.numericPrice);
    } else if (sortOption === "Newest") {
      // Simulation of newest - push items with "New" badge to top
      result.sort((a, b) => {
        if (a.badge === "New" && b.badge !== "New") return -1;
        if (a.badge !== "New" && b.badge === "New") return 1;
        return 0;
      });
    }
    // "Featured" keeps default array order unless filtered

    return result;
  }, [activeCategory, priceRange, sortOption]);

  const handleClearAll = () => {
    setActiveCategory("All");
    setPriceRange({ min: null, max: null });
  };

  return (
    <>
      <ShopNavbar />
      
      <div className="max-w-[1400px] mx-auto w-full">
        <ShopHeader />
        
        <FilterBar 
          activeCategory={activeCategory}
          setActiveCategory={setActiveCategory}
          priceRange={priceRange}
          setPriceRange={setPriceRange}
          sortOption={sortOption}
          setSortOption={setSortOption}
        />

        <ActiveFilters 
          activeCategory={activeCategory}
          priceRange={priceRange}
          onClearCategory={() => setActiveCategory("All")}
          onClearPrice={() => setPriceRange({ min: null, max: null })}
          onClearAll={handleClearAll}
        />

        {isFiltering && (
          <div className="px-6 md:px-[60px] pb-4 animate-fade-in">
            <p className="font-sans text-[#6B6B6B] text-[12px] font-normal transition-all duration-200">
              {filteredProducts.length} {filteredProducts.length === 1 ? 'product' : 'products'}
            </p>
          </div>
        )}

        {filteredProducts.length === 0 ? (
          <div className="flex flex-col items-center justify-center min-h-[400px] px-6 text-center animate-fade-in">
            <h3 className="font-display text-[#1A1A1A] text-[28px] font-normal">
              No products match your selection.
            </h3>
            <p className="font-sans text-[#4A4A4A] text-[14px] font-normal mt-3">
              Try adjusting your filters or browse all products.
            </p>
            <button 
              onClick={handleClearAll}
              className="mt-6 font-sans text-[#1A1A1A] text-[14px] font-medium hover:underline focus:outline-none focus:ring-2 focus:ring-[#D4B896] px-2 py-1"
            >
              View all products
            </button>
          </div>
        ) : (
          <>
            {isFiltering ? (
              <section className="px-6 md:px-[60px] pb-[80px]">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  {filteredProducts.map((product, index) => (
                    <ProductCard key={product.id} product={product} index={index} />
                  ))}
                </div>
              </section>
            ) : (
              <>
                <section className="px-6 md:px-[60px]">
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    {filteredProducts.slice(0, 4).map((product, index) => (
                      <ProductCard key={product.id} product={product} index={index} />
                    ))}
                  </div>
                </section>

                <div className="px-6 md:px-[60px]">
                  <FeaturedBanner />
                </div>

                {filteredProducts.length > 4 && (
                  <section className="px-6 md:px-[60px] pb-[80px]">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                      {filteredProducts.slice(4).map((product, index) => (
                        <ProductCard key={product.id} product={product} index={index + 4} />
                      ))}
                    </div>
                  </section>
                )}
              </>
            )}
          </>
        )}
      </div>
    </>
  );
}

export default function ShopPage(): React.JSX.Element {
  return (
    <main className="w-full min-h-screen bg-[#FAFAF8] relative">
      <Suspense fallback={<div className="min-h-screen bg-[#FAFAF8] w-full"></div>}>
        <ShopPageContent />
      </Suspense>
    </main>
  );
}
