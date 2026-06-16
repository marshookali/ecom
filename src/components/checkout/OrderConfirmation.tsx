"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useCart } from "@/lib/CartContext";

export default function OrderConfirmation(): React.JSX.Element {
  const { items } = useCart();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    // Scroll to top upon showing confirmation
    window.scrollTo(0, 0);
  }, []);

  if (!mounted) return <div className="min-h-[80vh]"></div>;

  return (
    <div className="w-full min-h-[80vh] flex flex-col items-center justify-center px-6 animate-fade-in" style={{ animationDuration: "1s" }}>
      
      {/* Animated Checkmark */}
      <div className="relative w-[64px] h-[64px] mb-[32px]">
        <svg className="w-full h-full" viewBox="0 0 64 64" fill="none">
          <circle 
            cx="32" cy="32" r="30" 
            stroke="#D4B896" strokeWidth="1.5" 
            strokeDasharray="189" strokeDashoffset="0" 
            className="animate-[stroke_0.8s_ease-out_forwards]" 
            style={{ strokeDasharray: 189, strokeDashoffset: 189 }}
          />
          <path 
            d="M20 34 L28 42 L44 24" 
            stroke="#D4B896" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"
            strokeDasharray="40" strokeDashoffset="0"
            className="animate-[stroke_0.5s_ease-out_0.6s_forwards]"
            style={{ strokeDasharray: 40, strokeDashoffset: 40 }}
          />
        </svg>
      </div>

      <h1 className="font-display text-[#1A1A1A] text-[42px] font-normal leading-[1.2] text-center mb-[16px]">
        Thank you
      </h1>
      
      <p className="font-display italic text-[#4A4A4A] text-[24px] font-normal text-center mb-[32px]">
        Your ritual is beginning.
      </p>

      <div className="flex flex-col items-center border-t border-[rgba(26,26,26,0.08)] pt-[32px] mt-[8px]">
        <p className="font-sans text-[14px] font-medium text-[#1A1A1A] mb-[12px]">
          Order #SOJA-2026-{Math.floor(1000 + Math.random() * 9000)}
        </p>
        <p className="font-sans text-[14px] text-[#6B6B6B] mb-[12px] text-center max-w-[300px]">
          We've sent a confirmation to your email.
        </p>
        <p className="font-sans text-[14px] text-[#4A4A4A] mb-[40px]">
          Arriving 3–5 business days
        </p>

        <Link 
          href="/shop"
          className="font-sans text-[14px] text-[#1A1A1A] hover:text-[#D4B896] hover:underline transition-colors focus:outline-none"
        >
          Continue shopping
        </Link>
      </div>
    </div>
  );
}
