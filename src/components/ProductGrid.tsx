import React from "react";
import Image from "next/image";

const products = [
  {
    id: 1,
    name: "Organic kelp anti-ageing serum",
    price: "$1,000 USD",
    image: "/images/product_1.png",
  },
  {
    id: 2,
    name: "Organic argan hair oil",
    price: "$1,000 USD",
    image: "/images/product_2.png",
  },
  {
    id: 3,
    name: "Mandarin and coriander hand soap",
    price: "$500 USD",
    image: "/images/product_3.png",
  },
  {
    id: 4,
    name: "Sea kelp overnight mask",
    price: "$500 USD",
    image: "/images/product_4.png",
  },
];

export default function ProductGrid(): React.JSX.Element {
  return (
    <section className="relative w-full bg-[#FAFAF8] pt-20 lg:pt-24 pb-16 lg:pb-20">
      {/* Headline */}
      <div className="flex flex-col items-center justify-center mb-16 lg:mb-20 px-6 text-center mt-4">
        <span className="font-sans text-[11px] md:text-xs font-semibold tracking-[0.2em] text-[#1D4ED8] uppercase mb-4">
          The curated selection
        </span>
        <h2 className="font-display text-[#1A1A1A] text-4xl md:text-5xl lg:text-[56px] font-normal leading-tight mb-6">
          Sensory Categories
        </h2>
        <p className="font-display text-[#333333] text-xl md:text-2xl font-normal leading-relaxed max-w-2xl">
          Elevated skincare powered by natural remedies and made with artisanal care. Balanced and restorative treatments.
        </p>
      </div>

      {/* Grid */}
      <div className="px-6 md:px-10 lg:px-[60px]">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {products.map((product, index) => (
            <div 
              key={product.id} 
              className="flex flex-col group cursor-pointer animate-fade-in"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Card Image Container */}
              <div className="relative w-full aspect-[4/5] bg-[#D4B896] overflow-hidden transition-transform duration-500 ease-out group-hover:scale-[1.01]">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover object-center"
                />
              </div>
              
              {/* Product Details */}
              <div className="mt-4 flex flex-col">
                <h3 className="font-sans text-[#1A1A1A] text-[15px] md:text-base font-normal">
                  {product.name}
                </h3>
                <p className="font-sans text-[#1A1A1A] text-[13px] md:text-sm font-normal mt-1 opacity-90">
                  {product.price}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Badges (Bottom-Right Corner) */}
      <div className="absolute bottom-6 lg:bottom-10 right-6 lg:right-[40px] flex flex-col gap-2 items-end z-10 pointer-events-none">
        <a
          href="#"
          className="inline-flex items-center gap-2 px-3 py-1.5 bg-white text-[#1a1a1a] rounded-full shadow-sm hover:shadow-md transition-all duration-300 font-sans text-[11px] font-medium tracking-wide pointer-events-auto"
        >
          <svg className="w-3.5 h-3.5 text-[#1a1a1a]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
          </svg>
          <span>Framer Commerce</span>
        </a>
        <a
          href="#"
          className="inline-flex items-center gap-2 px-3 py-1.5 bg-white text-[#1a1a1a] rounded-full shadow-sm hover:shadow-md transition-all duration-300 font-sans text-[11px] font-medium tracking-wide pointer-events-auto"
        >
          <svg className="w-3.5 h-3.5 text-[#1a1a1a]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M15 15l-2 5L9 9l11 4-5 2zm0 0l5 5M7.188 2.239l.777 2.897M5.136 7.965l-2.898-.777M13.95 4.05l-2.122 2.122m-5.657 5.656l-2.12 2.122" />
          </svg>
          <span>Made in Framer</span>
        </a>
      </div>
    </section>
  );
}
