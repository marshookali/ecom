"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useAuth } from "@/lib/AuthContext";

export default function SignInClient(): React.JSX.Element {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isMounted, setIsMounted] = useState(false);
  const { signIn } = useAuth();
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirectUrl = searchParams.get("redirect") || "/";

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) return;

    setIsLoading(true);
    await signIn(email);
    setIsLoading(false);
    
    router.push(redirectUrl);
  };

  return (
    <div className="flex flex-col lg:flex-row w-full min-h-screen">
      {/* LEFT PANEL - BRAND MESSAGING */}
      <div 
        className="w-full lg:w-1/2 bg-[#F0EDE6] min-h-[40vh] lg:min-h-screen relative p-[60px] flex flex-col justify-between"
      >
        {/* Top Label */}
        <div 
          className={`font-sans text-[#1A1A1A] text-[11px] font-semibold tracking-[3px] uppercase transition-all duration-800 ease-out ${isMounted ? 'translate-y-0 opacity-100' : 'translate-y-5 opacity-0'}`}
          style={{ transitionDelay: '200ms' }}
        >
          HEEDY LUXURY COMMERCE
        </div>

        {/* Center Content */}
        <div 
          className={`flex flex-col my-auto max-w-[480px] transition-all duration-800 ease-out ${isMounted ? 'translate-y-0 opacity-100' : 'translate-y-5 opacity-0'}`}
          style={{ transitionDelay: '300ms' }}
        >
          <h1 className="font-display text-[#1A1A1A] text-[36px] lg:text-[68px] font-normal leading-[1.15]">
            Welcome back to<br className="hidden lg:block" /> your premium<br className="hidden lg:block" /> beauty experience.
          </h1>
          <p className="font-sans text-[#4A4A4A] text-[16px] font-normal leading-[1.6] mt-[32px] max-w-[420px]">
            Sign in to access your curated collection, track orders, and enjoy a seamless luxury shopping journey.
          </p>
        </div>

        {/* Bottom Trust Indicator */}
        <div 
          className={`flex items-center gap-[8px] transition-all duration-800 ease-out ${isMounted ? 'translate-y-0 opacity-100' : 'translate-y-5 opacity-0'}`}
          style={{ transitionDelay: '400ms' }}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#1A1A1A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
            <path d="m9 12 2 2 4-4"></path>
          </svg>
          <span className="font-sans text-[#4A4A4A] text-[13px] font-normal">
            Secure Authentication
          </span>
        </div>
      </div>

      {/* RIGHT PANEL - SIGN-IN FORM */}
      <div 
        className="w-full lg:w-1/2 bg-white flex items-center justify-center p-[24px] lg:p-[60px]"
      >
        <div 
          className={`w-full max-w-[440px] transition-all duration-600 ease-out ${isMounted ? 'translate-y-0 opacity-100' : 'translate-y-5 opacity-0'}`}
          style={{ transitionDelay: '400ms' }}
        >
          <div className="mb-[40px]">
            <h2 className="font-sans text-[#1A1A1A] text-[40px] lg:text-[44px] font-bold leading-tight">
              Sign In
            </h2>
            <p className="font-sans text-[#6B6B6B] text-[15px] font-normal mt-[12px]">
              Enter your credentials to continue.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-[24px]">
            {/* Email Field */}
            <div className="flex flex-col">
              <label htmlFor="email" className="font-sans text-[#1A1A1A] text-[12px] font-semibold tracking-[0.5px] uppercase mb-[12px]">
                EMAIL ADDRESS
              </label>
              <input
                type="email"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@luxury.com"
                required
                className="w-full h-[52px] lg:h-[56px] bg-[#F8F9FA] border border-[#E9ECEF] rounded-[12px] px-[16px] font-sans text-[15px] text-[#1A1A1A] placeholder:text-[#ADB5BD] focus:outline-none focus:border-[#1A1A1A] focus:shadow-[0_0_0_3px_rgba(26,26,26,0.05)] transition-all duration-300"
              />
            </div>

            {/* Password Field */}
            <div className="flex flex-col">
              <label htmlFor="password" className="font-sans text-[#1A1A1A] text-[12px] font-semibold tracking-[0.5px] uppercase mb-[12px]">
                PASSWORD
              </label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  id="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  required
                  className="w-full h-[52px] lg:h-[56px] bg-[#F8F9FA] border border-[#E9ECEF] rounded-[12px] pl-[16px] pr-[48px] font-sans text-[15px] text-[#1A1A1A] placeholder:text-[#ADB5BD] focus:outline-none focus:border-[#1A1A1A] focus:shadow-[0_0_0_3px_rgba(26,26,26,0.05)] transition-all duration-300"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-[16px] top-1/2 -translate-y-1/2 text-[#ADB5BD] hover:text-[#1A1A1A] transition-colors focus:outline-none"
                >
                  {showPassword ? (
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path>
                      <line x1="1" y1="1" x2="23" y2="23"></line>
                    </svg>
                  ) : (
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                      <circle cx="12" cy="12" r="3"></circle>
                    </svg>
                  )}
                </button>
              </div>
              
              <div className="flex justify-end mt-[12px]">
                <Link 
                  href="#" 
                  className="font-sans text-[#6B6B6B] text-[14px] font-normal hover:text-[#1A1A1A] hover:underline underline-offset-4 transition-all duration-300"
                >
                  Forgot Password?
                </Link>
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="mt-[8px] w-full h-[52px] lg:h-[56px] bg-[#0B1926] text-white rounded-[12px] font-sans text-[16px] font-medium hover:bg-[#1A2B3C] transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#0B1926] disabled:opacity-70 flex items-center justify-center group active:scale-[0.98]"
            >
              {isLoading ? (
                <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
              ) : (
                <span className="flex items-center gap-[8px]">
                  Sign In
                  <span className="group-hover:translate-x-1 transition-transform duration-300">→</span>
                </span>
              )}
            </button>
          </form>

          {/* Social Divider */}
          <div className="relative my-[32px] flex items-center justify-center">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-[#E9ECEF]"></div>
            </div>
            <div className="relative bg-white px-[16px]">
              <span className="font-sans text-[#ADB5BD] text-[11px] font-semibold tracking-[1px] uppercase">
                OR CONTINUE WITH
              </span>
            </div>
          </div>

          {/* Google Button */}
          <button
            type="button"
            disabled
            className="w-full h-[48px] bg-white border border-[#E9ECEF] rounded-[12px] flex items-center justify-center gap-[12px] opacity-60 cursor-not-allowed"
          >
            <svg width="20" height="20" viewBox="0 0 24 24">
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
              <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
            </svg>
            <span className="font-sans text-[#6B6B6B] text-[14px] font-normal">
              Google Sign-In (Not configured)
            </span>
          </button>

          {/* Create Account Link */}
          <div className="mt-[24px] text-center flex items-center justify-center gap-[6px]">
            <Link 
              href="/signup" 
              className="font-sans group"
            >
              <span className="text-[#6B6B6B] text-[14px] font-normal mr-[4px]">New to Heedy?</span>
              <span className="text-[#1A1A1A] text-[14px] font-semibold group-hover:underline underline-offset-4 transition-all duration-300">Create Account</span>
            </Link>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#1A1A1A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="ml-[2px]">
              <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path>
              <circle cx="9" cy="7" r="4"></circle>
              <line x1="19" y1="8" x2="19" y2="14"></line>
              <line x1="22" y1="11" x2="16" y2="11"></line>
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}
