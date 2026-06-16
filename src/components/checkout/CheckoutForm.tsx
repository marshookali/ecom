"use client";

import React, { useState } from "react";

interface CheckoutFormProps {
  onComplete: () => void;
  shippingCost: number;
  setShippingCost: (cost: number) => void;
}

export default function CheckoutForm({ onComplete, shippingCost, setShippingCost }: CheckoutFormProps): React.JSX.Element {
  const [isProcessing, setIsProcessing] = useState(false);
  const [shippingMethod, setShippingMethod] = useState<"standard" | "express">("standard");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);
    // Simulate network request
    setTimeout(() => {
      onComplete();
    }, 1500);
  };

  const handleShippingChange = (method: "standard" | "express") => {
    setShippingMethod(method);
    setShippingCost(method === "standard" ? 0 : 25);
  };

  return (
    <form onSubmit={handleSubmit} className="w-full flex flex-col gap-[48px] animate-fade-in" style={{ animationDelay: '0.2s', animationFillMode: 'both' }}>
      
      {/* SECTION 1: CONTACT */}
      <section>
        <h2 className="font-sans text-[12px] font-medium tracking-[1.5px] uppercase text-[#6B6B6B] mb-[20px]">
          Contact
        </h2>
        <div className="flex flex-col">
          <label htmlFor="email" className="sr-only">Email address</label>
          <input 
            type="email" 
            id="email" 
            required
            placeholder="your@email.com" 
            className="w-full h-[52px] bg-transparent border-none border-b border-[rgba(26,26,26,0.15)] font-sans text-[15px] text-[#1A1A1A] focus:outline-none focus:border-[#1A1A1A] transition-colors placeholder:text-[rgba(26,26,26,0.3)] rounded-none"
          />
          <p className="font-sans text-[12px] text-[#6B6B6B] mt-[8px]">
            We'll send your order confirmation here.
          </p>
        </div>
      </section>

      {/* SECTION 2: SHIPPING ADDRESS */}
      <section>
        <h2 className="font-sans text-[12px] font-medium tracking-[1.5px] uppercase text-[#6B6B6B] mb-[20px]">
          Shipping
        </h2>
        <div className="flex flex-col gap-[16px]">
          
          {/* Country */}
          <div className="relative">
            <select 
              required
              className="w-full h-[52px] bg-transparent border-none border-b border-[rgba(26,26,26,0.15)] font-sans text-[15px] text-[#1A1A1A] focus:outline-none focus:border-[#1A1A1A] transition-colors appearance-none rounded-none cursor-pointer"
            >
              <option value="US">United States</option>
              <option value="UK">United Kingdom</option>
              <option value="CA">Canada</option>
              <option value="AU">Australia</option>
            </select>
            <div className="absolute right-0 top-0 h-[52px] flex items-center pointer-events-none text-[#1A1A1A]">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="6 9 12 15 18 9"></polyline>
              </svg>
            </div>
          </div>

          {/* Name Row */}
          <div className="flex flex-row gap-[16px]">
            <input type="text" required placeholder="First name" className="w-1/2 h-[52px] bg-transparent border-none border-b border-[rgba(26,26,26,0.15)] font-sans text-[15px] text-[#1A1A1A] focus:outline-none focus:border-[#1A1A1A] transition-colors placeholder:text-[rgba(26,26,26,0.3)] rounded-none" />
            <input type="text" required placeholder="Last name" className="w-1/2 h-[52px] bg-transparent border-none border-b border-[rgba(26,26,26,0.15)] font-sans text-[15px] text-[#1A1A1A] focus:outline-none focus:border-[#1A1A1A] transition-colors placeholder:text-[rgba(26,26,26,0.3)] rounded-none" />
          </div>

          {/* Address */}
          <input type="text" required placeholder="Address" className="w-full h-[52px] bg-transparent border-none border-b border-[rgba(26,26,26,0.15)] font-sans text-[15px] text-[#1A1A1A] focus:outline-none focus:border-[#1A1A1A] transition-colors placeholder:text-[rgba(26,26,26,0.3)] rounded-none" />
          <input type="text" placeholder="Apartment, suite, etc. (optional)" className="w-full h-[52px] bg-transparent border-none border-b border-[rgba(26,26,26,0.15)] font-sans text-[15px] text-[#1A1A1A] focus:outline-none focus:border-[#1A1A1A] transition-colors placeholder:text-[rgba(26,26,26,0.3)] rounded-none" />

          {/* City / Postal */}
          <div className="flex flex-row gap-[16px]">
            <input type="text" required placeholder="City" className="w-1/2 h-[52px] bg-transparent border-none border-b border-[rgba(26,26,26,0.15)] font-sans text-[15px] text-[#1A1A1A] focus:outline-none focus:border-[#1A1A1A] transition-colors placeholder:text-[rgba(26,26,26,0.3)] rounded-none" />
            <input type="text" required placeholder="Postal code" className="w-1/2 h-[52px] bg-transparent border-none border-b border-[rgba(26,26,26,0.15)] font-sans text-[15px] text-[#1A1A1A] focus:outline-none focus:border-[#1A1A1A] transition-colors placeholder:text-[rgba(26,26,26,0.3)] rounded-none" />
          </div>

          {/* Phone */}
          <input type="tel" placeholder="Phone number (for delivery updates)" className="w-full h-[52px] bg-transparent border-none border-b border-[rgba(26,26,26,0.15)] font-sans text-[15px] text-[#1A1A1A] focus:outline-none focus:border-[#1A1A1A] transition-colors placeholder:text-[rgba(26,26,26,0.3)] rounded-none" />
        </div>
      </section>

      {/* SECTION 3: SHIPPING METHOD */}
      <section>
        <h2 className="font-sans text-[12px] font-medium tracking-[1.5px] uppercase text-[#6B6B6B] mb-[20px]">
          Shipping method
        </h2>
        <div className="flex flex-col gap-[12px]">
          
          <div 
            onClick={() => handleShippingChange("standard")}
            className={`w-full flex flex-row items-center justify-between p-[16px] border cursor-pointer transition-colors duration-300
              ${shippingMethod === 'standard' ? 'border-[#1A1A1A] bg-[#F5F0E8]' : 'border-[rgba(26,26,26,0.08)] hover:border-[rgba(26,26,26,0.2)]'}
            `}
          >
            <div className="flex flex-row items-center gap-[16px]">
              {/* Custom Radio */}
              <div className="relative flex items-center justify-center w-[20px] h-[20px]">
                <div className={`w-[20px] h-[20px] rounded-full border-[1.5px] ${shippingMethod === 'standard' ? 'border-[#1A1A1A]' : 'border-[#6B6B6B]'}`}></div>
                {shippingMethod === 'standard' && <div className="absolute w-[8px] h-[8px] rounded-full bg-[#1A1A1A]"></div>}
              </div>
              <div className="flex flex-col">
                <span className="font-sans text-[14px] text-[#1A1A1A] font-normal">Standard shipping</span>
                <span className="font-sans text-[12px] text-[#6B6B6B] mt-[2px]">3–5 business days</span>
              </div>
            </div>
            <span className="font-sans text-[14px] text-[#4A7C59]">Free</span>
          </div>

          <div 
            onClick={() => handleShippingChange("express")}
            className={`w-full flex flex-row items-center justify-between p-[16px] border cursor-pointer transition-colors duration-300
              ${shippingMethod === 'express' ? 'border-[#1A1A1A] bg-[#F5F0E8]' : 'border-[rgba(26,26,26,0.08)] hover:border-[rgba(26,26,26,0.2)]'}
            `}
          >
            <div className="flex flex-row items-center gap-[16px]">
              {/* Custom Radio */}
              <div className="relative flex items-center justify-center w-[20px] h-[20px]">
                <div className={`w-[20px] h-[20px] rounded-full border-[1.5px] ${shippingMethod === 'express' ? 'border-[#1A1A1A]' : 'border-[#6B6B6B]'}`}></div>
                {shippingMethod === 'express' && <div className="absolute w-[8px] h-[8px] rounded-full bg-[#1A1A1A]"></div>}
              </div>
              <div className="flex flex-col">
                <span className="font-sans text-[14px] text-[#1A1A1A] font-normal">Express shipping</span>
                <span className="font-sans text-[12px] text-[#6B6B6B] mt-[2px]">1–2 business days</span>
              </div>
            </div>
            <span className="font-sans text-[14px] text-[#6B6B6B]">$25 USD</span>
          </div>

        </div>
      </section>

      {/* SECTION 4: PAYMENT (Mock) */}
      <section>
        <h2 className="font-sans text-[12px] font-medium tracking-[1.5px] uppercase text-[#6B6B6B] mb-[20px]">
          Payment
        </h2>
        <div className="flex flex-col gap-[16px] border border-[rgba(26,26,26,0.08)] p-[24px]">
          <input type="text" required placeholder="Card number (1234 5678 9012 3456)" className="w-full h-[52px] bg-transparent border-none border-b border-[rgba(26,26,26,0.15)] font-sans text-[15px] text-[#1A1A1A] focus:outline-none focus:border-[#1A1A1A] transition-colors placeholder:text-[rgba(26,26,26,0.3)] rounded-none" />
          <div className="flex flex-row gap-[16px]">
            <input type="text" required placeholder="Expiry date (MM/YY)" className="w-1/2 h-[52px] bg-transparent border-none border-b border-[rgba(26,26,26,0.15)] font-sans text-[15px] text-[#1A1A1A] focus:outline-none focus:border-[#1A1A1A] transition-colors placeholder:text-[rgba(26,26,26,0.3)] rounded-none" />
            <input type="text" required placeholder="Security code (CVC)" className="w-1/2 h-[52px] bg-transparent border-none border-b border-[rgba(26,26,26,0.15)] font-sans text-[15px] text-[#1A1A1A] focus:outline-none focus:border-[#1A1A1A] transition-colors placeholder:text-[rgba(26,26,26,0.3)] rounded-none" />
          </div>
          <input type="text" required placeholder="Name on card" className="w-full h-[52px] bg-transparent border-none border-b border-[rgba(26,26,26,0.15)] font-sans text-[15px] text-[#1A1A1A] focus:outline-none focus:border-[#1A1A1A] transition-colors placeholder:text-[rgba(26,26,26,0.3)] rounded-none" />
        </div>
      </section>

      {/* SECTION 5: COMPLETE */}
      <section className="pt-[24px] border-t border-[rgba(26,26,26,0.08)]">
        <label className="flex flex-row items-center gap-[12px] cursor-pointer mb-[24px] group">
          <input type="checkbox" required className="w-0 h-0 opacity-0 absolute" />
          <div className="w-[18px] h-[18px] border-[1.5px] border-[#1A1A1A] flex items-center justify-center transition-colors group-hover:bg-[rgba(26,26,26,0.05)]">
            <svg className="w-[12px] h-[12px] opacity-0 group-has-[:checked]:opacity-100 transition-opacity" viewBox="0 0 24 24" fill="none" stroke="#1A1A1A" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="20 6 9 17 4 12"></polyline>
            </svg>
          </div>
          <span className="font-sans text-[13px] text-[#4A4A4A]">
            I agree to the <span className="text-[#1A1A1A] underline">terms</span> and <span className="text-[#1A1A1A] underline">privacy policy</span>
          </span>
        </label>

        <button 
          type="submit"
          disabled={isProcessing}
          className={`w-full h-[56px] bg-[#1A1A1A] text-white font-sans text-[14px] font-medium tracking-[0.5px] uppercase transition-all duration-400 focus:outline-none active:scale-[0.98]
            ${isProcessing ? 'opacity-80 cursor-wait' : 'hover:bg-[#D4B896] hover:text-[#1A1A1A]'}
          `}
        >
          {isProcessing ? 'Processing...' : 'Place order'}
        </button>
      </section>

    </form>
  );
}
