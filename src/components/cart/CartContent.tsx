"use client";

import React from "react";
import Link from "next/link";
import { useCart } from "@/lib/CartContext";
import CartItemRow from "./CartItemRow";
import OrderSummary from "./OrderSummary";

export default function CartContent(): React.JSX.Element {
  const { items } = useCart();

  return (
    <div className="w-full max-w-[1200px] mx-auto px-6 md:px-[60px]">
      <div className="flex flex-col lg:flex-row gap-[40px] lg:gap-[80px]">
        
        {/* Left Column - Cart Items */}
        <div className="w-full lg:w-[60%] flex flex-col">
          <div className="flex flex-col border-t border-[rgba(26,26,26,0.08)]">
            {items.map((item, index) => (
              <div 
                key={item.product.id} 
                className="animate-fade-in" 
                style={{ animationDelay: `${index * 0.1}s`, animationFillMode: 'both' }}
              >
                <CartItemRow item={item} />
              </div>
            ))}
          </div>
          
          <Link 
            href="/shop"
            className="group flex items-center font-sans text-[14px] text-[#1A1A1A] hover:text-[#D4B896] transition-colors duration-300 focus:outline-none mt-[40px] mb-[40px] lg:mb-0 w-fit"
          >
            <span className="mr-2 transition-transform duration-300 group-hover:-translate-x-[4px]">←</span>
            Continue shopping
          </Link>
        </div>

        {/* Right Column - Order Summary */}
        <div className="w-full lg:w-[40%]">
          <OrderSummary />
        </div>
      </div>
    </div>
  );
}
