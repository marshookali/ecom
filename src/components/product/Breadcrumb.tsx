import React from "react";
import Link from "next/link";
import { Product } from "@/lib/products";

interface BreadcrumbProps {
  product: Product;
}

export default function Breadcrumb({ product }: BreadcrumbProps): React.JSX.Element {
  return (
    <div className="w-full max-w-[1400px] mx-auto px-6 md:px-[60px] pt-[120px] pb-[24px] animate-fade-in" style={{ animationDuration: '600ms' }}>
      <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2">
        <Link 
          href="/shop" 
          className="font-sans text-[12px] font-normal text-[#6B6B6B] hover:text-[#1A1A1A] transition-colors focus:outline-none"
        >
          Shop
        </Link>
        <span className="text-[#6B6B6B] font-sans text-[10px] mx-1">/</span>
        <Link 
          href={`/shop?category=${product.category.toLowerCase()}`} 
          className="font-sans text-[12px] font-normal text-[#6B6B6B] hover:text-[#1A1A1A] transition-colors focus:outline-none"
        >
          {product.category}
        </Link>
        <span className="text-[#6B6B6B] font-sans text-[10px] mx-1">/</span>
        <span className="font-sans text-[12px] font-normal text-[#1A1A1A]">
          {product.name}
        </span>
      </nav>
    </div>
  );
}
