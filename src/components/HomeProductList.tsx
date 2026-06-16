import React from "react";
import Link from "next/link";
import ProductCard from "@/components/shop/ProductCard";
import { ALL_PRODUCTS } from "@/lib/products";

// We'll just slice the first 8 for the latest products
const LATEST_PRODUCTS = ALL_PRODUCTS.slice(0, 8);

export default function HomeProductList(): React.JSX.Element {
  return (
    <section className="w-full bg-[#FFFFFF] py-20 lg:py-24">
      <div className="max-w-[1400px] mx-auto px-6 md:px-[60px]">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 lg:mb-16 gap-6">
          <div className="flex flex-col">
            <h2 className="font-display text-[#1A1A1A] text-3xl md:text-4xl lg:text-[42px] font-normal leading-tight mb-2">
              Latest Arrivals
            </h2>
            <p className="font-sans text-[#6B6B6B] text-[15px] font-normal">
              Discover our newest organic bioformulations.
            </p>
          </div>
          <Link 
            href="/shop"
            className="inline-flex items-center justify-center border border-[#1A1A1A] px-6 py-3 font-sans text-[#1A1A1A] text-[13px] uppercase tracking-[1px] hover:bg-[#1A1A1A] hover:text-white transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#1A1A1A]"
          >
            View All Products
          </Link>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {LATEST_PRODUCTS.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
