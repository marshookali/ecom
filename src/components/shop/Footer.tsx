import React from "react";
import Link from "next/link";

export default function Footer(): React.JSX.Element {
  return (
    <footer className="w-full border-t border-[#1A1A1A]/10 bg-[#FAFAF8] mt-20">
      <div className="max-w-[1400px] mx-auto px-6 md:px-[60px] py-[60px]">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 lg:gap-8">
          
          {/* Brand Column (2fr) */}
          <div className="lg:col-span-2 flex flex-col gap-6">
            <Link href="/" className="font-display text-[#1A1A1A] text-[20px] uppercase tracking-[2px]">
              SOJA
            </Link>
            <p className="font-sans text-[#6B6B6B] text-[14px] leading-[1.6] max-w-[280px]">
              Rituals of natural skincare. Hand-crafted bioformulations from our laboratory in Stockholm.
            </p>
          </div>

          {/* Links 1 */}
          <div className="flex flex-col gap-6">
            <h4 className="font-sans text-[#1A1A1A] text-[12px] uppercase tracking-[1.5px] font-medium">Shop</h4>
            <ul className="flex flex-col gap-3">
              {["All products", "Face care", "Body care", "Hair care", "Gift sets"].map((link) => (
                <li key={link}>
                  <Link href="#" className="font-sans text-[#6B6B6B] text-[14px] hover:text-[#1A1A1A] transition-colors">
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Links 2 */}
          <div className="flex flex-col gap-6">
            <h4 className="font-sans text-[#1A1A1A] text-[12px] uppercase tracking-[1.5px] font-medium">Company</h4>
            <ul className="flex flex-col gap-3">
              {["Our story", "Ingredients", "Sustainability", "Journal", "Careers"].map((link) => (
                <li key={link}>
                  <Link href="#" className="font-sans text-[#6B6B6B] text-[14px] hover:text-[#1A1A1A] transition-colors">
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Links 3 */}
          <div className="flex flex-col gap-6">
            <h4 className="font-sans text-[#1A1A1A] text-[12px] uppercase tracking-[1.5px] font-medium">Support</h4>
            <ul className="flex flex-col gap-3">
              {["Contact us", "Shipping", "Returns", "FAQ", "Privacy"].map((link) => (
                <li key={link}>
                  <Link href="#" className="font-sans text-[#6B6B6B] text-[14px] hover:text-[#1A1A1A] transition-colors">
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-[#1A1A1A]/5">
        <div className="max-w-[1400px] mx-auto px-6 md:px-[60px] py-[24px] flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="font-sans text-[#6B6B6B] text-[12px]">© 2026 SOJA Skincare. All rights reserved.</p>
          <p className="font-sans text-[#6B6B6B] text-[12px]">Made with care in Stockholm, Sweden</p>
        </div>
      </div>
    </footer>
  );
}
