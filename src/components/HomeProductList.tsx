import React from "react";
import Link from "next/link";
import ProductCard, { Product } from "@/components/shop/ProductCard";

const LATEST_PRODUCTS: Product[] = [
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
  },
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
