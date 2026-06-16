"use client";

import React, { useState } from "react";
import { Product } from "@/lib/products";

interface DetailsTabsProps {
  product: Product;
}

export default function DetailsTabs({ product }: DetailsTabsProps): React.JSX.Element {
  const [activeTab, setActiveTab] = useState<string>("Description");

  const tabs = ["Description", "Ingredients", "How to use", "Reviews"];

  return (
    <div className="w-full max-w-[1200px] mx-auto px-6 md:px-[60px] mt-[80px] border-t border-[#1A1A1A]/10">
      {/* Tab Navigation */}
      <div className="flex flex-row overflow-x-auto no-scrollbar border-b border-[#1A1A1A]/10">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`font-sans text-[14px] font-normal py-[20px] mr-[40px] whitespace-nowrap transition-colors duration-300 focus:outline-none border-b-2 
              ${activeTab === tab ? 'text-[#1A1A1A] border-[#1A1A1A]' : 'text-[#6B6B6B] border-transparent hover:text-[#1A1A1A]'}
            `}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div className="py-[40px] min-h-[400px]">
        {/* DESCRIPTION TAB */}
        {activeTab === "Description" && (
          <div className="animate-fade-in transition-opacity duration-300">
            <h2 className="font-display text-[#1A1A1A] text-[28px] font-normal mb-[24px]">
              The formulation
            </h2>
            <div className="font-sans text-[#4A4A4A] text-[15px] font-normal leading-[1.8] max-w-[720px] space-y-[20px]">
              <p>
                Developed over 18 months in our Stockholm laboratory, this serum combines sustainably harvested organic kelp from the Norwegian coast with three molecular weights of hyaluronic acid.
              </p>
              <p>
                The kelp extract is cold-pressed within 48 hours of harvest to preserve its full spectrum of bioactive polysaccharides and marine minerals. Our low-molecular hyaluronic acid penetrates the dermis to restore water retention at the cellular level, while high-molecular forms create a breathable surface barrier.
              </p>
              <p>
                The result is skin that feels genuinely replenished — not merely coated.
              </p>
            </div>

            <div className="mt-[32px]">
              <h3 className="font-sans text-[#6B6B6B] text-[12px] font-medium uppercase tracking-[1.5px] mb-[16px]">
                Key benefits
              </h3>
              <ul className="space-y-[8px] font-sans text-[#4A4A4A] text-[15px] leading-[1.7]">
                <li>— Reduces appearance of fine lines within 4 weeks</li>
                <li>— Restores elasticity to mature skin</li>
                <li>— Non-comedogenic and suitable for sensitive skin</li>
                <li>— pH-balanced at 5.2–5.7</li>
              </ul>
            </div>
          </div>
        )}

        {/* INGREDIENTS TAB */}
        {activeTab === "Ingredients" && (
          <div className="animate-fade-in transition-opacity duration-300">
            <h2 className="font-display text-[#1A1A1A] text-[28px] font-normal mb-[8px]">
              Full ingredient list
            </h2>
            <p className="font-sans text-[#6B6B6B] text-[14px] font-normal mb-[40px]">
              Every component is traceable to its source.
            </p>

            {/* Key Ingredients Highlight */}
            <div className="flex flex-col sm:flex-row gap-[24px] sm:gap-[40px] bg-[#F5F0E8] p-[24px] mb-[40px] max-w-[900px]">
              <div className="flex-1 flex flex-col items-center text-center">
                <div className="w-[48px] h-[48px] rounded-full bg-[#1A1A1A]/5 flex items-center justify-center mb-[16px]">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#1A1A1A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path>
                  </svg>
                </div>
                <h4 className="font-sans text-[#1A1A1A] text-[14px] font-medium mb-[4px]">Organic Kelp</h4>
                <p className="font-sans text-[#6B6B6B] text-[13px]">Rich in marine minerals</p>
              </div>
              <div className="flex-1 flex flex-col items-center text-center">
                <div className="w-[48px] h-[48px] rounded-full bg-[#1A1A1A]/5 flex items-center justify-center mb-[16px]">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#1A1A1A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"></path>
                  </svg>
                </div>
                <h4 className="font-sans text-[#1A1A1A] text-[14px] font-medium mb-[4px]">Hyaluronic Acid</h4>
                <p className="font-sans text-[#6B6B6B] text-[13px]">Deep hydration</p>
              </div>
              <div className="flex-1 flex flex-col items-center text-center">
                <div className="w-[48px] h-[48px] rounded-full bg-[#1A1A1A]/5 flex items-center justify-center mb-[16px]">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#1A1A1A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="10"></circle>
                    <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>
                    <path d="M2 12h20"></path>
                  </svg>
                </div>
                <h4 className="font-sans text-[#1A1A1A] text-[14px] font-medium mb-[4px]">Vitamin C</h4>
                <p className="font-sans text-[#6B6B6B] text-[13px]">Brightens and evens tone</p>
              </div>
            </div>

            {/* List */}
            <div className="flex flex-col max-w-[900px]">
              {[
                { name: "Aqua (Water)", origin: "Purified, Sweden" },
                { name: "Laminaria Digitata Extract", origin: "Organic kelp, Norwegian coast" },
                { name: "Glycerin", origin: "Plant-derived, Germany" },
                { name: "Sodium Hyaluronate", origin: "Bio-fermented, laboratory" },
                { name: "Ascorbyl Glucoside", origin: "Vitamin C derivative, laboratory" },
                { name: "Xanthan Gum", origin: "Natural thickener" },
                { name: "Sodium Benzoate", origin: "Preservative" },
                { name: "Potassium Sorbate", origin: "Preservative" },
                { name: "Citric Acid", origin: "pH adjuster" }
              ].map((ing, i) => (
                <div 
                  key={i} 
                  className="flex flex-row items-center justify-between py-[16px] border-b border-[#1A1A1A]/[0.06] hover:bg-[#F5F0E8] transition-colors duration-300 px-[12px] -mx-[12px]"
                >
                  <span className="font-sans text-[#1A1A1A] text-[15px] font-normal">{ing.name}</span>
                  <span className="font-sans text-[#6B6B6B] text-[14px] font-normal italic">{ing.origin}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* HOW TO USE TAB */}
        {activeTab === "How to use" && (
          <div className="animate-fade-in transition-opacity duration-300">
            <h2 className="font-display text-[#1A1A1A] text-[28px] font-normal mb-[24px]">
              The ritual
            </h2>
            <p className="font-sans text-[#4A4A4A] text-[15px] font-normal leading-[1.8] max-w-[720px] mb-[40px]">
              Apply 3–4 drops to clean, damp skin each morning and evening. Press gently into face and neck with fingertips — do not rub. Follow with your SOJA moisturizer. For best results, use consistently for a minimum of 28 days.
            </p>

            <div className="flex flex-col md:flex-row gap-[40px] max-w-[900px]">
              <div className="flex-1">
                <div className="font-display text-[#D4B896]/30 text-[48px] mb-[12px]">01</div>
                <h4 className="font-sans text-[#1A1A1A] text-[15px] font-medium mb-[8px]">Cleanse</h4>
                <p className="font-sans text-[#6B6B6B] text-[14px] leading-[1.6]">Start with a gentle cleanser to prepare the skin canvas.</p>
              </div>
              <div className="flex-1">
                <div className="font-display text-[#D4B896]/30 text-[48px] mb-[12px]">02</div>
                <h4 className="font-sans text-[#1A1A1A] text-[15px] font-medium mb-[8px]">Apply</h4>
                <p className="font-sans text-[#6B6B6B] text-[14px] leading-[1.6]">Dispense into palms and press firmly into damp skin.</p>
              </div>
              <div className="flex-1">
                <div className="font-display text-[#D4B896]/30 text-[48px] mb-[12px]">03</div>
                <h4 className="font-sans text-[#1A1A1A] text-[15px] font-medium mb-[8px]">Seal</h4>
                <p className="font-sans text-[#6B6B6B] text-[14px] leading-[1.6]">Lock in the active ingredients with a nourishing moisturizer.</p>
              </div>
            </div>
          </div>
        )}

        {/* REVIEWS TAB */}
        {activeTab === "Reviews" && (
          <div className="animate-fade-in transition-opacity duration-300 max-w-[900px]">
            <h2 className="font-display text-[#1A1A1A] text-[28px] font-normal mb-[24px]">
              Community voices
            </h2>
            
            <div className="flex items-center gap-[24px] mb-[40px] pb-[40px] border-b border-[#1A1A1A]/10">
              <span className="font-display text-[#1A1A1A] text-[48px] leading-none">4.8</span>
              <div className="flex flex-col">
                <span className="font-sans text-[#1A1A1A] text-[15px] font-normal mb-[4px]">out of 5</span>
                <div className="flex gap-[4px]">
                  {[1,2,3,4,5].map(star => (
                    <svg key={star} width="16" height="16" viewBox="0 0 24 24" fill={star <= 4 ? "#1A1A1A" : "none"} stroke="#1A1A1A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
                    </svg>
                  ))}
                </div>
              </div>
              <span className="font-sans text-[#6B6B6B] text-[14px] ml-auto">128 reviews</span>
            </div>

            <div className="flex flex-col space-y-[40px]">
              {[
                { quote: "I've been using this for two months and the difference in my skin's texture is undeniable. It feels plumper and the dry patches around my nose are completely gone. A beautiful formulation.", author: "Elena M.", detail: "Verified purchase · Stockholm · Combination skin" },
                { quote: "It sinks in immediately without any sticky residue. My skin just drinks it up. The scent is very subtle and natural, not overpowering at all.", author: "Sarah J.", detail: "Verified purchase · London · Dry skin" },
                { quote: "Finally a serum that doesn't break me out. I have very reactive skin but this has been incredibly soothing. I use it every night.", author: "David K.", detail: "Verified purchase · Berlin · Sensitive skin" }
              ].map((review, idx) => (
                <div key={idx} className={`pb-[40px] ${idx !== 2 ? 'border-b border-[#1A1A1A]/[0.06]' : ''}`}>
                  <p className="font-sans text-[#4A4A4A] text-[15px] font-normal italic line-height-[1.7] mb-[12px]">"{review.quote}"</p>
                  <p className="font-sans text-[#1A1A1A] text-[14px] font-medium">{review.author}</p>
                  <p className="font-sans text-[#6B6B6B] text-[13px] mt-[4px]">{review.detail}</p>
                  <p className="font-sans text-[#6B6B6B] text-[12px] mt-[4px]">Used: {product.name}</p>
                </div>
              ))}
            </div>

            <button className="font-sans text-[#1A1A1A] text-[14px] font-normal hover:underline focus:outline-none w-full text-center mt-[40px]">
              Read more reviews
            </button>
          </div>
        )}

      </div>
    </div>
  );
}
