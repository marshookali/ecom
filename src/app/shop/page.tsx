import React from "react";
import ShopNavbar from "@/components/shop/ShopNavbar";
import ShopHeader from "@/components/shop/ShopHeader";
import FilterBar from "@/components/shop/FilterBar";
import ProductCard, { Product } from "@/components/shop/ProductCard";
import FeaturedBanner from "@/components/shop/FeaturedBanner";

// Data
const ROW_1_PRODUCTS: Product[] = [
  {
    id: "p1",
    name: "Organic kelp anti-ageing serum",
    price: "$1,000 USD",
    volume: "130 ml",
    image: "/images/product_1.png",
    badge: "Bestseller",
    bgColor: "#D4B896"
  },
  {
    id: "p2",
    name: "Organic argan hair oil",
    price: "$1,000 USD",
    volume: "130 ml",
    image: "/images/product_2.png",
    bgColor: "#C9A97A"
  },
  {
    id: "p3",
    name: "Mandarin and coriander hand soap",
    price: "$500 USD",
    volume: "150 ml",
    image: "/images/product_3.png",
    bgColor: "#D9BE9F"
  },
  {
    id: "p4",
    name: "Sea kelp overnight mask",
    price: "$500 USD",
    volume: "150 ml",
    image: "/images/product_4.png",
    bgColor: "#C5A06E"
  }
];

const ROW_2_PRODUCTS: Product[] = [
  {
    id: "p5",
    name: "Vitamin E nourishing face cream",
    price: "$850 USD",
    volume: "50 ml",
    image: "/images/product_5.png",
    badge: "New",
    bgColor: "#D4B896"
  },
  {
    id: "p6",
    name: "Rosehip hydrating facial mist",
    price: "$450 USD",
    volume: "100 ml",
    image: "/images/product_6.png",
    bgColor: "#C9A97A"
  },
  {
    id: "p7",
    name: "Jojoba and chamomile body oil",
    price: "$680 USD",
    volume: "200 ml",
    image: "/images/product_7.png",
    bgColor: "#D9BE9F"
  },
  {
    id: "p8",
    name: "Essential morning ritual set",
    price: "$1,200 USD",
    volume: "2 × 100 ml",
    image: "/images/product_8.png",
    badge: "Limited",
    bgColor: "#C5A06E"
  }
];

export default function ShopPage(): React.JSX.Element {
  return (
    <main className="w-full min-h-screen bg-[#FAFAF8] relative">
      <ShopNavbar />
      
      <div className="max-w-[1400px] mx-auto w-full">
        <ShopHeader />
        <FilterBar />
        
        {/* Grid Row 1 */}
        <section className="px-6 md:px-[60px]">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {ROW_1_PRODUCTS.map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} />
            ))}
          </div>
        </section>

        {/* Featured Banner */}
        <div className="px-6 md:px-[60px]">
          <FeaturedBanner />
        </div>

        {/* Grid Row 2 */}
        <section className="px-6 md:px-[60px] pb-[80px]">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {ROW_2_PRODUCTS.map((product, index) => (
              <ProductCard key={product.id} product={product} index={index + 4} />
            ))}
          </div>
        </section>
      </div>

      {/* Fixed Badges */}
      <div className="fixed bottom-6 right-6 flex flex-col gap-2 items-end z-40 pointer-events-none">
        <a
          href="#"
          className="inline-flex items-center gap-2 px-3 py-1.5 bg-white text-[#1a1a1a] rounded-full shadow-sm hover:shadow-md transition-all duration-300 font-sans text-[11px] font-medium tracking-[1px] uppercase pointer-events-auto"
        >
          <svg className="w-3.5 h-3.5 text-[#1a1a1a]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
          </svg>
          <span>Framer Commerce</span>
        </a>
        <a
          href="#"
          className="inline-flex items-center gap-2 px-3 py-1.5 bg-white text-[#1a1a1a] rounded-full shadow-sm hover:shadow-md transition-all duration-300 font-sans text-[11px] font-medium tracking-[1px] uppercase pointer-events-auto"
        >
          <svg className="w-3.5 h-3.5 text-[#1a1a1a]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M15 15l-2 5L9 9l11 4-5 2zm0 0l5 5M7.188 2.239l.777 2.897M5.136 7.965l-2.898-.777M13.95 4.05l-2.122 2.122m-5.657 5.656l-2.12 2.122" />
          </svg>
          <span>Made in Framer</span>
        </a>
      </div>
    </main>
  );
}
