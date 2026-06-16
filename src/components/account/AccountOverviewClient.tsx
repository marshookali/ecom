"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/AuthContext";

export default function AccountOverviewClient(): React.JSX.Element {
  const { isAuthenticated, userEmail, signOut } = useAuth();
  const router = useRouter();
  const [isMounted, setIsMounted] = useState(false);
  const [activeTab, setActiveTab] = useState("Overview");

  useEffect(() => {
    setIsMounted(true);
  }, []);

  // Auth Guard
  useEffect(() => {
    if (isMounted && !isAuthenticated) {
      router.push("/signin?redirect=/account");
    }
  }, [isMounted, isAuthenticated, router]);

  if (!isMounted || !isAuthenticated) {
    return (
      <div className="w-full min-h-screen bg-[#F8F9FA] flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-[#2563EB]/30 border-t-[#2563EB] rounded-full animate-spin"></div>
      </div>
    );
  }

  // Derive initial from email or default to 'M'
  const initial = userEmail ? userEmail.charAt(0).toUpperCase() : "M";
  // Determine name from email (mock)
  const name = userEmail ? userEmail.split('@')[0].replace('.', ' ') : "Marshook Ali";
  const formattedName = name.split(' ').map(n => n.charAt(0).toUpperCase() + n.slice(1)).join(' ');

  const handleSignOut = () => {
    signOut();
    router.push("/");
  };

  return (
    <div className="flex flex-col lg:flex-row w-full min-h-screen bg-[#F8F9FA]">
      
      {/* LEFT SIDEBAR */}
      <div className="w-full lg:w-[280px] xl:w-[320px] lg:fixed lg:h-screen bg-white border-r border-[#E9ECEF] flex flex-col transition-all duration-500 ease-out animate-slide-in-left z-10">
        
        {/* User Profile Card */}
        <div className="flex flex-col items-center mt-[40px] px-6">
          <div className="w-[80px] h-[80px] lg:w-[90px] lg:h-[90px] rounded-full bg-[#2563EB] flex items-center justify-center">
            <span className="font-sans text-[32px] font-bold text-white">{initial}</span>
          </div>
          
          <div className="mt-[12px]">
            <span className="font-sans text-[11px] font-semibold tracking-[1.5px] uppercase text-[#6B6B6B]">
              VIP
            </span>
          </div>
          
          <h2 className="mt-[8px] font-sans text-[18px] font-semibold text-[#1A1A1A] text-center">
            {formattedName}
          </h2>
          
          <p className="mt-[4px] font-sans text-[13px] font-normal text-[#6B6B6B] truncate max-w-full">
            {userEmail || "marshookali98@gmail.com"}
          </p>
          
          <button 
            type="button"
            className="mt-[20px] bg-[#EFF6FF] hover:bg-[#DBEAFE] text-[#2563EB] font-sans text-[13px] font-medium py-[8px] px-[20px] rounded-[20px] transition-colors duration-300 focus:outline-none"
          >
            Edit Profile
          </button>
        </div>

        {/* Navigation Menu */}
        <div className="mt-[40px] flex flex-col flex-1">
          <nav className="flex flex-col gap-[4px]">
            {/* Overview - Active */}
            <button 
              onClick={() => setActiveTab("Overview")}
              className={`flex items-center gap-[12px] px-[16px] py-[14px] mx-[16px] rounded-[12px] transition-colors duration-300 focus:outline-none ${activeTab === 'Overview' ? 'bg-[#2563EB]' : 'bg-transparent hover:bg-[#F8F9FA]'}`}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={activeTab === 'Overview' ? '#FFFFFF' : '#6B6B6B'} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                <circle cx="12" cy="7" r="4"></circle>
              </svg>
              <span className={`font-sans text-[15px] ${activeTab === 'Overview' ? 'font-medium text-white' : 'font-normal text-[#4A4A4A]'}`}>
                Overview
              </span>
            </button>

            {/* My Orders - Inactive */}
            <button 
              onClick={() => setActiveTab("My Orders")}
              className={`flex items-center gap-[12px] px-[16px] py-[14px] mx-[16px] rounded-[12px] transition-colors duration-300 focus:outline-none ${activeTab === 'My Orders' ? 'bg-[#2563EB]' : 'bg-transparent hover:bg-[#F8F9FA]'}`}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={activeTab === 'My Orders' ? '#FFFFFF' : '#6B6B6B'} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect>
                <line x1="8" y1="21" x2="16" y2="21"></line>
                <line x1="12" y1="17" x2="12" y2="21"></line>
              </svg>
              <span className={`font-sans text-[15px] ${activeTab === 'My Orders' ? 'font-medium text-white' : 'font-normal text-[#4A4A4A]'}`}>
                My Orders
              </span>
            </button>

            {/* Addresses - Inactive */}
            <button 
              onClick={() => setActiveTab("Addresses")}
              className={`flex items-center gap-[12px] px-[16px] py-[14px] mx-[16px] rounded-[12px] transition-colors duration-300 focus:outline-none ${activeTab === 'Addresses' ? 'bg-[#2563EB]' : 'bg-transparent hover:bg-[#F8F9FA]'}`}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={activeTab === 'Addresses' ? '#FFFFFF' : '#6B6B6B'} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                <circle cx="12" cy="10" r="3"></circle>
              </svg>
              <span className={`font-sans text-[15px] ${activeTab === 'Addresses' ? 'font-medium text-white' : 'font-normal text-[#4A4A4A]'}`}>
                Addresses
              </span>
            </button>
          </nav>
        </div>

        {/* Sign Out */}
        <div className="mb-[40px] mt-auto">
          <button 
            onClick={handleSignOut}
            className="flex items-center gap-[10px] px-[32px] py-[14px] group focus:outline-none"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#DC2626" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="group-hover:translate-x-[2px] transition-transform duration-300">
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path>
              <polyline points="16 17 21 12 16 7"></polyline>
              <line x1="21" y1="12" x2="9" y2="12"></line>
            </svg>
            <span className="font-sans text-[14px] font-medium text-[#DC2626] group-hover:text-[#991B1B] transition-colors duration-300">
              Sign Out
            </span>
          </button>
        </div>
      </div>

      {/* RIGHT CONTENT AREA */}
      <div className="flex-1 lg:ml-[280px] xl:ml-[320px] p-[24px] lg:px-[60px] lg:py-[40px] animate-fade-in" style={{ animationDelay: '400ms' }}>
        
        {/* Page Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-[24px]">
          <h1 className="font-display text-[#1A1A1A] text-[40px] lg:text-[48px] font-normal leading-[1.2]">
            Account<br className="hidden md:block"/> Overview
          </h1>
          <p className="font-sans text-[#6B6B6B] text-[15px] font-normal leading-[1.6] max-w-[320px] md:text-right">
            Welcome back, {formattedName.split(' ')[0]}. Here's what's happening with your account.
          </p>
        </div>

        {/* Notification Banner */}
        <div className="mt-[40px] w-full bg-[#FEF9E7] border border-[#FDE68A] rounded-[16px] p-[20px] lg:px-[24px] flex flex-col md:flex-row items-start md:items-center gap-[16px]">
          <div className="flex-shrink-0 w-[40px] h-[40px] rounded-full bg-[#F59E0B]/15 flex items-center justify-center">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="#F59E0B">
              <path d="M12 2L1 21h22L12 2zm1 16h-2v-2h2v2zm0-4h-2v-4h2v4z"/>
            </svg>
          </div>
          <div className="flex-1 max-w-[60%]">
            <h3 className="font-sans text-[#92400E] text-[16px] font-semibold">
              Complete your profile
            </h3>
            <p className="font-sans text-[#B45309] text-[14px] font-normal leading-[1.6] mt-[4px]">
              Please add your phone number to receive important order updates and delivery notifications.
            </p>
          </div>
          <div className="mt-[16px] md:mt-0 flex-shrink-0 md:ml-auto">
            <button className="bg-[#FDE68A] hover:bg-[#FCD34D] text-[#92400E] font-sans text-[14px] font-medium px-[20px] py-[10px] rounded-[10px] transition-colors duration-300 focus:outline-none">
              Add Number
            </button>
          </div>
        </div>

        {/* Stats Card */}
        <div className="mt-[32px] w-full md:w-[50%] max-w-[400px] bg-white rounded-[16px] p-[32px] shadow-[0_1px_3px_rgba(0,0,0,0.04)]">
          <h4 className="font-sans text-[#9CA3AF] text-[12px] font-semibold tracking-[1.5px] uppercase">
            TOTAL ORDERS
          </h4>
          <div className="mt-[12px] font-sans text-[#1A1A1A] text-[48px] font-bold">
            0
          </div>
        </div>

        {/* Recent Activity Section */}
        <div className="mt-[48px]">
          <h3 className="font-sans text-[#1A1A1A] text-[18px] font-medium">
            Recent Activity
          </h3>
          <div className="mt-[24px]">
            <p className="font-sans text-[#6B6B6B] text-[15px] font-normal">
              No recent orders found.
            </p>
          </div>
        </div>

      </div>

      {/* Floating Support Chat Button */}
      <button 
        className="fixed bottom-[24px] right-[24px] w-[56px] h-[56px] bg-[#22C55E] rounded-full shadow-[0_4px_12px_rgba(34,197,94,0.3)] hover:shadow-[0_6px_16px_rgba(34,197,94,0.4)] hover:scale-105 transition-all duration-300 flex items-center justify-center z-50 focus:outline-none group"
        aria-label="Support Chat"
      >
        {/* Subtle pulse effect */}
        <div className="absolute inset-0 rounded-full bg-[#22C55E] animate-ping opacity-20 duration-3000" style={{ animationDuration: '4s' }}></div>
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="relative z-10">
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
        </svg>
      </button>
    </div>
  );
}
