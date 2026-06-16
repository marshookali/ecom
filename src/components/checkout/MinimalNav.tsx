"use client";

import React from "react";
import Link from "next/link";

export default function MinimalNav(): React.JSX.Element {
  return (
    <nav className="w-full h-[80px] px-6 md:px-[60px] flex items-center justify-between bg-[#FAFAF8]">
      {/* Left Logo */}
      <div className="flex-1">
        <Link
          href="/"
          className="font-display text-[#1A1A1A] text-[24px] uppercase tracking-[2px] font-normal focus:outline-none hover:opacity-70 transition-opacity"
        >
          SOJA
        </Link>
      </div>

      {/* Center Secure Note (Optional, hidden on very small screens) */}
      <div className="hidden sm:flex flex-shrink-0 items-center justify-center gap-2">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#6B6B6B" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
          <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
        </svg>
        <span className="font-sans text-[12px] font-medium tracking-[1.5px] uppercase text-[#6B6B6B]">
          Secure checkout
        </span>
      </div>

      {/* Right Side */}
      <div className="flex-1 flex items-center justify-end">
        <Link
          href="/cart"
          className="font-sans text-[13px] text-[#6B6B6B] hover:text-[#1A1A1A] hover:underline transition-colors focus:outline-none"
        >
          ← Return to cart
        </Link>
      </div>
    </nav>
  );
}
