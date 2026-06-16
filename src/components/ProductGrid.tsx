import React from "react";
import Image from "next/image";
import Link from "next/link";

const categories = [
  {
    id: 1,
    name: "Skincare",
    description: "Explore Collection",
    image: "/images/product_1.png",
    shopCategory: "Face",
  },
  {
    id: 2,
    name: "Haircare",
    description: "Explore Collection",
    image: "/images/product_2.png",
    shopCategory: "Hair",
  },
  {
    id: 3,
    name: "Bath & Body",
    description: "Explore Collection",
    image: "/images/product_3.png",
    shopCategory: "Body",
  },
  {
    id: 4,
    name: "Fragrance",
    description: "Explore Collection",
    image: "/images/product_4.png",
    shopCategory: "Sets",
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
          {categories.map((category, index) => (
            <Link 
              href={`/shop?category=${category.shopCategory}`}
              key={category.id} 
              className="flex flex-col group cursor-pointer animate-fade-in focus:outline-none"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Card Image Container */}
              <div className="relative w-full aspect-[4/5] bg-[#D4B896] overflow-hidden transition-transform duration-500 ease-out group-hover:scale-[1.01]">
                <Image
                  src={category.image}
                  alt={category.name}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover object-center"
                />
              </div>
              
              {/* Product Details */}
              <div className="mt-4 flex flex-col">
                <h3 className="font-sans text-[#1A1A1A] text-[15px] md:text-base font-normal group-hover:underline">
                  {category.name}
                </h3>
                <p className="font-sans text-[#1A1A1A] text-[13px] md:text-sm font-normal mt-1 opacity-90">
                  {category.description}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>

    </section>
  );
}
