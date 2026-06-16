"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCart } from "@/lib/CartContext";
import { useAuth } from "@/lib/AuthContext";
import { useState } from "react";

export default function Hero(): React.JSX.Element {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const { itemCount, isBouncing } = useCart();
  const { isAuthenticated, signOut } = useAuth();
  const router = useRouter();

  useEffect(() => {
    // Navbar scroll listener
    const handleNavScroll = () => {
      const heroHeight = containerRef.current?.offsetHeight || window.innerHeight;
      setScrolled(window.scrollY > heroHeight - 80);
    };
    window.addEventListener("scroll", handleNavScroll, { passive: true });
    handleNavScroll();

    // Parallax Scroll event fallback for browsers without native CSS Scroll-Driven Animations support.
    const supportsScrollTimeline =
      typeof window !== "undefined" &&
      window.CSS &&
      window.CSS.supports &&
      window.CSS.supports("(animation-timeline: view()) and (animation-range: entry)");

    let handleParallaxScroll: () => void;

    if (!supportsScrollTimeline) {
      handleParallaxScroll = (): void => {
        if (!containerRef.current || !bgRef.current) return;
        const rect = containerRef.current.getBoundingClientRect();
        const windowHeight = window.innerHeight;

        if (rect.top < windowHeight && rect.bottom > 0) {
          const totalDuration = rect.height + windowHeight;
          const currentProgress = windowHeight - rect.top;
          const scrollPercent = Math.min(Math.max(currentProgress / totalDuration, 0), 1);
          
          const translateY = scrollPercent * 60;
          const scale = 1.02 + scrollPercent * 0.06;
          bgRef.current.style.transform = `scale(${scale}) translateY(${translateY}px)`;
        }
      };

      window.addEventListener("scroll", handleParallaxScroll, { passive: true });
      handleParallaxScroll();
    }

    return () => {
      window.removeEventListener("scroll", handleNavScroll);
      if (handleParallaxScroll) {
        window.removeEventListener("scroll", handleParallaxScroll);
      }
    };
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative w-full h-screen min-h-[650px] bg-[#1A0F0A] overflow-hidden parallax-container"
      aria-label="SOJA Luxury Skincare Hero Banner"
    >
      {/* Background Image with subtle parallax */}
      <div className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none select-none z-0">
        {/* Soft vignette overlay to ensure readability */}
        <div className="absolute inset-0 bg-gradient-to-tr from-[#1A0F0A]/90 via-[#1A0F0A]/40 to-transparent z-10 pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/30 z-10 pointer-events-none" />

        <div
          ref={bgRef}
          className="absolute -top-[10%] left-0 w-full h-[120%] parallax-bg"
        >
          <Image
            src="/images/hero_rocks.png"
            alt="SOJA premium organic skincare tube resting on wet dark river stones with water flow and moody ambient lighting"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center scale-[1.02] origin-bottom"
          />
        </div>
      </div>

      {/* Navigation Bar */}
      <nav className={`fixed top-0 left-0 w-full flex items-center justify-between z-50 transition-all duration-400 ease-in-out px-6 md:px-[60px] ${scrolled ? 'py-[28px] bg-[#FAFAF8]/90 backdrop-blur-[20px] shadow-sm' : 'py-8 bg-transparent'}`}>
        {/* Left Side */}
        <div className="flex-1 flex items-center gap-[16px]">
          <button
            onClick={() => setIsMobileMenuOpen(true)}
            className={`md:hidden focus:outline-none transition-colors ${scrolled ? 'text-[#1A1A1A]' : 'text-white'}`}
            aria-label="Open Menu"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="3" y1="12" x2="21" y2="12"></line>
              <line x1="3" y1="6" x2="21" y2="6"></line>
              <line x1="3" y1="18" x2="21" y2="18"></line>
            </svg>
          </button>
          <Link
            href="/"
            className={`font-display text-2xl lg:text-3xl font-light tracking-[0.2em] hover:text-accent transition-colors duration-300 focus:outline-none focus:ring-1 focus:ring-accent rounded-sm ${scrolled ? 'text-[#1A1A1A]' : 'text-white'}`}
          >
            SOJA
          </Link>
        </div>

        {/* Center Links (Desktop only) */}
        <div className="flex-shrink-0 hidden md:flex items-center justify-center gap-8">
          <Link
            href="/shop"
            className={`font-sans text-[15px] font-bold uppercase tracking-wider hover:opacity-70 transition-colors focus:outline-none ${scrolled ? 'text-[#1A1A1A]' : 'text-white'}`}
          >
            SHOP
          </Link>
          <Link
            href="/contact"
            className={`font-sans text-[15px] font-bold uppercase tracking-wider hover:opacity-70 transition-colors focus:outline-none ${scrolled ? 'text-[#1A1A1A]' : 'text-white'}`}
          >
            CONTACT
          </Link>
        </div>

        {/* Right Side */}
        <div className="flex-1 flex items-center justify-end gap-6 md:gap-8">
          <button
            type="button"
            aria-label="Search"
            className={`flex items-center gap-2 hover:opacity-70 transition-colors focus:outline-none ${scrolled ? 'text-[#1A1A1A]' : 'text-white'}`}
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="11" cy="11" r="8"></circle>
              <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
            </svg>
            <span className="font-sans text-[15px] font-bold uppercase tracking-wider hidden md:block mt-0.5">SEARCH</span>
          </button>

          <Link
            href="/cart"
            aria-label="Cart"
            className={`relative hover:opacity-70 transition-all focus:outline-none ${isBouncing ? 'scale-110' : ''} ${scrolled ? 'text-[#1A1A1A]' : 'text-white'}`}
            style={{ transitionDuration: '300ms', transitionTimingFunction: 'cubic-bezier(0.175, 0.885, 0.32, 1.275)' }}
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
              <line x1="3" y1="6" x2="21" y2="6"></line>
              <path d="M16 10a4 4 0 0 1-8 0"></path>
            </svg>
            {itemCount > 0 && (
              <span className={`absolute -top-1.5 -right-2 text-[10px] font-bold w-4 h-4 flex items-center justify-center rounded-full transition-colors ${scrolled ? 'bg-[#1A1A1A] text-white' : 'bg-white text-[#1A1A1A]'}`}>
                {itemCount}
              </span>
            )}
          </Link>

          <button
            type="button"
            onClick={() => isAuthenticated ? router.push("/account") : router.push("/signin")}
            aria-label={isAuthenticated ? "Account" : "Sign in"}
            className={`hover:opacity-70 transition-colors focus:outline-none flex items-center justify-center gap-2 ${scrolled ? 'text-[#1A1A1A]' : 'text-white'}`}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill={isAuthenticated ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"></path>
              <circle cx="12" cy="7" r="4"></circle>
            </svg>
          </button>
        </div>
      </nav>

      {/* Typography Block & Badges (Bottom-Right quadrant on desktop) */}
      <div className="absolute inset-0 flex flex-col justify-end items-end z-15 p-6 md:p-12 lg:p-[60px] lg:pb-[80px]">
        <div className="w-full max-w-[420px] md:max-w-[480px] lg:mr-[40px] xl:mr-[80px] text-right flex flex-col items-end gap-6 animate-fade-in">

          {/* Main Headline */}
          <h1 className="font-display text-4xl sm:text-[2.75rem] lg:text-[3.25rem] font-light text-white leading-[1.1] tracking-wide text-shadow-sm">
            Rituals of<br />
            natural skincare
          </h1>

          {/* Paragraph */}
          <p className="font-sans text-white/80 text-sm md:text-base max-w-[320px] leading-relaxed tracking-wide text-shadow-sm">
            Experience the ritual of SOJA skincare. Our award-winning bioformulations are hand-crafted and balanced with ethically-sourced ingredients from our laboratory in Sweden.
          </p>


        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 bg-[#1A1A1A] z-50 flex flex-col px-6 py-8 md:hidden animate-fade-in">
          <div className="flex justify-between items-center w-full">
            <Link href="/" className="font-display text-white text-2xl font-light tracking-[0.2em]" onClick={() => setIsMobileMenuOpen(false)}>
              SOJA
            </Link>
            <button onClick={() => setIsMobileMenuOpen(false)} className="text-white focus:outline-none">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
            </button>
          </div>
          <div className="flex flex-col mt-20 gap-8">
            <Link
              href="/shop"
              onClick={() => setIsMobileMenuOpen(false)}
              className="font-display text-[40px] text-white hover:opacity-70 transition-opacity focus:outline-none"
            >
              Shop
            </Link>
            <Link
              href="/contact"
              onClick={() => setIsMobileMenuOpen(false)}
              className="font-display text-[40px] text-white hover:opacity-70 transition-opacity focus:outline-none"
            >
              Contact
            </Link>
          </div>
        </div>
      )}
    </section>
  );
}
