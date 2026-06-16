import React from "react";
import Link from "next/link";

export default function Footer(): React.JSX.Element {
  return (
    <footer className="w-full bg-[#1A1A1A] text-white">
      {/* Tier 1 - Main Content */}
      <div className="w-full pt-[100px] pb-[80px]">
        <div className="max-w-[1400px] mx-auto px-6 md:px-[60px]">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 lg:gap-[60px]">
            
            {/* Column 1: Brand/Mission (2fr) */}
            <div className="lg:col-span-2 flex flex-col">
              <Link 
                href="/" 
                className="font-display text-[#FFFFFF] text-[28px] uppercase tracking-[3px] font-normal leading-none"
              >
                SOJA
              </Link>
              <p className="font-sans text-[14px] font-normal leading-[1.7] text-white/50 max-w-[320px] mt-[20px]">
                Rituals of natural skincare. Hand-crafted bioformulations from our laboratory in Stockholm.
              </p>

              {/* Newsletter */}
              <div className="mt-[48px] flex flex-col">
                <label htmlFor="newsletter-email" className="font-sans text-[12px] font-medium tracking-[1.5px] uppercase text-white/40 mb-[16px]">
                  Join our community
                </label>
                <div className="relative w-full max-w-[320px] group">
                  <input
                    type="email"
                    id="newsletter-email"
                    placeholder="Your email address"
                    className="w-full bg-transparent border-none border-b border-white/20 pb-3 font-sans text-[14px] text-white placeholder-white/30 focus:outline-none focus:border-white/60 transition-colors duration-400"
                  />
                  <button 
                    type="button" 
                    aria-label="Subscribe"
                    className="absolute right-0 top-0 text-white pb-3 group-hover:translate-x-1 transition-transform duration-300 ease-out"
                  >
                    →
                  </button>
                </div>
              </div>
            </div>

            {/* Column 2: Shop */}
            <div className="flex flex-col">
              <h3 className="font-sans text-[12px] font-medium tracking-[1.5px] uppercase text-white/40 mb-[28px]">
                Shop
              </h3>
              <ul className="flex flex-col gap-[14px]">
                {["All products", "Face care", "Body care", "Hair care", "Gift sets", "Travel sizes"].map((item) => (
                  <li key={item}>
                    <Link href="#" className="font-sans text-[14px] font-normal text-white/60 hover:text-white transition-colors duration-300">
                      {item}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3: Company */}
            <div className="flex flex-col">
              <h3 className="font-sans text-[12px] font-medium tracking-[1.5px] uppercase text-white/40 mb-[28px]">
                Company
              </h3>
              <ul className="flex flex-col gap-[14px]">
                {["Our story", "Ingredients", "Sustainability", "Journal", "Careers", "Press"].map((item) => (
                  <li key={item}>
                    <Link href="#" className="font-sans text-[14px] font-normal text-white/60 hover:text-white transition-colors duration-300">
                      {item}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 4: Connect */}
            <div className="flex flex-col">
              <h3 className="font-sans text-[12px] font-medium tracking-[1.5px] uppercase text-white/40 mb-[28px]">
                Connect
              </h3>
              <ul className="flex flex-col gap-[14px]">
                {["Contact us", "Instagram", "Pinterest", "Newsletter", "Stockists"].map((item) => (
                  <li key={item}>
                    <Link href="#" className="font-sans text-[14px] font-normal text-white/60 hover:text-white transition-colors duration-300 flex items-center group/link">
                      {item}
                      <span className="ml-1.5 text-[10px] opacity-0 group-hover/link:opacity-100 transition-opacity duration-200">↗</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

          </div>
        </div>
      </div>

      {/* Tier 2 - Bottom Bar */}
      <div className="w-full border-t border-white/[0.08]">
        <div className="max-w-[1400px] mx-auto px-6 md:px-[60px] py-[24px] flex flex-col md:flex-row justify-between items-center gap-4 text-center md:text-left">
          <p className="font-sans text-[12px] font-normal text-white/30">
            © 2026 SOJA Skincare. All rights reserved.
          </p>
          <div className="flex items-center gap-2 font-sans text-[12px] font-normal text-white/30">
            <Link href="#" className="hover:text-white/50 transition-colors">Privacy policy</Link>
            <span>·</span>
            <Link href="#" className="hover:text-white/50 transition-colors">Terms of service</Link>
          </div>
          <p className="font-sans text-[12px] font-normal text-white/30 hover:text-white/50 transition-colors duration-300 cursor-default">
            Made with care in Stockholm, Sweden
          </p>
        </div>
      </div>
    </footer>
  );
}
