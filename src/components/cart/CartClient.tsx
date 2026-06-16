"use client";

import React, { useEffect, useState } from "react";
import { useCart } from "@/lib/CartContext";
import CartContent from "./CartContent";
import CartEmptyState from "./CartEmptyState";

export default function CartClient(): React.JSX.Element {
  const { items, itemCount } = useCart();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return <div className="w-full min-h-screen bg-[#FAFAF8]"></div>;
  }

  const isEmpty = items.length === 0;

  return (
    <div className="w-full min-h-screen bg-[#FAFAF8] pt-[140px] pb-[60px]">
      
      {!isEmpty && (
        <div className="w-full max-w-[1200px] mx-auto px-6 md:px-[60px] mb-[40px] animate-fade-in">
          <h1 className="font-display text-[#1A1A1A] text-[42px] font-normal leading-[1.2]">
            Your ritual, gathered.
          </h1>
          <p className="font-sans text-[#4A4A4A] text-[15px] font-normal mt-[12px]">
            Review your items before completing your ritual.
          </p>
          <p className="font-sans text-[#6B6B6B] text-[14px] mt-[8px]">
            {itemCount} {itemCount === 1 ? 'item' : 'items'}
          </p>
        </div>
      )}

      {isEmpty ? <CartEmptyState /> : <CartContent />}
      
    </div>
  );
}
