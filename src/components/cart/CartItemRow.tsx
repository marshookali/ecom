"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { CartItem, useCart, parsePrice, formatPrice } from "@/lib/CartContext";

interface CartItemRowProps {
  item: CartItem;
}

export default function CartItemRow({ item }: CartItemRowProps): React.JSX.Element {
  const { product, quantity } = item;
  const { updateQuantity, removeItem } = useCart();
  
  const [isRemoving, setIsRemoving] = useState(false);
  const [isCollapsed, setIsCollapsed] = useState(false);

  // Derive a background color based on product image/slug (simulated for now)
  const bgColor = product.slug.includes("kelp") ? "#D4B896" 
                : product.slug.includes("soap") ? "#C9A97A" 
                : "#D9BE9F";

  const handleRemove = () => {
    setIsRemoving(true);
    // After fade & slide (400ms), start collapse
    setTimeout(() => {
      setIsCollapsed(true);
      // After collapse (300ms), actually remove from state
      setTimeout(() => {
        removeItem(product.id);
      }, 300);
    }, 400);
  };

  const lineTotal = formatPrice(parsePrice(product.price) * quantity);

  if (isCollapsed) return <div className="hidden"></div>;

  return (
    <div 
      className={`group flex flex-col sm:flex-row py-[32px] border-b border-[rgba(26,26,26,0.08)] transition-all duration-400 ease-in-out
        ${isRemoving ? 'opacity-0 -translate-x-8 h-0 py-0 border-transparent overflow-hidden' : 'opacity-100 translate-x-0'}
      `}
      style={isRemoving ? { marginBottom: 0 } : {}}
    >
      {/* Product Image */}
      <div 
        className="w-[100px] h-[120px] relative flex-shrink-0 mb-4 sm:mb-0 transition-transform duration-300 ease-out group-hover:scale-[1.02]"
        style={{ backgroundColor: bgColor }}
      >
        <Link href={`/product/${product.slug}`}>
          <div className="absolute inset-0 p-[20px] flex items-center justify-center cursor-pointer">
            <Image
              src={product.image}
              alt={product.name}
              fill
              sizes="100px"
              className="object-contain"
            />
          </div>
        </Link>
      </div>

      {/* Product Details */}
      <div className="flex flex-col flex-grow sm:px-[32px] justify-center">
        <Link href={`/product/${product.slug}`} className="hover:underline focus:outline-none">
          <h3 className="font-sans text-[16px] font-medium text-[#1A1A1A] leading-[1.4]">
            {product.name}
          </h3>
        </Link>
        <p className="font-sans text-[13px] text-[#6B6B6B] mt-[4px]">{product.volume}</p>
        <p className="font-sans text-[14px] text-[#6B6B6B] mt-[8px]">{product.price} each</p>
        <p className="font-sans text-[12px] text-[#4A7C59] mt-[8px]">In stock</p>
      </div>

      {/* Quantity & Total */}
      <div className="flex flex-col items-start sm:items-end justify-center w-full sm:w-[200px] mt-6 sm:mt-0">
        <div className="flex flex-row items-center h-[36px] border border-[rgba(26,26,26,0.15)] bg-transparent mb-[16px]">
          <button 
            onClick={() => updateQuantity(product.id, quantity - 1)}
            className="w-[36px] h-[36px] flex items-center justify-center font-sans text-[16px] text-[#1A1A1A] hover:bg-[#F5F0E8] transition-colors focus:outline-none"
            aria-label="Decrease quantity"
          >
            –
          </button>
          <div className="min-w-[40px] h-[36px] border-l border-r border-[rgba(26,26,26,0.15)] flex items-center justify-center font-sans text-[14px] text-[#1A1A1A]">
            {quantity}
          </div>
          <button 
            onClick={() => updateQuantity(product.id, quantity + 1)}
            className="w-[36px] h-[36px] flex items-center justify-center font-sans text-[16px] text-[#1A1A1A] hover:bg-[#F5F0E8] transition-colors focus:outline-none"
            aria-label="Increase quantity"
          >
            +
          </button>
        </div>
        
        <p className="font-sans text-[16px] font-medium text-[#1A1A1A] mb-[8px]">
          {lineTotal}
        </p>

        <button 
          onClick={handleRemove}
          className="font-sans text-[12px] font-normal text-[#6B6B6B] hover:text-[#8B0000] hover:underline transition-colors duration-300 focus:outline-none"
        >
          Remove
        </button>
      </div>
    </div>
  );
}
