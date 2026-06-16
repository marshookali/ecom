"use client";

import React from "react";
import Image from "next/image";
import { useCart, formatPrice } from "@/lib/CartContext";

interface CheckoutSummaryProps {
  shippingCost: number;
}

export default function CheckoutSummary({ shippingCost }: CheckoutSummaryProps): React.JSX.Element {
  const { items, cartTotal } = useCart();
  
  const finalTotal = cartTotal + shippingCost;

  return (
    <div className="bg-[#FFFFFF] p-[40px] border border-[rgba(26,26,26,0.06)] md:sticky md:top-[120px] max-h-[80vh] overflow-y-auto no-scrollbar animate-fade-in" style={{ animationDelay: '0.4s', animationFillMode: 'both' }}>
      <h2 className="font-sans text-[12px] font-medium tracking-[1.5px] uppercase text-[#6B6B6B] mb-[24px]">
        Order summary
      </h2>

      {/* Item List */}
      <div className="flex flex-col mb-[24px]">
        {items.map((item) => {
          const bgColor = item.product.slug.includes("kelp") ? "#D4B896" 
                : item.product.slug.includes("soap") ? "#C9A97A" 
                : "#D9BE9F";

          return (
            <div key={item.product.id} className="flex flex-row items-center h-[60px] border-b border-[rgba(26,26,26,0.06)] last:border-b-0">
              <div 
                className="w-[48px] h-[48px] relative flex-shrink-0 mr-[16px]"
                style={{ backgroundColor: bgColor }}
              >
                <div className="absolute inset-0 p-[8px] flex items-center justify-center">
                  <Image
                    src={item.product.image}
                    alt={item.product.name}
                    fill
                    sizes="48px"
                    className="object-contain"
                  />
                </div>
              </div>
              <div className="flex flex-col flex-grow truncate mr-[16px]">
                <span className="font-sans text-[13px] text-[#1A1A1A] truncate">{item.product.name}</span>
                <span className="font-sans text-[12px] text-[#6B6B6B] mt-[2px]">{item.product.volume}</span>
              </div>
              <div className="flex-shrink-0 font-sans text-[13px] text-[#6B6B6B]">
                ×{item.quantity}
              </div>
            </div>
          );
        })}
      </div>

      <div className="w-full h-[1px] bg-[rgba(26,26,26,0.08)] mb-[20px]"></div>

      <div className="flex justify-between items-center mb-[16px]">
        <span className="font-sans text-[14px] font-normal text-[#4A4A4A]">Subtotal</span>
        <span className="font-sans text-[14px] font-normal text-[#1A1A1A]">{formatPrice(cartTotal)}</span>
      </div>

      <div className="flex justify-between items-center mb-[16px]">
        <span className="font-sans text-[14px] font-normal text-[#4A4A4A]">Shipping</span>
        <span className="font-sans text-[14px] font-normal text-[#6B6B6B]">
          {shippingCost === 0 ? 'Free' : formatPrice(shippingCost)}
        </span>
      </div>

      <div className="flex justify-between items-center mb-[16px]">
        <span className="font-sans text-[14px] font-normal text-[#4A4A4A]">Taxes</span>
        <span className="font-sans text-[14px] font-normal text-[#6B6B6B] italic">Calculated</span>
      </div>

      <div className="w-full h-[1px] bg-[rgba(26,26,26,0.08)] my-[20px]"></div>

      <div className="flex justify-between items-baseline mb-[8px]">
        <span className="font-sans text-[16px] font-medium text-[#1A1A1A]">Total</span>
        <div className="flex items-baseline gap-[6px]">
          <span className="font-sans text-[14px] font-normal text-[#6B6B6B]">USD</span>
          <span className="font-sans text-[28px] font-normal text-[#1A1A1A]">{formatPrice(finalTotal).replace(' USD', '')}</span>
        </div>
      </div>
      <p className="font-sans text-[12px] text-[#6B6B6B]">
        Including taxes
      </p>

    </div>
  );
}
