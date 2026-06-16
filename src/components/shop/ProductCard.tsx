import React from "react";
import Image from "next/image";

export interface Product {
  id: string;
  name: string;
  price: string;
  volume: string;
  image: string;
  badge?: string;
  bgColor: string;
}

interface ProductCardProps {
  product: Product;
  index: number;
}

export default function ProductCard({ product, index }: ProductCardProps): React.JSX.Element {
  return (
    <div 
      className="flex flex-col group cursor-pointer animate-fade-in transition-transform duration-500 hover:-translate-y-2 ease-[cubic-bezier(0.25,0.46,0.45,0.94)]"
      style={{ animationDelay: `${index * 100}ms` }}
    >
      {/* Image Container */}
      <div 
        className="relative w-full aspect-[3/4] overflow-hidden"
        style={{ backgroundColor: product.bgColor }}
      >
        {/* Optional Badge */}
        {product.badge && (
          <div className="absolute top-4 left-4 z-10 bg-white text-[#1A1A1A] px-3 py-1.5 font-sans text-[11px] uppercase tracking-[1px] font-medium">
            {product.badge}
          </div>
        )}

        {/* Product Image */}
        <div className="absolute inset-0 p-[40px] flex items-center justify-center transition-transform duration-600 ease-out group-hover:scale-105">
          <div className="relative w-full h-full">
            <Image
              src={product.image}
              alt={product.name}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
              className="object-contain object-bottom drop-shadow-xl"
            />
          </div>
        </div>
      </div>
      
      {/* Info Container */}
      <div className="mt-4 flex flex-col text-left">
        <h3 className="font-sans text-[#1A1A1A] text-[14px] font-normal leading-[1.6]">
          {product.name}
        </h3>
        <p className="font-sans text-[#6B6B6B] text-[14px] font-normal mt-1 leading-[1.6]">
          {product.price}
        </p>
        <p className="font-sans text-[#6B6B6B] text-[12px] font-normal mt-0.5 leading-[1.6]">
          {product.volume}
        </p>
      </div>
    </div>
  );
}
