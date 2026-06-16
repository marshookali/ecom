"use client";

import React, { useEffect, useRef, useState } from "react";
import { Product, getRelatedProducts } from "@/lib/products";
import ProductCard from "@/components/shop/ProductCard";

interface RelatedProductsProps {
  product: Product;
}

export default function RelatedProducts({ product }: RelatedProductsProps): React.JSX.Element {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const relatedProducts = getRelatedProducts(product, 3);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section 
      ref={sectionRef}
      className={`w-full max-w-[1400px] mx-auto px-6 md:px-[60px] mt-[100px] pt-[80px] pb-[80px] border-t border-[#1A1A1A]/10 transition-all duration-800 ease-out transform
        ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-[40px] opacity-0'}
      `}
    >
      <div className="mb-[40px]">
        <h2 className="font-display text-[#1A1A1A] text-[36px] font-normal mb-[8px]">
          Complete your ritual
        </h2>
        <p className="font-sans text-[#6B6B6B] text-[14px] font-normal">
          Products designed to complement this formulation.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-y-[40px] gap-x-[16px]">
        {relatedProducts.map((relProduct, index) => (
          <ProductCard key={relProduct.id} product={relProduct} index={index} />
        ))}
      </div>
    </section>
  );
}
