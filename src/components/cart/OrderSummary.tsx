"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useCart, formatPrice } from "@/lib/CartContext";

export default function OrderSummary(): React.JSX.Element {
  const { cartTotal } = useCart();
  const [isPromoOpen, setIsPromoOpen] = useState(false);

  // Example threshold for free shipping
  const freeShippingThreshold = 200;
  const isFreeShipping = cartTotal >= freeShippingThreshold;

  return (
    <div className="bg-[#FFFFFF] p-[40px] border border-[rgba(26,26,26,0.06)] md:sticky md:top-[140px] animate-fade-in" style={{ animationDelay: '0.6s', animationFillMode: 'both' }}>
      <h2 className="font-sans text-[12px] font-medium tracking-[1.5px] uppercase text-[#6B6B6B] mb-[24px]">
        Order summary
      </h2>

      <div className="flex justify-between items-center mb-[16px]">
        <span className="font-sans text-[14px] font-normal text-[#4A4A4A]">Subtotal</span>
        <span className="font-sans text-[14px] font-normal text-[#1A1A1A]">{formatPrice(cartTotal)}</span>
      </div>

      <div className="flex justify-between items-center mb-[16px]">
        <span className="font-sans text-[14px] font-normal text-[#4A4A4A]">Shipping</span>
        <span className={`font-sans text-[14px] font-normal ${isFreeShipping ? 'text-[#1A1A1A]' : 'text-[#6B6B6B] italic'}`}>
          {isFreeShipping ? "Free" : "Calculated at checkout"}
        </span>
      </div>

      <div className="flex justify-between items-center mb-[16px]">
        <span className="font-sans text-[14px] font-normal text-[#4A4A4A]">Tax</span>
        <span className="font-sans text-[14px] font-normal text-[#6B6B6B] italic">Calculated at checkout</span>
      </div>

      <div className="w-full h-[1px] bg-[rgba(26,26,26,0.08)] my-[24px]"></div>

      <div className="flex justify-between items-baseline">
        <span className="font-sans text-[16px] font-medium text-[#1A1A1A]">Total</span>
        <span className="font-sans text-[24px] font-normal text-[#1A1A1A]">{formatPrice(cartTotal)}</span>
      </div>
      <p className="font-sans text-[12px] text-[#6B6B6B] mt-[8px]">
        Shipping & taxes calculated at checkout
      </p>

      <Link 
        href="/checkout"
        className="w-full h-[56px] mt-[32px] bg-[#1A1A1A] flex items-center justify-center text-white font-sans text-[14px] font-medium tracking-[0.5px] uppercase hover:bg-[#D4B896] hover:text-[#1A1A1A] transition-colors duration-400 focus:outline-none active:scale-[0.98]"
      >
        Proceed to checkout
      </Link>

      {/* Express Checkout */}
      <div className="mt-[20px] flex flex-col items-center">
        <span className="font-sans text-[12px] text-[#6B6B6B] mb-[12px]">Or express checkout</span>
        <div className="flex flex-row w-full gap-[12px]">
          <button className="flex-1 h-[48px] border border-[#1A1A1A] flex items-center justify-center hover:bg-[#F5F0E8] transition-colors focus:outline-none">
             <span className="font-sans text-[12px] font-medium uppercase tracking-[0.5px] text-[#1A1A1A]">Apple Pay</span>
          </button>
          <button className="flex-1 h-[48px] border border-[#1A1A1A] flex items-center justify-center hover:bg-[#F5F0E8] transition-colors focus:outline-none">
             <span className="font-sans text-[12px] font-medium uppercase tracking-[0.5px] text-[#1A1A1A]">Google Pay</span>
          </button>
        </div>
      </div>

      {/* Promo Code */}
      <div className="mt-[24px]">
        <button 
          onClick={() => setIsPromoOpen(!isPromoOpen)}
          className="font-sans text-[13px] text-[#6B6B6B] hover:underline focus:outline-none transition-all"
        >
          Add promo code
        </button>
        {isPromoOpen && (
          <div className="mt-[12px] flex items-center border-b border-[#1A1A1A]/20 pb-[4px]">
            <input 
              type="text" 
              placeholder="Enter code" 
              className="flex-grow bg-transparent border-none font-sans text-[14px] text-[#1A1A1A] focus:outline-none placeholder:text-[#6B6B6B]/60"
            />
            <button className="font-sans text-[13px] text-[#1A1A1A] hover:opacity-70 focus:outline-none ml-[12px]">
              Apply →
            </button>
          </div>
        )}
      </div>

      {/* Trust Indicators */}
      <div className="mt-[32px] flex flex-col gap-[12px]">
        <div className="flex items-center gap-[12px]">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#6B6B6B" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
            <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
          </svg>
          <span className="font-sans text-[12px] text-[#6B6B6B]">Secure checkout</span>
        </div>
        <div className="flex items-center gap-[12px]">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#6B6B6B" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M2 12a10 10 0 1 0 10-10 10 10 0 0 0-10 10z"></path>
            <path d="m9 12 2 2 4-4"></path>
          </svg>
          <span className="font-sans text-[12px] text-[#6B6B6B]">Free returns within 30 days</span>
        </div>
      </div>

    </div>
  );
}
