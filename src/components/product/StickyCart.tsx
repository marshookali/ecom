"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Product } from "@/lib/products";
import { useCart } from "@/lib/CartContext";
import { useAuth } from "@/lib/AuthContext";

interface StickyCartProps {
  product: Product;
}

export default function StickyCart({ product }: StickyCartProps): React.JSX.Element {
  const [isVisible, setIsVisible] = useState(false);
  const { addItem } = useCart();
  const { isAuthenticated } = useAuth();
  const router = useRouter();
  const [addToCartStatus, setAddToCartStatus] = useState<"idle" | "success">("idle");

  useEffect(() => {
    const handleScroll = () => {
      // Show when scrolled past approx hero section (600px)
      setIsVisible(window.scrollY > 600);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleAddToCart = () => {
    if (!isAuthenticated) {
      router.push(`/signin?redirect=/product/${product.slug}`);
      return;
    }
    
    addItem(product, 1);
    setAddToCartStatus("success");
    setTimeout(() => setAddToCartStatus("idle"), 3000);
  };

  return (
    <>
      {/* DESKTOP STICKY TOP BAR */}
      <div 
        className={`hidden md:flex fixed top-[80px] left-0 w-full z-40 bg-[#FAFAF8]/95 backdrop-blur-[20px] border-b border-[#1A1A1A]/10 px-[60px] py-[16px] items-center justify-between transition-all duration-400 ease-out
          ${isVisible ? 'translate-y-0 opacity-100 shadow-sm' : '-translate-y-full opacity-0 pointer-events-none'}
        `}
      >
        <div className="flex flex-col">
          <span className="font-sans text-[#1A1A1A] text-[14px] font-medium">{product.name}</span>
          <span className="font-sans text-[#6B6B6B] text-[13px]">{product.price}</span>
        </div>
        <button
          onClick={handleAddToCart}
          className={`h-[44px] px-[32px] font-sans text-[13px] font-medium uppercase tracking-[0.5px] transition-all duration-400 ease-out focus:outline-none active:scale-[0.98]
            ${addToCartStatus === 'success' ? 'bg-[#2D5016] text-white' : 'bg-[#1A1A1A] text-white hover:bg-[#D4B896] hover:text-[#1A1A1A]'}
          `}
        >
          {addToCartStatus === 'success' ? 'Added ✓' : 'Add to cart'}
        </button>
      </div>

      {/* MOBILE STICKY BOTTOM BAR */}
      <div 
        className={`md:hidden fixed bottom-0 left-0 w-full z-40 bg-white border-t border-[#1A1A1A]/10 px-[24px] py-[16px] pb-safe flex items-center justify-between transition-all duration-400 ease-out
          ${isVisible ? 'translate-y-0 opacity-100 shadow-[0_-4px_20px_rgba(0,0,0,0.05)]' : 'translate-y-full opacity-0 pointer-events-none'}
        `}
      >
        <div className="flex flex-col mr-[16px]">
          <span className="font-sans text-[#1A1A1A] text-[16px] font-medium">{product.price}</span>
        </div>
        <button
          onClick={handleAddToCart}
          className={`flex-1 h-[48px] font-sans text-[14px] font-medium uppercase tracking-[0.5px] transition-all duration-400 ease-out focus:outline-none active:scale-[0.98]
            ${addToCartStatus === 'success' ? 'bg-[#2D5016] text-white' : 'bg-[#1A1A1A] text-white hover:bg-[#D4B896] hover:text-[#1A1A1A]'}
          `}
        >
          {addToCartStatus === 'success' ? 'Added ✓' : `Add to cart — ${product.price}`}
        </button>
      </div>
    </>
  );
}
