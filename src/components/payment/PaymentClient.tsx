"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useCart } from "@/lib/CartContext";
import { useAuth } from "@/lib/AuthContext";
import Image from "next/image";

export default function PaymentClient(): React.JSX.Element {
  const { total } = useCart();
  const { userEmail } = useAuth();
  const router = useRouter();
  
  const [activeMethod, setActiveMethod] = useState<string | null>("UPI");
  const [timeLeft, setTimeLeft] = useState(11 * 60 + 37); // 11:37 in seconds
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    const timer = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  if (!isMounted) return <div className="min-h-screen bg-[#FAFAF8]"></div>;

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s.toString().padStart(2, '0')}`;
  };

  // Convert USD to INR roughly for the display to match mockup, or just display the total if it exists
  const displayTotal = total > 0 ? Math.round(total * 83) : 649; 

  const handleClose = () => {
    router.back();
  };

  return (
    <div className="flex flex-col lg:flex-row w-full min-h-screen bg-[#FAFAF8] text-[#1A1A1A]">
      
      {/* LEFT SIDEBAR - SOJA Luxury Style */}
      <div className="w-full lg:w-[360px] xl:w-[400px] lg:fixed lg:h-screen bg-[#FAFAF8] border-r border-[rgba(26,26,26,0.08)] flex flex-col p-[32px] md:p-[48px] z-10 overflow-y-auto">
        
        {/* Brand Header */}
        <div className="flex flex-row items-center gap-[12px] mb-[48px]">
          <div className="w-[48px] h-[48px] border border-[#1A1A1A] flex items-center justify-center rounded-none">
            <span className="font-display text-[24px] text-[#1A1A1A] leading-none tracking-widest">S</span>
          </div>
          <span className="font-sans text-[14px] font-medium tracking-[2px] uppercase text-[#1A1A1A]">SOJA</span>
        </div>

        {/* Price Summary Card */}
        <div className="border border-[rgba(26,26,26,0.08)] bg-white p-[24px] mb-[24px] transition-all hover:border-[rgba(26,26,26,0.2)]">
          <h2 className="font-sans text-[12px] font-medium tracking-[1.5px] uppercase text-[#6B6B6B]">Price Summary</h2>
          <div className="font-display text-[40px] font-normal text-[#1A1A1A] mt-[8px]">
            ₹{displayTotal.toLocaleString()}
          </div>
        </div>

        {/* User Phone/Email */}
        <div className="border border-[rgba(26,26,26,0.08)] bg-white px-[24px] py-[20px] flex flex-row items-center justify-between cursor-pointer hover:bg-[#F5F0E8] hover:border-[#1A1A1A] transition-colors duration-300 mb-[16px] group">
          <div className="flex flex-row items-center gap-[16px]">
            <div className="w-[32px] h-[32px] rounded-full border border-[rgba(26,26,26,0.15)] flex items-center justify-center bg-transparent group-hover:border-[#1A1A1A] transition-colors">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#1A1A1A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                <circle cx="12" cy="7" r="4"></circle>
              </svg>
            </div>
            <div className="flex flex-col">
              <span className="font-sans text-[11px] font-medium tracking-[1px] uppercase text-[#6B6B6B]">Logged in as</span>
              <span className="font-sans text-[14px] font-normal text-[#1A1A1A] mt-[2px]">
                {userEmail ? userEmail : "+91 73560 45051"}
              </span>
            </div>
          </div>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#1A1A1A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="opacity-40 group-hover:opacity-100 transition-opacity">
            <polyline points="9 18 15 12 9 6"></polyline>
          </svg>
        </div>

        {/* Offers Highlight */}
        <div className="bg-[#1A1A1A] text-white px-[24px] py-[20px] flex flex-row items-center justify-between cursor-pointer hover:bg-[#D4B896] hover:text-[#1A1A1A] transition-colors duration-400 mb-[32px] group">
          <div className="flex flex-row items-center gap-[16px]">
            <div className="w-[24px] h-[24px] flex items-center justify-center">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"></path>
                <line x1="7" y1="7" x2="7.01" y2="7"></line>
              </svg>
            </div>
            <span className="font-sans text-[14px] font-medium tracking-[0.5px]">
              Offers on UPI & Cards
            </span>
          </div>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="transform group-hover:translate-x-1 transition-transform">
            <polyline points="9 18 15 12 9 6"></polyline>
          </svg>
        </div>

        <div className="flex-grow"></div>

        {/* Security Footer */}
        <div className="flex flex-row items-center gap-[8px] mt-auto pt-8">
          <span className="font-sans text-[11px] font-medium tracking-[1px] uppercase text-[#6B6B6B]">
            Secured by
          </span>
          <div className="font-sans text-[14px] font-bold text-[#1A1A1A] tracking-wider">
            RAZORPAY
          </div>
        </div>

      </div>

      {/* RIGHT CONTENT AREA */}
      <div className="flex-1 lg:ml-[360px] xl:ml-[400px] flex flex-col min-h-screen bg-white">
        
        {/* Header */}
        <div className="w-full bg-white border-b border-[rgba(26,26,26,0.08)] px-[24px] lg:px-[60px] py-[32px] flex flex-row items-center justify-between sticky top-0 z-20">
          <h1 className="font-display text-[32px] md:text-[40px] font-normal text-[#1A1A1A] leading-[1.1]">
            Payment Options
          </h1>
          <div className="flex flex-row items-center gap-[24px]">
            <button className="text-[#6B6B6B] hover:text-[#1A1A1A] transition-colors focus:outline-none">
              <span className="font-sans text-[14px] tracking-[1px] uppercase hidden md:block">More</span>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="md:hidden">
                <circle cx="12" cy="12" r="1"></circle>
                <circle cx="19" cy="12" r="1"></circle>
                <circle cx="5" cy="12" r="1"></circle>
              </svg>
            </button>
            <button onClick={handleClose} className="text-[#6B6B6B] hover:text-[#1A1A1A] transition-colors focus:outline-none group flex items-center gap-2">
              <span className="font-sans text-[14px] tracking-[1px] uppercase hidden md:block">Close</span>
              <div className="w-8 h-8 rounded-full border border-[rgba(26,26,26,0.15)] flex items-center justify-center group-hover:border-[#1A1A1A] transition-colors">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="18" y1="6" x2="6" y2="18"></line>
                  <line x1="6" y1="6" x2="18" y2="18"></line>
                </svg>
              </div>
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto px-[24px] lg:px-[60px] py-[40px] pb-[100px] max-w-[800px]">
          
          <p className="font-sans text-[14px] text-[#6B6B6B] mb-[32px]">
            Please select your preferred payment method below. All transactions are securely encrypted.
          </p>

          {/* METHOD 1: UPI */}
          <div className={`w-full flex flex-col border border-[rgba(26,26,26,0.08)] mb-[16px] transition-colors duration-300 ${activeMethod === 'UPI' ? 'border-[#1A1A1A]' : 'hover:border-[rgba(26,26,26,0.2)]'}`}>
            <div 
              onClick={() => setActiveMethod("UPI")}
              className={`w-full p-[24px] flex flex-row items-center justify-between cursor-pointer transition-colors duration-300 ${activeMethod === 'UPI' ? 'bg-[#F5F0E8]' : 'bg-transparent'}`}
            >
              <div className="flex flex-row items-center gap-[24px]">
                {/* Custom Radio Button */}
                <div className="relative flex items-center justify-center w-[20px] h-[20px]">
                  <div className={`w-[20px] h-[20px] rounded-full border-[1.5px] ${activeMethod === 'UPI' ? 'border-[#1A1A1A]' : 'border-[rgba(26,26,26,0.3)]'}`}></div>
                  {activeMethod === 'UPI' && <div className="absolute w-[8px] h-[8px] rounded-full bg-[#1A1A1A]"></div>}
                </div>
                
                <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-4">
                  <span className="font-sans text-[18px] font-medium text-[#1A1A1A]">UPI</span>
                  <div className="bg-[rgba(212,184,150,0.15)] px-[12px] py-[4px] border border-[#D4B896]">
                    <span className="font-sans text-[11px] uppercase tracking-[1px] font-semibold text-[#1A1A1A]">Up to 5% Cashback</span>
                  </div>
                </div>
              </div>

              {/* Provider Dots (abstracted for luxury feel) */}
              <div className="hidden md:flex flex-row items-center gap-2">
                <div className="w-[32px] h-[32px] rounded-full border border-[rgba(26,26,26,0.1)] flex items-center justify-center text-[10px] text-[#1A1A1A] font-semibold tracking-wider">GPay</div>
                <div className="w-[32px] h-[32px] rounded-full border border-[rgba(26,26,26,0.1)] flex items-center justify-center text-[10px] text-[#1A1A1A] font-semibold tracking-wider">Paytm</div>
              </div>
            </div>
            
            {/* Expanded UPI Section */}
            <div className={`overflow-hidden transition-all duration-500 ease-in-out ${activeMethod === 'UPI' ? 'max-h-[800px] opacity-100' : 'max-h-0 opacity-0'}`}>
              <div className="p-[24px] md:p-[40px] border-t border-[rgba(26,26,26,0.08)] bg-white flex flex-col lg:flex-row gap-[40px]">
                
                <div className="flex-1">
                  <div className="flex flex-row items-center justify-between mb-[24px]">
                    <h3 className="font-sans text-[14px] tracking-[1.5px] uppercase text-[#1A1A1A] font-medium">Scan QR to Pay</h3>
                    <div className="flex flex-row items-center gap-[8px]">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#6B6B6B" strokeWidth="1.5">
                        <circle cx="12" cy="12" r="10"></circle>
                        <polyline points="12 6 12 12 16 14"></polyline>
                      </svg>
                      <span className="font-sans text-[14px] text-[#6B6B6B] font-medium tracking-widest">{formatTime(timeLeft)}</span>
                    </div>
                  </div>

                  {/* QR Code Container */}
                  <div className="w-full max-w-[240px] aspect-square mx-auto lg:mx-0 border border-[rgba(26,26,26,0.15)] p-[16px] relative group">
                    {/* Simulated scanning animation line */}
                    <div className="absolute top-0 left-0 w-full h-[2px] bg-[#D4B896] animate-scan opacity-0 group-hover:opacity-100 z-10"></div>
                    <div className="w-full h-full bg-[rgba(26,26,26,0.02)] flex items-center justify-center relative overflow-hidden">
                       <img 
                         src={`https://api.qrserver.com/v1/create-qr-code/?size=240x240&data=SOJA_Payment_Demo_${displayTotal}`}
                         alt="Demo Payment QR Code" 
                         className="w-full h-full object-contain mix-blend-multiply opacity-90"
                       />
                    </div>
                  </div>

                  <p className="font-sans text-[13px] font-normal text-[#6B6B6B] mt-[24px] max-w-[280px]">
                    Open any UPI application on your mobile device to scan this code and complete the purchase.
                  </p>
                </div>

                {/* Available Offers Side */}
                <div className="flex-1 flex flex-col justify-center">
                  <h3 className="font-sans text-[12px] tracking-[1.5px] uppercase text-[#6B6B6B] font-medium mb-[16px]">
                    Exclusive Offer
                  </h3>
                  <div className="border border-[#D4B896] p-[24px] bg-[rgba(212,184,150,0.05)]">
                    <span className="inline-block bg-[#1A1A1A] text-white px-3 py-1 text-[10px] uppercase tracking-[2px] font-semibold mb-[12px]">SOJA Special</span>
                    <h4 className="font-display text-[24px] text-[#1A1A1A] leading-[1.2] mb-[8px]">
                      5% Cashback instantly
                    </h4>
                    <p className="font-sans text-[14px] text-[#6B6B6B] leading-[1.6]">
                      Valid when using preferred UPI applications. The amount will be credited back to your original payment method.
                    </p>
                  </div>
                </div>

              </div>
            </div>
          </div>

          {/* METHOD 2: Cards */}
          <div className={`w-full flex flex-col border border-[rgba(26,26,26,0.08)] mb-[16px] transition-colors duration-300 ${activeMethod === 'Cards' ? 'border-[#1A1A1A]' : 'hover:border-[rgba(26,26,26,0.2)]'}`}>
            <div 
              onClick={() => setActiveMethod("Cards")}
              className={`w-full p-[24px] flex flex-row items-center justify-between cursor-pointer transition-colors duration-300 ${activeMethod === 'Cards' ? 'bg-[#F5F0E8]' : 'bg-transparent'}`}
            >
              <div className="flex flex-row items-center gap-[24px]">
                <div className="relative flex items-center justify-center w-[20px] h-[20px]">
                  <div className={`w-[20px] h-[20px] rounded-full border-[1.5px] ${activeMethod === 'Cards' ? 'border-[#1A1A1A]' : 'border-[rgba(26,26,26,0.3)]'}`}></div>
                  {activeMethod === 'Cards' && <div className="absolute w-[8px] h-[8px] rounded-full bg-[#1A1A1A]"></div>}
                </div>
                
                <span className="font-sans text-[18px] font-medium text-[#1A1A1A]">Credit & Debit Cards</span>
              </div>

              <div className="hidden md:flex flex-row items-center gap-2 opacity-60">
                <span className="font-sans text-[12px] uppercase tracking-[1px] font-medium text-[#1A1A1A]">Visa, Mastercard, Amex</span>
              </div>
            </div>
            {activeMethod === 'Cards' && (
              <div className="p-[24px] md:p-[40px] border-t border-[rgba(26,26,26,0.08)] bg-white">
                <div className="flex flex-col gap-[16px]">
                  <input type="text" required placeholder="Card number (1234 5678 9012 3456)" className="w-full h-[52px] bg-transparent border-none border-b border-[rgba(26,26,26,0.15)] font-sans text-[15px] text-[#1A1A1A] focus:outline-none focus:border-[#1A1A1A] transition-colors placeholder:text-[rgba(26,26,26,0.3)] rounded-none" />
                  <div className="flex flex-row gap-[16px]">
                    <input type="text" required placeholder="Expiry date (MM/YY)" className="w-1/2 h-[52px] bg-transparent border-none border-b border-[rgba(26,26,26,0.15)] font-sans text-[15px] text-[#1A1A1A] focus:outline-none focus:border-[#1A1A1A] transition-colors placeholder:text-[rgba(26,26,26,0.3)] rounded-none" />
                    <input type="text" required placeholder="Security code (CVC)" className="w-1/2 h-[52px] bg-transparent border-none border-b border-[rgba(26,26,26,0.15)] font-sans text-[15px] text-[#1A1A1A] focus:outline-none focus:border-[#1A1A1A] transition-colors placeholder:text-[rgba(26,26,26,0.3)] rounded-none" />
                  </div>
                  <input type="text" required placeholder="Name on card" className="w-full h-[52px] bg-transparent border-none border-b border-[rgba(26,26,26,0.15)] font-sans text-[15px] text-[#1A1A1A] focus:outline-none focus:border-[#1A1A1A] transition-colors placeholder:text-[rgba(26,26,26,0.3)] rounded-none" />
                  <button className="mt-[24px] w-full h-[56px] bg-[#1A1A1A] text-white font-sans text-[14px] font-medium tracking-[1px] uppercase transition-all duration-400 focus:outline-none hover:bg-[#D4B896] hover:text-[#1A1A1A]">
                    Pay ₹{displayTotal.toLocaleString()}
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* METHOD 3: Netbanking */}
          <div className={`w-full flex flex-col border border-[rgba(26,26,26,0.08)] mb-[16px] transition-colors duration-300 ${activeMethod === 'Netbanking' ? 'border-[#1A1A1A]' : 'hover:border-[rgba(26,26,26,0.2)]'}`}>
            <div 
              onClick={() => setActiveMethod("Netbanking")}
              className={`w-full p-[24px] flex flex-row items-center justify-between cursor-pointer transition-colors duration-300 ${activeMethod === 'Netbanking' ? 'bg-[#F5F0E8]' : 'bg-transparent'}`}
            >
              <div className="flex flex-row items-center gap-[24px]">
                <div className="relative flex items-center justify-center w-[20px] h-[20px]">
                  <div className={`w-[20px] h-[20px] rounded-full border-[1.5px] ${activeMethod === 'Netbanking' ? 'border-[#1A1A1A]' : 'border-[rgba(26,26,26,0.3)]'}`}></div>
                  {activeMethod === 'Netbanking' && <div className="absolute w-[8px] h-[8px] rounded-full bg-[#1A1A1A]"></div>}
                </div>
                <span className="font-sans text-[18px] font-medium text-[#1A1A1A]">Netbanking</span>
              </div>
            </div>
          </div>

          {/* METHOD 4: Wallet */}
          <div className={`w-full flex flex-col border border-[rgba(26,26,26,0.08)] mb-[16px] transition-colors duration-300 ${activeMethod === 'Wallet' ? 'border-[#1A1A1A]' : 'hover:border-[rgba(26,26,26,0.2)]'}`}>
            <div 
              onClick={() => setActiveMethod("Wallet")}
              className={`w-full p-[24px] flex flex-row items-center justify-between cursor-pointer transition-colors duration-300 ${activeMethod === 'Wallet' ? 'bg-[#F5F0E8]' : 'bg-transparent'}`}
            >
              <div className="flex flex-row items-center gap-[24px]">
                <div className="relative flex items-center justify-center w-[20px] h-[20px]">
                  <div className={`w-[20px] h-[20px] rounded-full border-[1.5px] ${activeMethod === 'Wallet' ? 'border-[#1A1A1A]' : 'border-[rgba(26,26,26,0.3)]'}`}></div>
                  {activeMethod === 'Wallet' && <div className="absolute w-[8px] h-[8px] rounded-full bg-[#1A1A1A]"></div>}
                </div>
                <span className="font-sans text-[18px] font-medium text-[#1A1A1A]">Wallets</span>
              </div>
            </div>
          </div>

        </div>

        {/* Footer */}
        <div className="w-full bg-white border-t border-[rgba(26,26,26,0.08)] px-[24px] lg:px-[60px] py-[24px] flex flex-col md:flex-row items-center gap-[12px] md:gap-[24px] sticky bottom-0 z-20 mt-auto">
          <span className="font-sans text-[13px] font-normal text-[#6B6B6B]">
            By proceeding, I agree to the
          </span>
          <a href="#" className="font-sans text-[13px] font-medium text-[#1A1A1A] underline decoration-[rgba(26,26,26,0.3)] underline-offset-4 hover:decoration-[#1A1A1A] transition-colors">
            Terms of Service
          </a>
          <span className="hidden md:inline font-sans text-[13px] text-[#6B6B6B]">|</span>
          <a href="#" className="font-sans text-[13px] font-medium text-[#1A1A1A] underline decoration-[rgba(26,26,26,0.3)] underline-offset-4 hover:decoration-[#1A1A1A] transition-colors">
            Privacy Policy
          </a>
        </div>

      </div>

    </div>
  );
}
