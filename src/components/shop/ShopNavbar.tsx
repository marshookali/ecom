"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";

export default function ShopNavbar(): React.JSX.Element {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-400 ease-in-out px-6 md:px-[60px] py-[28px] flex items-center justify-between ${
        scrolled
          ? "bg-[#FAFAF8]/90 backdrop-blur-[20px] shadow-sm"
          : "bg-transparent"
      }`}
    >
      {/* Left Logo */}
      <div className="flex-1">
        <Link
          href="/"
          className="font-display text-[#1A1A1A] text-2xl uppercase tracking-[2px] font-light focus:outline-none"
        >
          SOJA
        </Link>
      </div>

      {/* Center Links */}
      <div className="flex-shrink-0 flex items-center justify-center gap-8">
        <Link
          href="/shop"
          className="font-sans text-[#1A1A1A] text-[15px] font-bold uppercase tracking-wider hover:opacity-70 transition-opacity focus:outline-none"
        >
          SHOP
        </Link>
        <Link
          href="/contact"
          className="font-sans text-[#1A1A1A] text-[15px] font-bold uppercase tracking-wider hover:opacity-70 transition-opacity focus:outline-none hidden sm:block"
        >
          CONTACT
        </Link>
      </div>

      {/* Right Side */}
      <div className="flex-1 flex items-center justify-end gap-6 md:gap-8">
        <button
          type="button"
          aria-label="Search"
          className="flex items-center gap-2 text-[#1A1A1A] hover:opacity-70 transition-opacity focus:outline-none"
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="11" cy="11" r="8"></circle>
            <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
          </svg>
          <span className="font-sans text-[15px] font-bold uppercase tracking-wider hidden md:block mt-0.5">SEARCH</span>
        </button>

        <button
          type="button"
          aria-label="Cart"
          className="text-[#1A1A1A] hover:opacity-70 transition-opacity focus:outline-none"
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
            <line x1="3" y1="6" x2="21" y2="6"></line>
            <path d="M16 10a4 4 0 0 1-8 0"></path>
          </svg>
        </button>

        <button
          type="button"
          aria-label="User account"
          className="text-[#1A1A1A] hover:opacity-70 transition-opacity focus:outline-none"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"></path>
            <circle cx="12" cy="7" r="4"></circle>
          </svg>
        </button>
      </div>
    </nav>
  );
}
