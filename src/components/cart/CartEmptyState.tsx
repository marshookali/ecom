"use client";

import React from "react";
import Link from "next/link";

export default function CartEmptyState(): React.JSX.Element {
  return (
    <div className="w-full min-h-[60vh] flex flex-col items-center justify-center animate-fade-in px-6">
      
      {/* Minimal Line Drawing (Simulated open palm or drop) */}
      <svg width="80" height="80" viewBox="0 0 100 100" fill="none" className="opacity-40">
        <path 
          d="M50 20 C 50 20, 25 50, 25 70 C 25 85, 35 95, 50 95 C 65 95, 75 85, 75 70 C 75 50, 50 20, 50 20 Z" 
          stroke="#D4B896" 
          strokeWidth="1.5" 
          strokeLinecap="round" 
          strokeLinejoin="round" 
        />
        <path 
          d="M50 40 L 50 60" 
          stroke="#D4B896" 
          strokeWidth="1.5" 
          strokeLinecap="round" 
        />
      </svg>

      <h1 className="font-display text-[#1A1A1A] text-[32px] font-normal mt-[32px] text-center">
        Your ritual awaits.
      </h1>
      
      <p className="font-sans text-[#4A4A4A] text-[15px] max-w-[400px] text-center mt-[12px] leading-[1.6]">
        Your cart is empty. Discover our formulations and begin your daily ritual.
      </p>

      <Link 
        href="/shop"
        className="mt-[32px] bg-[#1A1A1A] text-white font-sans text-[14px] font-medium tracking-[0.5px] uppercase px-[32px] py-[14px] hover:bg-[#D4B896] hover:text-[#1A1A1A] transition-colors duration-400 focus:outline-none"
      >
        Explore products
      </Link>
      
    </div>
  );
}
